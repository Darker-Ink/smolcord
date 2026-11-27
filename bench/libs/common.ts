// Shared by every library runner. The runner is told what to count, and reports packets per second
// measured from the first counted dispatch to the last, so connection setup isn't part of the number.

export const config = {
	encoding: (process.env.ENCODING ?? 'json') as 'json' | 'etf',
	compress: (process.env.COMPRESS ?? 'none') as 'none' | 'zlib-stream' | 'zstd-stream',
	scenario: (process.env.SCENARIO ?? 'messages') as 'guilds' | 'messages',
	count: Number(process.env.COUNT ?? 50_000),
	token: 'MTAwMDAwMDAwMDAwMDAwMDAwMQ.mock.token',
	gateway: 'wss://127.0.0.1',
	api: 'https://127.0.0.1/api',
};

export const target = config.scenario === 'guilds' ? 'GUILD_CREATE' : 'MESSAGE_CREATE';

let seen = 0;
let started = 0;

/** Call once per processed packet of the measured type. */
export const tick = (): void => {
	if (seen === 0) started = performance.now();
	if (++seen < config.count) return;
	const seconds = (performance.now() - started) / 1000;
	const rate = Math.round((config.count - 1) / seconds);
	// Heap still alive after a full collection, what the library keeps around.
	setTimeout(() => {
		const bun = (globalThis as { Bun?: { gc(force: boolean): void } }).Bun;
		const gc = (globalThis as { gc?: () => void }).gc;
		if (bun) bun.gc(true);
		else gc?.();
		const heap = Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
		console.log(JSON.stringify({ rate, heap }));
		process.exit(0);
	}, 100);
};

setTimeout(
	() => {
		console.log(JSON.stringify({ error: `timed out after ${seen} packets` }));
		process.exit(1);
	},
	Number(process.env.TIMEOUT ?? 120_000),
).unref();
