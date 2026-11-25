import type { RESTGetAPIGatewayBotResult, RESTGetAPIGatewayResult } from 'discord-api-types/v10';
import type { Loose } from '@smolcord/runtime';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/events/gateway
 */
export class GatewayAPI extends Resource {
	/** @see https://discord.com/developers/docs/events/gateway#get-gateway */
	get(options?: RouteOptions): Promise<Loose<RESTGetAPIGatewayResult>> {
		return this.rest.get('/gateway', options);
	}

	/** @see https://discord.com/developers/docs/events/gateway#get-gateway-bot */
	getBot(options?: RouteOptions): Promise<Loose<RESTGetAPIGatewayBotResult>> {
		return this.rest.get('/gateway/bot', options);
	}
}
