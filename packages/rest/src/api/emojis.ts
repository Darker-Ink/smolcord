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
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/emoji
 */
export class EmojisAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/emoji#list-guild-emojis */
	listGuild(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildEmojisResult>> {
		return this.rest.get(`/guilds/${guildId}/emojis`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#get-guild-emoji */
	getGuild(guildId: string, emojiId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildEmojiResult>> {
		return this.rest.get(`/guilds/${guildId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#create-guild-emoji */
	createGuild(
		guildId: string,
		body: Loose<RESTPostAPIGuildEmojiJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildEmojiResult>> {
		return this.rest.post(`/guilds/${guildId}/emojis`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#modify-guild-emoji */
	editGuild(
		guildId: string,
		emojiId: string,
		body: Loose<RESTPatchAPIGuildEmojiJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildEmojiResult>> {
		return this.rest.patch(`/guilds/${guildId}/emojis/${emojiId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#delete-guild-emoji */
	deleteGuild(
		guildId: string,
		emojiId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildEmojiResult>> {
		return this.rest.delete(`/guilds/${guildId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#list-application-emojis */
	listApplication(applicationId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIApplicationEmojisResult>> {
		return this.rest.get(`/applications/${applicationId}/emojis`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#get-application-emoji */
	getApplication(
		applicationId: string,
		emojiId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationEmojiResult>> {
		return this.rest.get(`/applications/${applicationId}/emojis/${emojiId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/emoji#create-application-emoji */
	createApplication(
		applicationId: string,
		body: Loose<RESTPostAPIApplicationEmojiJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIApplicationEmojiResult>> {
		return this.rest.post(`/applications/${applicationId}/emojis`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#modify-application-emoji */
	editApplication(
		applicationId: string,
		emojiId: string,
		body: Loose<RESTPatchAPIApplicationEmojiJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIApplicationEmojiResult>> {
		return this.rest.patch(`/applications/${applicationId}/emojis/${emojiId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/emoji#delete-application-emoji */
	deleteApplication(
		applicationId: string,
		emojiId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIApplicationEmojiResult>> {
		return this.rest.delete(`/applications/${applicationId}/emojis/${emojiId}`, options);
	}
}
