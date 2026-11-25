import type {
	RESTDeleteAPIGuildStickerResult,
	RESTGetAPIGuildStickerResult,
	RESTGetAPIGuildStickersResult,
	RESTGetAPIStickerPackResult,
	RESTGetAPIStickerResult,
	RESTGetStickerPacksResult,
	RESTPatchAPIGuildStickerJSONBody,
	RESTPatchAPIGuildStickerResult,
	RESTPostAPIGuildStickerFormDataBody,
	RESTPostAPIGuildStickerResult,
} from 'discord-api-types/v10';
import type { RawFile } from '../core/rest.ts';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/sticker
 */
export class StickersAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/sticker#get-sticker */
	get(stickerId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIStickerResult>> {
		return this.rest.get(`/stickers/${stickerId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/sticker#list-sticker-packs */
	listPacks(options?: RouteOptions): Promise<Loose<RESTGetStickerPacksResult>> {
		return this.rest.get('/sticker-packs', options);
	}

	/** @see https://discord.com/developers/docs/resources/sticker#get-sticker-pack */
	getPack(packId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIStickerPackResult>> {
		return this.rest.get(`/sticker-packs/${packId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/sticker#list-guild-stickers */
	listGuild(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildStickersResult>> {
		return this.rest.get(`/guilds/${guildId}/stickers`, options);
	}

	/** @see https://discord.com/developers/docs/resources/sticker#get-guild-sticker */
	getGuild(guildId: string, stickerId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildStickerResult>> {
		return this.rest.get(`/guilds/${guildId}/stickers/${stickerId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/sticker#create-guild-sticker */
	createGuild(
		guildId: string,
		body: Loose<Omit<RESTPostAPIGuildStickerFormDataBody, 'file'>>,
		file: RawFile,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildStickerResult>> {
		return this.rest.post(`/guilds/${guildId}/stickers`, {
			...options,
			body,
			files: [{ ...file, key: 'file' }],
			form: true,
		});
	}

	/** @see https://discord.com/developers/docs/resources/sticker#modify-guild-sticker */
	editGuild(
		guildId: string,
		stickerId: string,
		body: Loose<RESTPatchAPIGuildStickerJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildStickerResult>> {
		return this.rest.patch(`/guilds/${guildId}/stickers/${stickerId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/sticker#delete-guild-sticker */
	deleteGuild(
		guildId: string,
		stickerId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildStickerResult>> {
		return this.rest.delete(`/guilds/${guildId}/stickers/${stickerId}`, options);
	}
}
