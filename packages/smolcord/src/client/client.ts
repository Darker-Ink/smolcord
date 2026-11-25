import { Cache } from '@smolcord/cache';
import type { CachedGuild, CacheOptions, Result } from '@smolcord/cache';
import { ShardManager } from '@smolcord/gateway';
import type { DispatchEvents, DispatchPayload, Shard, ShardManagerOptions } from '@smolcord/gateway';
import { REST } from '@smolcord/rest';
import type { RESTOptions } from '@smolcord/rest';
import { Emitter } from '@smolcord/runtime';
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
	GatewayReadyDispatchData,
} from 'discord-api-types/v10';

/** What the cache hands back as the previous value for each event. */
export interface PreviousValues {
	USER_UPDATE: APIUser;
	GUILD_UPDATE: CachedGuild;
	GUILD_DELETE: CachedGuild;
	GUILD_ROLE_UPDATE: APIRole;
	GUILD_ROLE_DELETE: APIRole;
	CHANNEL_UPDATE: APIChannel;
	CHANNEL_DELETE: APIChannel;
	CHANNEL_PINS_UPDATE: APIChannel;
	THREAD_UPDATE: APIChannel;
	THREAD_DELETE: APIChannel;
	GUILD_MEMBER_UPDATE: APIGuildMember;
	GUILD_MEMBER_REMOVE: APIGuildMember;
	GUILD_EMOJIS_UPDATE: APIEmoji[];
	GUILD_STICKERS_UPDATE: APISticker[];
	VOICE_STATE_UPDATE: APIBaseVoiceState;
	PRESENCE_UPDATE: GatewayPresenceUpdate;
	MESSAGE_UPDATE: APIMessage;
	MESSAGE_DELETE: APIMessage;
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
	shardReady: [data: GatewayReadyDispatchData, shard: Shard];
	shardResumed: [shard: Shard];
	debug: [message: string, shard: Shard];
	error: [error: unknown, shard?: Shard];
};

export interface ClientOptions<Async extends boolean = false> extends ShardManagerOptions {
	rest?: REST | Omit<RESTOptions, 'token'>;
	/** `false` disables caching. */
	cache?: Cache<Async> | CacheOptions<Async> | false;
}

export class Client<Async extends boolean = false> extends Emitter<ClientEvents<Async>> {
	readonly rest: REST;
	readonly gateway: ShardManager;
	readonly cache: Cache<Async> | null;

	constructor(options: ClientOptions<Async>) {
		super();
		const { rest, cache, ...gateway } = options;
		this.rest =
			rest instanceof REST
				? rest
				: new REST({ ...rest, token: options.token, ...(options.runtime ? { runtime: options.runtime } : {}) });
		this.cache = cache === false ? null : cache instanceof Cache ? cache : new Cache<Async>(cache);
		this.gateway = new ShardManager(gateway);

		this.gateway.on('dispatch', (payload, shard) => {
			this.#dispatch(payload, shard);
		});
		this.gateway.on('ready', (data, shard) => this.emit('shardReady', data, shard));
		this.gateway.on('resumed', (shard) => this.emit('shardResumed', shard));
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
	 * With `resumable` the sessions are saved to the gateway's session store.
	 */
	destroy(options?: { resumable?: boolean }): Promise<void> {
		return this.gateway.destroy(options);
	}

	#dispatch(payload: DispatchPayload, shard: Shard): void {
		const previous = this.cache?.handle(payload);
		if (this.listenerCount('dispatch') > 0) this.emit('dispatch', payload, shard);
		(this.emit as (event: string, ...args: unknown[]) => boolean)(payload.t, payload.d, shard, previous);
	}
}
