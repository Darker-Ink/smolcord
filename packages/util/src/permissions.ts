import { Permissions } from '@smolcord/constants';
import type { APIOverwrite } from 'discord-api-types/v10';

export const AllPermissions: bigint = Object.values(Permissions).reduce((all, flag) => all | flag, 0n);

const TIMED_OUT_PERMISSIONS = Permissions.VIEW_CHANNEL | Permissions.READ_MESSAGE_HISTORY;

export interface PermissionGuild {
	id: string;
	owner_id: string;
}

export interface PermissionRole {
	id: string;
	permissions: string;
}

export interface PermissionMember {
	user: { id: string };
	roles: string[];
	communication_disabled_until?: string | null;
}

const isTimedOut = (member: PermissionMember, now: number) =>
	member.communication_disabled_until != null && Date.parse(member.communication_disabled_until) > now;

/**
 * Guild level permissions of a member. Timed out members only keep `VIEW_CHANNEL` and `READ_MESSAGE_HISTORY`.
 * @see https://discord.com/developers/docs/topics/permissions#permission-overwrites
 * @see https://discord.com/developers/docs/topics/permissions#permissions-for-timed-out-members
 */
export const computeBasePermissions = (
	guild: PermissionGuild,
	roles: Iterable<PermissionRole>,
	member: PermissionMember,
	now: number = Date.now(),
): bigint => {
	if (guild.owner_id === member.user.id) return AllPermissions;

	const memberRoles = new Set(member.roles);
	let permissions = 0n;
	for (const role of roles)
		if (role.id === guild.id || memberRoles.has(role.id)) permissions |= BigInt(role.permissions);

	if ((permissions & Permissions.ADMINISTRATOR) === Permissions.ADMINISTRATOR) return AllPermissions;
	return isTimedOut(member, now) ? permissions & TIMED_OUT_PERMISSIONS : permissions;
};

/**
 * Applies a channel's overwrites to base permissions.
 * @see https://discord.com/developers/docs/topics/permissions#permission-overwrites
 */
export const computeOverwrites = (
	base: bigint,
	guildId: string,
	member: PermissionMember,
	overwrites: readonly APIOverwrite[],
	now: number = Date.now(),
): bigint => {
	if ((base & Permissions.ADMINISTRATOR) === Permissions.ADMINISTRATOR) return AllPermissions;

	let permissions = base;
	let everyone: APIOverwrite | undefined;
	let self: APIOverwrite | undefined;
	let allow = 0n;
	let deny = 0n;
	const memberRoles = new Set(member.roles);

	for (const overwrite of overwrites) {
		if (overwrite.id === guildId) everyone = overwrite;
		else if (overwrite.id === member.user.id) self = overwrite;
		else if (memberRoles.has(overwrite.id)) {
			allow |= BigInt(overwrite.allow);
			deny |= BigInt(overwrite.deny);
		}
	}

	if (everyone) permissions = (permissions & ~BigInt(everyone.deny)) | BigInt(everyone.allow);
	permissions = (permissions & ~deny) | allow;
	if (self) permissions = (permissions & ~BigInt(self.deny)) | BigInt(self.allow);

	return isTimedOut(member, now) ? permissions & TIMED_OUT_PERMISSIONS : permissions;
};

/**
 * Permissions of a member, in a channel when its overwrites are given.
 */
export const computePermissions = (
	guild: PermissionGuild,
	roles: Iterable<PermissionRole>,
	member: PermissionMember,
	overwrites?: readonly APIOverwrite[],
	now: number = Date.now(),
): bigint => {
	const base = computeBasePermissions(guild, roles, member, now);
	return overwrites ? computeOverwrites(base, guild.id, member, overwrites, now) : base;
};
