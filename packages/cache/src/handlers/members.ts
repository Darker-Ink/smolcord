import type {
	APIGuildMember,
	GatewayGuildMemberAddDispatchData,
	GatewayGuildMemberRemoveDispatchData,
	GatewayGuildMembersChunkDispatchData,
	GatewayGuildMemberUpdateDispatchData,
	GatewayPresenceUpdate,
	GatewayPresenceUpdateDispatchData,
} from 'discord-api-types/v10';
import type { Cache } from '../cache.ts';
import { all, mergeScoped, replaceScoped, then } from './helpers.ts';
import type { Handlers } from './types.ts';

export const setMember = (cache: Cache<boolean>, guildId: string, member: APIGuildMember) =>
	all([cache.users?.set(member.user.id, member.user), cache.members?.set(guildId, member.user.id, member)]);

export const memberHandlers: Handlers = {
	GUILD_MEMBER_ADD: (cache, data: GatewayGuildMemberAddDispatchData) => setMember(cache, data.guild_id, data),
	GUILD_MEMBER_UPDATE: (cache, data: GatewayGuildMemberUpdateDispatchData) =>
		then(cache.users?.set(data.user.id, data.user), () =>
			mergeScoped(cache.members, data.guild_id, data.user.id, data as Partial<APIGuildMember>),
		),
	GUILD_MEMBER_REMOVE: (cache, data: GatewayGuildMemberRemoveDispatchData) =>
		cache.members?.delete(data.guild_id, data.user.id),
	GUILD_MEMBERS_CHUNK: (cache, data: GatewayGuildMembersChunkDispatchData) =>
		all([
			...data.members.map((member) => setMember(cache, data.guild_id, member)),
			...(data.presences ?? []).map((presence) =>
				cache.presences?.set(data.guild_id, presence.user.id, presence as GatewayPresenceUpdate),
			),
		]),
	PRESENCE_UPDATE: (cache, data: GatewayPresenceUpdateDispatchData) =>
		replaceScoped(cache.presences, data.guild_id, data.user.id, data),
};
