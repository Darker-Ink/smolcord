import type {
	RESTGetAPIPollAnswerVotersQuery,
	RESTGetAPIPollAnswerVotersResult,
	RESTPostAPIPollExpireResult,
} from 'discord-api-types/v10';
import { Resource } from './resource.ts';
import type { RouteOptions } from './resource.ts';

/**
 * @see https://discord.com/developers/docs/resources/poll
 */
export class PollsAPI extends Resource {
	/** @see https://discord.com/developers/docs/resources/poll#get-answer-voters */
	getAnswerVoters(
		channelId: string,
		messageId: string,
		answerId: number,
		query?: RESTGetAPIPollAnswerVotersQuery,
		options?: RouteOptions,
	): Promise<RESTGetAPIPollAnswerVotersResult> {
		return this.rest.get(`/channels/${channelId}/polls/${messageId}/answers/${answerId}`, { ...options, query });
	}

	/** @see https://discord.com/developers/docs/resources/poll#end-poll */
	end(channelId: string, messageId: string, options?: RouteOptions): Promise<RESTPostAPIPollExpireResult> {
		return this.rest.post(`/channels/${channelId}/polls/${messageId}/expire`, options);
	}
}
