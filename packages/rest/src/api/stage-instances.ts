import type {
	RESTDeleteAPIStageInstanceResult,
	RESTGetAPIStageInstanceResult,
	RESTPatchAPIStageInstanceJSONBody,
	RESTPatchAPIStageInstanceResult,
	RESTPostAPIStageInstanceJSONBody,
	RESTPostAPIStageInstanceResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/stage-instance
 */
export class StageInstancesAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/stage-instance#create-stage-instance */
	create(body: RESTPostAPIStageInstanceJSONBody, options?: RouteOptions): Promise<RESTPostAPIStageInstanceResult> {
		return this.rest.post('/stage-instances', { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/stage-instance#get-stage-instance */
	get(channelId: string, options?: RouteOptions): Promise<RESTGetAPIStageInstanceResult> {
		return this.rest.get(`/stage-instances/${channelId}`, options);
	}

	/** @see https://discord.com/developers/docs/resources/stage-instance#modify-stage-instance */
	edit(
		channelId: string,
		body: RESTPatchAPIStageInstanceJSONBody,
		options?: RouteOptions,
	): Promise<RESTPatchAPIStageInstanceResult> {
		return this.rest.patch(`/stage-instances/${channelId}`, { ...options, body });
	}

	/** @see https://discord.com/developers/docs/resources/stage-instance#delete-stage-instance */
	delete(channelId: string, options?: RouteOptions): Promise<RESTDeleteAPIStageInstanceResult> {
		return this.rest.delete(`/stage-instances/${channelId}`, options);
	}
}
