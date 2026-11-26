import { createHash, timingSafeEqual } from 'node:crypto';
import net from 'node:net';
import type { IdentifyLimiter } from '../sharding/identify.ts';
import { LocalIdentifyLimiter } from '../sharding/identify.ts';
import type { GatewayInfo } from '../sharding/info.ts';
import { fetchGatewayInfo } from '../sharding/info.ts';
import { SocketTransport } from './transport.ts';
import type { Transport } from './transport.ts';

export type CoordinatorRequest =
	| { type: 'auth'; secret: string }
	| { type: 'info'; nonce: number }
	| { type: 'identify'; nonce: number; shardId: number };

export type CoordinatorResponse =
	| { type: 'info'; nonce: number; info: GatewayInfo }
	| { type: 'identify'; nonce: number }
	| { type: 'error'; nonce?: number; message: string };

export type CoordinatorTransport = Transport<CoordinatorResponse, CoordinatorRequest>;
export type CoordinatorClientTransport = Transport<CoordinatorRequest, CoordinatorResponse>;

export interface CoordinatorOptions {
	/** Used to fetch gateway info when `info` isn't given. */
	token?: string;
	info?: GatewayInfo | (() => Promise<GatewayInfo>);
	/** Defaults to a local limiter using `max_concurrency`. Pass a `RemoteIdentifyLimiter` to chain coordinators. */
	limiter?: IdentifyLimiter;
	/** Required by TCP clients. */
	secret?: string;
	/** Base URL used to look up the gateway. */
	api?: string;
}

const digest = (value: string) => createHash('sha256').update(value).digest();

/**
 * Hands out identify slots and gateway info to shard managers in other threads, processes or machines.
 */
export class Coordinator {
	#options: CoordinatorOptions;
	#info: Promise<GatewayInfo> | null = null;
	#limiter: Promise<IdentifyLimiter> | null = null;
	#secret: Buffer | null;

	constructor(options: CoordinatorOptions) {
		this.#options = options;
		this.#secret = options.secret === undefined ? null : digest(options.secret);
		if (!options.info && !options.token) throw new Error('Coordinator needs either a token or gateway info');
	}

	info(): Promise<GatewayInfo> {
		const { info, token, api } = this.#options;
		this.#info ??=
			typeof info === 'function' ? info() : info ? Promise.resolve(info) : fetchGatewayInfo(token!, { api });
		return this.#info;
	}

	limiter(): Promise<IdentifyLimiter> {
		this.#limiter ??= this.#options.limiter
			? Promise.resolve(this.#options.limiter)
			: this.info().then((info) => new LocalIdentifyLimiter(info.maxConcurrency));
		return this.#limiter;
	}

	/**
	 * Serves requests coming from a transport. Unauthenticated transports must send the secret first.
	 */
	attach(transport: CoordinatorTransport, authenticated = true): void {
		let authed = authenticated;
		transport.onMessage((message) => {
			if (message.type === 'auth') {
				authed = this.#secret !== null && timingSafeEqual(digest(message.secret), this.#secret);
				if (!authed) {
					transport.send({ type: 'error', message: 'Invalid secret' });
					transport.close();
				}
				return;
			}
			if (!authed) {
				transport.send({ type: 'error', nonce: message.nonce, message: 'Not authenticated' });
				transport.close();
				return;
			}
			const reply =
				message.type === 'info'
					? this.info().then((info) => ({ type: 'info', nonce: message.nonce, info }) as const)
					: this.limiter()
							.then((limiter) => limiter.acquire(message.shardId))
							.then(() => ({ type: 'identify', nonce: message.nonce }) as const);
			reply.then(
				(response) => {
					transport.send(response);
				},
				(error: unknown) => {
					transport.send({ type: 'error', nonce: message.nonce, message: String(error) });
				},
			);
		});
	}

	/**
	 * Accepts shard managers over TCP. Requires a `secret`.
	 */
	listen(port: number, host = '0.0.0.0'): Promise<net.Server> {
		if (this.#secret === null) return Promise.reject(new Error('A secret is required to listen over TCP'));
		const server = net.createServer((socket) => {
			this.attach(new SocketTransport<CoordinatorResponse, CoordinatorRequest>(socket), false);
		});
		return new Promise((resolve, reject) => {
			server.once('error', reject);
			server.listen(port, host, () => {
				server.off('error', reject);
				resolve(server);
			});
		});
	}
}

/**
 * Identify limiter backed by a `Coordinator`.
 */
export class RemoteIdentifyLimiter implements IdentifyLimiter {
	readonly transport: CoordinatorClientTransport;
	#nonce = 0;
	#pending = new Map<
		number,
		{ request: CoordinatorRequest; resolve: (value: CoordinatorResponse) => void; reject: (error: Error) => void }
	>();

	constructor(transport: CoordinatorClientTransport, secret?: string) {
		this.transport = transport;
		transport.onOpen?.(() => {
			if (secret !== undefined) transport.send({ type: 'auth', secret });
			for (const { request } of this.#pending.values()) transport.send(request);
		});
		transport.onMessage((message) => {
			if (message.nonce === undefined) {
				if (message.type === 'error') this.#fail(new Error(message.message));
				return;
			}
			const pending = this.#pending.get(message.nonce);
			if (!pending) return;
			this.#pending.delete(message.nonce);
			if (message.type === 'error') pending.reject(new Error(message.message));
			else pending.resolve(message);
		});
	}

	/**
	 * Connects to a coordinator over TCP, reconnecting if the connection drops.
	 */
	static connect(options: { host: string; port: number; secret: string }): RemoteIdentifyLimiter {
		return new RemoteIdentifyLimiter(
			new SocketTransport<CoordinatorRequest, CoordinatorResponse>(options),
			options.secret,
		);
	}

	async acquire(shardId: number, signal?: AbortSignal): Promise<void> {
		await this.#request((nonce) => ({ type: 'identify', nonce, shardId }), signal);
	}

	async info(): Promise<GatewayInfo> {
		const response = await this.#request((nonce) => ({ type: 'info', nonce }));
		if (response.type !== 'info') throw new Error(`Unexpected coordinator response ${response.type}`);
		return response.info;
	}

	close(): void {
		this.#fail(new Error('Coordinator connection closed'));
	}

	#fail(error: Error): void {
		this.transport.close();
		for (const pending of this.#pending.values()) pending.reject(error);
		this.#pending.clear();
	}

	#request(build: (nonce: number) => CoordinatorRequest, signal?: AbortSignal): Promise<CoordinatorResponse> {
		if (signal?.aborted) return Promise.reject(signal.reason as Error);
		const nonce = this.#nonce++;
		const request = build(nonce);
		return new Promise((resolve, reject) => {
			this.#pending.set(nonce, { request, resolve, reject });
			signal?.addEventListener(
				'abort',
				() => {
					this.#pending.delete(nonce);
					reject(signal.reason as Error);
				},
				{ once: true },
			);
			this.transport.send(request);
		});
	}
}
