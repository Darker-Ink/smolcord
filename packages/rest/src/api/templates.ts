import type {
	RESTDeleteAPIGuildTemplateResult,
	RESTGetAPIGuildTemplatesResult,
	RESTGetAPITemplateResult,
	RESTPatchAPIGuildTemplateJSONBody,
	RESTPatchAPIGuildTemplateResult,
	RESTPostAPIGuildTemplatesJSONBody,
	RESTPostAPIGuildTemplatesResult,
	RESTPutAPIGuildTemplateSyncResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/guild-template
 */
export class TemplatesAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/guild-template#get-guild-template */
	get(code: string, options?: RouteOptions): Promise<RESTGetAPITemplateResult> {
		return this.rest.get(`/guilds/templates/${code}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild-template#get-guild-templates */
	list(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildTemplatesResult> {
		return this.rest.get(`/guilds/${guildId}/templates`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild-template#create-guild-template */
	create(
		guildId: string,
		body: RESTPostAPIGuildTemplatesJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildTemplatesResult> {
		return this.rest.post(`/guilds/${guildId}/templates`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild-template#sync-guild-template */
	sync(guildId: string, code: string, options?: RouteOptions): Promise<RESTPutAPIGuildTemplateSyncResult> {
		return this.rest.put(`/guilds/${guildId}/templates/${code}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild-template#modify-guild-template */
	edit(
		guildId: string,
		code: string,
		body: RESTPatchAPIGuildTemplateJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildTemplateResult> {
		return this.rest.patch(`/guilds/${guildId}/templates/${code}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild-template#delete-guild-template */
	delete(guildId: string, code: string, options?: RouteOptions): Promise<RESTDeleteAPIGuildTemplateResult> {
		return this.rest.delete(`/guilds/${guildId}/templates/${code}`, options);
	}
}
