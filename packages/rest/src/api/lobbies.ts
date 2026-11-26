import type { Loose } from '@smolcord/runtime';
import type {
	RESTDeleteAPILobbyMemberResult,
	RESTDeleteAPILobbyResult,
	RESTGetAPILobbyMessagesQuery,
	RESTGetAPILobbyMessagesResult,
	RESTGetAPILobbyResult,
	RESTPatchAPILobbyChannelLinkingJSONBody,
	RESTPatchAPILobbyChannelLinkingResult,
	RESTPatchAPILobbyJSONBody,
	RESTPatchAPILobbyResult,
	RESTPostAPILobbyChannelInviteResult,
	RESTPostAPILobbyJSONBody,
	RESTPostAPILobbyMembersBulkJSONBody,
	RESTPostAPILobbyMembersBulkResult,
	RESTPostAPILobbyMessageJSONBody,
	RESTPostAPILobbyMessageResult,
	RESTPostAPILobbyResult,
	RESTPutAPILobbyJSONBody,
	RESTPutAPILobbyMemberJSONBody,
	RESTPutAPILobbyMemberResult,
	RESTPutAPILobbyMessageModerationMetadataJSONBody,
	RESTPutAPILobbyMessageModerationMetadataResult,
	RESTPutAPILobbyResult,
} from '@smolcord/types';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/lobby
 */
export class LobbiesAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/lobby#create-lobby */
	create(body: Loose<RESTPostAPILobbyJSONBody>, options?: RouteOptions): Promise<Loose<RESTPostAPILobbyResult>> {
		return this.rest.post('/lobbies', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#create-or-join-lobby */
	createOrJoin(body: Loose<RESTPutAPILobbyJSONBody>, options?: RouteOptions): Promise<Loose<RESTPutAPILobbyResult>> {
		return this.rest.put('/lobbies', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#get-lobby */
	get(lobbyId: string, options?: RouteOptions): Promise<Loose<RESTGetAPILobbyResult>> {
		return this.rest.get(`/lobbies/${lobbyId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/lobby#modify-lobby */
	edit(
		lobbyId: string,
		body: Loose<RESTPatchAPILobbyJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPILobbyResult>> {
		return this.rest.patch(`/lobbies/${lobbyId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#delete-lobby */
	delete(lobbyId: string, options?: RouteOptions): Promise<RESTDeleteAPILobbyResult> {
		return this.rest.delete(`/lobbies/${lobbyId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/lobby#add-a-member-to-a-lobby */
	addMember(
		lobbyId: string,
		userId: string,
		body: Loose<RESTPutAPILobbyMemberJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPILobbyMemberResult>> {
		return this.rest.put(`/lobbies/${lobbyId}/members/${userId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#bulk-update-lobby-members */
	bulkUpdateMembers(
		lobbyId: string,
		body: Loose<RESTPostAPILobbyMembersBulkJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPILobbyMembersBulkResult>> {
		return this.rest.post(`/lobbies/${lobbyId}/members/bulk`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#remove-a-member-from-a-lobby */
	removeMember(lobbyId: string, userId: string, options?: RouteOptions): Promise<RESTDeleteAPILobbyMemberResult> {
		return this.rest.delete(`/lobbies/${lobbyId}/members/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/lobby#leave-lobby */
	leave(lobbyId: string, options?: RouteOptions): Promise<RESTDeleteAPILobbyMemberResult> {
		return this.rest.delete(`/lobbies/${lobbyId}/members/@me`, options);
	}

	/** @see https://discord.com/developers/docs/resources/lobby#link-channel-to-lobby */
	linkChannel(
		lobbyId: string,
		body: Loose<RESTPatchAPILobbyChannelLinkingJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPILobbyChannelLinkingResult>> {
		return this.rest.patch(`/lobbies/${lobbyId}/channel-linking`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#unlink-channel-from-lobby */
	unlinkChannel(lobbyId: string, options?: RouteOptions): Promise<Loose<RESTPatchAPILobbyChannelLinkingResult>> {
		return this.rest.patch(`/lobbies/${lobbyId}/channel-linking`, { ...options, body: {} });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#send-lobby-message */
	sendMessage(
		lobbyId: string,
		body: Loose<RESTPostAPILobbyMessageJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPILobbyMessageResult>> {
		return this.rest.post(`/lobbies/${lobbyId}/messages`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#get-lobby-messages */
	getMessages(
		lobbyId: string,
		query?: Loose<RESTGetAPILobbyMessagesQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPILobbyMessagesResult>> {
		return this.rest.get(`/lobbies/${lobbyId}/messages`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#update-lobby-message-moderation-metadata */
	updateMessageModerationMetadata(
		lobbyId: string,
		messageId: string,
		body: RESTPutAPILobbyMessageModerationMetadataJSONBody,
		options?: RouteOptions,
	): Promise<RESTPutAPILobbyMessageModerationMetadataResult> {
		return this.rest.put(`/lobbies/${lobbyId}/messages/${messageId}/moderation-metadata`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/lobby#create-lobby-channel-invite-for-self */
	createChannelInviteForSelf(
		lobbyId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPILobbyChannelInviteResult>> {
		return this.rest.post(`/lobbies/${lobbyId}/members/@me/invites`, options);
	}

	/** @see https://discord.com/developers/docs/resources/lobby#create-lobby-channel-invite-for-user */
	createChannelInviteForUser(
		lobbyId: string,
		userId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPILobbyChannelInviteResult>> {
		return this.rest.post(`/lobbies/${lobbyId}/members/${userId}/invites`, options);
	}
}
