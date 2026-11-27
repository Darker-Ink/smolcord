import type {
	APIBaseVoiceState,
	APIChannel,
	APIEmoji,
	APIGuild,
	APIGuildMember,
	APIGuildScheduledEvent,
	APIMessage,
	APIRole,
	APISoundboardSound,
	APIStageInstance,
	APISticker,
	APIUser,
	GatewayGuildCreateDispatchData,
	GatewayPresenceUpdate,
} from 'discord-api-types/v10';
import { handlers as defaultHandlers } from './handlers/index.ts';
import type { Loose } from '@smolcord/runtime';
import type { Handler } from './handlers/types.ts';
import { MemoryScopedStore, MemoryStore } from './stores/memory.ts';
import type { MemoryStoreOptions } from './stores/memory.ts';
import type { ScopedStore, Store } from './stores/types.ts';

/** A guild with its arrays moved into their own stores. */
export type CachedGuild = Loose<
	Omit<
		GatewayGuildCreateDispatchData,
		| 'channels'
		| 'threads'
		| 'members'
		| 'roles'
		| 'emojis'
		| 'stickers'
		| 'voice_states'
		| 'presences'
		| 'stage_instances'
		| 'guild_scheduled_events'
		| 'soundboard_sounds'
	> &
		Partial<Pick<APIGuild, 'roles' | 'emojis' | 'stickers'>>
>;

export interface Resources {
	guilds: CachedGuild;
	users: Loose<APIUser>;
	channels: Loose<APIChannel>;
	roles: Loose<APIRole>;
	members: Loose<APIGuildMember>;
	emojis: Loose<APIEmoji>;
	stickers: Loose<APISticker>;
	voiceStates: Loose<APIBaseVoiceState>;
	presences: Loose<GatewayPresenceUpdate>;
	stageInstances: Loose<APIStageInstance>;
	scheduledEvents: Loose<APIGuildScheduledEvent>;
	soundboardSounds: Loose<APISoundboardSound>;
	messages: Loose<APIMessage>;
}

type TopLevel = 'guilds' | 'users';

export type CacheStores<Async extends boolean> = {
	[K in keyof Resources]: K extends TopLevel ? Store<Resources[K], Async> : ScopedStore<Resources[K], Async>;
};

/**
 * `true` for a plain memory store, memory options such as `{ ttl, limit, fields }`, your own store, or `false` to not cache it.
 */
export type ResourceOption<Async extends boolean, K extends keyof Resources> =
	boolean | CacheStores<Async>[K] | MemoryStoreOptions<Resources[K]>;

export type CacheOptions<Async extends boolean = false> = {
	[K in keyof Resources]?: ResourceOption<Async, K>;
};

/** Only what most bots check, everything else is opt in. */
const DEFAULTS: Record<keyof Resources, boolean> = {
	guilds: true,
	users: false,
	channels: true,
	roles: true,
	members: false,
	emojis: false,
	stickers: false,
	voiceStates: false,
	presences: false,
	stageInstances: false,
	scheduledEvents: false,
	soundboardSounds: false,
	messages: false,
};

/** Defaults applied when a resource is enabled without options. */
const MEMORY_DEFAULTS: Partial<Record<keyof Resources, MemoryStoreOptions<never>>> = {
	messages: { limit: 100 },
};

const isStore = (option: object): boolean => typeof (option as { get?: unknown }).get === 'function';

export interface DispatchLike {
	t: string;
	d: unknown;
}

/**
 * Keeps raw Discord payloads in stores, updated from gateway dispatches.
 * Guild resources are scoped by guild id (`@me` for DM channels), messages by channel id.
 */
export class Cache<Async extends boolean = false> {
	readonly guilds: Store<CachedGuild, Async> | null;
	readonly users: Store<Loose<APIUser>, Async> | null;
	readonly channels: ScopedStore<Loose<APIChannel>, Async> | null;
	readonly roles: ScopedStore<Loose<APIRole>, Async> | null;
	readonly members: ScopedStore<Loose<APIGuildMember>, Async> | null;
	readonly emojis: ScopedStore<Loose<APIEmoji>, Async> | null;
	readonly stickers: ScopedStore<Loose<APISticker>, Async> | null;
	readonly voiceStates: ScopedStore<Loose<APIBaseVoiceState>, Async> | null;
	readonly presences: ScopedStore<Loose<GatewayPresenceUpdate>, Async> | null;
	readonly stageInstances: ScopedStore<Loose<APIStageInstance>, Async> | null;
	readonly scheduledEvents: ScopedStore<Loose<APIGuildScheduledEvent>, Async> | null;
	readonly soundboardSounds: ScopedStore<Loose<APISoundboardSound>, Async> | null;
	readonly messages: ScopedStore<Loose<APIMessage>, Async> | null;
	/** Dispatch handlers by event name. Add or replace entries to change what gets cached. */
	readonly handlers: Record<string, Handler | undefined> = { ...defaultHandlers };
	#owned: { destroy(): void }[] = [];

