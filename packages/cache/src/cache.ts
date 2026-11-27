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
import type { MemoryScopedStoreOptions } from './stores/memory.ts';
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
	stageInstances: true,
	scheduledEvents: true,
	soundboardSounds: true,
	messages: false,
};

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
		this.stageInstances = store('stageInstances', scoped);
		this.scheduledEvents = store('scheduledEvents', scoped);
		this.soundboardSounds = store('soundboardSounds', scoped);
		this.messages = store(
			'messages',
			() =>
				new MemoryScopedStore(options.messageStore ?? { limit: 100 }) as unknown as ScopedStore<
					APIMessage,
					Async
				>,
		);

		const unused: [unknown, string[]][] = [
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
