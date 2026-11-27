import { detectRuntime, Emitter } from '@smolcord/runtime';
import type { Loose } from '@smolcord/runtime';
import type {
	APISoundboardSound,
	GatewayChannelInfoDispatchData,
	GatewayPresenceUpdateData,
	GatewayRequestChannelInfoData,
	GatewayVoiceStateUpdateData,
} from 'discord-api-types/v10';
import type { SendPayload } from '../events.ts';
import type { IdentifyLimiter } from './identify.ts';
import { LocalIdentifyLimiter } from './identify.ts';
import { fetchGatewayInfo, range, shardIdForGuild } from './info.ts';
import type { SessionStore } from './session.ts';
import type { GuildMembersResult, RequestGuildMembersOptions } from '../shard/requests.ts';
import { Shard } from '../shard/shard.ts';
import type { ShardEvents, ShardOptions } from '../shard/shard.ts';

export interface ShardManagerOptions extends Omit<ShardOptions, 'id' | 'total' | 'session'> {
	/** Shards this manager runs. Defaults to every shard. */
	shardIds?: number[];
	/** Defaults to Discord's recommended shard count. */
	totalShards?: number;
	sessionStore?: SessionStore;
	/** Base URL used to look up the gateway, change it to use a proxy or a server that mimics Discord. */
	api?: string;
}

const FORWARDED_EVENTS = ['ready', 'resumed', 'status', 'close', 'debug', 'error'] as const;

export class ShardManager extends Emitter<ShardEvents> {
	readonly shards = new Map<number, Shard>();
	totalShards: number;

	#options: ShardManagerOptions;

	constructor(options: ShardManagerOptions) {
		super();
		this.#options = options;
		this.totalShards = options.totalShards ?? 0;
	}

	/**
	 * Connects every shard, resolves once they are all ready.
	 */
	async connect(): Promise<void> {
		const options = this.#options;
		const runtime = options.runtime ?? detectRuntime();
		let { url, identifyLimiter } = options;

		if (!this.totalShards || !url || !identifyLimiter) {
			const info = await fetchGatewayInfo(options.token, { api: options.api, version: options.version, runtime });
			this.totalShards ||= info.totalShards;
			url ??= info.url;
			identifyLimiter ??= new LocalIdentifyLimiter(info.maxConcurrency);
		}

		const ids = options.shardIds ?? range(0, this.totalShards);
		await Promise.all(ids.map((id) => this.#spawn(id, url, identifyLimiter)));
	}

	/**
	 * Destroys every shard. With `resumable` the sessions are saved to the session store so the next start resumes.
	 */
	async destroy({ resumable = false }: { resumable?: boolean } = {}): Promise<void> {
		const store = this.#options.sessionStore;
		const saves: Promise<void>[] = [];
		for (const shard of this.shards.values()) {
			const session = shard.session;
			shard.destroy({ resumable });
			const saved = store?.set(shard.id, resumable ? session : null);
			if (saved) saves.push(saved);
		}
		this.shards.clear();
		await Promise.all(saves);
	}

	send(shardId: number, payload: SendPayload): void {
		const shard = this.shards.get(shardId);
		if (!shard) throw new Error(`Shard ${shardId} is not managed by this manager`);
		shard.send(payload);
	}

	shardFor(guildId: string): Shard {
		const shard = this.shards.get(shardIdForGuild(guildId, this.totalShards));
		if (!shard) throw new Error(`Guild ${guildId} is not on a shard managed by this manager`);
		return shard;
	}

	requestGuildMembers(options: RequestGuildMembersOptions, timeout?: number): Promise<GuildMembersResult> {
		return this.shardFor(options.guild_id).requestGuildMembers(options, timeout);
	}

	async requestSoundboardSounds(
		guildIds: string[],
		timeout?: number,
	): Promise<Map<string, Loose<APISoundboardSound>[]>> {
		const byShard = new Map<Shard, string[]>();
		for (const id of guildIds) {
			const shard = this.shardFor(id);
			const ids = byShard.get(shard);
			if (ids) ids.push(id);
			else byShard.set(shard, [id]);
		}
		const results = await Promise.all(
			[...byShard].map(([shard, ids]) => shard.requestSoundboardSounds(ids, timeout)),
		);
		return new Map(results.flatMap((result) => [...result]));
	}

	requestChannelInfo(
		data: Loose<GatewayRequestChannelInfoData>,
		timeout?: number,
	): Promise<Loose<GatewayChannelInfoDispatchData>> {
		return this.shardFor(data.guild_id).requestChannelInfo(data, timeout);
	}

	/**
	 * Updates the presence on every shard.
	 */
	updatePresence(data: Loose<GatewayPresenceUpdateData>): void {
		for (const shard of this.shards.values()) shard.updatePresence(data);
	}

	updateVoiceState(data: Loose<GatewayVoiceStateUpdateData>): void {
		this.shardFor(data.guild_id).updateVoiceState(data);
	}

	async #spawn(id: number, url: string | undefined, identifyLimiter: IdentifyLimiter): Promise<void> {
		const store = this.#options.sessionStore;
		const shard = new Shard({
			...this.#options,
			id,
			total: this.totalShards,
			identifyLimiter,
			session: (await store?.get(id)) ?? null,
			onDispatch: (payload, source) => {
				this.#options.onDispatch?.(payload, source);
				this.emit('dispatch', payload, source);
			},
			...(url === undefined ? {} : { url }),
		});
		this.shards.set(id, shard);

		for (const event of FORWARDED_EVENTS)
			shard.on(event, (...args: unknown[]) => this.emit(event, ...(args as ShardEvents[typeof event])));
		if (store) {
			const save = () => store.set(id, shard.session);
			shard.on('ready', save).on('resumed', save);
		}

		await shard.connect();
	}
}
