/**
 * @see https://discord.com/developers/docs/resources/channel#channel-object-channel-types
 */
export const ChannelTypes = {
	GUILD_TEXT: 0,
	DM: 1,
	GUILD_VOICE: 2,
	GROUP_DM: 3,
	/** Contains up to 50 channels. */
	GUILD_CATEGORY: 4,
	/** A channel that users can follow and crosspost into their own server (formerly news channels). */
	GUILD_ANNOUNCEMENT: 5,
	/** A temporary sub-channel within a `GUILD_ANNOUNCEMENT` channel. */
	ANNOUNCEMENT_THREAD: 10,
	/** A temporary sub-channel within a `GUILD_TEXT` or `GUILD_FORUM` channel. */
	PUBLIC_THREAD: 11,
	/** A temporary sub-channel within a `GUILD_TEXT` channel, only viewable by those invited and those with `MANAGE_THREADS`. */
	PRIVATE_THREAD: 12,
	/** A voice channel for hosting events with an audience. */
	GUILD_STAGE_VOICE: 13,
	/** The channel in a hub containing the listed servers. */
	GUILD_DIRECTORY: 14,
	/** Channel that can only contain threads. */
	GUILD_FORUM: 15,
	/** Channel that can only contain threads, similar to `GUILD_FORUM` channels. */
	GUILD_MEDIA: 16,
} as const;

export type ChannelType = (typeof ChannelTypes)[keyof typeof ChannelTypes];

/**
 * @see https://discord.com/developers/docs/resources/channel#channel-object-channel-flags
 * @see https://docs.discord.food/resources/channel#channel-flags
 */
export const ChannelFlags = {
	/** Undocumented. Guild channel is hidden from the guild's feed. */
	GUILD_FEED_REMOVED: 1 << 0,
	/** This thread is pinned to the top of its parent `GUILD_FORUM` or `GUILD_MEDIA` channel. */
	PINNED: 1 << 1,
	/** Undocumented. Guild channel has been removed from the guild's active channels. */
	ACTIVE_CHANNELS_REMOVED: 1 << 2,
	/** A tag is required to be specified when creating a thread in a `GUILD_FORUM` or `GUILD_MEDIA` channel. */
	REQUIRE_TAG: 1 << 4,
	/** Undocumented. Guild channel is used as a read-only resource for onboarding and is not shown in the channel list. */
	IS_GUILD_RESOURCE_CHANNEL: 1 << 7,
	/** Undocumented. Guild channel is scheduled for deletion and is not shown in the UI. */
	IS_SCHEDULED_FOR_DELETION: 1 << 9,
	/** Undocumented. Guild channel has summaries disabled. */
	SUMMARIES_DISABLED: 1 << 11,
	/** Undocumented. Role subscription tier for this guild channel has not been published yet. */
	IS_ROLE_SUBSCRIPTION_TEMPLATE_PREVIEW_CHANNEL: 1 << 13,
	/** Hides the embedded media download options. Available only for media channels. */
	HIDE_MEDIA_DOWNLOAD_OPTIONS: 1 << 15,
	/** This channel's metadata has been obfuscated because the current user cannot view it. Only set over the Gateway. */
	CHANNEL_OBFUSCATED: 1 << 17,
	/** Undocumented. Forum channel is the guild's moderator queue. */
	IS_MODERATOR_REPORT_CHANNEL: 1 << 19,
	/** Users must opt in to view this channel's contents. */
	IS_SPOILER_CHANNEL: 1 << 21,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/channel#overwrite-object-overwrite-structure
 */
export const OverwriteTypes = {
	ROLE: 0,
	MEMBER: 1,
} as const;

export type OverwriteType = (typeof OverwriteTypes)[keyof typeof OverwriteTypes];

/**
 * @see https://discord.com/developers/docs/resources/channel#channel-object-video-quality-modes
 */
export const VideoQualityModes = {
	/** Discord chooses the quality for optimal performance. */
	AUTO: 1,
	/** 720p. */
	FULL: 2,
} as const;

export type VideoQualityMode = (typeof VideoQualityModes)[keyof typeof VideoQualityModes];

/**
 * @see https://discord.com/developers/docs/resources/channel#channel-object-sort-order-types
 */
export const SortOrderTypes = {
	/** Sort forum posts by activity. */
	LATEST_ACTIVITY: 0,
	/** Sort forum posts by creation time (from most recent to oldest). */
	CREATION_DATE: 1,
} as const;

export type SortOrderType = (typeof SortOrderTypes)[keyof typeof SortOrderTypes];

/**
 * @see https://discord.com/developers/docs/resources/channel#channel-object-forum-layout-types
 */
export const ForumLayoutTypes = {
	/** No default has been set for forum channel. */
	NOT_SET: 0,
	/** Display posts as a list. */
	LIST_VIEW: 1,
	/** Display posts as a collection of tiles. */
	GALLERY_VIEW: 2,
} as const;

export type ForumLayoutType = (typeof ForumLayoutTypes)[keyof typeof ForumLayoutTypes];

/**
 * Undocumented by Discord.
 *
 * @see https://docs.discord.food/resources/channel#thread-member-flags
 */
export const ThreadMemberFlags = {
	/** User has interacted with the thread. */
	HAS_INTERACTED: 1 << 0,
	/** User receives notifications for all messages. */
	ALL_MESSAGES: 1 << 1,
	/** User receives notifications only for messages that @mention them. */
	ONLY_MENTIONS: 1 << 2,
	/** User does not receive any notifications. */
	NO_MESSAGES: 1 << 3,
} as const;

/**
 * @see https://discord.com/developers/docs/events/gateway-events#voice-channel-effect-send-animation-types
 */
export const VoiceChannelEffectAnimationTypes = {
	/** A fun animation, sent by a Nitro subscriber. */
	PREMIUM: 0,
	/** The standard animation. */
	BASIC: 1,
} as const;

export type VoiceChannelEffectAnimationType =
	(typeof VoiceChannelEffectAnimationTypes)[keyof typeof VoiceChannelEffectAnimationTypes];
