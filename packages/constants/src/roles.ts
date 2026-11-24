/**
 * @see https://discord.com/developers/docs/topics/permissions#role-object-role-flags
 */
export const RoleFlags = {
	/** Role can be selected by members in an onboarding prompt. */
	IN_PROMPT: 1 << 0,
} as const;