	constructor(options: CacheOptions<Async> = {}) {
		const store = <K extends keyof Resources>(key: K, scoped: boolean): CacheStores<Async>[K] | null => {
			const option = options[key] ?? DEFAULTS[key];
			if (option === false) return null;
			if (typeof option === 'object' && isStore(option)) return option as CacheStores<Async>[K];
			const memory = (option === true ? (MEMORY_DEFAULTS[key] ?? {}) : option) as MemoryStoreOptions<
				Resources[K]
			>;
			const created = scoped ? new MemoryScopedStore(memory) : new MemoryStore(memory);
			this.#owned.push(created);
			return created as unknown as CacheStores<Async>[K];
		};

		this.guilds = store('guilds', false);
		this.users = store('users', false);
		this.channels = store('channels', true);
		this.roles = store('roles', true);
		this.members = store('members', true);
		this.emojis = store('emojis', true);
		this.stickers = store('stickers', true);
		this.voiceStates = store('voiceStates', true);
		this.presences = store('presences', true);
		this.stageInstances = store('stageInstances', true);
		this.scheduledEvents = store('scheduledEvents', true);
		this.soundboardSounds = store('soundboardSounds', true);
		this.messages = store('messages', true);

		const unused: [unknown, string[]][] = [
			[this.members ?? this.users, ['GUILD_MEMBER_ADD', 'GUILD_MEMBER_UPDATE', 'GUILD_MEMBERS_CHUNK']],
			[this.members, ['GUILD_MEMBER_REMOVE']],
			[this.users, ['USER_UPDATE']],
			[
				this.channels,
				[
					'CHANNEL_CREATE',
					'CHANNEL_UPDATE',
					'CHANNEL_DELETE',
					'CHANNEL_PINS_UPDATE',
					'THREAD_CREATE',
					'THREAD_UPDATE',
					'THREAD_DELETE',
					'THREAD_LIST_SYNC',
				],
			],
			[this.messages, ['MESSAGE_CREATE', 'MESSAGE_UPDATE', 'MESSAGE_DELETE', 'MESSAGE_DELETE_BULK']],
			[this.presences, ['PRESENCE_UPDATE']],
			[this.voiceStates, ['VOICE_STATE_UPDATE']],
			[this.stageInstances, ['STAGE_INSTANCE_CREATE', 'STAGE_INSTANCE_UPDATE', 'STAGE_INSTANCE_DELETE']],
			[
				this.scheduledEvents,
				['GUILD_SCHEDULED_EVENT_CREATE', 'GUILD_SCHEDULED_EVENT_UPDATE', 'GUILD_SCHEDULED_EVENT_DELETE'],
			],
			[this.emojis, ['GUILD_EMOJIS_UPDATE']],
			[this.stickers, ['GUILD_STICKERS_UPDATE']],
			[this.roles, ['GUILD_ROLE_CREATE', 'GUILD_ROLE_UPDATE', 'GUILD_ROLE_DELETE']],
			[
				this.soundboardSounds,
				[
					'GUILD_SOUNDBOARD_SOUND_CREATE',
					'GUILD_SOUNDBOARD_SOUND_UPDATE',
					'GUILD_SOUNDBOARD_SOUND_DELETE',
					'GUILD_SOUNDBOARD_SOUNDS_UPDATE',
					'SOUNDBOARD_SOUNDS',
				],
			],
		];
		for (const [store, events] of unused)
			if (store === null) for (const event of events) this.handlers[event] = undefined;
	}

	/**
	 * Stops the expiry timers of the memory stores this cache created and empties them.
	 */
	destroy(): void {
		for (const store of this.#owned) store.destroy();
	}

	/**
	 * Whether a dispatch changes anything in this cache, handlers for resources that are turned off are removed.
	 */
	wants(event: string): boolean {
		return this.handlers[event] !== undefined;
	}

	/**
	 * Applies a dispatch. Returns the previous value for update and delete events.
	 */
	handle(payload: DispatchLike): unknown {
		const handler = this.handlers[payload.t];
		return handler ? handler(this, payload.d as never) : undefined;
	}
}
