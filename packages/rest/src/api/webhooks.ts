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
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { FileRouteOptions, RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/webhook
 */
export class WebhooksAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/webhook#create-webhook */
	create(
		channelId: string,
		body: Loose<RESTPostAPIChannelWebhookJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIChannelWebhookResult>> {
		return this.rest.post(`/channels/${channelId}/webhooks`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-channel-webhooks */
	getChannelWebhooks(channelId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIChannelWebhooksResult>> {
		return this.rest.get(`/channels/${channelId}/webhooks`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-guild-webhooks */
	getGuildWebhooks(guildId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIGuildWebhooksResult>> {
		return this.rest.get(`/guilds/${guildId}/webhooks`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-webhook */
	get(webhookId: string, options?: RouteOptions): Promise<Loose<RESTGetAPIWebhookResult>> {
		return this.rest.get(`/webhooks/${webhookId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#get-webhook-with-token */
	getWithToken(
		webhookId: string,
		webhookToken: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIWebhookWithTokenResult>> {
		return this.rest.get(`/webhooks/${webhookId}/${webhookToken}`, { ...options, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#modify-webhook */
	edit(
		webhookId: string,
		body: Loose<RESTPatchAPIWebhookJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIWebhookResult>> {
		return this.rest.patch(`/webhooks/${webhookId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#modify-webhook-with-token */
	editWithToken(
		webhookId: string,
		webhookToken: string,
		body: Loose<RESTPatchAPIWebhookWithTokenJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIWebhookWithTokenResult>> {
		return this.rest.patch(`/webhooks/${webhookId}/${webhookToken}`, { ...options, body, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#delete-webhook */
	delete(webhookId: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIWebhookResult>> {
		return this.rest.delete(`/webhooks/${webhookId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/webhook#delete-webhook-with-token */
	deleteWithToken(
		webhookId: string,
		webhookToken: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIWebhookWithTokenResult>> {
		return this.rest.delete(`/webhooks/${webhookId}/${webhookToken}`, { ...options, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#execute-webhook */
	execute(
		webhookId: string,
		webhookToken: string,
		body: Loose<RESTPostAPIWebhookWithTokenJSONBody>,
		query?: Loose<RESTPostAPIWebhookWithTokenQuery>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPostAPIWebhookWithTokenResult | RESTPostAPIWebhookWithTokenWaitResult>> {
		return this.rest.post(`/webhooks/${webhookId}/${webhookToken}`, { ...options, body, query, auth: false });
	}

	/** @see https://discord.com/developers/docs/resources/webhook#execute-slack-compatible-webhook */
	executeSlackCompatible(
		webhookId: string,
		webhookToken: string,
		body: unknown,
		query?: Loose<RESTPostAPIWebhookWithTokenSlackQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIWebhookWithTokenSlackResult | RESTPostAPIWebhookWithTokenSlackWaitResult>> {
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
		query?: Loose<RESTPostAPIWebhookWithTokenGitHubQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIWebhookWithTokenGitHubResult | RESTPostAPIWebhookWithTokenGitHubWaitResult>> {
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
		query?: Loose<RESTGetAPIWebhookWithTokenMessageQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIWebhookWithTokenMessageResult>> {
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
		body: Loose<RESTPatchAPIWebhookWithTokenMessageJSONBody>,
		query?: Loose<RESTPatchAPIWebhookWithTokenMessageQuery>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPatchAPIWebhookWithTokenMessageResult>> {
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
		query?: Loose<RESTDeleteAPIWebhookWithTokenMessageQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIWebhookWithTokenMessageResult>> {
		return this.rest.delete(`/webhooks/${webhookId}/${webhookToken}/messages/${messageId}`, {
			...options,
			query,
			auth: false,
		});
	}
}
