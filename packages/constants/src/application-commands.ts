/**
 * @see https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-types
 */
export const ApplicationCommandTypes = {
	/** Slash commands; a text-based command that shows up when a user types `/`. */
	CHAT_INPUT: 1,
	/** A UI-based command that shows up when you right click or tap on a user. */
	USER: 2,
	/** A UI-based command that shows up when you right click or tap on a message. */
	MESSAGE: 3,
	/** A UI-based command that represents the primary way to invoke an app's Activity. */
	PRIMARY_ENTRY_POINT: 4,
} as const;

export type ApplicationCommandType = (typeof ApplicationCommandTypes)[keyof typeof ApplicationCommandTypes];

/**
 * @see https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-option-type
 */
export const ApplicationCommandOptionTypes = {
	SUB_COMMAND: 1,
	SUB_COMMAND_GROUP: 2,
	STRING: 3,
	/** Any integer between -2^53+1 and 2^53-1. */
	INTEGER: 4,
	BOOLEAN: 5,
	USER: 6,
	/** Includes all channel types + categories. */
	CHANNEL: 7,
	ROLE: 8,
	/** Includes users and roles. */
	MENTIONABLE: 9,
	/** Any double between -2^53 and 2^53. */
	NUMBER: 10,
	ATTACHMENT: 11,
} as const;

export type ApplicationCommandOptionType =
	(typeof ApplicationCommandOptionTypes)[keyof typeof ApplicationCommandOptionTypes];

/**
 * @see https://discord.com/developers/docs/interactions/application-commands#application-command-object-entry-point-command-handler-types
 */
export const EntryPointCommandHandlerTypes = {
	/** The app handles the interaction using an interaction token. */
	APP_HANDLER: 1,
	/** Discord handles the interaction by launching an Activity and sending a follow-up message without coordinating with the app. */
	DISCORD_LAUNCH_ACTIVITY: 2,
} as const;

export type EntryPointCommandHandlerType =
	(typeof EntryPointCommandHandlerTypes)[keyof typeof EntryPointCommandHandlerTypes];

/**
 * @see https://discord.com/developers/docs/interactions/application-commands#application-command-permissions-object-application-command-permission-type
 */
export const ApplicationCommandPermissionTypes = {
	ROLE: 1,
	USER: 2,
	CHANNEL: 3,
} as const;

export type ApplicationCommandPermissionType =
	(typeof ApplicationCommandPermissionTypes)[keyof typeof ApplicationCommandPermissionTypes];
