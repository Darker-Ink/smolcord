/**
 * @see https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-trigger-types
 * @see https://docs.discord.food/resources/auto-moderation#automod-trigger-type
 */
export const AutoModerationTriggerTypes = {
	/** Check if content contains words from a user defined list of keywords. Max 6 per guild. */
	KEYWORD: 1,
	/** Check if content represents generic spam. */
	SPAM: 3,
	/** Check if content contains words from internal pre-defined wordsets. */
	KEYWORD_PRESET: 4,
	/** Check if content contains more unique mentions than allowed. */
	MENTION_SPAM: 5,
	/** Check if member profile contains words from a user defined list of keywords. */
	MEMBER_PROFILE: 6,
	/** Undocumented. When a user violates the guild rules. */
	GUILD_POLICY: 7,
} as const;

export type AutoModerationTriggerType = (typeof AutoModerationTriggerTypes)[keyof typeof AutoModerationTriggerTypes];

/**
 * @see https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-keyword-preset-types
 */
export const AutoModerationKeywordPresetTypes = {
	/** Words that may be considered forms of swearing or cursing. */
	PROFANITY: 1,
	/** Words that refer to sexually explicit behavior or activity. */
	SEXUAL_CONTENT: 2,
	/** Personal insults or words that may be considered hate speech. */
	SLURS: 3,
} as const;

export type AutoModerationKeywordPresetType =
	(typeof AutoModerationKeywordPresetTypes)[keyof typeof AutoModerationKeywordPresetTypes];

/**
 * @see https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-event-types
 */
export const AutoModerationEventTypes = {
	/** When a member sends or edits a message in the guild. */
	MESSAGE_SEND: 1,
	/** When a member edits their profile. */
	MEMBER_UPDATE: 2,
} as const;

export type AutoModerationEventType = (typeof AutoModerationEventTypes)[keyof typeof AutoModerationEventTypes];

/**
 * @see https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-action-object-action-types
 */
export const AutoModerationActionTypes = {
	/** Blocks a member's message and prevents it from being posted. */
	BLOCK_MESSAGE: 1,
	/** Logs user content to a specified channel. */
	SEND_ALERT_MESSAGE: 2,
	/** Timeout user for a specified duration. */
	TIMEOUT: 3,
	/** Prevents a member from using text, voice, or other interactions. */
	BLOCK_MEMBER_INTERACTION: 4,
} as const;

export type AutoModerationActionType = (typeof AutoModerationActionTypes)[keyof typeof AutoModerationActionTypes];
