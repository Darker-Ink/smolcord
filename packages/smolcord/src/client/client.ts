import { Cache } from '@smolcord/cache';
import type { CachedGuild, CacheOptions, Result, ScopedStore } from '@smolcord/cache';
import { ShardManager } from '@smolcord/gateway';
import type {
	DispatchEvents,
	DispatchPayload,
	GuildMembersResult,
	RequestGuildMembersOptions,
	Shard,
	ShardManagerOptions,
} from '@smolcord/gateway';
import { API, REST } from '@smolcord/rest';
import type { RESTOptions } from '@smolcord/rest';
import { Emitter } from '@smolcord/runtime';
import type { Loose } from '@smolcord/runtime';
import type {
	APIBaseVoiceState,
	APIChannel,
	APIEmoji,
	APIGuildMember,
	APIMessage,
	APIRole,
	APISticker,
	APIUser,
	GatewayPresenceUpdate,
	GatewayPresenceUpdateData,
	GatewayReadyDispatchData,
	GatewayVoiceStateUpdateData,
} from 'discord-api-types/v10';

/** What the cache hands back as the previous value for each event. */
export interface PreviousValues {
	USER_UPDATE: Loose<APIUser>;
	GUILD_UPDATE: CachedGuild;
	GUILD_DELETE: CachedGuild;
	GUILD_ROLE_UPDATE: Loose<APIRole>;
	GUILD_ROLE_DELETE: Loose<APIRole>;
	CHANNEL_UPDATE: Loose<APIChannel>;
	CHANNEL_DELETE: Loose<APIChannel>;
	CHANNEL_PINS_UPDATE: Loose<APIChannel>;
	THREAD_UPDATE: Loose<APIChannel>;
	THREAD_DELETE: Loose<APIChannel>;
	GUILD_MEMBER_UPDATE: Loose<APIGuildMember>;
	GUILD_MEMBER_REMOVE: Loose<APIGuildMember>;
	GUILD_EMOJIS_UPDATE: Loose<APIEmoji>[];
	GUILD_STICKERS_UPDATE: Loose<APISticker>[];
	VOICE_STATE_UPDATE: Loose<APIBaseVoiceState>;
	PRESENCE_UPDATE: Loose<GatewayPresenceUpdate>;
	MESSAGE_UPDATE: Loose<APIMessage>;
	MESSAGE_DELETE: Loose<APIMessage>;
}

type Previous<K, Async extends boolean> = K extends keyof PreviousValues
	? Result<PreviousValues[K] | undefined, Async>
	: undefined;

export type ClientEvents<Async extends boolean = false> = {
	[K in keyof DispatchEvents]: [data: DispatchEvents[K], shard: Shard, previous: Previous<K, Async>];
} & {
	/** Every dispatch, before the per event listeners run. */
	dispatch: [payload: DispatchPayload, shard: Shard];
	/** All shards are ready. */
	ready: [];
	shardReady: [data: Loose<GatewayReadyDispatchData>, shard: Shard];
	/** Every guild from a shard's READY has arrived or stopped arriving, or the shard resumed. */
	shardGuildsReady: [shard: Shard];
	/** Every shard has received its guilds, the cache is warm. */
	guildsReady: [];
	shardResumed: [shard: Shard];
	debug: [message: string, shard: Shard];
	error: [error: unknown, shard?: Shard];
};

export interface ClientOptions<Async extends boolean = false> extends Omit<
	ShardManagerOptions,
	'onDispatch' | 'filter'
> {
	/**
	 * `emit-first` runs your listeners before the cache is updated: reactions go out sooner and the cache still
	 * holds the old state while your listener runs synchronously, but `previous` is always undefined.
	 * `cache-first` updates the cache first and hands you the replaced value as `previous`.
	 * @default 'cache-first'
	 */
	order?: 'cache-first' | 'emit-first';
	rest?: REST | Omit<RESTOptions, 'token'>;
	/** `false` disables caching. */
	cache?: Cache<Async> | CacheOptions<Async> | false;
	/** Events that are always dropped before being parsed, whatever listens to them. */
	disabledEvents?: readonly string[];
	/** How long to wait for the next initial GUILD_CREATE before giving up on the rest. @default 15_000 */
	guildsReadyTimeout?: number;
}

export class Client<Async extends boolean = false> extends Emitter<ClientEvents<Async>> {
	#guildsReadyTimeout: number;
	#emitFirst: boolean;
	#disabled: Set<string>;
	#pendingGuilds = new Map<Shard, { ids: Set<string>; timer: ReturnType<typeof setTimeout> | null }>();
	#guildsReadyShards = new Set<Shard>();

	readonly rest: REST;
	readonly api: API;
	readonly gateway: ShardManager;
	readonly cache: Cache<Async> | null;

