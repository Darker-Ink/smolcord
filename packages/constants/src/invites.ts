/**
 * @see https://discord.com/developers/docs/resources/invite#invite-object-invite-types
 */
export const InviteTypes = {
	GUILD: 0,
	GROUP_DM: 1,
	FRIEND: 2,
} as const;

export type InviteType = (typeof InviteTypes)[keyof typeof InviteTypes];

/**
 * @see https://discord.com/developers/docs/resources/invite#invite-object-invite-target-types
 */
export const InviteTargetTypes = {
	STREAM: 1,
	EMBEDDED_APPLICATION: 2,
} as const;

export type InviteTargetType = (typeof InviteTargetTypes)[keyof typeof InviteTargetTypes];

/**
 * @see https://discord.com/developers/docs/resources/invite#invite-object-guild-invite-flags
 * @see https://docs.discord.food/resources/invite#invite-flags
 */
export const GuildInviteFlags = {
	/** This invite is a guest invite for a voice channel. */
	IS_GUEST_INVITE: 1 << 0,
	/** Undocumented. Invite has been viewed by any user. */
	IS_VIEWED: 1 << 1,
	/** Undocumented. Invite bypasses guild join requests and adds the user directly to the guild. */
	IS_APPLICATION_BYPASS: 1 << 3,
} as const;

/**
 * @see https://discord.com/developers/docs/resources/invite#get-target-users-job-status-status-codes
 */
export const InviteTargetUsersJobStatuses = {
	UNSPECIFIED: 0,
	/** The job is still being processed. */
	PROCESSING: 1,
	/** The job has been completed successfully. */
	COMPLETED: 2,
	/** The job has failed, see `error_message` for more details. */
	FAILED: 3,
} as const;

export type InviteTargetUsersJobStatus =
	(typeof InviteTargetUsersJobStatuses)[keyof typeof InviteTargetUsersJobStatuses];
