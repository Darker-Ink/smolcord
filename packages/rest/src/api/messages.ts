import type {
	RESTDeleteAPIChannelAllMessageReactionsResult,
	RESTDeleteAPIChannelMessageOwnReactionResult,
	RESTDeleteAPIChannelMessageReactionResult,
	RESTDeleteAPIChannelMessageResult,
	RESTDeleteAPIChannelMessagesPinResult,
	RESTDeleteAPIChannelMessageUserReactionResult,
	RESTGetAPIChannelMessageReactionUsersQuery,
	RESTGetAPIChannelMessageReactionUsersResult,
	RESTGetAPIChannelMessageResult,
	RESTGetAPIChannelMessagesPinsQuery,
	RESTGetAPIChannelMessagesPinsResult,
	RESTGetAPIChannelMessagesQuery,
	RESTGetAPIChannelMessagesResult,
	RESTGetAPIGuildMessagesSearchQuery,
	RESTGetAPIGuildMessagesSearchResult,
	RESTPatchAPIChannelMessageJSONBody,
	RESTPatchAPIChannelMessageResult,
	RESTPostAPIChannelMessageCrosspostResult,
	RESTPostAPIChannelMessageJSONBody,
	RESTPostAPIChannelMessageResult,
	RESTPostAPIChannelMessagesBulkDeleteJSONBody,
	RESTPostAPIChannelMessagesBulkDeleteResult,
	RESTPutAPIChannelMessageReactionResult,
	RESTPutAPIChannelMessagesPinResult,
} from 'discord-api-types/v10';
import { encodeEmoji, Resource } from './resource.ts';
import type { FileRouteOptions, RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/message
 */
export class MessagesAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/message#get-channel-messages */
	list(
		channelId: string,
		query?: RESTGetAPIChannelMessagesQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIChannelMessagesResult> {
		return this.rest.get(`/channels/${channelId}/messages`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/message#search-guild-messages */
	search(
		guildId: string,
		query?: RESTGetAPIGuildMessagesSearchQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIGuildMessagesSearchResult> {
		return this.rest.get(`/guilds/${guildId}/messages/search`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/message#get-channel-message */
	get(channelId: string, messageId: string, options?: RouteOptions): Promise<RESTGetAPIChannelMessageResult> {
		return this.rest.get(`/channels/${channelId}/messages/${messageId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/message#create-message */
	create(
		channelId: string,
		body: RESTPostAPIChannelMessageJSONBody,
		options?: FileRouteOptions,
	): Promise<RESTPostAPIChannelMessageResult> {
		return this.rest.post(`/channels/${channelId}/messages`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/message#crosspost-message */
	crosspost(
		channelId: string,
		messageId: string,
		options?: RouteOptions,
	): Promise<RESTPostAPIChannelMessageCrosspostResult> {
		return this.rest.post(`/channels/${channelId}/messages/${messageId}/crosspost`, options);
	}

	/** @see https://discord.com/developers/docs/resources/message#create-reaction */
	addReaction(
		channelId: string,
		messageId: string,
		emoji: string,
		options?: RouteOptions,
	): Promise<RESTPutAPIChannelMessageReactionResult> {
		return this.rest.put(
			`/channels/${channelId}/messages/${messageId}/reactions/${encodeEmoji(emoji)}/@me`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/resources/message#delete-own-reaction */
	deleteOwnReaction(
		channelId: string,
		messageId: string,
		emoji: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIChannelMessageOwnReactionResult> {
		return this.rest.delete(
			`/channels/${channelId}/messages/${messageId}/reactions/${encodeEmoji(emoji)}/@me`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/resources/message#delete-user-reaction */
	deleteUserReaction(
		channelId: string,
		messageId: string,
		emoji: string,
		userId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIChannelMessageUserReactionResult> {
		return this.rest.delete(
			`/channels/${channelId}/messages/${messageId}/reactions/${encodeEmoji(emoji)}/${userId}`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/resources/message#get-reactions */
	getReactions(
		channelId: string,
		messageId: string,
		emoji: string,
		query?: RESTGetAPIChannelMessageReactionUsersQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIChannelMessageReactionUsersResult> {
		return this.rest.get(`/channels/${channelId}/messages/${messageId}/reactions/${encodeEmoji(emoji)}`, {
			...options,
			query,
		});
	}

	/** @see https://discord.com/developers/docs/resources/message#delete-all-reactions */
	deleteAllReactions(
		channelId: string,
		messageId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIChannelAllMessageReactionsResult> {
		return this.rest.delete(`/channels/${channelId}/messages/${messageId}/reactions`, options);
	}

	/** @see https://discord.com/developers/docs/resources/message#delete-all-reactions-for-emoji */
	deleteAllReactionsForEmoji(
		channelId: string,
		messageId: string,
		emoji: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIChannelMessageReactionResult> {
		return this.rest.delete(
			`/channels/${channelId}/messages/${messageId}/reactions/${encodeEmoji(emoji)}`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/resources/message#edit-message */
	edit(
		channelId: string,
		messageId: string,
		body: RESTPatchAPIChannelMessageJSONBody,
		options?: FileRouteOptions,
	): Promise<RESTPatchAPIChannelMessageResult> {
		return this.rest.patch(`/channels/${channelId}/messages/${messageId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/message#delete-message */
	delete(channelId: string, messageId: string, options?: RouteOptions): Promise<RESTDeleteAPIChannelMessageResult> {
		return this.rest.delete(`/channels/${channelId}/messages/${messageId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/message#bulk-delete-messages */
	bulkDelete(
		channelId: string,
		body: RESTPostAPIChannelMessagesBulkDeleteJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIChannelMessagesBulkDeleteResult> {
		return this.rest.post(`/channels/${channelId}/messages/bulk-delete`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/message#get-channel-pins */
	getPins(
		channelId: string,
		query?: RESTGetAPIChannelMessagesPinsQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIChannelMessagesPinsResult> {
		return this.rest.get(`/channels/${channelId}/messages/pins`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/message#pin-message */
	pin(channelId: string, messageId: string, options?: RouteOptions): Promise<RESTPutAPIChannelMessagesPinResult> {
		return this.rest.put(`/channels/${channelId}/messages/pins/${messageId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/message#unpin-message */
	unpin(
		channelId: string,
		messageId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIChannelMessagesPinResult> {
		return this.rest.delete(`/channels/${channelId}/messages/pins/${messageId}`, options);
	}
}
