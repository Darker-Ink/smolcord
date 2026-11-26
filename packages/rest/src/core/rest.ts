import { APIBaseURL, APIVersion } from '@smolcord/constants';
import { detectRuntime, Emitter } from '@smolcord/runtime';
import type { Runtime } from '@smolcord/runtime';
import { Bucket } from './bucket.ts';
import { DiscordAPIError, HTTPError } from './errors.ts';
import type { DiscordErrorData } from './errors.ts';
import { majorParameter, routeKey } from './route.ts';

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RawFile {
	name: string;
	data: Blob | Uint8Array | string;
	contentType?: string;
	/** Form field name. @default `files[index]` */
	key?: string;
}

/** Arrays are sent as repeated keys, `null` and `undefined` values are skipped. */
export type Query = object | URLSearchParams;

export interface RequestOptions {
	/** Sent as JSON, or as `payload_json` when there are files. */
	body?: unknown;
	files?: RawFile[] | undefined;
	/** Send body fields as plain form fields instead of `payload_json`, some upload routes require it. */
	form?: boolean | undefined;
	query?: Query | undefined;
	/** Audit log reason. */
	reason?: string | undefined;
	headers?: Record<string, string> | undefined;
	/** @default true */
	auth?: boolean | undefined;
	signal?: AbortSignal | undefined;
}

export interface RESTOptions {
	/** Bot token, without the `Bot ` prefix. */
	token?: string;
	/** @default 'Bot' */
	authPrefix?: 'Bot' | 'Bearer';
	/** Change this to route requests through a proxy. @default 'https://discord.com/api' */
	api?: string;
	/** @default 10 */
	version?: number;
	runtime?: Runtime;
	/** Requests per second across all routes. @default 50 */
	globalLimit?: number;
	/** Retries for network errors and 5xx responses. @default 3 */
	retries?: number;
	/** @default 15_000 */
	timeout?: number;
	userAgent?: string;
}

export interface RateLimitInfo {
	method: Method;
	path: string;
	route: string;
	bucket: string | null;
	scope: string;
	global: boolean;
	retryAfter: number;
}

export interface RESTEvents {
	rateLimited: [info: RateLimitInfo];
	response: [method: Method, path: string, response: Response, ms: number];
}

const MAX_RATE_LIMIT_RETRIES = 10;
const SWEEP_INTERVAL = 5 * 60_000;

export class REST extends Emitter<RESTEvents> {
	readonly runtime: Runtime;
	token: string | undefined;

	#options: RESTOptions;
	#base: string;
	#global: Bucket;
	#hashes = new Map<string, string>();
	#buckets = new Map<string, Bucket>();
	#sweeper: ReturnType<typeof setInterval>;

