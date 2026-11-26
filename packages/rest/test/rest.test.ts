import { afterAll, describe, expect, test } from 'bun:test';
import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { DiscordAPIError, REST, majorParameter, routeKey } from '../src/index.ts';

type Handler = (req: IncomingMessage, res: ServerResponse, body: string) => void;
const handlers = new Map<string, Handler>();
const server = createServer((req, res) => {
	let body = '';
	req.on('data', (chunk: Buffer) => (body += chunk.toString()));
	req.on('end', () => {
		const path = req.url!.replace('/api/v10', '').split('?')[0]!;
		const handler = handlers.get(`${req.method} ${path}`);
		if (handler) handler(req, res, body);
		else res.writeHead(404).end();
	});
});
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const api = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
const rest = new REST({ token: 'token', api, retries: 2 });

const json = (res: ServerResponse, status: number, data: unknown, headers: Record<string, string> = {}) =>
	res.writeHead(status, { 'content-type': 'application/json', ...headers }).end(JSON.stringify(data));

afterAll(() => server.close());

describe('route keys', () => {
	test('keeps major parameters', () => {
		expect(routeKey('GET', '/channels/123456789012345678/messages/123456789012345678')).toBe(
			'GET/channels/123456789012345678/messages/:id',
		);
		expect(routeKey('PATCH', '/guilds/123456789012345678/members/876543210987654321')).toBe(
			'PATCH/guilds/123456789012345678/members/:id',
		);
		expect(routeKey('POST', '/webhooks/123456789012345678/token?wait=true')).toBe(
			'POST/webhooks/123456789012345678/token',
		);
		expect(routeKey('GET', '/users/123456789012345678')).toBe('GET/users/:id');
	});

	test('collapses reactions', () => {
		expect(
			routeKey('PUT', '/channels/123456789012345678/messages/123456789012345678/reactions/%F0%9F%91%8D/@me'),
		).toBe('PUT/channels/123456789012345678/messages/:id/reactions/:reaction');
	});

	test('major parameter', () => {
		expect(majorParameter('/channels/1/messages')).toBe('1');
		expect(majorParameter('/webhooks/1/abc/messages/2')).toBe('1/abc');
		expect(majorParameter('/users/@me')).toBe('global');
	});
});

describe('requests', () => {
	test('sends auth, reason and query, returns raw json', async () => {
		let seen: IncomingMessage | undefined;
		handlers.set('PATCH /guilds/1', (req, res, body) => {
			seen = req;
			json(res, 200, { id: '1', body: JSON.parse(body) as unknown, query: req.url!.split('?')[1] });
		});
		const result = await rest.patch('/guilds/1', {
			body: { name: 'a' },
			reason: 'nuke attempt ✋',
			query: { a: 1, b: undefined },
		});
		expect(result).toEqual({ id: '1', body: { name: 'a' }, query: 'a=1' });
		expect(seen!.headers.authorization).toBe('Bot token');
		expect(decodeURIComponent(seen!.headers['x-audit-log-reason'] as string)).toBe('nuke attempt ✋');
	});

	test('204 resolves undefined', async () => {
		handlers.set('DELETE /channels/1', (_req, res) => res.writeHead(204).end());
		expect(await rest.delete('/channels/1')).toBeUndefined();
	});

	test('throws DiscordAPIError with the raw errors', async () => {
		handlers.set('POST /channels/2/messages', (_req, res) =>
			json(res, 400, { code: 50035, message: 'Invalid Form Body', errors: { content: {} } }),
		);
		const error = await rest.post('/channels/2/messages', { body: {} }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(DiscordAPIError);
		expect(error).toMatchObject({ status: 400, code: 50035, errors: { content: {} } });
	});

	test('uploads files as multipart', async () => {
		handlers.set('POST /channels/3/messages', (req, res, body) =>
			json(res, 200, {
				type: req.headers['content-type']!.split(';')[0],
				hasPayload: body.includes('payload_json'),
				hasFile: body.includes('hello.txt'),
			}),
		);
		const result = await rest.post('/channels/3/messages', {
			body: { content: 'hi' },
			files: [{ name: 'hello.txt', data: 'hello' }],
		});
		expect(result).toEqual({ type: 'multipart/form-data', hasPayload: true, hasFile: true });
	});

	test('returns binary bodies as an ArrayBuffer', async () => {
		handlers.set('GET /guilds/7/widget.png', (_req, res) =>
			res.writeHead(200, { 'content-type': 'image/png' }).end(Buffer.from([137, 80, 78, 71])),
		);
		const image = await rest.get<ArrayBuffer>('/guilds/7/widget.png');
		expect(image).toBeInstanceOf(ArrayBuffer);
		expect([...new Uint8Array(image)]).toEqual([137, 80, 78, 71]);
	});

	test('sends plain form fields and custom file keys', async () => {
		handlers.set('POST /guilds/8/stickers', (_req, res, body) =>
			json(res, 200, {
				name: body.includes('name="name"'),
				file: body.includes('name="file"'),
				payload: body.includes('payload_json'),
			}),
		);
		const result = await rest.post('/guilds/8/stickers', {
			body: { name: 'a' },
			files: [{ name: 'a.png', data: 'x', key: 'file' }],
			form: true,
		});
		expect(result).toEqual({ name: true, file: true, payload: false });
	});

	test('retries 5xx', async () => {
		let calls = 0;
		handlers.set('GET /channels/4', (_req, res) =>
			++calls < 3 ? res.writeHead(502).end() : json(res, 200, { calls }),
		);
		expect(await rest.get('/channels/4')).toEqual({ calls: 3 });
	});
});

describe('rate limits', () => {
	test('respects bucket limits while allowing concurrency', async () => {
		const times: number[] = [];
		let windowStart = 0;
		let used = 0;
		handlers.set('GET /channels/5/messages', (_req, res) => {
			const now = Date.now();
			if (now - windowStart >= 300) {
				windowStart = now;
				used = 0;
			}
			used++;
			times.push(now);
			const remaining = 2 - used;
			if (remaining < 0) return json(res, 429, { message: 'limited', retry_after: 0.3, global: false });
			json(
				res,
				200,
				{},
				{
					'x-ratelimit-limit': '2',
					'x-ratelimit-remaining': String(remaining),
					'x-ratelimit-reset-after': String((300 - (now - windowStart)) / 1000),
					'x-ratelimit-bucket': 'abc',
				},
			);
		});
		let limited = 0;
		rest.on('rateLimited', () => limited++);
		const started = Date.now();
		await Promise.all(Array.from({ length: 6 }, () => rest.get('/channels/5/messages')));
		expect(limited).toBe(0);
		expect(Date.now() - started).toBeGreaterThanOrEqual(550);
	});

	test('applies the global limit', async () => {
		const limited = new REST({ token: 'token', api, globalLimit: 10 });
		handlers.set('GET /users/@me', (_req, res) => json(res, 200, {}));
		const started = Date.now();
		await Promise.all(Array.from({ length: 25 }, () => limited.get('/users/@me')));
		expect(Date.now() - started).toBeGreaterThanOrEqual(1_900);
	});

	test('retries after a 429', async () => {
		let calls = 0;
		handlers.set('GET /channels/6', (_req, res) =>
			++calls === 1
				? json(
						res,
						429,
						{ message: 'limited', retry_after: 0.1, global: false },
						{ 'x-ratelimit-scope': 'shared' },
					)
				: json(res, 200, { calls }),
		);
		const started = Date.now();
		expect(await rest.get('/channels/6')).toEqual({ calls: 2 });
		expect(Date.now() - started).toBeGreaterThanOrEqual(90);
	});
});
