const MAJOR_RESOURCES = new Set(['channels', 'guilds', 'webhooks']);
const SNOWFLAKE = /^\d{16,20}$/;

/**
 * Turns a path into the key rate limits are tracked under. Top level resource ids are kept since limits apply per resource.
 * @see https://discord.com/developers/docs/topics/rate-limits
 */
export const routeKey = (method: string, path: string): string => {
	const query = path.indexOf('?');
	const segments = (query === -1 ? path : path.slice(0, query)).split('/');
	const major = MAJOR_RESOURCES.has(segments[1] ?? '');
	let key = method;
	for (let i = 1; i < segments.length; i++) {
		const segment = segments[i]!;
		if (segments[i - 1] === 'reactions') {
			key += '/:reaction';
			break;
		}
		const keep = major && (i === 2 || (i === 3 && segments[1] === 'webhooks'));
		key += keep || !SNOWFLAKE.test(segment) ? `/${segment}` : '/:id';
	}
	return key;
};

/**
 * The part of a route that limits are scoped to, e.g. the channel id.
 */
export const majorParameter = (path: string): string => {
	const segments = path.split('/', 4);
	if (!MAJOR_RESOURCES.has(segments[1] ?? '')) return 'global';
	return segments[1] === 'webhooks' && segments[3] ? `${segments[2]}/${segments[3]}` : (segments[2] ?? 'global');
};
