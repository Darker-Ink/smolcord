import type {
	RESTDeleteAPIApplicationEmojiResult,
	RESTDeleteAPIGuildEmojiResult,
	RESTGetAPIApplicationEmojiResult,
	RESTGetAPIApplicationEmojisResult,
	RESTGetAPIGuildEmojiResult,
	RESTGetAPIGuildEmojisResult,
	RESTPatchAPIApplicationEmojiJSONBody,
	RESTPatchAPIApplicationEmojiResult,
	RESTPatchAPIGuildEmojiJSONBody,
	RESTPatchAPIGuildEmojiResult,
	RESTPostAPIApplicationEmojiJSONBody,
	RESTPostAPIApplicationEmojiResult,
	RESTPostAPIGuildEmojiJSONBody,
	RESTPostAPIGuildEmojiResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/emoji
 */
export class EmojisAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/emoji#list-guild-emojis */
	listGuild(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildEmojisResult> {
		return this.rest.get(`/guilds/${guildId}/emojis`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#get-guild-emoji */
	getGuild(guildId: string, emojiId: string, options?: RouteOptions): Promise<RESTGetAPIGuildEmojiResult> {
		return this.rest.get(`/guilds/${guildId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#create-guild-emoji */
	createGuild(
		guildId: string,
		body: RESTPostAPIGuildEmojiJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildEmojiResult> {
		return this.rest.post(`/guilds/${guildId}/emojis`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#modify-guild-emoji */
	editGuild(
		guildId: string,
		emojiId: string,
		body: RESTPatchAPIGuildEmojiJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildEmojiResult> {
		return this.rest.patch(`/guilds/${guildId}/emojis/${emojiId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#delete-guild-emoji */
	deleteGuild(guildId: string, emojiId: string, options?: RouteOptions): Promise<RESTDeleteAPIGuildEmojiResult> {
		return this.rest.delete(`/guilds/${guildId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#list-application-emojis */
	listApplication(applicationId: string, options?: RouteOptions): Promise<RESTGetAPIApplicationEmojisResult> {
		return this.rest.get(`/applications/${applicationId}/emojis`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#get-application-emoji */
	getApplication(
		applicationId: string,
		emojiId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationEmojiResult> {
		return this.rest.get(`/applications/${applicationId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#create-application-emoji */
	createApplication(
		applicationId: string,
		body: RESTPostAPIApplicationEmojiJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIApplicationEmojiResult> {
		return this.rest.post(`/applications/${applicationId}/emojis`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#modify-application-emoji */
	editApplication(
		applicationId: string,
		emojiId: string,
		body: RESTPatchAPIApplicationEmojiJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIApplicationEmojiResult> {
		return this.rest.patch(`/applications/${applicationId}/emojis/${emojiId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#delete-application-emoji */
	deleteApplication(
		applicationId: string,
		emojiId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIApplicationEmojiResult> {
		return this.rest.delete(`/applications/${applicationId}/emojis/${emojiId}`, options);
	}
}
