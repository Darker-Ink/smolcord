import type {
	RESTDeleteAPIInteractionFollowupResult,
	RESTDeleteAPIInteractionOriginalResponseResult,
	RESTGetAPIInteractionFollowupResult,
	RESTGetAPIInteractionOriginalResponseResult,
	RESTPatchAPIInteractionFollowupJSONBody,
	RESTPatchAPIInteractionFollowupResult,
	RESTPatchAPIInteractionOriginalResponseJSONBody,
	RESTPatchAPIInteractionOriginalResponseResult,
	RESTPostAPIInteractionCallbackJSONBody,
	RESTPostAPIInteractionCallbackQuery,
	RESTPostAPIInteractionCallbackResult,
	RESTPostAPIInteractionCallbackWithResponseResult,
	RESTPostAPIInteractionFollowupJSONBody,
	RESTPostAPIInteractionFollowupResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { FileRouteOptions, RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding
 */
export class InteractionsAPI extends Resource {
	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#create-interaction-response */
	createResponse(
		interactionId: string,
		interactionToken: string,
		body: Loose<RESTPostAPIInteractionCallbackJSONBody>,
		query?: Loose<RESTPostAPIInteractionCallbackQuery>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPostAPIInteractionCallbackResult | RESTPostAPIInteractionCallbackWithResponseResult>> {
		return this.rest.post(`/interactions/${interactionId}/${interactionToken}/callback`, {
			...options,
			body,
			query,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#get-original-interaction-response */
	getOriginalResponse(
		applicationId: string,
		interactionToken: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIInteractionOriginalResponseResult>> {
		return this.rest.get(`/webhooks/${applicationId}/${interactionToken}/messages/@original`, {
			...options,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#edit-original-interaction-response */
	editOriginalResponse(
		applicationId: string,
		interactionToken: string,
		body: Loose<RESTPatchAPIInteractionOriginalResponseJSONBody>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPatchAPIInteractionOriginalResponseResult>> {
		return this.rest.patch(`/webhooks/${applicationId}/${interactionToken}/messages/@original`, {
			...options,
			body,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#delete-original-interaction-response */
	deleteOriginalResponse(
		applicationId: string,
		interactionToken: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIInteractionOriginalResponseResult>> {
		return this.rest.delete(`/webhooks/${applicationId}/${interactionToken}/messages/@original`, {
			...options,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#create-followup-message */
	createFollowup(
		applicationId: string,
		interactionToken: string,
		body: Loose<RESTPostAPIInteractionFollowupJSONBody>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPostAPIInteractionFollowupResult>> {
		return this.rest.post(`/webhooks/${applicationId}/${interactionToken}`, { ...options, body, auth: false });
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#get-followup-message */
	getFollowup(
		applicationId: string,
		interactionToken: string,
		messageId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIInteractionFollowupResult>> {
		return this.rest.get(`/webhooks/${applicationId}/${interactionToken}/messages/${messageId}`, {
			...options,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#edit-followup-message */
	editFollowup(
		applicationId: string,
		interactionToken: string,
		messageId: string,
		body: Loose<RESTPatchAPIInteractionFollowupJSONBody>,
		options?: FileRouteOptions,
	): Promise<Loose<RESTPatchAPIInteractionFollowupResult>> {
		return this.rest.patch(`/webhooks/${applicationId}/${interactionToken}/messages/${messageId}`, {
			...options,
			body,
			auth: false,
		});
	}

	/** @see https://discord.com/developers/docs/interactions/receiving-and-responding#delete-followup-message */
	deleteFollowup(
		applicationId: string,
		interactionToken: string,
		messageId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIInteractionFollowupResult>> {
		return this.rest.delete(`/webhooks/${applicationId}/${interactionToken}/messages/${messageId}`, {
			...options,
			auth: false,
		});
	}
}
