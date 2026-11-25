import type {
	RESTGetAPIGuildVoiceStateCurrentMemberResult,
	RESTGetAPIGuildVoiceStateUserResult,
	RESTGetAPIVoiceRegionsResult,
	RESTPatchAPIGuildVoiceStateCurrentMemberJSONBody,
	RESTPatchAPIGuildVoiceStateCurrentMemberResult,
	RESTPatchAPIGuildVoiceStateUserJSONBody,
	RESTPatchAPIGuildVoiceStateUserResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/voice
 */
export class VoiceAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/voice#list-voice-regions */
	listRegions(options?: RouteOptions): Promise<Loose<RESTGetAPIVoiceRegionsResult>> {
		return this.rest.get('/voice/regions', options);
	}

	/** @see https://discord.com/developers/docs/resources/voice#get-current-user-voice-state */
	getCurrentUserState(
		guildId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildVoiceStateCurrentMemberResult>> {
		return this.rest.get(`/guilds/${guildId}/voice-states/@me`, options);
	}

	/** @see https://discord.com/developers/docs/resources/voice#get-user-voice-state */
	getUserState(
		guildId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildVoiceStateUserResult>> {
		return this.rest.get(`/guilds/${guildId}/voice-states/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/voice#modify-current-user-voice-state */
	editCurrentUserState(
		guildId: string,
		body: Loose<RESTPatchAPIGuildVoiceStateCurrentMemberJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildVoiceStateCurrentMemberResult>> {
		return this.rest.patch(`/guilds/${guildId}/voice-states/@me`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/voice#modify-user-voice-state */
	editUserState(
		guildId: string,
		userId: string,
		body: Loose<RESTPatchAPIGuildVoiceStateUserJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildVoiceStateUserResult>> {
		return this.rest.patch(`/guilds/${guildId}/voice-states/${userId}`, { ...options, body });
	}
}
