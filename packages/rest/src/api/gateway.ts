import type { RESTGetAPIGatewayBotResult, RESTGetAPIGatewayResult } from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/events/gateway
 */
export class GatewayAPI extends Resource {
	/** @see https://discord.com/developers/docs/events/gateway#get-gateway */
	get(options?: RouteOptions): Promise<RESTGetAPIGatewayResult> {
		return this.rest.get('/gateway', options);
	}

	/** @see https://discord.com/developers/docs/events/gateway#get-gateway-bot */
	getBot(options?: RouteOptions): Promise<RESTGetAPIGatewayBotResult> {
		return this.rest.get('/gateway/bot', options);
	}
}
