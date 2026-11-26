import type { Snowflake } from 'discord-api-types/v10';

export type RESTPutAPIInviteTargetUserResult = never;

export type RESTDeleteAPIInviteTargetUserResult = never;

/**
 * @see https://discord.com/developers/docs/resources/invite#bulk-add-target-users
 */
export interface RESTPostAPIInviteTargetUsersBulkJSONBody {
	user_ids: Snowflake[];
}

export type RESTPostAPIInviteTargetUsersBulkResult = never;
