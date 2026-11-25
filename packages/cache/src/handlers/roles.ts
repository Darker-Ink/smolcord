import type { Loose } from '@smolcord/runtime';
import type { GatewayGuildRoleDeleteDispatchData, GatewayGuildRoleModifyDispatchData } from 'discord-api-types/v10';
import { replaceScoped } from './helpers.ts';
import type { Handlers } from './types.ts';

export const roleHandlers: Handlers = {
	GUILD_ROLE_CREATE: (cache, data: Loose<GatewayGuildRoleModifyDispatchData>) =>
		cache.roles?.set(data.guild_id, data.role.id, data.role),
	GUILD_ROLE_UPDATE: (cache, data: Loose<GatewayGuildRoleModifyDispatchData>) =>
		replaceScoped(cache.roles, data.guild_id, data.role.id, data.role),
	GUILD_ROLE_DELETE: (cache, data: Loose<GatewayGuildRoleDeleteDispatchData>) =>
		cache.roles?.delete(data.guild_id, data.role_id),
};
