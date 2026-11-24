/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-privacy-level
 */
export const GuildScheduledEventPrivacyLevels = {
	/** The scheduled event is only accessible to guild members. */
	GUILD_ONLY: 2,
} as const;

export type GuildScheduledEventPrivacyLevel =
	(typeof GuildScheduledEventPrivacyLevels)[keyof typeof GuildScheduledEventPrivacyLevels];

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-entity-types
 */
export const GuildScheduledEventEntityTypes = {
	STAGE_INSTANCE: 1,
	VOICE: 2,
	EXTERNAL: 3,
} as const;

export type GuildScheduledEventEntityType =
	(typeof GuildScheduledEventEntityTypes)[keyof typeof GuildScheduledEventEntityTypes];

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-status
 */
export const GuildScheduledEventStatuses = {
	SCHEDULED: 1,
	ACTIVE: 2,
	COMPLETED: 3,
	CANCELED: 4,
} as const;

export type GuildScheduledEventStatus = (typeof GuildScheduledEventStatuses)[keyof typeof GuildScheduledEventStatuses];

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-recurrence-rule-object-guild-scheduled-event-recurrence-rule-frequency
 */
export const GuildScheduledEventRecurrenceRuleFrequencies = {
	YEARLY: 0,
	MONTHLY: 1,
	WEEKLY: 2,
	DAILY: 3,
} as const;

export type GuildScheduledEventRecurrenceRuleFrequency =
	(typeof GuildScheduledEventRecurrenceRuleFrequencies)[keyof typeof GuildScheduledEventRecurrenceRuleFrequencies];

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-recurrence-rule-object-guild-scheduled-event-recurrence-rule-weekday
 */
export const GuildScheduledEventRecurrenceRuleWeekdays = {
	MONDAY: 0,
	TUESDAY: 1,
	WEDNESDAY: 2,
	THURSDAY: 3,
	FRIDAY: 4,
	SATURDAY: 5,
	SUNDAY: 6,
} as const;

export type GuildScheduledEventRecurrenceRuleWeekday =
	(typeof GuildScheduledEventRecurrenceRuleWeekdays)[keyof typeof GuildScheduledEventRecurrenceRuleWeekdays];

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-recurrence-rule-object-guild-scheduled-event-recurrence-rule-month
 */
export const GuildScheduledEventRecurrenceRuleMonths = {
	JANUARY: 1,
	FEBRUARY: 2,
	MARCH: 3,
	APRIL: 4,
	MAY: 5,
	JUNE: 6,
	JULY: 7,
	AUGUST: 8,
	SEPTEMBER: 9,
	OCTOBER: 10,
	NOVEMBER: 11,
	DECEMBER: 12,
} as const;

export type GuildScheduledEventRecurrenceRuleMonth =
	(typeof GuildScheduledEventRecurrenceRuleMonths)[keyof typeof GuildScheduledEventRecurrenceRuleMonths];
