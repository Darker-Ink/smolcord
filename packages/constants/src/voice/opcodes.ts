/**
 * @see https://discord.com/developers/docs/topics/opcodes-and-status-codes#voice-voice-opcodes
 * @see https://docs.discord.food/gateway/opcodes-and-close-codes#voice-opcodes
 */
export const VoiceOpcodes = {
	/** Begin a voice websocket connection. */
	IDENTIFY: 0,
	/** Select the voice protocol. */
	SELECT_PROTOCOL: 1,
	/** Complete the websocket handshake. */
	READY: 2,
	/** Keep the websocket connection alive. */
	HEARTBEAT: 3,
	/** Describe the session. */
	SESSION_DESCRIPTION: 4,
	/** Indicate which users are speaking. */
	SPEAKING: 5,
	/** Sent to acknowledge a received client heartbeat. */
	HEARTBEAT_ACK: 6,
	/** Resume a connection. */
	RESUME: 7,
	/** Time to wait between sending heartbeats in milliseconds. */
	HELLO: 8,
	/** Acknowledge a successful session resume. */
	RESUMED: 9,
	/** One or more clients have connected to the voice channel. */
	CLIENTS_CONNECT: 11,
	/** A client has disconnected from the voice channel. */
	CLIENT_DISCONNECT: 13,
	/** Indicate which voice data the client wants to receive. */
	MEDIA_SINK_WANTS: 15,
	/** Undocumented. Indicate a client's flags. */
	CLIENT_FLAGS: 18,
	/** Undocumented. Indicate the platform a client is connected on. */
	CLIENT_PLATFORM: 20,
	/** A downgrade from the DAVE protocol is upcoming. */
	DAVE_PREPARE_TRANSITION: 21,
	/** Execute a previously announced protocol transition. */
	DAVE_EXECUTE_TRANSITION: 22,
	/** Acknowledge readiness previously announced transition. */
	DAVE_TRANSITION_READY: 23,
	/** A DAVE protocol version or group change is upcoming. */
	DAVE_PREPARE_EPOCH: 24,
	/** Credential and public key for MLS external sender. Binary. */
	DAVE_MLS_EXTERNAL_SENDER: 25,
	/** MLS Key Package for pending group member. Binary. */
	DAVE_MLS_KEY_PACKAGE: 26,
	/** MLS Proposals to be appended or revoked. Binary. */
	DAVE_MLS_PROPOSALS: 27,
	/** MLS Commit with optional MLS Welcome messages. Binary. */
	DAVE_MLS_COMMIT_WELCOME: 28,
	/** MLS Commit to be processed for upcoming transition. Binary. */
	DAVE_MLS_ANNOUNCE_COMMIT_TRANSITION: 29,
	/** MLS Welcome to group for upcoming transition. Binary. */
	DAVE_MLS_WELCOME: 30,
	/** Flag invalid commit or welcome, request re-add. */
	DAVE_MLS_INVALID_COMMIT_WELCOME: 31,
} as const;

export type VoiceOpcode = (typeof VoiceOpcodes)[keyof typeof VoiceOpcodes];
