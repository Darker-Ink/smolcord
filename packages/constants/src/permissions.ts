/**
 * @see https://discord.com/developers/docs/topics/permissions#permissions-bitwise-permission-flags
 * @see https://docs.discord.food/topics/permissions#bitwise-permission-flags
 */
export const Permissions = {
	CREATE_INSTANT_INVITE: 1n << 0n,
	KICK_MEMBERS: 1n << 1n,
	BAN_MEMBERS: 1n << 2n,
	/** Allows all permissions and bypasses channel permission overwrites. */
	ADMINISTRATOR: 1n << 3n,
	MANAGE_CHANNELS: 1n << 4n,
	MANAGE_GUILD: 1n << 5n,
	/** Does not apply to reacting with an existing reaction on a message. */
	ADD_REACTIONS: 1n << 6n,
	VIEW_AUDIT_LOG: 1n << 7n,
	PRIORITY_SPEAKER: 1n << 8n,
	/** Allows the user to go live. */
	STREAM: 1n << 9n,
	/** Includes reading messages in text channels and joining voice channels. */
	VIEW_CHANNEL: 1n << 10n,
	/** Also allows creating threads in a forum, but not sending messages in threads. */
	SEND_MESSAGES: 1n << 11n,
	SEND_TTS_MESSAGES: 1n << 12n,
	/** Allows for deletion of other users messages. */
	MANAGE_MESSAGES: 1n << 13n,
	/** Links sent by users with this permission will be auto-embedded. */
	EMBED_LINKS: 1n << 14n,
	ATTACH_FILES: 1n << 15n,
	READ_MESSAGE_HISTORY: 1n << 16n,
	/** Allows using `@everyone` and `@here`. */
	MENTION_EVERYONE: 1n << 17n,
	USE_EXTERNAL_EMOJIS: 1n << 18n,
	VIEW_GUILD_INSIGHTS: 1n << 19n,
	CONNECT: 1n << 20n,
	SPEAK: 1n << 21n,
	MUTE_MEMBERS: 1n << 22n,
	DEAFEN_MEMBERS: 1n << 23n,
	MOVE_MEMBERS: 1n << 24n,
	/** Allows for using voice-activity-detection in a voice channel. */
	USE_VAD: 1n << 25n,
	CHANGE_NICKNAME: 1n << 26n,
	MANAGE_NICKNAMES: 1n << 27n,
	/** Also shown as "Manage Permissions" on channels. */
	MANAGE_ROLES: 1n << 28n,
	MANAGE_WEBHOOKS: 1n << 29n,
	/** Allows editing and deleting emojis, stickers, and soundboard sounds created by all users. */
	MANAGE_GUILD_EXPRESSIONS: 1n << 30n,
	USE_APPLICATION_COMMANDS: 1n << 31n,
	REQUEST_TO_SPEAK: 1n << 32n,
	/** Allows editing and deleting scheduled events created by all users. */
	MANAGE_EVENTS: 1n << 33n,
	/** Allows deleting and archiving threads, and viewing all private threads. */
	MANAGE_THREADS: 1n << 34n,
	CREATE_PUBLIC_THREADS: 1n << 35n,
	CREATE_PRIVATE_THREADS: 1n << 36n,
	USE_EXTERNAL_STICKERS: 1n << 37n,
	SEND_MESSAGES_IN_THREADS: 1n << 38n,
	USE_EMBEDDED_ACTIVITIES: 1n << 39n,
	/** Allows timing out users. */
	MODERATE_MEMBERS: 1n << 40n,
	/** Allows for viewing role subscription insights. */
	VIEW_CREATOR_MONETIZATION_ANALYTICS: 1n << 41n,
	USE_SOUNDBOARD: 1n << 42n,
	/** Allows creating emojis, stickers, and soundboard sounds, and editing and deleting those created by the current user. */
	CREATE_GUILD_EXPRESSIONS: 1n << 43n,
	/** Allows creating scheduled events, and editing and deleting those created by the current user. */
	CREATE_EVENTS: 1n << 44n,
	USE_EXTERNAL_SOUNDS: 1n << 45n,
	SEND_VOICE_MESSAGES: 1n << 46n,
	SET_VOICE_CHANNEL_STATUS: 1n << 48n,
	SEND_POLLS: 1n << 49n,
	/** Allows user-installed apps to send public responses. */
	USE_EXTERNAL_APPS: 1n << 50n,
	PIN_MESSAGES: 1n << 51n,
	BYPASS_SLOWMODE: 1n << 52n,
	/** Undocumented. Allows members to mark messages as official in verified guilds. */
	MANAGE_OFFICIAL_MESSAGES: 1n << 53n,
} as const;
