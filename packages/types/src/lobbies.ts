import type { APIChannel, APIUser, MessageFlags, MessageType, Snowflake } from 'discord-api-types/v10';

/**
 * @see https://discord.com/developers/docs/resources/lobby#lobby-object
 */
export interface APILobby {
	id: Snowflake;
	application_id: Snowflake;
	metadata: Record<string, string> | null;
	members: APILobbyMember[];
	linked_channel?: APIChannel;
}

/**
 * @see https://discord.com/developers/docs/resources/lobby#lobby-member-object
 */
export interface APILobbyMember {
	id: Snowflake;
	metadata?: Record<string, string> | null;
	flags?: number;
	additional_name?: string;
}

/**
 * @see https://discord.com/developers/docs/resources/lobby#lobby-message-object
 */
export interface APILobbyMessage {
	id: Snowflake;
	type: MessageType;
	content: string;
	lobby_id: Snowflake;
	channel_id: Snowflake;
	author: APIUser;
	lobby_member?: { additional_name: string };
	metadata?: Record<string, string> | null;
	moderation_metadata?: Record<string, string> | null;
	flags: MessageFlags;
	application_id: Snowflake;
}

/**
 * @see https://discord.com/developers/docs/resources/lobby#lobby-invite-object
 */
export interface APILobbyInvite {
	code: string;
}

export interface RESTAPILobbyMember {
	id: Snowflake;
	metadata?: Record<string, string> | null;
	flags?: number;
	additional_name?: string | null;
}

/**
 * @see https://discord.com/developers/docs/resources/lobby#create-lobby
 */
export interface RESTPostAPILobbyJSONBody {
	metadata?: Record<string, string> | null;
	members?: RESTAPILobbyMember[];
	idle_timeout_seconds?: number;
}

export type RESTPostAPILobbyResult = APILobby;

/**
 * @see https://discord.com/developers/docs/resources/lobby#create-or-join-lobby
 */
export interface RESTPutAPILobbyJSONBody {
	secret: string;
	idle_timeout_seconds?: number;
	lobby_metadata?: Record<string, string> | null;
	member_metadata?: Record<string, string> | null;
}

export type RESTPutAPILobbyResult = APILobby;

export type RESTGetAPILobbyResult = APILobby;

/**
 * @see https://discord.com/developers/docs/resources/lobby#modify-lobby
 */
export type RESTPatchAPILobbyJSONBody = RESTPostAPILobbyJSONBody;

export type RESTPatchAPILobbyResult = APILobby;

export type RESTDeleteAPILobbyResult = never;

/**
 * @see https://discord.com/developers/docs/resources/lobby#add-a-member-to-a-lobby
 */
export type RESTPutAPILobbyMemberJSONBody = Omit<RESTAPILobbyMember, 'id'>;

export type RESTPutAPILobbyMemberResult = APILobbyMember;

/**
 * @see https://discord.com/developers/docs/resources/lobby#bulk-update-lobby-members
 */
export type RESTPostAPILobbyMembersBulkJSONBody = (RESTAPILobbyMember & { remove_member?: boolean })[];

export type RESTPostAPILobbyMembersBulkResult = APILobbyMember[];

export type RESTDeleteAPILobbyMemberResult = never;

/**
 * @see https://discord.com/developers/docs/resources/lobby#link-channel-to-lobby
 */
export interface RESTPatchAPILobbyChannelLinkingJSONBody {
	channel_id?: Snowflake;
}

export type RESTPatchAPILobbyChannelLinkingResult = APILobby;

/**
 * @see https://discord.com/developers/docs/resources/lobby#send-lobby-message
 */
export interface RESTPostAPILobbyMessageJSONBody {
	content: string;
	metadata?: Record<string, string> | null;
	flags?: number;
}

export type RESTPostAPILobbyMessageResult = APILobbyMessage;

/**
 * @see https://discord.com/developers/docs/resources/lobby#get-lobby-messages
 */
export interface RESTGetAPILobbyMessagesQuery {
	limit?: number;
}

export type RESTGetAPILobbyMessagesResult = APILobbyMessage[];

/**
 * @see https://discord.com/developers/docs/resources/lobby#update-lobby-message-moderation-metadata
 */
export type RESTPutAPILobbyMessageModerationMetadataJSONBody = Record<string, string>;

export type RESTPutAPILobbyMessageModerationMetadataResult = never;

export type RESTPostAPILobbyChannelInviteResult = APILobbyInvite;
