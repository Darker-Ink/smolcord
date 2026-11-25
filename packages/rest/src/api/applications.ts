import type {
	RESTGetAPIApplicationActivityInstanceResult,
	RESTGetAPIApplicationIdentitiesQuery,
	RESTGetAPIApplicationIdentitiesResult,
	RESTGetAPIApplicationIdentityProfileResult,
	RESTGetAPIUserApplicationIdentitiesResult,
	RESTGetCurrentApplicationResult,
	RESTPatchAPIApplicationIdentityProfileJSONBody,
	RESTPatchAPIApplicationIdentityProfileResult,
	RESTPatchCurrentApplicationJSONBody,
	RESTPatchCurrentApplicationResult,
	RESTPostAPIApplicationIdentityDeleteJSONBody,
	RESTPostAPIApplicationIdentityDeleteResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/application
 * @see https://discord.com/developers/docs/resources/application-identity-profile
 */
export class ApplicationsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/application#get-current-application */
	getCurrent(options?: RouteOptions): Promise<RESTGetCurrentApplicationResult> {
		return this.rest.get('/applications/@me', options);
	}

	/** @see https://discord.com/developers/docs/resources/application#edit-current-application */
	editCurrent(
		body: RESTPatchCurrentApplicationJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchCurrentApplicationResult> {
		return this.rest.patch('/applications/@me', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/application#get-application-activity-instance */
	getActivityInstance(
		applicationId: string,
		instanceId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationActivityInstanceResult> {
		return this.rest.get(`/applications/${applicationId}/activity-instances/${instanceId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/application-identity-profile#update-application-identity-profile */
	updateIdentityProfile(
		applicationId: string,
		userId: string,
		providerIssuedUserId: string,
		body: RESTPatchAPIApplicationIdentityProfileJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIApplicationIdentityProfileResult> {
		return this.rest.patch(
			`/applications/${applicationId}/users/${userId}/identities/${encodeURIComponent(providerIssuedUserId)}/profile`,
			{ ...options, body },
		);
	}

	/** @see https://discord.com/developers/docs/resources/application-identity-profile#get-application-identity-profile */
	getIdentityProfile(
		applicationId: string,
		userId: string,
		providerIssuedUserId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationIdentityProfileResult> {
		return this.rest.get(
			`/applications/${applicationId}/users/${userId}/identities/${encodeURIComponent(providerIssuedUserId)}/profile`,
			options,
		);
	}

	/** @see https://discord.com/developers/docs/resources/application-identity-profile#get-application-identities-by-user-id */
	getIdentitiesByUserId(
		userId: string,
		applicationId: string,
		options?: RouteOptions,
	): Promise<RESTGetAPIUserApplicationIdentitiesResult> {
		return this.rest.get(`/users/${userId}/application-identities/${applicationId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/application-identity-profile#get-application-identities-by-external-id */
	getIdentitiesByExternalId(
		applicationId: string,
		providerType: string,
		providerIssuedUserId: string,
		query?: RESTGetAPIApplicationIdentitiesQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIApplicationIdentitiesResult> {
		return this.rest.get(
			`/applications/${applicationId}/application-identities/${encodeURIComponent(providerType)}/${encodeURIComponent(providerIssuedUserId)}`,
			{ ...options, query },
		);
	}

	/** @see https://discord.com/developers/docs/resources/application-identity-profile#delete-application-identity */
	deleteIdentity(
		userId: string,
		applicationId: string,
		providerType: string,
		providerIssuedUserId: string,
		body?: RESTPostAPIApplicationIdentityDeleteJSONBody,
		options?: RouteOptions,
	): Promise<RESTPostAPIApplicationIdentityDeleteResult> {
		return this.rest.post(
			`/users/${userId}/application-identities/${applicationId}/${encodeURIComponent(providerType)}/${encodeURIComponent(providerIssuedUserId)}/delete`,
			{ ...options, body },
		);
	}
}
