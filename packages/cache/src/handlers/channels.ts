import type {
	APIChannel,
	GatewayChannelPinsUpdateDispatchData,
	GatewayThreadDeleteDispatchData,
	GatewayThreadListSyncDispatchData,
} from 'discord-api-types/v10';
import { all, DM_SCOPE, mergeScoped, replaceScoped } from './helpers.ts';
import type { Handlers } from './types.ts';

type GuildChannel = APIChannel & { guild_id?: string };

const set: Handlers[string] = (cache, data: GuildChannel) =>
	cache.channels?.set(data.guild_id ?? DM_SCOPE, data.id, data);
const update: Handlers[string] = (cache, data: GuildChannel) =>
	replaceScoped(cache.channels, data.guild_id ?? DM_SCOPE, data.id, data);
const remove: Handlers[string] = (cache, data: { id: string; guild_id?: string }) =>
	cache.channels?.delete(data.guild_id ?? DM_SCOPE, data.id);

export const channelHandlers: Handlers = {
	CHANNEL_CREATE: set,
	CHANNEL_UPDATE: update,
	CHANNEL_DELETE: remove,
	CHANNEL_PINS_UPDATE: (cache, data: GatewayChannelPinsUpdateDispatchData) =>
		mergeScoped(cache.channels, data.guild_id ?? DM_SCOPE, data.channel_id, {
			last_pin_timestamp: data.last_pin_timestamp ?? null,
		}),
	THREAD_CREATE: set,
	THREAD_UPDATE: update,
	THREAD_DELETE: (cache, data: GatewayThreadDeleteDispatchData) => cache.channels?.delete(data.guild_id, data.id),
	THREAD_LIST_SYNC: (cache, data: GatewayThreadListSyncDispatchData) =>
		all(data.threads.map((thread) => cache.channels?.set(data.guild_id, thread.id, thread))),
};
