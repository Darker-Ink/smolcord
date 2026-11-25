export interface DiscordErrorData {
	code: number;
	message: string;
	errors?: unknown;
}

export class DiscordAPIError extends Error {
	readonly status: number;
	readonly code: number;
	/** Field level errors exactly as Discord sent them. */
	readonly errors: unknown;
	readonly method: string;
	readonly url: string;

	constructor(data: DiscordErrorData, status: number, method: string, url: string) {
		super(`${data.message} (${data.code})`);
		this.name = 'DiscordAPIError';
		this.status = status;
		this.code = data.code;
		this.errors = data.errors;
		this.method = method;
		this.url = url;
	}
}

export class HTTPError extends Error {
	readonly status: number;
	readonly body: string;
	readonly method: string;
	readonly url: string;

	constructor(status: number, body: string, method: string, url: string) {
		super(`${method} ${url} failed with ${status}`);
		this.name = 'HTTPError';
		this.status = status;
		this.body = body;
		this.method = method;
		this.url = url;
	}
}
