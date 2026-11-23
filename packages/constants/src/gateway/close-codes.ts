/**
 * @see https://discord.com/developers/docs/topics/opcodes-and-status-codes#gateway-gateway-close-event-codes
 */
export const GatewayCloseCodes = {
	/** We're not sure what went wrong. Try reconnecting? */
	UNKNOWN_ERROR: 4000,
	/** You sent an invalid opcode or an invalid payload for an opcode. */
	UNKNOWN_OPCODE: 4001,
	/** You sent an invalid payload to Discord. */
	DECODE_ERROR: 4002,
	/** You sent a payload prior to identifying, or this session has been invalidated. */
	NOT_AUTHENTICATED: 4003,
	/** The account token sent with your identify payload is incorrect. Do not reconnect. */
	AUTHENTICATION_FAILED: 4004,
	/** You sent more than one identify payload. */
	ALREADY_AUTHENTICATED: 4005,
	/** The sequence sent when resuming the session was invalid. Reconnect and start a new session. */
	INVALID_SEQ: 4007,
	/** You're sending payloads too quickly. You will be disconnected on receiving this. */
	RATE_LIMITED: 4008,
	/** Your session timed out. Reconnect and start a new one. */
	SESSION_TIMED_OUT: 4009,
	/** You sent an invalid shard when identifying. Do not reconnect. */
	INVALID_SHARD: 4010,
	/** The session would have handled too many guilds, you are required to shard. Do not reconnect. */
	SHARDING_REQUIRED: 4011,
	/** You sent an invalid version for the gateway. Do not reconnect. */
	INVALID_API_VERSION: 4012,
	/** You sent an invalid intent, you may have incorrectly calculated the bitwise value. Do not reconnect. */
	INVALID_INTENTS: 4013,
	/** You sent an intent that you have not enabled or are not approved for. Do not reconnect. */
	DISALLOWED_INTENTS: 4014,
} as const;

export type GatewayCloseCode = (typeof GatewayCloseCodes)[keyof typeof GatewayCloseCodes];
