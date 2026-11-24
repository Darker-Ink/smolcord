/**
 * @see https://discord.com/developers/docs/resources/user#user-object-user-flags
 * @see https://docs.discord.food/resources/user#user-flags
 */
export const UserFlags = {
	/** Discord Employee. */
	STAFF: 1 << 0,
	/** Partnered Server Owner. */
	PARTNER: 1 << 1,
	/** HypeSquad Events Member. */
	HYPESQUAD: 1 << 2,
	BUG_HUNTER_LEVEL_1: 1 << 3,
	/** House Bravery Member. */
	HYPESQUAD_ONLINE_HOUSE_1: 1 << 6,
	/** House Brilliance Member. */
	HYPESQUAD_ONLINE_HOUSE_2: 1 << 7,
	/** House Balance Member. */
	HYPESQUAD_ONLINE_HOUSE_3: 1 << 8,
	/** Early Nitro Supporter. */
	PREMIUM_EARLY_SUPPORTER: 1 << 9,
	/** User is a team. */
	TEAM_PSEUDO_USER: 1 << 10,
	BUG_HUNTER_LEVEL_2: 1 << 14,
	VERIFIED_BOT: 1 << 16,
	/** Early Verified Bot Developer. */
	VERIFIED_DEVELOPER: 1 << 17,
	/** Moderator Programs Alumni. */
	CERTIFIED_MODERATOR: 1 << 18,
	/** Bot uses only HTTP interactions and is shown in the online member list. */
	BOT_HTTP_INTERACTIONS: 1 << 19,
	/** Undocumented. User is marked as a spammer and has their messages collapsed in the UI. */
	SPAMMER: 1 << 20,
	/** Undocumented. User is a provisional account used with the social layer integration. */
	PROVISIONAL_ACCOUNT: 1 << 23,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/user#user-object-premium-types
 */
export const PremiumTypes = {
	NONE: 0,
	NITRO_CLASSIC: 1,
	NITRO: 2,
	NITRO_BASIC: 3,
} as const;

export type PremiumType = (typeof PremiumTypes)[keyof typeof PremiumTypes];

/**
 * @see https://discord.com/developers/docs/resources/user#connection-object-visibility-types
 */
export const ConnectionVisibilityTypes = {
	/** Invisible to everyone except the user themselves. */
	NONE: 0,
	/** Visible to everyone. */
	EVERYONE: 1,
} as const;

export type ConnectionVisibilityType = (typeof ConnectionVisibilityTypes)[keyof typeof ConnectionVisibilityTypes];
