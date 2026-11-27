import { APIVersion, GatewayCloseCodes, GatewayOpcodes } from '@smolcord/constants';
import { decode, encode } from '@smolcord/etf';
import { detectRuntime, Emitter } from '@smolcord/runtime';
import type { Compression, Decompressor, GatewaySocket, Loose, Runtime } from '@smolcord/runtime';
import type {
	APISoundboardSound,
	GatewayChannelInfoDispatchData,
	GatewayIdentifyData,
	GatewayPresenceUpdateData,
	GatewayReadyDispatchData,
	GatewayRequestChannelInfoData,
	GatewayVoiceStateUpdateData,
} from 'discord-api-types/v10';
import type { DispatchPayload, SendPayload } from '../events.ts';
import { LocalIdentifyLimiter } from '../sharding/identify.ts';
import type { IdentifyLimiter } from '../sharding/identify.ts';
import { peekBytes, peekText } from './peek.ts';
import { requestChannelInfo, requestGuildMembers, requestSoundboardSounds } from './requests.ts';
import type { GuildMembersResult, RequestGuildMembersOptions } from './requests.ts';

export type Encoding = 'json' | 'etf';

export type ShardStatus = 'idle' | 'connecting' | 'identifying' | 'resuming' | 'ready' | 'disconnected';

export interface SessionInfo {
	id: string;
	sequence: number;
	resumeUrl: string;
}

export interface ShardOptions {
	id: number;
	total: number;
	token: string;
	intents: number;
	/** Any server speaking Discord's gateway protocol works, `ws://` included. @default 'wss://gateway.discord.gg' */
	url?: string;
	/** @default 10 */
	version?: number;
	/** @default 'json' */
	encoding?: Encoding;
	/** Defaults to the best compression the runtime supports. `null` disables it. */
	compression?: Compression | null;
	runtime?: Runtime;
	/** Extra identify fields such as `presence`, `large_threshold` or `properties`. */
	identify?: Loose<Partial<Omit<GatewayIdentifyData, 'token' | 'intents' | 'shard'>>> & Record<string, unknown>;
	identifyLimiter?: IdentifyLimiter;
	/** A previous session to resume instead of identifying. */
	session?: SessionInfo | null;
	/** Called for every dispatch before the `dispatch` event, skips the emitter for whoever owns the shard. */
	onDispatch?: (payload: DispatchPayload, shard: Shard) => void;
	/**
	 * Dispatches this returns false for are dropped before being parsed, only the sequence is kept.
	 * Only works for JSON, READY and RESUMED are always parsed.
	 */
	filter?: (event: string) => boolean;
	/** Events always dropped before being parsed, like tiny-discord's option of the same name. Only works for JSON. */
	disabledEvents?: readonly string[];
}

export interface ShardEvents {
	dispatch: [payload: DispatchPayload, shard: Shard];
	ready: [data: Loose<GatewayReadyDispatchData>, shard: Shard];
	resumed: [shard: Shard];
	status: [status: ShardStatus, shard: Shard];
	close: [code: number, reason: string, shard: Shard];
	debug: [message: string, shard: Shard];
	error: [error: unknown, shard: Shard];
}

interface ReceivePayload {
	op: number;
	d: unknown;
	s: number | null;
	t: string | null;
}

/** Close code used when we want Discord to keep the session resumable. */
const RESUMABLE_CLOSE_CODE = 4900;
const HELLO_TIMEOUT = 20_000;
const SEND_LIMIT = 120;
const SEND_WINDOW = 60_000;
/** Sends kept free for heartbeats, identify and resume. */
const SEND_RESERVED = 5;

const FATAL_CLOSE_CODES = new Set<number>([
	GatewayCloseCodes.AUTHENTICATION_FAILED,
	GatewayCloseCodes.INVALID_SHARD,
	GatewayCloseCodes.SHARDING_REQUIRED,
	GatewayCloseCodes.INVALID_API_VERSION,
	GatewayCloseCodes.INVALID_INTENTS,
	GatewayCloseCodes.DISALLOWED_INTENTS,
]);

