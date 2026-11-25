import type {
	RESTDeleteAPIGuildSoundboardSoundResult,
	RESTGetAPIGuildSoundboardSoundResult,
	RESTGetAPIGuildSoundboardSoundsResult,
	RESTGetAPISoundboardDefaultSoundsResult,
	RESTPatchAPIGuildSoundboardSoundJSONBody,
	RESTPatchAPIGuildSoundboardSoundResult,
	RESTPostAPIGuildSoundboardSoundJSONBody,
	RESTPostAPIGuildSoundboardSoundResult,
	RESTPostAPISendSoundboardSoundResult,
	RESTPostAPISoundboardSendSoundJSONBody,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/soundboard
 */
export class SoundboardAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/soundboard#send-soundboard-sound */
	send(
		channelId: string,
		body: RESTPostAPISoundboardSendSoundJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPISendSoundboardSoundResult> {
		return this.rest.post(`/channels/${channelId}/send-soundboard-sound`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#list-default-soundboard-sounds */
	listDefault(options?: RouteOptions): Promise<RESTGetAPISoundboardDefaultSoundsResult> {
		return this.rest.get('/soundboard-default-sounds', options);
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#list-guild-soundboard-sounds */
	listGuild(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildSoundboardSoundsResult> {
		return this.rest.get(`/guilds/${guildId}/soundboard-sounds`, options);
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#get-guild-soundboard-sound */
	getGuild(guildId: string, soundId: string, options?: RouteOptions): Promise<RESTGetAPIGuildSoundboardSoundResult> {
		return this.rest.get(`/guilds/${guildId}/soundboard-sounds/${soundId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#create-guild-soundboard-sound */
	createGuild(
		guildId: string,
		body: RESTPostAPIGuildSoundboardSoundJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildSoundboardSoundResult> {
		return this.rest.post(`/guilds/${guildId}/soundboard-sounds`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#modify-guild-soundboard-sound */
	editGuild(
		guildId: string,
		soundId: string,
		body: RESTPatchAPIGuildSoundboardSoundJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildSoundboardSoundResult> {
		return this.rest.patch(`/guilds/${guildId}/soundboard-sounds/${soundId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/soundboard#delete-guild-soundboard-sound */
	deleteGuild(
		guildId: string,
		soundId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIGuildSoundboardSoundResult> {
		return this.rest.delete(`/guilds/${guildId}/soundboard-sounds/${soundId}`, options);
	}
}
