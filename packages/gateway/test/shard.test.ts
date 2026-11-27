import { afterAll, expect, test } from 'bun:test';
import { Shard } from '../src/index.ts';

const dispatches = [
	{ t: 'READY', d: { session_id: 's', resume_gateway_url: 'ws://unused', user: { id: '1' }, guilds: [] } },
	{ t: 'TYPING_START', d: { user_id: '2' } },
	{ t: 'MESSAGE_CREATE', d: { id: '3' } },
	{ t: 'TYPING_START', d: { user_id: '4' } },
];

const server = Bun.serve({
	port: 0,
	hostname: '127.0.0.1',
	fetch: (req, srv) => (srv.upgrade(req) ? undefined : new Response('no', { status: 400 })),
	websocket: {
		open(ws) {
			ws.send(JSON.stringify({ t: null, s: null, op: 10, d: { heartbeat_interval: 60_000 } }));
		},
		message(ws) {
			dispatches.forEach(({ t, d }, i) => ws.send(JSON.stringify({ t, s: i + 1, op: 0, d })));
		},
	},
});

afterAll(() => server.stop(true));

test('disabled events are dropped but still count towards the sequence', async () => {
	const shard = new Shard({
		id: 0,
		total: 1,
		token: 'token',
		intents: 1,
		url: `ws://127.0.0.1:${server.port}`,
		compression: null,
		disabledEvents: ['TYPING_START'],
	});
	const seen: string[] = [];
	shard.on('dispatch', (payload) => seen.push(payload.t));
	await shard.connect();
	await Bun.sleep(50);
	expect(seen).toEqual(['READY', 'MESSAGE_CREATE']);
	expect(shard.session?.sequence).toBe(4);
	shard.destroy();
});
