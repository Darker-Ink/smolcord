/**
 * @see https://discord.com/developers/docs/topics/opcodes-and-status-codes#voice-voice-close-event-codes
 */
export const VoiceCloseCodes = {
	/** You sent an invalid opcode. */
	UNKNOWN_OPCODE: 4001,
	/** You sent an invalid payload in your identifying to the Gateway. */
	FAILED_TO_DECODE_PAYLOAD: 4002,
	/** You sent a payload before identifying with the Gateway. */
	NOT_AUTHENTICATED: 4003,
	/** The token you sent in your identify payload is incorrect. */
	AUTHENTICATION_FAILED: 4004,
	/** You sent more than one identify payload. */
	ALREADY_AUTHENTICATED: 4005,
	/** Your session is no longer valid. Start a new session. */
	SESSION_NO_LONGER_VALID: 4006,
	/** Your session has timed out. */
	SESSION_TIMEOUT: 4009,
	/** We can't find the server you're trying to connect to. */
	SERVER_NOT_FOUND: 4011,
	/** We didn't recognize the protocol you sent. */
	UNKNOWN_PROTOCOL: 4012,
	/** Disconnect individual client (you were kicked, the main gateway session was dropped, etc.). Should not reconnect. */
	DISCONNECTED: 4014,
	/** The server crashed. Try resuming. */
	VOICE_SERVER_CRASHED: 4015,
	/** We didn't recognize your encryption. */
	UNKNOWN_ENCRYPTION_MODE: 4016,
	/** This channel requires a client supporting E2EE via the DAVE Protocol. */
	E2EE_REQUIRED: 4017,
	/** You sent a malformed request. */
	BAD_REQUEST: 4020,
	/** Disconnect due to rate limit exceeded. Should not reconnect. */
	RATE_LIMITED: 4021,
	/** Disconnect all clients due to call terminated (channel deleted, voice server changed, etc.). Should not reconnect. */
	CALL_TERMINATED: 4022,
} as const;

export type VoiceCloseCode = (typeof VoiceCloseCodes)[keyof typeof VoiceCloseCodes];
