import type { APIGroupDMChannel } from 'discord-api-types/v10';

/**
 * @see https://discord.com/developers/docs/resources/user#create-group-dm
 */
export interface RESTPostAPICurrentUserCreateGroupDMChannelJSONBody {
	access_tokens: string[];
	nicks?: Record<string, string>;
}

export type RESTPostAPICurrentUserCreateGroupDMChannelResult = APIGroupDMChannel;