	constructor(options: ClientOptions<Async>) {
		super();
		const {
			rest,
			cache,
			guildsReadyTimeout = 15_000,
			order = 'cache-first',
			disabledEvents = [],
			...gateway
		} = options;
		this.#disabled = new Set(disabledEvents);
		this.#emitFirst = order === 'emit-first';
		this.#guildsReadyTimeout = guildsReadyTimeout;
		this.rest =
			rest instanceof REST
				? rest
				: new REST({
						...(options.api === undefined ? {} : { api: options.api }),
						...(options.version === undefined ? {} : { version: options.version }),
						...(options.runtime ? { runtime: options.runtime } : {}),
						...rest,
						token: options.token,
					});
		this.api = new API(this.rest);
		this.cache = cache === false ? null : cache instanceof Cache ? cache : new Cache<Async>(cache);
		this.gateway = new ShardManager({
			...gateway,
			onDispatch: (payload, shard) => {
				this.#dispatch(payload, shard);
			},
			filter: (event) => this.#wants(event),
		});
		this.gateway.on('ready', (data, shard) => {
			this.#trackGuilds(data, shard);
			this.emit('shardReady', data, shard);
		});
		this.gateway.on('resumed', (shard) => {
			this.emit('shardResumed', shard);
			// Resumed sessions don't resend guilds, whatever the cache had is all there is.
			if (!this.#guildsReadyShards.has(shard) && !this.#pendingGuilds.has(shard)) this.#shardGuildsReady(shard);
		});
		this.gateway.on('error', (error, shard) => this.emit('error', error, shard));
		this.gateway.on('debug', (message, shard) => {
			if (this.listenerCount('debug') > 0) this.emit('debug', message, shard);
		});
	}

	async connect(): Promise<void> {
		await this.gateway.connect();
		this.emit('ready');
	}

	/**
	 * Returns the cached member or fetches and caches it, so members can be cached only while they're needed.
	 */
	async fetchMember(guildId: string, userId: string, force = false): Promise<Loose<APIGuildMember>> {
		const members = this.cache?.members as ScopedStore<Loose<APIGuildMember>, boolean> | null | undefined;
		if (!force) {
			const cached = await members?.get(guildId, userId);
			if (cached) return cached;
		}
		const member = await this.api.guilds.getMember(guildId, userId);
		await members?.set(guildId, userId, member);
		return member;
	}

	/**
	 * Returns the cached roles of a guild or fetches and caches them. With a ttl some may have expired, pass `force`
	 * when you need every role.
	 */
	async fetchRoles(guildId: string, force = false): Promise<Loose<APIRole>[]> {
		const roles = this.cache?.roles as ScopedStore<Loose<APIRole>, boolean> | null | undefined;
		if (!force) {
			const cached = await roles?.list(guildId);
			if (cached?.length) return cached;
		}
		const fetched = await this.api.guilds.getRoles(guildId);
		if (roles) await Promise.all(fetched.map((role) => roles.set(guildId, role.id, role)));
		return fetched;
	}

	requestGuildMembers(options: RequestGuildMembersOptions, timeout?: number): Promise<GuildMembersResult> {
		return this.gateway.requestGuildMembers(options, timeout);
	}

	updatePresence(data: Loose<GatewayPresenceUpdateData>): void {
		this.gateway.updatePresence(data);
	}

	updateVoiceState(data: Loose<GatewayVoiceStateUpdateData>): void {
		this.gateway.updateVoiceState(data);
	}

	/**
	 * With `resumable` the sessions are saved to the gateway's session store.
	 */
	destroy(options?: { resumable?: boolean }): Promise<void> {
		return this.gateway.destroy(options);
	}

	#trackGuilds(data: Loose<GatewayReadyDispatchData>, shard: Shard): void {
		const old = this.#pendingGuilds.get(shard);
		if (old?.timer) clearTimeout(old.timer);
		this.#guildsReadyShards.delete(shard);
		this.#pendingGuilds.set(shard, { ids: new Set(data.guilds.map((guild) => guild.id)), timer: null });
		this.#guildArrived(shard, null);
	}

	#guildArrived(shard: Shard, guildId: string | null): void {
		const pending = this.#pendingGuilds.get(shard);
		if (!pending) return;
		if (guildId !== null) pending.ids.delete(guildId);
		if (pending.timer) clearTimeout(pending.timer);
		if (pending.ids.size > 0) {
			pending.timer = setTimeout(() => {
				this.#shardGuildsReady(shard);
			}, this.#guildsReadyTimeout);
			return;
		}
		this.#shardGuildsReady(shard);
	}

	#shardGuildsReady(shard: Shard): void {
		const pending = this.#pendingGuilds.get(shard);
		if (pending?.timer) clearTimeout(pending.timer);
		this.#pendingGuilds.delete(shard);
		this.#guildsReadyShards.add(shard);
		this.emit('shardGuildsReady', shard);
		if (this.#guildsReadyShards.size === this.gateway.shards.size) this.emit('guildsReady');
	}

	/** Events nothing listens to or caches are dropped by the shard before being parsed. */
	#wants(event: string): boolean {
		if (this.#disabled.has(event)) return false;
		return (
			event === 'GUILD_CREATE' ||
			this.listenerCount(event as keyof ClientEvents<Async>) > 0 ||
			this.listenerCount('dispatch') > 0 ||
			(this.cache?.wants(event) ?? false)
		);
	}

	#dispatch(payload: DispatchPayload, shard: Shard): void {
		const emitter = this as unknown as { emit(event: string, a: unknown, b: unknown, c?: unknown): boolean };
		if (payload.t === 'GUILD_CREATE' && this.#pendingGuilds.size > 0) this.#guildArrived(shard, payload.d.id);

		if (this.#emitFirst) {
			try {
				emitter.emit('dispatch', payload, shard);
				emitter.emit(payload.t, payload.d, shard, undefined);
			} finally {
				this.cache?.handle(payload);
			}
			return;
		}

		const previous = this.cache?.handle(payload);
		emitter.emit('dispatch', payload, shard);
		emitter.emit(payload.t, payload.d, shard, previous);
	}
}
