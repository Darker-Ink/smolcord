import type {
	APIBaseVoiceState,
	APIChannel,
	APIEmoji,
	APIGuild,
	APIGuildMember,
	APIMessage,
	APIRole,
	APISticker,
	APIUser,
	GatewayGuildCreateDispatchData,
	GatewayPresenceUpdate,
} from 'discord-api-types/v10';
import { MemoryScopedStore, MemoryStore } from './store.ts';
import type { MemoryScopedStoreOptions, ScopedStore, Store } from './store.ts';
import { handlers as defaultHandlers } from './handlers.ts';
import type { Handler } from './handlers.ts';

/** A guild with its arrays moved into their own stores. */
export type CachedGuild = Omit<
	GatewayGuildCreateDispatchData,
	'channels' | 'threads' | 'members' | 'roles' | 'emojis' | 'stickers' | 'voice_states' | 'presences'
> &
	Partial<Pick<APIGuild, 'roles' | 'emojis' | 'stickers'>>;

export interface Resources {
	guilds: CachedGuild;
	users: APIUser;
	channels: APIChannel;
	roles: APIRole;
	members: APIGuildMember;
	emojis: APIEmoji;
	stickers: APISticker;
	voiceStates: APIBaseVoiceState;
	presences: GatewayPresenceUpdate;
	messages: APIMessage;
}

type TopLevel = 'guilds' | 'users';

export type CacheStores<Async extends boolean> = {
	[K in keyof Resources]: K extends TopLevel ? Store<Resources[K], Async> : ScopedStore<Resources[K], Async>;
};

export type CacheOptions<Async extends boolean = false> = {
	[K in keyof Resources]?: boolean | CacheStores<Async>[K];
} & {
	/** Options for the default message store. @default { limit: 100 } */
	messageStore?: MemoryScopedStoreOptions;
};

/** Resources cached unless turned off. */
const DEFAULTS: Record<keyof Resources, boolean> = {
	guilds: true,
	users: true,
	channels: true,
	roles: true,
	members: true,
	emojis: true,
	stickers: true,
	voiceStates: true,
	presences: false,
	messages: false,
};

export interface DispatchLike {
	t: string;
	d: unknown;
}

/**
 * Keeps raw Discord payloads in stores, updated from gateway dispatches.
 * Channels, roles, members, emojis, stickers, voice states and presences are scoped by guild id (`@me` for DMs),
 * messages by channel id.
 */
export class Cache<Async extends boolean = false> {
	readonly guilds: Store<CachedGuild, Async> | null;
	readonly users: Store<APIUser, Async> | null;
	readonly channels: ScopedStore<APIChannel, Async> | null;
	readonly roles: ScopedStore<APIRole, Async> | null;
	readonly members: ScopedStore<APIGuildMember, Async> | null;
	readonly emojis: ScopedStore<APIEmoji, Async> | null;
	readonly stickers: ScopedStore<APISticker, Async> | null;
	readonly voiceStates: ScopedStore<APIBaseVoiceState, Async> | null;
	readonly presences: ScopedStore<GatewayPresenceUpdate, Async> | null;
	readonly messages: ScopedStore<APIMessage, Async> | null;
	/** Dispatch handlers by event name. Add or replace entries to change what gets cached. */
	readonly handlers: Record<string, Handler | undefined> = { ...defaultHandlers };

	constructor(options: CacheOptions<Async> = {}) {
		const store = <K extends keyof Resources>(
			key: K,
			create: () => CacheStores<Async>[K],
		): CacheStores<Async>[K] | null => {
			const option = options[key] ?? DEFAULTS[key];
			if (typeof option === 'boolean') return option ? create() : null;
			return option as CacheStores<Async>[K];
		};
		const scoped = <V>() => new MemoryScopedStore<V>() as unknown as ScopedStore<V, Async>;

		this.guilds = store('guilds', () => new MemoryStore() as unknown as Store<CachedGuild, Async>);
		this.users = store('users', () => new MemoryStore() as unknown as Store<APIUser, Async>);
		this.channels = store('channels', scoped);
		this.roles = store('roles', scoped);
		this.members = store('members', scoped);
		this.emojis = store('emojis', scoped);
		this.stickers = store('stickers', scoped);
		this.voiceStates = store('voiceStates', scoped);
		this.presences = store('presences', scoped);
		this.messages = store(
			'messages',
			() =>
				new MemoryScopedStore(options.messageStore ?? { limit: 100 }) as unknown as ScopedStore<
					APIMessage,
					Async
				>,
		);
	}

	/**
	 * Applies a dispatch. Returns the previous value for update and delete events.
	 */
	handle(payload: DispatchLike): unknown {
		const handler = this.handlers[payload.t];
		return handler ? handler(this, payload.d as never) : undefined;
	}
}
