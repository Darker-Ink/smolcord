import type {
	RESTDeleteAPIWebhookResult,
	RESTDeleteAPIWebhookWithTokenMessageQuery,
	RESTDeleteAPIWebhookWithTokenMessageResult,
	RESTDeleteAPIWebhookWithTokenResult,
	RESTGetAPIChannelWebhooksResult,
	RESTGetAPIGuildWebhooksResult,
	RESTGetAPIWebhookResult,
	RESTGetAPIWebhookWithTokenMessageQuery,
	RESTGetAPIWebhookWithTokenMessageResult,
	RESTGetAPIWebhookWithTokenResult,
	RESTPatchAPIWebhookJSONBody,
	RESTPatchAPIWebhookResult,
	RESTPatchAPIWebhookWithTokenJSONBody,
	RESTPatchAPIWebhookWithTokenMessageJSONBody,
	RESTPatchAPIWebhookWithTokenMessageQuery,
	RESTPatchAPIWebhookWithTokenMessageResult,
	RESTPatchAPIWebhookWithTokenResult,
	RESTPostAPIChannelWebhookJSONBody,
	RESTPostAPIChannelWebhookResult,
	RESTPostAPIWebhookWithTokenGitHubQuery,
	RESTPostAPIWebhookWithTokenGitHubResult,
	RESTPostAPIWebhookWithTokenGitHubWaitResult,
	RESTPostAPIWebhookWithTokenJSONBody,
	RESTPostAPIWebhookWithTokenQuery,
	RESTPostAPIWebhookWithTokenResult,
	RESTPostAPIWebhookWithTokenSlackQuery,
	RESTPostAPIWebhookWithTokenSlackResult,
	RESTPostAPIWebhookWithTokenSlackWaitResult,
	RESTPostAPIWebhookWithTokenWaitResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { FileRouteOptions, RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/webhook
 */
export class WebhooksAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/webhook#create-webhook */
	create(
		channelId: string,
		body: RESTPostAPIChannelWebhookJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIChannelWebhookResult> {
		return this.rest.post(`/channels/${channelId}/webhooks`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-channel-webhooks */
	getChannelWebhooks(channelId: string, options?: RouteOptions): Promise<RESTGetAPIChannelWebhooksResult> {
		return this.rest.get(`/channels/${channelId}/webhooks`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-guild-webhooks */
	getGuildWebhooks(guildId: string, options?: RouteOptions): Promise<RESTGetAPIGuildWebhooksResult> {
		return this.rest.get(`/guilds/${guildId}/webhooks`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-webhook */
	get(webhookId: string, options?: RouteOptions): Promise<RESTGetAPIWebhookResult> {
		return this.rest.get(`/webhooks/${webhookId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-webhook-with-token */
	getWithToken(
		webhookId: string,
		webhookToken: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIWebhookWithTokenResult> {
		return this.rest.get(`/webhooks/${webhookId}/${webhookToken}`, { ...options, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#modify-webhook */
	edit(
		webhookId: string,
		body: RESTPatchAPIWebhookJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIWebhookResult> {
		return this.rest.patch(`/webhooks/${webhookId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#modify-webhook-with-token */
	editWithToken(
		webhookId: string,
		webhookToken: string,
		body: RESTPatchAPIWebhookWithTokenJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIWebhookWithTokenResult> {
		return this.rest.patch(`/webhooks/${webhookId}/${webhookToken}`, { ...options, body, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#delete-webhook */
	delete(webhookId: string, options?: RouteOptions): Promise<RESTDeleteAPIWebhookResult> {
		return this.rest.delete(`/webhooks/${webhookId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#delete-webhook-with-token */
	deleteWithToken(
		webhookId: string,
		webhookToken: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIWebhookWithTokenResult> {
		return this.rest.delete(`/webhooks/${webhookId}/${webhookToken}`, { ...options, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#execute-webhook */
	execute(
		webhookId: string,
		webhookToken: string,
		body: RESTPostAPIWebhookWithTokenJSONBody,
		query?: RESTPostAPIWebhookWithTokenQuery,
		options?: FileRouteOptions,
	): Promise<RESTPostAPIWebhookWithTokenResult | RESTPostAPIWebhookWithTokenWaitResult> {
		return this.rest.post(`/webhooks/${webhookId}/${webhookToken}`, { ...options, body, query, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#execute-slack-compatible-webhook */
	executeSlackCompatible(
		webhookId: string,
		webhookToken: string,
		body: unknown,
		query?: RESTPostAPIWebhookWithTokenSlackQuery,
		options?: RouteOptions,
	): Promise<RESTPostAPIWebhookWithTokenSlackResult | RESTPostAPIWebhookWithTokenSlackWaitResult> {
		return this.rest.post(`/webhooks/${webhookId}/${webhookToken}/slack`, {
			...options,
			body,
			query,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/resources/webhook#execute-github-compatible-webhook */
	executeGitHubCompatible(
		webhookId: string,
		webhookToken: string,
		body: unknown,
		query?: RESTPostAPIWebhookWithTokenGitHubQuery,
		options?: RouteOptions,
	): Promise<RESTPostAPIWebhookWithTokenGitHubResult | RESTPostAPIWebhookWithTokenGitHubWaitResult> {
		return this.rest.post(`/webhooks/${webhookId}/${webhookToken}/github`, {
			...options,
			body,
			query,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-webhook-message */
	getMessage(
		webhookId: string,
		webhookToken: string,
		messageId: string,
		query?: RESTGetAPIWebhookWithTokenMessageQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIWebhookWithTokenMessageResult> {
		return this.rest.get(`/webhooks/${webhookId}/${webhookToken}/messages/${messageId}`, {
			...options,
			query,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/resources/webhook#edit-webhook-message */
	editMessage(
		webhookId: string,
		webhookToken: string,
		messageId: string,
		body: RESTPatchAPIWebhookWithTokenMessageJSONBody,
		query?: RESTPatchAPIWebhookWithTokenMessageQuery,
		options?: FileRouteOptions,
	): Promise<RESTPatchAPIWebhookWithTokenMessageResult> {
		return this.rest.patch(`/webhooks/${webhookId}/${webhookToken}/messages/${messageId}`, {
			...options,
			body,
			query,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/resources/webhook#delete-webhook-message */
	deleteMessage(
		webhookId: string,
		webhookToken: string,
		messageId: string,
		query?: RESTDeleteAPIWebhookWithTokenMessageQuery,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIWebhookWithTokenMessageResult> {
		return this.rest.delete(`/webhooks/${webhookId}/${webhookToken}/messages/${messageId}`, {
			...options,
			query,
			auth: false,
		});
	}
}
