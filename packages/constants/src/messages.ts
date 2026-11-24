/**
 * @see https://discord.com/developers/docs/resources/message#message-object-message-types
 * @see https://docs.discord.food/resources/message#message-type
 */
export const MessageTypes = {
	DEFAULT: 0,
	RECIPIENT_ADD: 1,
	RECIPIENT_REMOVE: 2,
	CALL: 3,
	CHANNEL_NAME_CHANGE: 4,
	CHANNEL_ICON_CHANGE: 5,
	CHANNEL_PINNED_MESSAGE: 6,
	USER_JOIN: 7,
	GUILD_BOOST: 8,
	GUILD_BOOST_TIER_1: 9,
	GUILD_BOOST_TIER_2: 10,
	GUILD_BOOST_TIER_3: 11,
	CHANNEL_FOLLOW_ADD: 12,
	GUILD_DISCOVERY_DISQUALIFIED: 14,
	GUILD_DISCOVERY_REQUALIFIED: 15,
	GUILD_DISCOVERY_GRACE_PERIOD_INITIAL_WARNING: 16,
	GUILD_DISCOVERY_GRACE_PERIOD_FINAL_WARNING: 17,
	THREAD_CREATED: 18,
	REPLY: 19,
	CHAT_INPUT_COMMAND: 20,
	THREAD_STARTER_MESSAGE: 21,
	GUILD_INVITE_REMINDER: 22,
	CONTEXT_MENU_COMMAND: 23,
	AUTO_MODERATION_ACTION: 24,
	ROLE_SUBSCRIPTION_PURCHASE: 25,
	INTERACTION_PREMIUM_UPSELL: 26,
	STAGE_START: 27,
	STAGE_END: 28,
	STAGE_SPEAKER: 29,
	/** Undocumented. A user raised their hand in a stage channel. */
	STAGE_RAISE_HAND: 30,
	STAGE_TOPIC: 31,
	GUILD_APPLICATION_PREMIUM_SUBSCRIPTION: 32,
	GUILD_INCIDENT_ALERT_MODE_ENABLED: 36,
	GUILD_INCIDENT_ALERT_MODE_DISABLED: 37,
	GUILD_INCIDENT_REPORT_RAID: 38,
	GUILD_INCIDENT_REPORT_FALSE_ALARM: 39,
	/** Undocumented. Sent when no one sends a message in the current channel for 1 hour. */
	GUILD_DEADCHAT_REVIVE_PROMPT: 40,
	/** Undocumented. */
	GUILD_GAMING_STATS_PROMPT: 42,
	PURCHASE_NOTIFICATION: 44,
	POLL_RESULT: 46,
	/** Undocumented. A voice channel was linked to a lobby. */
	CHANNEL_LINKED_TO_LOBBY: 49,
	/** Undocumented. A user upgraded to HD streaming. */
	HD_STREAMING_UPGRADED: 55,
	/** Undocumented. A moderation report was resolved by deleting the offending message. */
	REPORT_TO_MOD_DELETED_MESSAGE: 58,
	/** Undocumented. A moderation report was resolved by timing out the offending user. */
	REPORT_TO_MOD_TIMEOUT_USER: 59,
	/** Undocumented. A moderation report was resolved by kicking the offending user. */
	REPORT_TO_MOD_KICK_USER: 60,
	/** Undocumented. A moderation report was resolved by banning the offending user. */
	REPORT_TO_MOD_BAN_USER: 61,
	/** Undocumented. A moderation report was resolved. */
	REPORT_TO_MOD_CLOSED_REPORT: 62,
	/** Undocumented. A user started a voice channel in a small guild. */
	VOICE_SESSION: 65,
} as const;

export type MessageType = (typeof MessageTypes)[keyof typeof MessageTypes];

/**
 * @see https://discord.com/developers/docs/resources/message#message-object-message-flags
 * @see https://docs.discord.food/resources/message#message-flags
 */
