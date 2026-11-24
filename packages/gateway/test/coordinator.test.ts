import { afterAll, describe, expect, test } from 'bun:test';
import type { AddressInfo } from 'node:net';
import { Coordinator, LocalIdentifyLimiter, RemoteIdentifyLimiter } from '../src/index.ts';

const info = { url: 'wss://gateway.discord.gg', totalShards: 4, maxConcurrency: 2 };
const coordinator = new Coordinator({ info, secret: 'hunter2', limiter: new LocalIdentifyLimiter(2, 200) });
const server = await coordinator.listen(0, '127.0.0.1');
const { port } = server.address() as AddressInfo;
const clients: RemoteIdentifyLimiter[] = [];
const connect = (secret = 'hunter2') => {
	const client = RemoteIdentifyLimiter.connect({ host: '127.0.0.1', port, secret });
	clients.push(client);
	return client;
};

afterAll(() => {
	for (const client of clients) client.close();
	server.close();
});

describe('LocalIdentifyLimiter', () => {
	test('spaces identifies per rate limit key', async () => {
		const limiter = new LocalIdentifyLimiter(2, 100);
		const started = performance.now();
		const times: number[] = [];
		await Promise.all(
			[0, 1, 2, 3].map((id) => limiter.acquire(id).then(() => times.push(performance.now() - started))),
		);
		expect(times.filter((t) => t < 50)).toHaveLength(2);
		expect(times.filter((t) => t >= 90)).toHaveLength(2);
	});

	test('aborts while waiting', async () => {
		const limiter = new LocalIdentifyLimiter(1, 10_000);
		await limiter.acquire(0);
		const controller = new AbortController();
		const waiting = limiter.acquire(0, controller.signal);
		controller.abort(new Error('stop'));
		expect(await waiting.catch((error: unknown) => error)).toHaveProperty('message', 'stop');
	});
});

describe('Coordinator over TCP', () => {
	test('shares gateway info', async () => {
		expect(await connect().info()).toEqual(info);
	});

	test('shares identify buckets between clients', async () => {
		const [a, b] = [connect(), connect()];
		const started = performance.now();
		const times = await Promise.all(
			[a.acquire(0), b.acquire(2), a.acquire(1), b.acquire(3)].map((p) =>
				p.then(() => performance.now() - started),
			),
		);
		expect(times[0]! < 150 && times[2]! < 150).toBe(true);
		expect(times[1]! >= 180 && times[3]! >= 180).toBe(true);
	});

	test('rejects a wrong secret', async () => {
		expect(
			await connect('nope')
				.info()
				.catch((error: unknown) => error),
		).toBeInstanceOf(Error);
	});
});
