import type {
	RESTDeleteAPIInviteResult,
	RESTGetAPIInviteQuery,
	RESTGetAPIInviteResult,
	RESTGetAPIInviteTargetUsersJobStatusResult,
	RESTGetAPIInviteTargetUsersResult,
	RESTPutAPIInviteTargetUsersResult,
} from 'discord-api-types/v10';
import type { RawFile } from '../core/rest.ts';
import type { Loose } from '@smolcord/runtime';
import type {
	RESTDeleteAPIInviteTargetUserResult,
	RESTPostAPIInviteTargetUsersBulkJSONBody,
	RESTPostAPIInviteTargetUsersBulkResult,
	RESTPutAPIInviteTargetUserResult,
} from '@smolcord/types';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/invite
 */
export class InvitesAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/invite#get-invite */
	get(
		code: string,
		query?: Loose<RESTGetAPIInviteQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIInviteResult>> {
		return this.rest.get(`/invites/${code}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/invite#delete-invite */
	delete(code: string, options?: RouteOptions): Promise<Loose<RESTDeleteAPIInviteResult>> {
		return this.rest.delete(`/invites/${code}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/invite#get-target-users */
	getTargetUsers(code: string, options?: RouteOptions): Promise<Loose<RESTGetAPIInviteTargetUsersResult>> {
		return this.rest.get(`/invites/${code}/target-users`, options);
	}

	/** @see https://discord.com/developers/docs/resources/invite#add-target-user */
	addTargetUser(code: string, userId: string, options?: RouteOptions): Promise<RESTPutAPIInviteTargetUserResult> {
		return this.rest.put(`/invites/${code}/target-users/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/invite#remove-target-user */
	removeTargetUser(
		code: string,
		userId: string,
		options?: RouteOptions,
	): Promise<RESTDeleteAPIInviteTargetUserResult> {
		return this.rest.delete(`/invites/${code}/target-users/${userId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/invite#update-target-users */
	updateTargetUsers(
		code: string,
		file: RawFile,
		options?: RouteOptions,
	): Promise<Loose<RESTPutAPIInviteTargetUsersResult>> {
		return this.rest.put(`/invites/${code}/target-users`, {
			...options,
			files: [{ ...file, key: 'target_users_file' }],
		});
	}

	/** @see https://discord.com/developers/docs/resources/invite#bulk-add-target-users */
	bulkAddTargetUsers(
		code: string,
		body: Loose<RESTPostAPIInviteTargetUsersBulkJSONBody>,
		options?: RouteOptions,
	): Promise<RESTPostAPIInviteTargetUsersBulkResult> {
		return this.rest.post(`/invites/${code}/target-users/bulk-add`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/invite#bulk-delete-target-users */
	bulkDeleteTargetUsers(
		code: string,
		body: Loose<RESTPostAPIInviteTargetUsersBulkJSONBody>,
		options?: RouteOptions,
	): Promise<RESTPostAPIInviteTargetUsersBulkResult> {
		return this.rest.post(`/invites/${code}/target-users/bulk-delete`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/invite#get-target-users-job-status */
	getTargetUsersJobStatus(
		code: string,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIInviteTargetUsersJobStatusResult>> {
		return this.rest.get(`/invites/${code}/target-users/job-status`, options);
	}
}
