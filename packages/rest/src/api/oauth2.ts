import type {
	RESTGetAPIOAuth2CurrentApplicationResult,
	RESTGetAPIOAuth2CurrentAuthorizationResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/topics/oauth2
 */
export class OAuth2API extends Resource {
	/** @see https://discord.com/developers/docs/topics/oauth2#get-current-bot-application-information */
	getCurrentBotApplicationInformation(
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIOAuth2CurrentApplicationResult>> {
		return this.rest.get('/oauth2/applications/@me', options);
	}

	/** @see https://discord.com/developers/docs/topics/oauth2#get-current-authorization-information */
	getCurrentAuthorizationInformation(
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIOAuth2CurrentAuthorizationResult>> {
		return this.rest.get('/oauth2/@me', options);
	}
}
