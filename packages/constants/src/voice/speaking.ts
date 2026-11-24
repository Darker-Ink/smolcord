/**
 * @see https://discord.com/developers/docs/topics/voice-connections#speaking
 */
export const SpeakingFlags = {
	/** Normal transmission of voice audio. */
	MICROPHONE: 1 << 0,
	/** Transmission of context audio for video, no speaking indicator. */
	SOUNDSHARE: 1 << 1,
	/** Priority speaker, lowering audio of other speakers. */
	PRIORITY: 1 << 2,
} as const;
