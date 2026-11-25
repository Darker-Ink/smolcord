import type { Loose } from '@smolcord/runtime';
import type { APIUser, GatewayReadyDispatchData } from 'discord-api-types/v10';
import { replace } from './helpers.ts';
import type { Handlers } from './types.ts';

export const userHandlers: Handlers = {
	READY: (cache, data: Loose<GatewayReadyDispatchData>) => cache.users?.set(data.user.id, data.user),
	USER_UPDATE: (cache, data: Loose<APIUser>) => replace(cache.users, data.id, data),
};