const SESSION_RESET_CLOSE_CODES = new Set<number>([GatewayCloseCodes.INVALID_SEQ, GatewayCloseCodes.SESSION_TIMED_OUT]);

const textDecoder = new TextDecoder();

export class GatewayError extends Error {
	readonly code: number;

	constructor(code: number, reason: string) {
		super(`Gateway closed with ${code}${reason ? `: ${reason}` : ''}`);
		this.code = code;
	}
}

export class Shard extends Emitter<ShardEvents> {
	readonly id: number;
	readonly total: number;
	readonly encoding: Encoding;
	readonly compression: Compression | null;
	readonly runtime: Runtime;
	readonly intents: number;
	/** Round trip time of the last heartbeat in milliseconds, -1 until the first ack. */
	latency = -1;

	#options: ShardOptions;
	#limiter: IdentifyLimiter;
	#filter: ((event: string) => boolean) | null;
	#status: ShardStatus = 'idle';
	#ws: GatewaySocket | null = null;
	#decompressor: Decompressor | null = null;

	#sessionId: string | null = null;
	#resumeUrl: string | null = null;
	#sequence = -1;

	#helloTimer: ReturnType<typeof setTimeout> | null = null;
	#heartbeatTimer: ReturnType<typeof setTimeout> | null = null;
	#heartbeatAcked = true;
	#heartbeatSentAt = 0;

	#sendRemaining = SEND_LIMIT;
	#sendResetAt = 0;
	#sendQueue: SendPayload[] = [];
	#sendTimer: ReturnType<typeof setTimeout> | null = null;

	#reconnectAttempts = 0;
	#reconnectTimer: ReturnType<typeof setTimeout> | null = null;
	#abort: AbortController | null = null;
	#destroyed = false;
	#pending: { resolve: () => void; reject: (error: unknown) => void } | null = null;

	constructor(options: ShardOptions) {
		super();
		this.id = options.id;
		this.total = options.total;
		this.intents = options.intents;
		this.encoding = options.encoding ?? 'json';
		this.runtime = options.runtime ?? detectRuntime();
		this.compression =
			options.compression === undefined ? (this.runtime.compression[0] ?? null) : options.compression;
		this.#options = options;
		this.#limiter = options.identifyLimiter ?? new LocalIdentifyLimiter();
		if (options.disabledEvents?.length) {
			const disabled = new Set(options.disabledEvents);
			const filter = options.filter;
			this.#filter = filter ? (event) => !disabled.has(event) && filter(event) : (event) => !disabled.has(event);
		} else this.#filter = options.filter ?? null;
		if (options.session) {
			this.#sessionId = options.session.id;
			this.#sequence = options.session.sequence;
			this.#resumeUrl = options.session.resumeUrl;
		}
	}

	get status(): ShardStatus {
		return this.#status;
	}

