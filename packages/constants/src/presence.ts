/**
 * @see https://discord.com/developers/docs/events/gateway-events#update-presence-status-types
 */
export const StatusTypes = {
	ONLINE: 'online',
	DO_NOT_DISTURB: 'dnd',
	/** AFK. */
	IDLE: 'idle',
	/** Invisible and shown as offline. */
	INVISIBLE: 'invisible',
	OFFLINE: 'offline',
} as const;

export type StatusType = (typeof StatusTypes)[keyof typeof StatusTypes];

/**
 * @see https://discord.com/developers/docs/events/gateway-events#activity-object-activity-types
 * @see https://docs.discord.food/resources/presence#activity-type
 */
export const ActivityTypes = {
	/** Playing `{name}`. */
	PLAYING: 0,
	/** Streaming `{details}`. */
	STREAMING: 1,
	/** Listening to `{name}`. */
	LISTENING: 2,
	/** Watching `{name}`. */
	WATCHING: 3,
	/** `{emoji}` `{state}`. */
	CUSTOM: 4,
	/** Competing in `{name}`. */
	COMPETING: 5,
	/** Undocumented. `{state}` or `{emoji}` `{details}`. */
	HANG: 6,
} as const;

export type ActivityType = (typeof ActivityTypes)[keyof typeof ActivityTypes];

/**
 * @see https://discord.com/developers/docs/events/gateway-events#activity-object-status-display-types
 */
export const StatusDisplayTypes = {
	NAME: 0,
	STATE: 1,
	DETAILS: 2,
} as const;

export type StatusDisplayType = (typeof StatusDisplayTypes)[keyof typeof StatusDisplayTypes];

/**
 * @see https://discord.com/developers/docs/events/gateway-events#activity-object-activity-flags
 * @see https://docs.discord.food/resources/presence#activity-flags
 */
export const ActivityFlags = {
	INSTANCE: 1 << 0,
	JOIN: 1 << 1,
	SPECTATE: 1 << 2,
	JOIN_REQUEST: 1 << 3,
	SYNC: 1 << 4,
	PLAY: 1 << 5,
	PARTY_PRIVACY_FRIENDS: 1 << 6,
	PARTY_PRIVACY_VOICE_CHANNEL: 1 << 7,
	EMBEDDED: 1 << 8,
	/** Undocumented. Embedded activity is launched without a context. */
	CONTEXTLESS: 1 << 9,
} as const;
