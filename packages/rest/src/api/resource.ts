import type { RawFile, RequestOptions, REST } from '../core/rest.ts';

export type RouteOptions = Pick<RequestOptions, 'reason' | 'signal' | 'headers' | 'auth'>;

export interface FileRouteOptions extends RouteOptions {
	files?: RawFile[];
}

/**
 * Base for the route helpers. Extend a resource class to add or override endpoints.
 */
export class Resource {
	readonly rest: REST;

	constructor(rest: REST) {
		this.rest = rest;
	}
}

/** Emojis in routes are either `name:id` or a unicode emoji. */
export const encodeEmoji = (emoji: string): string => encodeURIComponent(emoji);