export const MessageFlags = {
	/** This message has been published to subscribed channels (via Channel Following). */
	CROSSPOSTED: 1 << 0,
	/** This message originated from a message in another channel (via Channel Following). */
	IS_CROSSPOST: 1 << 1,
	/** Do not include any embeds when serializing this message. */
	SUPPRESS_EMBEDS: 1 << 2,
	/** The source message for this crosspost has been deleted (via Channel Following). */
	SOURCE_MESSAGE_DELETED: 1 << 3,
	/** This message came from the urgent message system. */
	URGENT: 1 << 4,
	/** This message has an associated thread, with the same id as the message. */
	HAS_THREAD: 1 << 5,
	/** This message is only visible to the user who invoked the Interaction. */
	EPHEMERAL: 1 << 6,
	/** This message is an Interaction Response and the bot is "thinking". */
	LOADING: 1 << 7,
	/** This message failed to mention some roles and add their members to the thread. */
	FAILED_TO_MENTION_SOME_ROLES_IN_THREAD: 1 << 8,
	/** Undocumented. Message contains a link that impersonates Discord. */
	SHOULD_SHOW_LINK_NOT_DISCORD_WARNING: 1 << 10,
	/** This message will not trigger push and desktop notifications. */
	SUPPRESS_NOTIFICATIONS: 1 << 12,
	IS_VOICE_MESSAGE: 1 << 13,
	/** This message has a snapshot (via Message Forwarding). */
	HAS_SNAPSHOT: 1 << 14,
	/** Allows you to create fully component-driven messages. */
	IS_COMPONENTS_V2: 1 << 15,
	/** Undocumented. Message was triggered by the social layer integration. */
	SENT_BY_SOCIAL_LAYER_INTEGRATION: 1 << 16,
	/** Undocumented. Message is hidden because the author is suspended. */
	HIDDEN_SUSPENDED_USER: 1 << 17,
	/** Undocumented. Marks guild boosted message as the first person to boost the guild. */
	IS_FIRST_BOOSTER: 1 << 18,
	/** Undocumented. Message is marked as official for the verified guild. */
	IS_GUILD_OFFICIAL: 1 << 19,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/message#message-object-message-activity-types
 */
export const MessageActivityTypes = {
	JOIN: 1,
	SPECTATE: 2,
	LISTEN: 3,
	JOIN_REQUEST: 5,
	STREAM_REQUEST: 6,
} as const;

export type MessageActivityType = (typeof MessageActivityTypes)[keyof typeof MessageActivityTypes];

/**
 * @see https://discord.com/developers/docs/resources/message#message-reference-types
 */
export const MessageReferenceTypes = {
	/** A standard reference used by replies. */
	DEFAULT: 0,
	/** Reference used to point to a message at a point in time. */
	FORWARD: 1,
} as const;

export type MessageReferenceType = (typeof MessageReferenceTypes)[keyof typeof MessageReferenceTypes];

/**
 * @see https://discord.com/developers/docs/resources/message#get-reactions-reaction-types
 */
export const ReactionTypes = {
	NORMAL: 0,
	/** Super reaction. */
	BURST: 1,
} as const;

export type ReactionType = (typeof ReactionTypes)[keyof typeof ReactionTypes];

/**
 * @see https://discord.com/developers/docs/resources/message#embed-object-embed-types
 * @see https://docs.discord.food/resources/message#embed-type
 */
export const EmbedTypes = {
	/** Generic embed rendered from embed attributes. */
	RICH: 'rich',
	IMAGE: 'image',
	VIDEO: 'video',
	/** Animated gif image embed rendered as a video embed. */
	GIFV: 'gifv',
	ARTICLE: 'article',
	LINK: 'link',
	POLL_RESULT: 'poll_result',
	/** Link preview built from Discord components. */
	COMPONENTS: 'components',
	/** Undocumented. AutoMod alert. */
	AUTO_MODERATION_MESSAGE: 'auto_moderation_message',
	/** Undocumented. AutoMod incident notification. */
	AUTO_MODERATION_NOTIFICATION: 'auto_moderation_notification',
} as const;

export type EmbedType = (typeof EmbedTypes)[keyof typeof EmbedTypes];

/**
 * @see https://discord.com/developers/docs/resources/message#embed-object-embed-flags
 */
export const EmbedFlags = {
	/** This embed's media was flagged as explicit by Discord's content scanning. */
	CONTAINS_EXPLICIT_CONTENT: 1 << 4,
	/** This embed is a fallback for a reply to an activity card. */
	IS_CONTENT_INVENTORY_ENTRY: 1 << 5,
	/** This embed's media was flagged as gore by Discord's content scanning. */
	CONTAINS_GORE_CONTENT: 1 << 6,
	/** This embed's media was flagged as self-harm by Discord's content scanning. */
	CONTAINS_SELF_HARM_CONTENT: 1 << 7,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/message#embed-object-embed-media-flags
 */
export const EmbedMediaFlags = {
	IS_ANIMATED: 1 << 5,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/message#attachment-object-attachment-flags
 */
export const AttachmentFlags = {
	/** This attachment is a Clip from a stream. */
	IS_CLIP: 1 << 0,
	/** This attachment is the thumbnail of a thread in a media channel, displayed in the grid but not on the message. */
	IS_THUMBNAIL: 1 << 1,
	/** This attachment has been edited using the remix feature on mobile (deprecated). */
	IS_REMIX: 1 << 2,
	/** This attachment was marked as a spoiler and is blurred until clicked. */
	IS_SPOILER: 1 << 3,
	/** This attachment was flagged as explicit by Discord's content scanning. */
	CONTAINS_EXPLICIT_CONTENT: 1 << 4,
	IS_ANIMATED: 1 << 5,
	/** This attachment was flagged as gore by Discord's content scanning. */
	CONTAINS_GORE_CONTENT: 1 << 6,
	/** This attachment was flagged as self-harm by Discord's content scanning. */
	CONTAINS_SELF_HARM_CONTENT: 1 << 7,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/message#allowed-mentions-object-allowed-mention-types
 */
export const AllowedMentionTypes = {
	ROLES: 'roles',
	USERS: 'users',
	/** Controls @everyone and @here mentions. */
	EVERYONE: 'everyone',
} as const;

export type AllowedMentionType = (typeof AllowedMentionTypes)[keyof typeof AllowedMentionTypes];

/**
 * @see https://discord.com/developers/docs/resources/poll#layout-type
 */
export const PollLayoutTypes = {
	DEFAULT: 1,
} as const;

export type PollLayoutType = (typeof PollLayoutTypes)[keyof typeof PollLayoutTypes];
