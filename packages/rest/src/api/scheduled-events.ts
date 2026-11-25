import type {
	RESTDeleteAPIGuildScheduledEventResult,
	RESTGetAPIGuildScheduledEventQuery,
	RESTGetAPIGuildScheduledEventResult,
	RESTGetAPIGuildScheduledEventsQuery,
	RESTGetAPIGuildScheduledEventsResult,
	RESTGetAPIGuildScheduledEventUsersQuery,
	RESTGetAPIGuildScheduledEventUsersResult,
	RESTPatchAPIGuildScheduledEventJSONBody,
	RESTPatchAPIGuildScheduledEventResult,
	RESTPostAPIGuildScheduledEventJSONBody,
	RESTPostAPIGuildScheduledEventResult,
} from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/guild-scheduled-event
 */
export class ScheduledEventsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#list-scheduled-events-for-guild */
	list(
		guildId: string,
		query?: Loose<RESTGetAPIGuildScheduledEventsQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildScheduledEventsResult>> {
		return this.rest.get(`/guilds/${guildId}/scheduled-events`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#create-guild-scheduled-event */
	create(
		guildId: string,
		body: Loose<RESTPostAPIGuildScheduledEventJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPostAPIGuildScheduledEventResult>> {
		return this.rest.post(`/guilds/${guildId}/scheduled-events`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-event */
	get(
		guildId: string,
		eventId: string,
		query?: Loose<RESTGetAPIGuildScheduledEventQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildScheduledEventResult>> {
		return this.rest.get(`/guilds/${guildId}/scheduled-events/${eventId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#modify-guild-scheduled-event */
	edit(
		guildId: string,
		eventId: string,
		body: Loose<RESTPatchAPIGuildScheduledEventJSONBody>,
		options?: RouteOptions,
	): Promise<Loose<RESTPatchAPIGuildScheduledEventResult>> {
		return this.rest.patch(`/guilds/${guildId}/scheduled-events/${eventId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#delete-guild-scheduled-event */
	delete(
		guildId: string,
		eventId: string,
		options?: RouteOptions,
	): Promise<Loose<RESTDeleteAPIGuildScheduledEventResult>> {
		return this.rest.delete(`/guilds/${guildId}/scheduled-events/${eventId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-event-users */
	getUsers(
		guildId: string,
		eventId: string,
		query?: Loose<RESTGetAPIGuildScheduledEventUsersQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIGuildScheduledEventUsersResult>> {
		return this.rest.get(`/guilds/${guildId}/scheduled-events/${eventId}/users`, { ...options, query });
	}
}
