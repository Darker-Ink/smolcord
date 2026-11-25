import type {
	APIMessage,
	GatewayMessageCreateDispatchData,
	GatewayMessageDeleteBulkDispatchData,
	GatewayMessageDeleteDispatchData,
	GatewayMessageUpdateDispatchData,
} from 'discord-api-types/v10';
import { all, mergeScoped } from './helpers.ts';
import type { Handlers } from './types.ts';

export const messageHandlers: Handlers = {
	MESSAGE_CREATE: (cache, data: GatewayMessageCreateDispatchData) =>
		cache.messages?.set(data.channel_id, data.id, data),
	MESSAGE_UPDATE: (cache, data: GatewayMessageUpdateDispatchData) =>
		mergeScoped(cache.messages, data.channel_id, data.id, data as Partial<APIMessage>),
	MESSAGE_DELETE: (cache, data: GatewayMessageDeleteDispatchData) => cache.messages?.delete(data.channel_id, data.id),
	MESSAGE_DELETE_BULK: (cache, data: GatewayMessageDeleteBulkDispatchData) =>
		all(data.ids.map((id) => cache.messages?.delete(data.channel_id, id))),
};
