import type {
	RESTGetAPIApplicationCommandPermissionsResult,
	RESTGetAPIApplicationCommandResult,
	RESTGetAPIApplicationCommandsQuery,
	RESTGetAPIApplicationCommandsResult,
	RESTGetAPIApplicationGuildCommandResult,
	RESTGetAPIApplicationGuildCommandsQuery,
	RESTGetAPIApplicationGuildCommandsResult,
	RESTGetAPIGuildApplicationCommandsPermissionsResult,
	RESTPatchAPIApplicationCommandJSONBody,
	RESTPatchAPIApplicationCommandResult,
	RESTPatchAPIApplicationGuildCommandJSONBody,
	RESTPatchAPIApplicationGuildCommandResult,
	RESTPostAPIApplicationCommandsJSONBody,
	RESTPostAPIApplicationCommandsResult,
	RESTPostAPIApplicationGuildCommandsJSONBody,
	RESTPostAPIApplicationGuildCommandsResult,
	RESTPutAPIApplicationCommandPermissionsJSONBody,
	RESTPutAPIApplicationCommandPermissionsResult,
	RESTPutAPIApplicationCommandsJSONBody,
	RESTPutAPIApplicationCommandsResult,
	RESTPutAPIApplicationGuildCommandsJSONBody,
	RESTPutAPIApplicationGuildCommandsResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/interactions/application-commands
 */
export class CommandsAPI extends Resource {
	/** @see https://discord.com/developers/docs/interactions/application-commands#get-global-application-commands */
	getGlobal(
		applicationId: string,
		query?: Loose<RESTGetAPIApplicationCommandsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationCommandsResult>> {
		return this.rest.get(`/applications/${applicationId}/commands`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#create-global-application-command */
	createGlobal(
		applicationId: string,
		body: Loose<RESTPostAPIApplicationCommandsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIApplicationCommandsResult>> {
		return this.rest.post(`/applications/${applicationId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-global-application-command */
	getGlobalCommand(
		applicationId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationCommandResult>> {
		return this.rest.get(`/applications/${applicationId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#edit-global-application-command */
	editGlobal(
		applicationId: string,
		commandId: string,
		body: Loose<RESTPatchAPIApplicationCommandJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIApplicationCommandResult>> {
		return this.rest.patch(`/applications/${applicationId}/commands/${commandId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#delete-global-application-command */
	deleteGlobal(applicationId: string, commandId: string, options?: RouteOptions): Promise<undefined> {
		return this.rest.delete(`/applications/${applicationId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-global-application-commands */
	bulkOverwriteGlobal(
		applicationId: string,
		body: Loose<RESTPutAPIApplicationCommandsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIApplicationCommandsResult>> {
		return this.rest.put(`/applications/${applicationId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-commands */
	getGuild(
		applicationId: string,
		guildId: string,
		query?: Loose<RESTGetAPIApplicationGuildCommandsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationGuildCommandsResult>> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#create-guild-application-command */
	createGuild(
		applicationId: string,
		guildId: string,
		body: Loose<RESTPostAPIApplicationGuildCommandsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIApplicationGuildCommandsResult>> {
		return this.rest.post(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command */
	getGuildCommand(
		applicationId: string,
		guildId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationGuildCommandResult>> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#edit-guild-application-command */
	editGuild(
		applicationId: string,
		guildId: string,
		commandId: string,
		body: Loose<RESTPatchAPIApplicationGuildCommandJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIApplicationGuildCommandResult>> {
		return this.rest.patch(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}`, {
			...options,
			body,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#delete-guild-application-command */
	deleteGuild(applicationId: string, guildId: string, commandId: string, options?: RouteOptions): Promise<undefined> {
		return this.rest.delete(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-guild-application-commands */
	bulkOverwriteGuild(
		applicationId: string,
		guildId: string,
		body: Loose<RESTPutAPIApplicationGuildCommandsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIApplicationGuildCommandsResult>> {
		return this.rest.put(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command-permissions */
	getGuildPermissions(
		applicationId: string,
		guildId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildApplicationCommandsPermissionsResult>> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands/permissions`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-application-command-permissions */
	getPermissions(
		applicationId: string,
		guildId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationCommandPermissionsResult>> {
		return this.rest.get(
			`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}/permissions`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#edit-application-command-permissions */
	editPermissions(
		applicationId: string,
		guildId: string,
		commandId: string,
		body: Loose<RESTPutAPIApplicationCommandPermissionsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIApplicationCommandPermissionsResult>> {
		return this.rest.put(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}/permissions`, {
			...options,
			body,
		});
	}
}
