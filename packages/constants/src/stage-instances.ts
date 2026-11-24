/**
 * @see https://discord.com/developers/docs/resources/stage-instance#stage-instance-object-privacy-level
 */
export const StageInstancePrivacyLevels = {
	/** The Stage instance is visible to only guild members. */
	GUILD_ONLY: 2,
} as const;

export type StageInstancePrivacyLevel = (typeof StageInstancePrivacyLevels)[keyof typeof StageInstancePrivacyLevels];
