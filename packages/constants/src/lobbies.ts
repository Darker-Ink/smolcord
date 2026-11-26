/**
 * @see https://discord.com/developers/docs/resources/lobby#lobby-member-object-lobby-member-flags
 */
export const LobbyMemberFlags = {
	/** User can link a text channel to a lobby. */
	CAN_LINK_LOBBY: 1 << 0,
} as const;
