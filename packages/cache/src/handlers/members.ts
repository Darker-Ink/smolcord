import type { Loose } from '@smolcord/runtime';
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
import { all, mergeScoped, replaceScoped, chain } from './helpers.ts';
import type { Handlers } from './types.ts';

export const setMember = (cache: Cache<boolean>, guildId: string, member: Loose<APIGuildMember>) => {
	const user = cache.users?.set(member.user.id, member.user);
	const stored = cache.members?.set(guildId, member.user.id, member);
	return user instanceof Promise || stored instanceof Promise ? Promise.all([user, stored]) : undefined;
};

export const memberHandlers: Handlers = {
	GUILD_MEMBER_ADD: (cache, data: Loose<GatewayGuildMemberAddDispatchData>) => setMember(cache, data.guild_id, data),
	GUILD_MEMBER_UPDATE: (cache, data: Loose<GatewayGuildMemberUpdateDispatchData>) =>
		chain(cache.users?.set(data.user.id, data.user), () =>
			mergeScoped(cache.members, data.guild_id, data.user.id, data as Partial<APIGuildMember>),
		),
	GUILD_MEMBER_REMOVE: (cache, data: Loose<GatewayGuildMemberRemoveDispatchData>) =>
		cache.members?.delete(data.guild_id, data.user.id),
	GUILD_MEMBERS_CHUNK: (cache, data: Loose<GatewayGuildMembersChunkDispatchData>) =>
		all([
			...data.members.map((member) => setMember(cache, data.guild_id, member)),
			...(data.presences ?? []).map((presence) =>
				cache.presences?.set(data.guild_id, presence.user.id, presence as Loose<GatewayPresenceUpdate>),
			),
		]),
	PRESENCE_UPDATE: (cache, data: Loose<GatewayPresenceUpdateDispatchData>) =>
		replaceScoped(cache.presences, data.guild_id, data.user.id, data),
};
