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
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/guild
 */
export class GuildsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/guild#get-guild */
	get(
		guildId: string,
		query?: Loose<RESTGetAPIGuildQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildResult>> {
		return this.rest.get(`/guilds/${guildId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-preview */
	getPreview(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildPreviewResult>> {
		return this.rest.get(`/guilds/${guildId}/preview`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild */
	edit(
		guildId: string,
		body: Loose<RESTPatchAPIGuildJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildResult>> {
		return this.rest.patch(`/guilds/${guildId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-channels */
	getChannels(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildChannelsResult>> {
		return this.rest.get(`/guilds/${guildId}/channels`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-channel */
	createChannel(
		guildId: string,
		body: Loose<RESTPostAPIGuildChannelJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildChannelResult>> {
		return this.rest.post(`/guilds/${guildId}/channels`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-channel-positions */
	editChannelPositions(
		guildId: string,
		body: Loose<RESTPatchAPIGuildChannelPositionsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildChannelPositionsResult>> {
		return this.rest.patch(`/guilds/${guildId}/channels`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#list-active-guild-threads */
	listActiveThreads(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildThreadsResult>> {
		return this.rest.get(`/guilds/${guildId}/threads/active`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-member */
	getMember(guildId: string, userId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildMemberResult>> {
		return this.rest.get(`/guilds/${guildId}/members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#list-guild-members */
	listMembers(
		guildId: string,
		query?: Loose<RESTGetAPIGuildMembersQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildMembersResult>> {
		return this.rest.get(`/guilds/${guildId}/members`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#search-guild-members */
	searchMembers(
		guildId: string,
		query: Loose<RESTGetAPIGuildMembersSearchQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildMembersSearchResult>> {
		return this.rest.get(`/guilds/${guildId}/members/search`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-member-permissions */
	getMemberPermissions(
		guildId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildMemberPermissionsResult>> {
		return this.rest.get(`/guilds/${guildId}/permissions/member/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#add-guild-member */
	addMember(
		guildId: string,
		userId: string,
		body: Loose<RESTPutAPIGuildMemberJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIGuildMemberResult>> {
		return this.rest.put(`/guilds/${guildId}/members/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-member */
	editMember(
		guildId: string,
		userId: string,
		body: Loose<RESTPatchAPIGuildMemberJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildMemberResult>> {
		return this.rest.patch(`/guilds/${guildId}/members/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-current-member */
	editCurrentMember(
		guildId: string,
		body: Loose<RESTPatchAPICurrentGuildMemberJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPICurrentGuildMemberResult>> {
		return this.rest.patch(`/guilds/${guildId}/members/@me`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#add-guild-member-role */
	addMemberRole(
		guildId: string,
		userId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIGuildMemberRoleResult>> {
		return this.rest.put(`/guilds/${guildId}/members/${userId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-member-role */
	removeMemberRole(
		guildId: string,
		userId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildMemberRoleResult>> {
		return this.rest.delete(`/guilds/${guildId}/members/${userId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-member */
	removeMember(
		guildId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildMemberResult>> {
		return this.rest.delete(`/guilds/${guildId}/members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-bans */
	getBans(
		guildId: string,
		query?: Loose<RESTGetAPIGuildBansQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildBansResult>> {
		return this.rest.get(`/guilds/${guildId}/bans`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-ban */
	getBan(guildId: string, userId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildBanResult>> {
		return this.rest.get(`/guilds/${guildId}/bans/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-ban */
	createBan(
		guildId: string,
		userId: string,
		body?: Loose<RESTPutAPIGuildBanJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIGuildBanResult>> {
		return this.rest.put(`/guilds/${guildId}/bans/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#remove-guild-ban */
	removeBan(guildId: string, userId: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIGuildBanResult>> {
		return this.rest.delete(`/guilds/${guildId}/bans/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#bulk-guild-ban */
	bulkBan(
		guildId: string,
		body: Loose<RESTPostAPIGuildBulkBanJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildBulkBanResult>> {
		return this.rest.post(`/guilds/${guildId}/bulk-ban`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-roles */
	getRoles(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildRolesResult>> {
		return this.rest.get(`/guilds/${guildId}/roles`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role */
	getRole(guildId: string, roleId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildRoleResult>> {
		return this.rest.get(`/guilds/${guildId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role-permissions */
	getRolePermissions(
		guildId: string,
		roleId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildRolePermissionsResult>> {
		return this.rest.get(`/guilds/${guildId}/permissions/role/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-role-member-counts */
	getRoleMemberCounts(
		guildId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildRoleMemberCountsResult>> {
		return this.rest.get(`/guilds/${guildId}/roles/member-counts`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#create-guild-role */
	createRole(
		guildId: string,
		body: Loose<RESTPostAPIGuildRoleJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildRoleResult>> {
		return this.rest.post(`/guilds/${guildId}/roles`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-role-positions */
	editRolePositions(
		guildId: string,
		body: Loose<RESTPatchAPIGuildRolePositionsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildRolePositionsResult>> {
		return this.rest.patch(`/guilds/${guildId}/roles`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-role */
	editRole(
		guildId: string,
		roleId: string,
		body: Loose<RESTPatchAPIGuildRoleJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildRoleResult>> {
		return this.rest.patch(`/guilds/${guildId}/roles/${roleId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#delete-guild-role */
	deleteRole(guildId: string, roleId: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIGuildRoleResult>> {
		return this.rest.delete(`/guilds/${guildId}/roles/${roleId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-prune-count */
	getPruneCount(
		guildId: string,
		query?: Loose<RESTGetAPIGuildPruneCountQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildPruneCountResult>> {
		return this.rest.get(`/guilds/${guildId}/prune`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#begin-guild-prune */
	beginPrune(
		guildId: string,
		body?: Loose<RESTPostAPIGuildPruneJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildPruneResult>> {
		return this.rest.post(`/guilds/${guildId}/prune`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-voice-regions */
	getVoiceRegions(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildVoiceRegionsResult>> {
		return this.rest.get(`/guilds/${guildId}/regions`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-invites */
	getInvites(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildInvitesResult>> {
		return this.rest.get(`/guilds/${guildId}/invites`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-integrations */
	getIntegrations(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildIntegrationsResult>> {
		return this.rest.get(`/guilds/${guildId}/integrations`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#delete-guild-integration */
	deleteIntegration(
		guildId: string,
		integrationId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildIntegrationResult>> {
		return this.rest.delete(`/guilds/${guildId}/integrations/${integrationId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget-settings */
	getWidgetSettings(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildWidgetSettingsResult>> {
		return this.rest.get(`/guilds/${guildId}/widget`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-widget */
	editWidget(
		guildId: string,
		body: Loose<RESTPatchAPIGuildWidgetSettingsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildWidgetSettingsResult>> {
		return this.rest.patch(`/guilds/${guildId}/widget`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget */
	getWidget(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildWidgetJSONResult>> {
		return this.rest.get(`/guilds/${guildId}/widget.json`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-vanity-url */
	getVanityUrl(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildVanityUrlResult>> {
		return this.rest.get(`/guilds/${guildId}/vanity-url`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-widget-image */
	getWidgetImage(
		guildId: string,
		query?: Loose<RESTGetAPIGuildWidgetImageQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildWidgetImageResult>> {
		return this.rest.get(`/guilds/${guildId}/widget.png`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-welcome-screen */
	getWelcomeScreen(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildWelcomeScreenResult>> {
		return this.rest.get(`/guilds/${guildId}/welcome-screen`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-welcome-screen */
	editWelcomeScreen(
		guildId: string,
		body: Loose<RESTPatchAPIGuildWelcomeScreenJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildWelcomeScreenResult>> {
		return this.rest.patch(`/guilds/${guildId}/welcome-screen`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#get-guild-onboarding */
	getOnboarding(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildOnboardingResult>> {
		return this.rest.get(`/guilds/${guildId}/onboarding`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-onboarding */
	editOnboarding(
		guildId: string,
		body: Loose<RESTPutAPIGuildOnboardingJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIGuildOnboardingResult>> {
		return this.rest.put(`/guilds/${guildId}/onboarding`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild#modify-guild-incident-actions */
	editIncidentActions(
		guildId: string,
		body: Loose<RESTPutAPIGuildIncidentActionsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIGuildIncidentActionsResult>> {
		return this.rest.put(`/guilds/${guildId}/incident-actions`, { ...options, body });
	}
}
