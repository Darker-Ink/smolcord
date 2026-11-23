/**
 * Undocumented by Discord. Bots can send these when identifying, though most only affect user accounts.
 *
 * @see https://docs.discord.food/gateway/using-gateway#gateway-capabilities
 */
export const GatewayCapabilities = {
	/** Removes the `notes` field from the Ready event. */
	LAZY_USER_NOTES: 1 << 0,
	/** Prevents member/presence syncing and Presence Update events for implicit relationships. */
	NO_AFFINE_USER_IDS: 1 << 1,
	/** Changes `read_state` in the Ready event to a versioned object. */
	VERSIONED_READ_STATES: 1 << 2,
	/** Changes `user_guild_settings` in the Ready event to a versioned object. */
	VERSIONED_USER_GUILD_SETTINGS: 1 << 3,
	/** Moves all user objects in the Ready event into `users`, replacing them with `user_id` or `recipient_id`. */
	DEDUPE_USER_OBJECTS: 1 << 4,
	/** Splits the Ready event into Ready and Ready Supplemental. Requires `DEDUPE_USER_OBJECTS`. */
	PRIORITIZED_READY_PAYLOAD: 1 << 5,
	/** Changes `populations` of guild experiments in the Ready event to an array. */
	MULTIPLE_GUILD_EXPERIMENT_POPULATIONS: 1 << 6,
	/** Includes read states tied to non-channel resources in the Ready event. */
	NON_CHANNEL_READ_STATES: 1 << 7,
	/** Allows receiving a new auth token in the `auth_token` field of the Ready event. */
	AUTH_TOKEN_REFRESH: 1 << 8,
	/** Replaces `user_settings` with `user_settings_proto`. */
	USER_SETTINGS_PROTO: 1 << 9,
	/** Enables client state caching v2. */
	CLIENT_STATE_V2: 1 << 10,
	/** Sends Passive Update V1 events for guilds the client is not subscribed to. */
	PASSIVE_GUILD_UPDATE: 1 << 11,
	/** Connects to all pre-existing calls upon connecting. */
	AUTO_CALL_CONNECT: 1 << 12,
	/** Debounces message reaction events. */
	DEBOUNCE_MESSAGE_REACTIONS: 1 << 13,
	/** Sends Passive Update V2 events instead. Supersedes `PASSIVE_GUILD_UPDATE`. */
	PASSIVE_GUILD_UPDATE_V2: 1 << 14,
	/** Obfuscates any channels the user doesn't have `VIEW_CHANNEL` permission for. */
	CHANNEL_OBFUSCATION: 1 << 15,
	/** Adds a `lobbies` field to the Ready event. */
	AUTO_LOBBY_CONNECT: 1 << 16,
} as const;
