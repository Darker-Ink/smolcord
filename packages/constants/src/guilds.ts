/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-default-message-notification-level
 */
export const DefaultMessageNotificationLevels = {
	/** Members will receive notifications for all messages by default. */
	ALL_MESSAGES: 0,
	/** Members will receive notifications only for messages that @mention them by default. */
	ONLY_MENTIONS: 1,
} as const;

export type DefaultMessageNotificationLevel =
	(typeof DefaultMessageNotificationLevels)[keyof typeof DefaultMessageNotificationLevels];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-explicit-content-filter-level
 */
export const ExplicitContentFilterLevels = {
	/** Media content will not be scanned. */
	DISABLED: 0,
	/** Media content sent by members without roles will be scanned. */
	MEMBERS_WITHOUT_ROLES: 1,
	/** Media content sent by all members will be scanned. */
	ALL_MEMBERS: 2,
} as const;

export type ExplicitContentFilterLevel = (typeof ExplicitContentFilterLevels)[keyof typeof ExplicitContentFilterLevels];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-mfa-level
 */
export const MFALevels = {
	/** Guild has no MFA/2FA requirement for moderation actions. */
	NONE: 0,
	/** Guild has a 2FA requirement for moderation actions. */
	ELEVATED: 1,
} as const;

export type MFALevel = (typeof MFALevels)[keyof typeof MFALevels];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-verification-level
 */
export const VerificationLevels = {
	/** Unrestricted. */
	NONE: 0,
	/** Must have verified email on account. */
	LOW: 1,
	/** Must be registered on Discord for longer than 5 minutes. */
	MEDIUM: 2,
	/** Must be a member of the server for longer than 10 minutes. */
	HIGH: 3,
	/** Must have a verified phone number. */
	VERY_HIGH: 4,
} as const;

export type VerificationLevel = (typeof VerificationLevels)[keyof typeof VerificationLevels];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-guild-nsfw-level
 */
export const GuildNSFWLevels = {
	DEFAULT: 0,
	EXPLICIT: 1,
	SAFE: 2,
	AGE_RESTRICTED: 3,
} as const;

export type GuildNSFWLevel = (typeof GuildNSFWLevels)[keyof typeof GuildNSFWLevels];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-premium-tier
 */
export const PremiumTiers = {
	/** Guild has not unlocked any Server Boost perks. */
	NONE: 0,
	TIER_1: 1,
	TIER_2: 2,
	TIER_3: 3,
} as const;

export type PremiumTier = (typeof PremiumTiers)[keyof typeof PremiumTiers];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-object-system-channel-flags
 * @see https://docs.discord.food/resources/guild#system-channel-flags
 */
export const SystemChannelFlags = {
	/** Suppress member join notifications. */
	SUPPRESS_JOIN_NOTIFICATIONS: 1 << 0,
	/** Suppress server boost notifications. */
	SUPPRESS_PREMIUM_SUBSCRIPTIONS: 1 << 1,
	/** Suppress server setup tips. */
	SUPPRESS_GUILD_REMINDER_NOTIFICATIONS: 1 << 2,
	/** Hide member join sticker reply buttons. */
	SUPPRESS_JOIN_NOTIFICATION_REPLIES: 1 << 3,
	/** Suppress role subscription purchase and renewal notifications. */
	SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATIONS: 1 << 4,
	/** Hide role subscription sticker reply buttons. */
	SUPPRESS_ROLE_SUBSCRIPTION_PURCHASE_NOTIFICATION_REPLIES: 1 << 5,
	/** Undocumented. Suppress dead chat channel prompts. */
	SUPPRESS_CHANNEL_PROMPT_DEADCHAT: 1 << 7,
	/** Undocumented. Suppress emoji created notifications. */
	SUPPRESS_UGC_ADDED_NOTIFICATIONS: 1 << 8,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-member-object-guild-member-flags
 */
export const GuildMemberFlags = {
	/** Member has left and rejoined the guild. */
	DID_REJOIN: 1 << 0,
	COMPLETED_ONBOARDING: 1 << 1,
	/** Member is exempt from guild verification requirements. Editable. */
	BYPASSES_VERIFICATION: 1 << 2,
	STARTED_ONBOARDING: 1 << 3,
	/** Member is a guest and can only access the voice channel they were invited to. */
	IS_GUEST: 1 << 4,
	/** Member has started Server Guide new member actions. */
	STARTED_HOME_ACTIONS: 1 << 5,
	/** Member has completed Server Guide new member actions. */
	COMPLETED_HOME_ACTIONS: 1 << 6,
	/** Member's username, display name, or nickname is blocked by AutoMod. */
	AUTOMOD_QUARANTINED_USERNAME: 1 << 7,
	/** Member has dismissed the DM settings upsell. */
	DM_SETTINGS_UPSELL_ACKNOWLEDGED: 1 << 9,
	/** Member's guild tag is blocked by AutoMod. */
	AUTOMOD_QUARANTINED_GUILD_TAG: 1 << 10,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/guild#integration-object-integration-expire-behaviors
 */
export const IntegrationExpireBehaviors = {
	REMOVE_ROLE: 0,
	KICK: 1,
} as const;

export type IntegrationExpireBehavior = (typeof IntegrationExpireBehaviors)[keyof typeof IntegrationExpireBehaviors];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-onboarding-object-onboarding-mode
 */
export const OnboardingModes = {
	/** Counts only Default Channels towards constraints. */
	ONBOARDING_DEFAULT: 0,
	/** Counts Default Channels and Questions towards constraints. */
	ONBOARDING_ADVANCED: 1,
} as const;

export type OnboardingMode = (typeof OnboardingModes)[keyof typeof OnboardingModes];

/**
 * @see https://discord.com/developers/docs/resources/guild#guild-onboarding-object-prompt-types
 */
export const OnboardingPromptTypes = {
	MULTIPLE_CHOICE: 0,
	DROPDOWN: 1,
} as const;

export type OnboardingPromptType = (typeof OnboardingPromptTypes)[keyof typeof OnboardingPromptTypes];

/**
 * @see https://discord.com/developers/docs/resources/guild#get-guild-widget-image-widget-style-options
 */
export const GuildWidgetStyles = {
	/** Shield style widget with Discord icon and guild members online count. */
	SHIELD: 'shield',
	/** Large image with guild icon, name and online count. "POWERED BY DISCORD" as the footer. */
	BANNER_1: 'banner1',
	/** Smaller widget style with guild icon, name and online count. Split on the right with Discord logo. */
	BANNER_2: 'banner2',
	/** Large image with guild icon, name and online count. Discord logo and "Chat Now" in the footer. */
	BANNER_3: 'banner3',
	/** Large Discord logo at the top. Guild icon, name and online count in the middle and a "JOIN MY SERVER" button. */
	BANNER_4: 'banner4',
} as const;

export type GuildWidgetStyle = (typeof GuildWidgetStyles)[keyof typeof GuildWidgetStyles];
