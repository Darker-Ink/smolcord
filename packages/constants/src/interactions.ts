/**
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-type
 */
export const InteractionTypes = {
	PING: 1,
	APPLICATION_COMMAND: 2,
	MESSAGE_COMPONENT: 3,
	APPLICATION_COMMAND_AUTOCOMPLETE: 4,
	MODAL_SUBMIT: 5,
} as const;

export type InteractionType = (typeof InteractionTypes)[keyof typeof InteractionTypes];

/**
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-context-types
 */
export const InteractionContextTypes = {
	/** Interaction can be used within servers. */
	GUILD: 0,
	/** Interaction can be used within DMs with the app's bot user. */
	BOT_DM: 1,
	/** Interaction can be used within Group DMs and DMs other than the app's bot user. */
	PRIVATE_CHANNEL: 2,
} as const;

export type InteractionContextType = (typeof InteractionContextTypes)[keyof typeof InteractionContextTypes];

/**
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-interaction-callback-type
 */
export const InteractionCallbackTypes = {
	/** ACK a `PING`. */
	PONG: 1,
	/** Respond to an interaction with a message. */
	CHANNEL_MESSAGE_WITH_SOURCE: 4,
	/** ACK an interaction and edit a response later, the user sees a loading state. */
	DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE: 5,
	/** For components, ACK an interaction and edit the original message later; the user does not see a loading state. */
	DEFERRED_UPDATE_MESSAGE: 6,
	/** For components, edit the message the component was attached to. */
	UPDATE_MESSAGE: 7,
	/** Respond to an autocomplete interaction with suggested choices. */
	APPLICATION_COMMAND_AUTOCOMPLETE_RESULT: 8,
	/** Respond to an interaction with a popup modal. */
	MODAL: 9,
	/** Launch the Activity associated with the app. */
	LAUNCH_ACTIVITY: 12,
} as const;

export type InteractionCallbackType = (typeof InteractionCallbackTypes)[keyof typeof InteractionCallbackTypes];
