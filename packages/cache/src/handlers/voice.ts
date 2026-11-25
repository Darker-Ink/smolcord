import type { Loose } from '@smolcord/runtime';
import type {
	APIGuildScheduledEvent,
	APIStageInstance,
	GatewayVoiceStateUpdateDispatchData,
} from 'discord-api-types/v10';
import { replaceScoped, chain } from './helpers.ts';
import type { Handlers } from './types.ts';

export const voiceHandlers: Handlers = {
	VOICE_STATE_UPDATE: (cache, data: Loose<GatewayVoiceStateUpdateDispatchData>) => {
		const states = cache.voiceStates;
		const guildId = data.guild_id;
		if (!states || !guildId) return undefined;
		if (data.channel_id !== null) return replaceScoped(states, guildId, data.user_id, data);
		return chain(states.delete(guildId, data.user_id), (old) => old);
	},
	STAGE_INSTANCE_CREATE: (cache, data: Loose<APIStageInstance>) =>
		cache.stageInstances?.set(data.guild_id, data.id, data),
	STAGE_INSTANCE_UPDATE: (cache, data: Loose<APIStageInstance>) =>
		replaceScoped(cache.stageInstances, data.guild_id, data.id, data),
	STAGE_INSTANCE_DELETE: (cache, data: Loose<APIStageInstance>) =>
		cache.stageInstances?.delete(data.guild_id, data.id),
	GUILD_SCHEDULED_EVENT_CREATE: (cache, data: Loose<APIGuildScheduledEvent>) =>
		cache.scheduledEvents?.set(data.guild_id, data.id, data),
	GUILD_SCHEDULED_EVENT_UPDATE: (cache, data: Loose<APIGuildScheduledEvent>) =>
		replaceScoped(cache.scheduledEvents, data.guild_id, data.id, data),
	GUILD_SCHEDULED_EVENT_DELETE: (cache, data: Loose<APIGuildScheduledEvent>) =>
		cache.scheduledEvents?.delete(data.guild_id, data.id),
};
