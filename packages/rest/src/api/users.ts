import type {
	APIGroupDMChannel,
	RESTDeleteAPICurrentUserApplicationRoleConnectionResult,
	RESTDeleteAPICurrentUserGuildResult,
	RESTGetAPICurrentUserApplicationRoleConnectionResult,
	RESTGetAPICurrentUserConnectionsResult,
	RESTGetAPICurrentUserGuildsQuery,
	RESTGetAPICurrentUserGuildsResult,
	RESTGetAPICurrentUserResult,
	RESTGetAPIUserResult,
	RESTGetCurrentUserGuildMemberResult,
	RESTPatchAPICurrentUserJSONBody,
	RESTPatchAPICurrentUserResult,
	RESTPostAPICurrentUserCreateDMChannelJSONBody,
	RESTPostAPICurrentUserCreateDMChannelResult,
	RESTPutAPICurrentUserApplicationRoleConnectionJSONBody,
	RESTPutAPICurrentUserApplicationRoleConnectionResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/user
 */
export class UsersAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/user#get-current-user */
	getCurrent(options?: RouteOptions): Promise<RESTGetAPICurrentUserResult> {
		return this.rest.get('/users/@me', options);
	}

	/** @see https://discord.com/developers/docs/resources/user#get-user */
	get(userId: string, options?: RouteOptions): Promise<RESTGetAPIUserResult> {
		return this.rest.get(`/users/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/user#modify-current-user */
	editCurrent(body: RESTPatchAPICurrentUserJSONBody, options?: RouteOptions): Promise<RESTPatchAPICurrentUserResult> {
		return this.rest.patch('/users/@me', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/user#get-current-user-guilds */
	getCurrentGuilds(
		query?: RESTGetAPICurrentUserGuildsQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPICurrentUserGuildsResult> {
		return this.rest.get('/users/@me/guilds', { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/user#get-current-user-guild-member */
	getCurrentGuildMember(guildId: string, options?: RouteOptions): Promise<RESTGetCurrentUserGuildMemberResult> {
		return this.rest.get(`/users/@me/guilds/${guildId}/member`, options);
	}

	/** @see https://discord.com/developers/docs/resources/user#leave-guild */
	leaveGuild(guildId: string, options?: RouteOptions): Promise<RESTDeleteAPICurrentUserGuildResult> {
		return this.rest.delete(`/users/@me/guilds/${guildId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/user#create-dm */
	createDM(
		body: RESTPostAPICurrentUserCreateDMChannelJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPICurrentUserCreateDMChannelResult> {
		return this.rest.post('/users/@me/channels', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/user#create-group-dm */
	createGroupDM(body: unknown, options?: RouteOptions): Promise<APIGroupDMChannel> {
		return this.rest.post('/users/@me/channels', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/user#get-current-user-connections */
	getCurrentConnections(options?: RouteOptions): Promise<RESTGetAPICurrentUserConnectionsResult> {
		return this.rest.get('/users/@me/connections', options);
	}

	/** @see https://discord.com/developers/docs/resources/user#get-current-user-application-role-connection */
	getCurrentApplicationRoleConnection(
		applicationId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPICurrentUserApplicationRoleConnectionResult> {
		return this.rest.get(`/users/@me/applications/${applicationId}/role-connection`, options);
	}

	/** @see https://discord.com/developers/docs/resources/user#update-current-user-application-role-connection */
	updateCurrentApplicationRoleConnection(
		applicationId: string,
		body: RESTPutAPICurrentUserApplicationRoleConnectionJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPICurrentUserApplicationRoleConnectionResult> {
		return this.rest.put(`/users/@me/applications/${applicationId}/role-connection`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/user#delete-current-user-application-role-connection */
	deleteCurrentApplicationRoleConnection(
		applicationId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPICurrentUserApplicationRoleConnectionResult> {
		return this.rest.delete(`/users/@me/applications/${applicationId}/role-connection`, options);
	}
}
