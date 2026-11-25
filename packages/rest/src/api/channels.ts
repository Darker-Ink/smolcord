import type {
	RESTDeleteAPIChannelPermissionResult,
	RESTDeleteAPIChannelRecipientResult,
	RESTDeleteAPIChannelResult,
	RESTDeleteAPIChannelThreadMembersResult,
	RESTGetAPIChannelInvitesResult,
	RESTGetAPIChannelMemberPermissionsQuery,
	RESTGetAPIChannelMemberPermissionsResult,
	RESTGetAPIChannelResult,
	RESTGetAPIChannelRolePermissionsQuery,
	RESTGetAPIChannelRolePermissionsResult,
	RESTGetAPIChannelThreadMemberQuery,
	RESTGetAPIChannelThreadMemberResult,
	RESTGetAPIChannelThreadMembersQuery,
	RESTGetAPIChannelThreadMembersResult,
	RESTGetAPIChannelThreadsArchivedPrivateResult,
	RESTGetAPIChannelThreadsArchivedPublicResult,
	RESTGetAPIChannelThreadsArchivedQuery,
	RESTGetAPIChannelUsersThreadsArchivedResult,
	RESTPatchAPIChannelJSONBody,
	RESTPatchAPIChannelResult,
	RESTPostAPIChannelFollowersJSONBody,
	RESTPostAPIChannelFollowersResult,
	RESTPostAPIChannelInviteJSONBody,
	RESTPostAPIChannelInviteResult,
	RESTPostAPIChannelMessagesThreadsJSONBody,
	RESTPostAPIChannelMessagesThreadsResult,
	RESTPostAPIChannelThreadsJSONBody,
	RESTPostAPIChannelThreadsResult,
	RESTPostAPIChannelTypingResult,
	RESTPostAPIGuildForumThreadsJSONBody,
	RESTPutAPIChannelPermissionJSONBody,
	RESTPutAPIChannelPermissionResult,
	RESTPutAPIChannelRecipientJSONBody,
	RESTPutAPIChannelRecipientResult,
	RESTPutAPIChannelThreadMembersResult,
	RESTPutAPIChannelVoiceStatusJSONBody,
	RESTPutAPIChannelVoiceStatusResult,
} from 'discord-api-types/v10';
import type { RawFile } from '../core/rest.ts';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { FileRouteOptions, RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/channel
 */
export class ChannelsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/channel#get-channel */
	get(channelId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIChannelResult>> {
		return this.rest.get(`/channels/${channelId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#modify-channel */
	edit(
		channelId: string,
		body: Loose<RESTPatchAPIChannelJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIChannelResult>> {
		return this.rest.patch(`/channels/${channelId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#get-channel-member-permissions */
	getMemberPermissions(
		channelId: string,
		userId: string,
		query?: Loose<RESTGetAPIChannelMemberPermissionsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelMemberPermissionsResult>> {
		return this.rest.get(`/channels/${channelId}/permissions/member/${userId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#get-channel-role-permissions */
	getRolePermissions(
		channelId: string,
		roleId: string,
		query?: Loose<RESTGetAPIChannelRolePermissionsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelRolePermissionsResult>> {
		return this.rest.get(`/channels/${channelId}/permissions/role/${roleId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#set-voice-channel-status */
	setVoiceStatus(
		channelId: string,
		body: Loose<RESTPutAPIChannelVoiceStatusJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIChannelVoiceStatusResult>> {
		return this.rest.put(`/channels/${channelId}/voice-status`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#deleteclose-channel */
	delete(channelId: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIChannelResult>> {
		return this.rest.delete(`/channels/${channelId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#edit-channel-permissions */
	editPermissions(
		channelId: string,
		overwriteId: string,
		body: Loose<RESTPutAPIChannelPermissionJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIChannelPermissionResult>> {
		return this.rest.put(`/channels/${channelId}/permissions/${overwriteId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#get-channel-invites */
	getInvites(channelId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIChannelInvitesResult>> {
		return this.rest.get(`/channels/${channelId}/invites`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#create-channel-invite */
	createInvite(
		channelId: string,
		body: Loose<RESTPostAPIChannelInviteJSONBody>,
		targetUsersFile?: RawFile,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIChannelInviteResult>> {
		return this.rest.post(`/channels/${channelId}/invites`, {
			...options,
			body,
			files: targetUsersFile ? [{ ...targetUsersFile, key: 'target_users_file' }] : undefined,
		});
	}

	/** @see https://discord.com/developers/docs/resources/channel#delete-channel-permission */
	deletePermission(
		channelId: string,
		overwriteId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIChannelPermissionResult>> {
		return this.rest.delete(`/channels/${channelId}/permissions/${overwriteId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#follow-announcement-channel */
	followAnnouncement(
		channelId: string,
		body: Loose<RESTPostAPIChannelFollowersJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIChannelFollowersResult>> {
		return this.rest.post(`/channels/${channelId}/followers`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#trigger-typing-indicator */
	triggerTyping(channelId: string, options?: RouteOptions): Promise<Loose<RESTPostAPIChannelTypingResult>> {
		return this.rest.post(`/channels/${channelId}/typing`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#group-dm-add-recipient */
	groupDmAddRecipient(
		channelId: string,
		userId: string,
		body: Loose<RESTPutAPIChannelRecipientJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIChannelRecipientResult>> {
		return this.rest.put(`/channels/${channelId}/recipients/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#group-dm-remove-recipient */
	groupDmRemoveRecipient(
		channelId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIChannelRecipientResult>> {
		return this.rest.delete(`/channels/${channelId}/recipients/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#start-thread-from-message */
	startThreadFromMessage(
		channelId: string,
		messageId: string,
		body: Loose<RESTPostAPIChannelMessagesThreadsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIChannelMessagesThreadsResult>> {
		return this.rest.post(`/channels/${channelId}/messages/${messageId}/threads`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#start-thread-without-message */
	startThreadWithoutMessage(
		channelId: string,
		body: Loose<RESTPostAPIChannelThreadsJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIChannelThreadsResult>> {
		return this.rest.post(`/channels/${channelId}/threads`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#start-thread-in-forum-or-media-channel */
	startThreadInForumOrMediaChannel(
		channelId: string,
		body: Loose<RESTPostAPIGuildForumThreadsJSONBody>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPostAPIChannelThreadsResult>> {
		return this.rest.post(`/channels/${channelId}/threads`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/channel#join-thread */
	joinThread(channelId: string, options?: RouteOptions): Promise<Loose<RESTPutAPIChannelThreadMembersResult>> {
		return this.rest.put(`/channels/${channelId}/thread-members/@me`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#add-thread-member */
	addThreadMember(
		channelId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIChannelThreadMembersResult>> {
		return this.rest.put(`/channels/${channelId}/thread-members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#leave-thread */
	leaveThread(channelId: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIChannelThreadMembersResult>> {
		return this.rest.delete(`/channels/${channelId}/thread-members/@me`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#remove-thread-member */
	removeThreadMember(
		channelId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIChannelThreadMembersResult>> {
		return this.rest.delete(`/channels/${channelId}/thread-members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/channel#get-thread-member */
	getThreadMember(
		channelId: string,
		userId: string,
		query?: Loose<RESTGetAPIChannelThreadMemberQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelThreadMemberResult>> {
		return this.rest.get(`/channels/${channelId}/thread-members/${userId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#list-thread-members */
	listThreadMembers(
		channelId: string,
		query?: Loose<RESTGetAPIChannelThreadMembersQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelThreadMembersResult>> {
		return this.rest.get(`/channels/${channelId}/thread-members`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#list-public-archived-threads */
	listPublicArchivedThreads(
		channelId: string,
		query?: Loose<RESTGetAPIChannelThreadsArchivedQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelThreadsArchivedPublicResult>> {
		return this.rest.get(`/channels/${channelId}/threads/archived/public`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#list-private-archived-threads */
	listPrivateArchivedThreads(
		channelId: string,
		query?: Loose<RESTGetAPIChannelThreadsArchivedQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelThreadsArchivedPrivateResult>> {
		return this.rest.get(`/channels/${channelId}/threads/archived/private`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/channel#list-joined-private-archived-threads */
	listJoinedPrivateArchivedThreads(
		channelId: string,
		query?: Loose<RESTGetAPIChannelThreadsArchivedQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIChannelUsersThreadsArchivedResult>> {
		return this.rest.get(`/channels/${channelId}/users/@me/threads/archived/private`, { ...options, query });
	}
}