	constructor(options: RESTOptions = {}) {
		super();
		this.#options = options;
		this.token = options.token;
		this.runtime = options.runtime ?? detectRuntime();
		this.#base = `${options.api ?? APIBaseURL}/v${options.version ?? APIVersion}`;
		this.#global = new Bucket(options.globalLimit ?? 50, 1_000);
		this.#sweeper = setInterval(() => {
			this.#sweep();
		}, SWEEP_INTERVAL);
		this.#sweeper.unref();
	}

	get<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
		return this.request<T>('GET', path, options);
	}

	post<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
		return this.request<T>('POST', path, options);
	}

	put<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
		return this.request<T>('PUT', path, options);
	}

	patch<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
		return this.request<T>('PATCH', path, options);
	}

	delete<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
		return this.request<T>('DELETE', path, options);
	}

	/**
	 * Sends a request to any route, e.g. `rest.request('GET', '/users/@me')`. Resolves with the raw JSON body.
	 */
	async request<T = unknown>(method: Method, path: string, options: RequestOptions = {}): Promise<T> {
		const route = routeKey(method, path);
		const major = majorParameter(path);
		const url = this.#url(path, options.query);
		const init = this.#init(method, options);
		const usesGlobal = options.auth !== false && !path.startsWith('/interactions/');
		let failures = 0;
		let rateLimits = 0;

		for (;;) {
			const bucket = this.#bucket(route, major);
			await bucket.acquire();
			if (usesGlobal) await this.#global.acquire();

			const started = performance.now();
			let response: Response;
			try {
				response = await this.runtime.fetch(url, {
					...init,
					signal: this.#signal(options.signal),
				});
			} catch (error) {
				bucket.release();
				if (options.signal?.aborted || ++failures > (this.#options.retries ?? 3)) throw error;
				continue;
			}
			this.emit('response', method, path, response, performance.now() - started);

			const headers = response.headers;
			const hash = headers.get('x-ratelimit-bucket');
			if (hash !== null && this.#hashes.get(route) !== hash) this.#hashes.set(route, hash);
			const limit = headers.get('x-ratelimit-limit');
			bucket.update(
				limit === null ? null : Number(limit),
				Number(headers.get('x-ratelimit-remaining')),
				Number(headers.get('x-ratelimit-reset-after')) * 1_000,
			);

			if (response.status === 429) {
				const body = (await response.json().catch(() => ({}))) as { retry_after?: number; global?: boolean };
				const retryAfter = (body.retry_after ?? Number(headers.get('retry-after'))) * 1_000;
				const scope = headers.get('x-ratelimit-scope') ?? (body.global ? 'global' : 'user');
				const global = scope === 'global' || body.global === true;
				if (global) this.#global.block(retryAfter);
				else this.#bucket(route, major).block(retryAfter);
				this.emit('rateLimited', { method, path, route, bucket: hash, scope, global, retryAfter });
				if (++rateLimits > MAX_RATE_LIMIT_RETRIES) throw await this.#error(response, body, method, url);
				continue;
			}

			if (response.status >= 500 && ++failures <= (this.#options.retries ?? 3)) {
				await response.body?.cancel();
				continue;
			}

			if (response.status === 204) return undefined as T;
			if (!response.ok) throw await this.#error(response, null, method, url);
			const type = headers.get('content-type') ?? '';
			if (type.startsWith('application/json')) return (await response.json()) as T;
			return (type.startsWith('text/') ? await response.text() : await response.arrayBuffer()) as T;
		}
	}

	#bucket(route: string, major: string): Bucket {
		const key = `${this.#hashes.get(route) ?? route}:${major}`;
		let bucket = this.#buckets.get(key);
		if (!bucket) {
			bucket = new Bucket();
			this.#buckets.set(key, bucket);
		}
		return bucket;
	}

	#url(path: string, query: Query | undefined): string {
		if (!query) return this.#base + path;
		let params: URLSearchParams;
		if (query instanceof URLSearchParams) params = query;
		else {
			params = new URLSearchParams();
			for (const [key, value] of Object.entries(query)) {
				if (value === undefined || value === null) continue;
				if (Array.isArray(value)) for (const item of value) params.append(key, String(item));
				else params.append(key, String(value));
			}
		}
		const search = params.toString();
		return search ? `${this.#base}${path}?${search}` : this.#base + path;
	}

	#init(method: Method, options: RequestOptions): RequestInit {
		const headers: Record<string, string> = {
			'User-Agent': this.#options.userAgent ?? 'DiscordBot (https://github.com/Darker-Ink/smolcord, 0.0.0)',
			...options.headers,
		};
		if (options.auth !== false) {
			if (!this.token) throw new Error('A token is required for authenticated requests');
			headers.Authorization = `${this.#options.authPrefix ?? 'Bot'} ${this.token}`;
		}
		if (options.reason !== undefined) headers['X-Audit-Log-Reason'] = encodeURIComponent(options.reason);

		let body: FormData | string | undefined;
		if (options.files?.length) {
			const form = new FormData();
			options.files.forEach((file, i) => {
				const data =
					file.data instanceof Blob
						? file.data
						: new Blob([file.data], file.contentType ? { type: file.contentType } : {});
				form.append(file.key ?? `files[${i}]`, data, file.name);
			});
			if (options.body !== undefined) {
				if (options.form)
					for (const [key, value] of Object.entries(options.body as object))
						form.append(key, typeof value === 'string' ? value : JSON.stringify(value));
				else form.append('payload_json', JSON.stringify(options.body));
			}
			body = form;
		} else if (options.body !== undefined) {
			headers['Content-Type'] = 'application/json';
			body = JSON.stringify(options.body);
		}

		return body === undefined ? { method, headers } : { method, headers, body };
	}

	#signal(signal: AbortSignal | undefined): AbortSignal {
		const timeout = AbortSignal.timeout(this.#options.timeout ?? 15_000);
		return signal ? AbortSignal.any([signal, timeout]) : timeout;
	}

	async #error(response: Response, body: unknown, method: string, url: string): Promise<DiscordAPIError | HTTPError> {
		const text = body === null ? await response.text() : JSON.stringify(body);
		try {
			const data = JSON.parse(text) as DiscordErrorData;
			if (typeof data.code === 'number') return new DiscordAPIError(data, response.status, method, url);
		} catch {
			// Not JSON.
		}
		return new HTTPError(response.status, text, method, url);
	}

	#sweep(): void {
		for (const [key, bucket] of this.#buckets) if (bucket.idle) this.#buckets.delete(key);
	}
}
