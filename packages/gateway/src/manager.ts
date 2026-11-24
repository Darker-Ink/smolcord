import { detectRuntime } from '@smolcord/runtime';
import type { SendPayload } from './events.ts';
import { Emitter } from './emitter.ts';
import type { IdentifyLimiter } from './identify.ts';
import { LocalIdentifyLimiter } from './identify.ts';
import { fetchGatewayInfo, range, shardIdForGuild } from './info.ts';
import type { SessionStore } from './session.ts';
import { Shard } from './shard.ts';
import type { ShardEvents, ShardOptions } from './shard.ts';

export interface ShardManagerOptions extends Omit<ShardOptions, 'id' | 'total' | 'session'> {
	/** Shards this manager runs. Defaults to every shard. */
	shardIds?: number[];
	/** Defaults to Discord's recommended shard count. */
	totalShards?: number;
	sessionStore?: SessionStore;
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
			const info = await fetchGatewayInfo(options.token, runtime);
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

	shardFor(guildId: string): Shard | undefined {
		return this.shards.get(shardIdForGuild(guildId, this.totalShards));
	}

	async #spawn(id: number, url: string | undefined, identifyLimiter: IdentifyLimiter): Promise<void> {
		const store = this.#options.sessionStore;
		const shard = new Shard({
			...this.#options,
			id,
			total: this.totalShards,
			identifyLimiter,
			session: (await store?.get(id)) ?? null,
			...(url === undefined ? {} : { url }),
		});
		this.shards.set(id, shard);

		shard.on('dispatch', (payload, source) => this.emit('dispatch', payload, source));
		for (const event of FORWARDED_EVENTS)
			shard.on(event, (...args: unknown[]) => this.emit(event, ...(args as ShardEvents[typeof event])));
		if (store) {
			const save = () => store.set(id, shard.session);
			shard.on('ready', save).on('resumed', save);
		}

		await shard.connect();
	}
}