	get session(): SessionInfo | null {
		if (this.#sessionId === null || this.#resumeUrl === null) return null;
		return { id: this.#sessionId, sequence: this.#sequence, resumeUrl: this.#resumeUrl };
	}

	/**
	 * Opens the connection, resolves once the shard is ready or resumed.
	 */
	connect(): Promise<void> {
		if (this.#pending) return Promise.reject(new Error(`Shard ${this.id} is already connecting`));
		this.#destroyed = false;
		const promise = new Promise<void>((resolve, reject) => {
			this.#pending = { resolve, reject };
		});
		this.#open();
		return promise;
	}

	/**
	 * Closes the connection. With `resumable` the session is kept so it can be resumed later, even by another process.
	 */
	destroy({ code = 1000, resumable = false }: { code?: number; resumable?: boolean } = {}): void {
		this.#destroyed = true;
		if (!resumable) this.#resetSession();
		this.#teardown(resumable ? RESUMABLE_CLOSE_CODE : code);
		if (this.#reconnectTimer) clearTimeout(this.#reconnectTimer);
		this.#reconnectTimer = null;
		this.#sendQueue = [];
		this.#setStatus('disconnected');
		this.#settle(new Error(`Shard ${this.id} was destroyed`));
	}

	/**
	 * Queues a payload, respecting the 120 per minute gateway send limit.
	 */
	send(payload: SendPayload): void {
		if (this.#status !== 'ready' || this.#sendQueue.length > 0 || !this.#takeSend(SEND_RESERVED)) {
			this.#sendQueue.push(payload);
			this.#scheduleFlush();
			return;
		}
		this.#write(payload);
	}

	/**
	 * Resolves once every member chunk has arrived.
	 */
	requestGuildMembers(options: RequestGuildMembersOptions, timeout?: number): Promise<GuildMembersResult> {
		return requestGuildMembers(this, options, timeout);
	}

	requestSoundboardSounds(guildIds: string[], timeout?: number): Promise<Map<string, Loose<APISoundboardSound>[]>> {
		return requestSoundboardSounds(this, guildIds, timeout);
	}

	requestChannelInfo(
		data: GatewayRequestChannelInfoData,
		timeout?: number,
	): Promise<Loose<GatewayChannelInfoDispatchData>> {
		return requestChannelInfo(this, data, timeout);
	}

	/** @see https://discord.com/developers/docs/events/gateway-events#update-presence */
	updatePresence(data: Loose<GatewayPresenceUpdateData>): void {
		this.send({ op: GatewayOpcodes.PRESENCE_UPDATE, d: data });
	}

	/** @see https://discord.com/developers/docs/events/gateway-events#update-voice-state */
	updateVoiceState(data: Loose<GatewayVoiceStateUpdateData>): void {
		this.send({ op: GatewayOpcodes.VOICE_STATE_UPDATE, d: data });
	}

	#open(): void {
		this.#setStatus('connecting');
		const url = new URL(this.#resumeUrl ?? this.#options.url ?? 'wss://gateway.discord.gg');
		url.searchParams.set('v', String(this.#options.version ?? APIVersion));
		url.searchParams.set('encoding', this.encoding);
		if (this.compression) {
			url.searchParams.set('compress', this.compression);
			this.#decompressor = this.runtime.createDecompressor(this.compression);
		}
		this.#debug(`Connecting to ${url.href}`);

		this.#ws = this.runtime.connect(url.href, {
			message: (data) => {
				this.#onMessage(data);
			},
			close: (code, reason) => {
				this.#onClose(code, reason);
			},
			error: (error) => {
				this.#debug(`Socket error: ${String(error)}`);
			},
		});
		this.#helloTimer = setTimeout(() => {
			this.#debug('Did not receive hello in time, reconnecting');
			this.#reconnect();
		}, HELLO_TIMEOUT);
	}

	#onMessage(data: string | Uint8Array): void {
		let payload: ReceivePayload;
		const filter = this.#filter;
		try {
			if (this.#decompressor) {
				const message = this.#decompressor.push(data as Uint8Array);
				if (message === null) return;
				if (this.encoding === 'etf') payload = decode(message) as ReceivePayload;
				else {
					if (filter && this.#skip(peekBytes(message), filter)) return;
					payload = JSON.parse(textDecoder.decode(message)) as ReceivePayload;
				}
			} else if (typeof data === 'string') {
				if (filter && this.#skip(peekText(data), filter)) return;
				payload = JSON.parse(data) as ReceivePayload;
			} else payload = decode(data) as ReceivePayload;
		} catch (error) {
			this.emit('error', error, this);
			this.#reconnect();
			return;
		}

		try {
			this.#handle(payload);
		} catch (error) {
			this.emit('error', error, this);
		}
	}

	#skip(peeked: { t: string; s: number } | null, filter: (event: string) => boolean): boolean {
		if (peeked === null || peeked.t === 'READY' || peeked.t === 'RESUMED' || filter(peeked.t)) return false;
		this.#sequence = peeked.s;
		return true;
	}

	#handle(payload: ReceivePayload): void {
		switch (payload.op) {
			case GatewayOpcodes.DISPATCH: {
				if (payload.s !== null) this.#sequence = payload.s;
				if (payload.t === 'READY') {
					const data = payload.d as Loose<GatewayReadyDispatchData>;
					this.#sessionId = data.session_id;
					this.#resumeUrl = data.resume_gateway_url;
					this.#connected();
					this.emit('ready', data, this);
				} else if (payload.t === 'RESUMED') {
					this.#connected();
					this.emit('resumed', this);
				}
				this.#options.onDispatch?.(payload as DispatchPayload, this);
				this.emit('dispatch', payload as DispatchPayload, this);
				return;
			}
			case GatewayOpcodes.HEARTBEAT:
				this.#heartbeat();
				return;
			case GatewayOpcodes.HEARTBEAT_ACK:
				this.#heartbeatAcked = true;
				this.latency = Date.now() - this.#heartbeatSentAt;
				return;
			case GatewayOpcodes.HELLO: {
				if (this.#helloTimer) clearTimeout(this.#helloTimer);
				this.#helloTimer = null;
				this.#startHeartbeat((payload.d as { heartbeat_interval: number }).heartbeat_interval);
				if (this.#sessionId !== null && this.#sequence >= 0) this.#resume();
				else void this.#identify();
				return;
			}
			case GatewayOpcodes.RECONNECT:
				this.#debug('Discord requested a reconnect');
				this.#reconnect();
				return;
			case GatewayOpcodes.INVALID_SESSION: {
				const resumable = payload.d === true;
				this.#debug(`Invalid session, resumable: ${resumable}`);
				if (!resumable) this.#resetSession();
				this.#teardown(RESUMABLE_CLOSE_CODE);
				this.#scheduleReconnect(1_000 + Math.random() * 4_000);
				return;
			}
		}
	}

	async #identify(): Promise<void> {
		this.#setStatus('identifying');
		const ws = this.#ws;
		this.#abort = new AbortController();
		const { signal } = this.#abort;
		try {
			await this.#limiter.acquire(this.id, signal);
		} catch (error) {
			if (!signal.aborted) {
				this.emit('error', error, this);
				this.#reconnect();
			}
			return;
		} finally {
			this.#abort = null;
		}
		if (ws !== this.#ws || !ws?.open) return;

		const { identify } = this.#options;
		this.#debug('Identifying');
		this.#write({
			op: GatewayOpcodes.IDENTIFY,
			d: {
				properties: { os: process.platform, browser: 'smolcord', device: 'smolcord' },
				...identify,
				token: this.#options.token,
				intents: this.#options.intents,
				shard: [this.id, this.total],
			},
		});
	}

	#resume(): void {
		this.#setStatus('resuming');
		this.#debug(`Resuming session ${this.#sessionId} at sequence ${this.#sequence}`);
		this.#write({
			op: GatewayOpcodes.RESUME,
			d: { token: this.#options.token, session_id: this.#sessionId!, seq: this.#sequence },
		});
	}

	#startHeartbeat(interval: number): void {
		this.#stopHeartbeat();
		this.#heartbeatAcked = true;
		const tick = () => {
			if (!this.#heartbeatAcked) {
				this.#debug('Heartbeat was not acknowledged, reconnecting');
				this.#reconnect();
				return;
			}
			this.#heartbeat();
			this.#heartbeatTimer = setTimeout(tick, interval);
		};
		this.#heartbeatTimer = setTimeout(tick, Math.floor(interval * Math.random()));
	}

	#heartbeat(): void {
		this.#heartbeatAcked = false;
		this.#heartbeatSentAt = Date.now();
		this.#write({
			op: GatewayOpcodes.HEARTBEAT,
			d: this.#sequence < 0 ? null : this.#sequence,
		});
	}

	#stopHeartbeat(): void {
		if (this.#heartbeatTimer) clearTimeout(this.#heartbeatTimer);
		this.#heartbeatTimer = null;
	}

	#write(payload: SendPayload): void {
		const ws = this.#ws;
		if (!ws?.open) return;
		this.#takeSend(0);
		ws.send(this.encoding === 'json' ? JSON.stringify(payload) : encode(payload));
	}

	#takeSend(reserved: number): boolean {
		const now = Date.now();
		if (now >= this.#sendResetAt) {
			this.#sendRemaining = SEND_LIMIT;
			this.#sendResetAt = now + SEND_WINDOW;
		}
		if (this.#sendRemaining <= reserved) return false;
		this.#sendRemaining--;
		return true;
	}

	#scheduleFlush(): void {
		if (this.#sendTimer) return;
		this.#sendTimer = setTimeout(
			() => {
				this.#sendTimer = null;
				this.#flush();
			},
			Math.max(0, this.#sendResetAt - Date.now()),
		);
	}

	#flush(): void {
		if (!this.#ws?.open || this.#status !== 'ready') return;
		while (this.#sendQueue.length > 0 && this.#takeSend(SEND_RESERVED)) this.#write(this.#sendQueue.shift()!);
		if (this.#sendQueue.length > 0) this.#scheduleFlush();
	}

	#connected(): void {
		this.#reconnectAttempts = 0;
		this.#setStatus('ready');
		this.#settle();
		if (this.#sendQueue.length > 0) this.#flush();
	}

	#onClose(code: number, reason: string): void {
		this.#debug(`Closed with ${code}${reason ? `: ${reason}` : ''}`);
		this.#cleanup();
		this.emit('close', code, reason, this);
		if (this.#destroyed) return;

		if (FATAL_CLOSE_CODES.has(code)) {
			this.#destroyed = true;
			this.#setStatus('disconnected');
			const error = new GatewayError(code, reason);
			if (!this.#settle(error)) this.emit('error', error, this);
			return;
		}
		if (SESSION_RESET_CLOSE_CODES.has(code)) this.#resetSession();
		this.#scheduleReconnect(this.#backoff());
	}

	#reconnect(): void {
		this.#teardown(RESUMABLE_CLOSE_CODE);
		this.#scheduleReconnect(this.#backoff());
	}

	#scheduleReconnect(delay: number): void {
		if (this.#destroyed || this.#reconnectTimer) return;
		this.#setStatus('disconnected');
		this.#debug(`Reconnecting in ${Math.round(delay)}ms`);
		this.#reconnectTimer = setTimeout(() => {
			this.#reconnectTimer = null;
			if (!this.#destroyed) this.#open();
		}, delay);
	}

	#backoff(): number {
		const attempt = this.#reconnectAttempts++;
		return attempt === 0 ? 0 : Math.min(1_000 * 2 ** (attempt - 1), 30_000) * (0.5 + Math.random() / 2);
	}

	/** Closes the socket without waiting for its close event. */
	#teardown(code: number): void {
		const ws = this.#ws;
		this.#cleanup();
		ws?.close(code);
	}

	#cleanup(): void {
		this.#stopHeartbeat();
		if (this.#helloTimer) clearTimeout(this.#helloTimer);
		this.#helloTimer = null;
		this.#abort?.abort();
		this.#abort = null;
		this.#decompressor?.close();
		this.#decompressor = null;
		this.#ws = null;
		if (this.#sendTimer) clearTimeout(this.#sendTimer);
		this.#sendTimer = null;
	}

	#resetSession(): void {
		this.#sessionId = null;
		this.#resumeUrl = null;
		this.#sequence = -1;
	}

	#settle(error?: unknown): boolean {
		const pending = this.#pending;
		if (!pending) return false;
		this.#pending = null;
		if (error === undefined) pending.resolve();
		else pending.reject(error);
		return true;
	}

	#setStatus(status: ShardStatus): void {
		if (this.#status === status) return;
		this.#status = status;
		this.emit('status', status, this);
	}

	#debug(message: string): void {
		if (this.listenerCount('debug') > 0) this.emit('debug', message, this);
	}
}
