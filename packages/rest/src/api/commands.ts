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
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/interactions/application-commands
 */
export class CommandsAPI extends Resource {
	/** @see https://discord.com/developers/docs/interactions/application-commands#get-global-application-commands */
	getGlobal(
		applicationId: string,
		query?: RESTGetAPIApplicationCommandsQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationCommandsResult> {
		return this.rest.get(`/applications/${applicationId}/commands`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#create-global-application-command */
	createGlobal(
		applicationId: string,
		body: RESTPostAPIApplicationCommandsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIApplicationCommandsResult> {
		return this.rest.post(`/applications/${applicationId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-global-application-command */
	getGlobalCommand(
		applicationId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationCommandResult> {
		return this.rest.get(`/applications/${applicationId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#edit-global-application-command */
	editGlobal(
		applicationId: string,
		commandId: string,
		body: RESTPatchAPIApplicationCommandJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIApplicationCommandResult> {
		return this.rest.patch(`/applications/${applicationId}/commands/${commandId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#delete-global-application-command */
	deleteGlobal(applicationId: string, commandId: string, options?: RouteOptions): Promise<undefined> {
		return this.rest.delete(`/applications/${applicationId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-global-application-commands */
	bulkOverwriteGlobal(
		applicationId: string,
		body: RESTPutAPIApplicationCommandsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIApplicationCommandsResult> {
		return this.rest.put(`/applications/${applicationId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-commands */
	getGuild(
		applicationId: string,
		guildId: string,
		query?: RESTGetAPIApplicationGuildCommandsQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationGuildCommandsResult> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#create-guild-application-command */
	createGuild(
		applicationId: string,
		guildId: string,
		body: RESTPostAPIApplicationGuildCommandsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIApplicationGuildCommandsResult> {
		return this.rest.post(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command */
	getGuildCommand(
		applicationId: string,
		guildId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationGuildCommandResult> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#edit-guild-application-command */
	editGuild(
		applicationId: string,
		guildId: string,
		commandId: string,
		body: RESTPatchAPIApplicationGuildCommandJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIApplicationGuildCommandResult> {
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
		body: RESTPutAPIApplicationGuildCommandsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIApplicationGuildCommandsResult> {
		return this.rest.put(`/applications/${applicationId}/guilds/${guildId}/commands`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command-permissions */
	getGuildPermissions(
		applicationId: string,
		guildId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildApplicationCommandsPermissionsResult> {
		return this.rest.get(`/applications/${applicationId}/guilds/${guildId}/commands/permissions`, options);
	}

	/** @see https://discord.com/developers/docs/interactions/application-commands#get-application-command-permissions */
	getPermissions(
		applicationId: string,
		guildId: string,
		commandId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationCommandPermissionsResult> {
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
		body: RESTPutAPIApplicationCommandPermissionsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIApplicationCommandPermissionsResult> {
		return this.rest.put(`/applications/${applicationId}/guilds/${guildId}/commands/${commandId}/permissions`, {
			...options,
			body,
		});
	}
}
