import type { RESTGetAPIAuditLogQuery, RESTGetAPIAuditLogResult } from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/audit-log
 */
export class AuditLogsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/audit-log#get-guild-audit-log */
	get(
		guildId: string,
		query?: Loose<RESTGetAPIAuditLogQuery>,
		options?: RouteOptions,
	): Promise<Loose<RESTGetAPIAuditLogResult>> {
		return this.rest.get(`/guilds/${guildId}/audit-logs`, { ...options, query });
	}
}
