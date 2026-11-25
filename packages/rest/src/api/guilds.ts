import type {
	RESTDeleteAPIGuildBanResult,
	RESTDeleteAPIGuildIntegrationResult,
	RESTDeleteAPIGuildMemberResult,
	RESTDeleteAPIGuildMemberRoleResult,
	RESTDeleteAPIGuildRoleResult,
	RESTGetAPIGuildBanResult,
	RESTGetAPIGuildBansQuery,
	RESTGetAPIGuildBansResult,
	RESTGetAPIGuildChannelsResult,
	RESTGetAPIGuildIntegrationsResult,
	RESTGetAPIGuildInvitesResult,
	RESTGetAPIGuildMemberPermissionsResult,
	RESTGetAPIGuildMemberResult,
	RESTGetAPIGuildMembersQuery,
	RESTGetAPIGuildMembersResult,
	RESTGetAPIGuildMembersSearchQuery,
	RESTGetAPIGuildMembersSearchResult,
	RESTGetAPIGuildOnboardingResult,
	RESTGetAPIGuildPreviewResult,
	RESTGetAPIGuildPruneCountQuery,
	RESTGetAPIGuildPruneCountResult,
	RESTGetAPIGuildQuery,
	RESTGetAPIGuildResult,
	RESTGetAPIGuildRoleMemberCountsResult,
	RESTGetAPIGuildRolePermissionsResult,
	RESTGetAPIGuildRoleResult,
	RESTGetAPIGuildRolesResult,
	RESTGetAPIGuildThreadsResult,
	RESTGetAPIGuildVanityUrlResult,
	RESTGetAPIGuildVoiceRegionsResult,
	RESTGetAPIGuildWelcomeScreenResult,
	RESTGetAPIGuildWidgetImageQuery,
	RESTGetAPIGuildWidgetImageResult,
	RESTGetAPIGuildWidgetJSONResult,
	RESTGetAPIGuildWidgetSettingsResult,
	RESTPatchAPICurrentGuildMemberJSONBody,
	RESTPatchAPICurrentGuildMemberResult,
	RESTPatchAPIGuildChannelPositionsJSONBody,
	RESTPatchAPIGuildChannelPositionsResult,
	RESTPatchAPIGuildJSONBody,
	RESTPatchAPIGuildMemberJSONBody,
	RESTPatchAPIGuildMemberResult,
	RESTPatchAPIGuildResult,
	RESTPatchAPIGuildRoleJSONBody,
	RESTPatchAPIGuildRolePositionsJSONBody,
	RESTPatchAPIGuildRolePositionsResult,
	RESTPatchAPIGuildRoleResult,
	RESTPatchAPIGuildWelcomeScreenJSONBody,
	RESTPatchAPIGuildWelcomeScreenResult,
	RESTPatchAPIGuildWidgetSettingsJSONBody,
	RESTPatchAPIGuildWidgetSettingsResult,
	RESTPostAPIGuildBulkBanJSONBody,
	RESTPostAPIGuildBulkBanResult,
	RESTPostAPIGuildChannelJSONBody,
	RESTPostAPIGuildChannelResult,
	RESTPostAPIGuildPruneJSONBody,
	RESTPostAPIGuildPruneResult,
	RESTPostAPIGuildRoleJSONBody,
	RESTPostAPIGuildRoleResult,
	RESTPutAPIGuildBanJSONBody,
	RESTPutAPIGuildBanResult,
	RESTPutAPIGuildIncidentActionsJSONBody,
	RESTPutAPIGuildIncidentActionsResult,
	RESTPutAPIGuildMemberJSONBody,
	RESTPutAPIGuildMemberResult,
	RESTPutAPIGuildMemberRoleResult,
	RESTPutAPIGuildOnboardingJSONBody,
	RESTPutAPIGuildOnboardingResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/guild
 */
export class GuildsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/guild#get-guild */
	get(guildId: string, query?: RESTGetAPIGuildQuery, options?: RouteOptions): Promise<RESTGetAPIGuildResult> {
		return this.rest.get(`/guilds/${guildId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-preview */
	getPreview(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildPreviewResult> {
		return this.rest.get(`/guilds/${guildId}/preview`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild */
	edit(guildId: string, body: RESTPatchAPIGuildJSONBody, options?: RouteOptions): Promise<RESTPatchAPIGuildResult> {
		return this.rest.patch(`/guilds/${guildId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-channels */
	getChannels(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildChannelsResult> {
		return this.rest.get(`/guilds/${guildId}/channels`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-channel */
	createChannel(
		guildId: string,
		body: RESTPostAPIGuildChannelJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildChannelResult> {
		return this.rest.post(`/guilds/${guildId}/channels`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-channel-positions */
	editChannelPositions(
		guildId: string,
		body: RESTPatchAPIGuildChannelPositionsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildChannelPositionsResult> {
		return this.rest.patch(`/guilds/${guildId}/channels`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#list-active-guild-threads */
	listActiveThreads(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildThreadsResult> {
		return this.rest.get(`/guilds/${guildId}/threads/active`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-member */
	getMember(guildId: string, userId: string, options?: RouteOptions): Promise<RESTGetAPIGuildMemberResult> {
		return this.rest.get(`/guilds/${guildId}/members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#list-guild-members */
	listMembers(
		guildId: string,
		query?: RESTGetAPIGuildMembersQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildMembersResult> {
		return this.rest.get(`/guilds/${guildId}/members`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#search-guild-members */
	searchMembers(
		guildId: string,
		query: RESTGetAPIGuildMembersSearchQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildMembersSearchResult> {
		return this.rest.get(`/guilds/${guildId}/members/search`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-member-permissions */
	getMemberPermissions(
		guildId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildMemberPermissionsResult> {
		return this.rest.get(`/guilds/${guildId}/permissions/member/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#add-guild-member */
	addMember(
		guildId: string,
		userId: string,
		body: RESTPutAPIGuildMemberJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIGuildMemberResult> {
		return this.rest.put(`/guilds/${guildId}/members/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-member */
	editMember(
		guildId: string,
		userId: string,
		body: RESTPatchAPIGuildMemberJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildMemberResult> {
		return this.rest.patch(`/guilds/${guildId}/members/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-current-member */
	editCurrentMember(
		guildId: string,
		body: RESTPatchAPICurrentGuildMemberJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPICurrentGuildMemberResult> {
		return this.rest.patch(`/guilds/${guildId}/members/@me`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#add-guild-member-role */
	addMemberRole(
		guildId: string,
		userId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<RESTPutAPIGuildMemberRoleResult> {
		return this.rest.put(`/guilds/${guildId}/members/${userId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-member-role */
	removeMemberRole(
		guildId: string,
		userId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIGuildMemberRoleResult> {
		return this.rest.delete(`/guilds/${guildId}/members/${userId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-member */
	removeMember(guildId: string, userId: string, options?: RouteOptions): Promise<RESTDeleteAPIGuildMemberResult> {
		return this.rest.delete(`/guilds/${guildId}/members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-bans */
	getBans(
		guildId: string,
		query?: RESTGetAPIGuildBansQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildBansResult> {
		return this.rest.get(`/guilds/${guildId}/bans`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-ban */
	getBan(guildId: string, userId: string, options?: RouteOptions): Promise<RESTGetAPIGuildBanResult> {
		return this.rest.get(`/guilds/${guildId}/bans/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-ban */
	createBan(
		guildId: string,
		userId: string,
		body?: RESTPutAPIGuildBanJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIGuildBanResult> {
		return this.rest.put(`/guilds/${guildId}/bans/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-ban */
	removeBan(guildId: string, userId: string, options?: RouteOptions): Promise<RESTDeleteAPIGuildBanResult> {
		return this.rest.delete(`/guilds/${guildId}/bans/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#bulk-guild-ban */
	bulkBan(
		guildId: string,
		body: RESTPostAPIGuildBulkBanJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildBulkBanResult> {
		return this.rest.post(`/guilds/${guildId}/bulk-ban`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-roles */
	getRoles(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildRolesResult> {
		return this.rest.get(`/guilds/${guildId}/roles`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role */
	getRole(guildId: string, roleId: string, options?: RouteOptions): Promise<RESTGetAPIGuildRoleResult> {
		return this.rest.get(`/guilds/${guildId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role-permissions */
	getRolePermissions(
		guildId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildRolePermissionsResult> {
		return this.rest.get(`/guilds/${guildId}/permissions/role/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role-member-counts */
	getRoleMemberCounts(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildRoleMemberCountsResult> {
		return this.rest.get(`/guilds/${guildId}/roles/member-counts`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-role */
	createRole(
		guildId: string,
		body: RESTPostAPIGuildRoleJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildRoleResult> {
		return this.rest.post(`/guilds/${guildId}/roles`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-role-positions */
	editRolePositions(
		guildId: string,
		body: RESTPatchAPIGuildRolePositionsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildRolePositionsResult> {
		return this.rest.patch(`/guilds/${guildId}/roles`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-role */
	editRole(
		guildId: string,
		roleId: string,
		body: RESTPatchAPIGuildRoleJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildRoleResult> {
		return this.rest.patch(`/guilds/${guildId}/roles/${roleId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#delete-guild-role */
	deleteRole(guildId: string, roleId: string, options?: RouteOptions): Promise<RESTDeleteAPIGuildRoleResult> {
		return this.rest.delete(`/guilds/${guildId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-prune-count */
	getPruneCount(
		guildId: string,
		query?: RESTGetAPIGuildPruneCountQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildPruneCountResult> {
		return this.rest.get(`/guilds/${guildId}/prune`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#begin-guild-prune */
	beginPrune(
		guildId: string,
		body?: RESTPostAPIGuildPruneJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIGuildPruneResult> {
		return this.rest.post(`/guilds/${guildId}/prune`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-voice-regions */
	getVoiceRegions(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildVoiceRegionsResult> {
		return this.rest.get(`/guilds/${guildId}/regions`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-invites */
	getInvites(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildInvitesResult> {
		return this.rest.get(`/guilds/${guildId}/invites`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-integrations */
	getIntegrations(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildIntegrationsResult> {
		return this.rest.get(`/guilds/${guildId}/integrations`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#delete-guild-integration */
	deleteIntegration(
		guildId: string,
		integrationId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIGuildIntegrationResult> {
		return this.rest.delete(`/guilds/${guildId}/integrations/${integrationId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget-settings */
	getWidgetSettings(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildWidgetSettingsResult> {
		return this.rest.get(`/guilds/${guildId}/widget`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-widget */
	editWidget(
		guildId: string,
		body: RESTPatchAPIGuildWidgetSettingsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildWidgetSettingsResult> {
		return this.rest.patch(`/guilds/${guildId}/widget`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget */
	getWidget(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildWidgetJSONResult> {
		return this.rest.get(`/guilds/${guildId}/widget.json`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-vanity-url */
	getVanityUrl(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildVanityUrlResult> {
		return this.rest.get(`/guilds/${guildId}/vanity-url`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget-image */
	getWidgetImage(
		guildId: string,
		query?: RESTGetAPIGuildWidgetImageQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildWidgetImageResult> {
		return this.rest.get(`/guilds/${guildId}/widget.png`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-welcome-screen */
	getWelcomeScreen(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildWelcomeScreenResult> {
		return this.rest.get(`/guilds/${guildId}/welcome-screen`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-welcome-screen */
	editWelcomeScreen(
		guildId: string,
		body: RESTPatchAPIGuildWelcomeScreenJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIGuildWelcomeScreenResult> {
		return this.rest.patch(`/guilds/${guildId}/welcome-screen`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-onboarding */
	getOnboarding(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildOnboardingResult> {
		return this.rest.get(`/guilds/${guildId}/onboarding`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-onboarding */
	editOnboarding(
		guildId: string,
		body: RESTPutAPIGuildOnboardingJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIGuildOnboardingResult> {
		return this.rest.put(`/guilds/${guildId}/onboarding`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-incident-actions */
	editIncidentActions(
		guildId: string,
		body: RESTPutAPIGuildIncidentActionsJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPIGuildIncidentActionsResult> {
		return this.rest.put(`/guilds/${guildId}/incident-actions`, { ...options, body });
	}
}
