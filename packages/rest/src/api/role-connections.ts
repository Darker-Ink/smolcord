import type {
	RESTGetAPIApplicationRoleConnectionMetadataResult,
	RESTPutAPIApplicationRoleConnectionMetadataJSONBody,
	RESTPutAPIApplicationRoleConnectionMetadataResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/application-role-connection-metadata
 */
export class RoleConnectionsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/application-role-connection-metadata#get-application-role-connection-metadata-records */
	getMetadataRecords(
		applicationId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIApplicationRoleConnectionMetadataResult>> {
		return this.rest.get(`/applications/${applicationId}/role-connections/metadata`, options);
	}

	/** @see https://discord.com/developers/docs/resources/application-role-connection-metadata#update-application-role-connection-metadata-records */
	updateMetadataRecords(
		applicationId: string,
		body: Loose<RESTPutAPIApplicationRoleConnectionMetadataJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIApplicationRoleConnectionMetadataResult>> {
		return this.rest.put(`/applications/${applicationId}/role-connections/metadata`, { ...options, body });
	}
}
