import { afterAll, describe, expect, test } from 'bun:test';
import { Client, LocalIdentifyLimiter } from '../src/index.ts';
import type { ClientOptions } from '../src/index.ts';

// A tiny server speaking Discord's gateway protocol, the same way you'd point smolcord at your own gateway.
const role = (name: string) => ({ id: '20', name, permissions: '8', position: 1, color: 0 });
const dispatches = [
	{
		t: 'READY',
		d: {
			v: 10,
			user: { id: '1', username: 'bot' },
			guilds: [{ id: '10', unavailable: true }],
			session_id: 's',
			resume_gateway_url: 'ws://unused',
			application: { id: '1', flags: 0 },
		},
	},
	{
		t: 'GUILD_CREATE',
		d: {
			id: '10',
			name: 'guild',
			owner_id: '2',
			roles: [role('old')],
			channels: [],
			threads: [],
			members: [],
			emojis: [],
			stickers: [],
			voice_states: [],
			presences: [],
			stage_instances: [],
			guild_scheduled_events: [],
			soundboard_sounds: [],
		},
	},
	{ t: 'GUILD_ROLE_UPDATE', d: { guild_id: '10', role: role('new') } },
	{ t: 'SOMETHING_DISCORD_ADDED_LATER', d: { hello: true } },
	{ t: 'TYPING_START', d: { channel_id: '30', user_id: '2' } },
];

const server = Bun.serve({
	port: 0,
	hostname: '127.0.0.1',
	fetch: (req, srv) => (srv.upgrade(req) ? undefined : new Response('no', { status: 400 })),
	websocket: {
		open(ws) {
			ws.send(JSON.stringify({ op: 10, d: { heartbeat_interval: 60_000 } }));
		},
		message(ws, message) {
			if ((JSON.parse(String(message)) as { op: number }).op !== 2) return;
			// Same field order as Discord, which lets unwanted events be skipped without parsing.
			dispatches.forEach((dispatch, i) =>
				ws.send(JSON.stringify({ t: dispatch.t, s: i + 1, op: 0, d: dispatch.d })),
			);
		},
	},
});

afterAll(() => server.stop(true));

const connect = (options: Partial<ClientOptions> = {}) =>
	new Client({
		token: 'token',
		intents: 1,
		url: `ws://127.0.0.1:${server.port}`,
		totalShards: 1,
		identifyLimiter: new LocalIdentifyLimiter(1, 0),
		compression: null,
		...options,
	});

const roleUpdate = (client: Client) =>
	new Promise<{ cached: string | undefined; previous: string | undefined }>((resolve) => {
		client.on('GUILD_ROLE_UPDATE', (data, _shard, previous) => {
			resolve({ cached: client.cache!.roles!.get(data.guild_id, data.role.id)?.name, previous: previous?.name });
		});
	});

describe('client against a custom gateway', () => {
	test('cache-first hands listeners the previous value', async () => {
		const client = connect();
		const update = roleUpdate(client);
		await client.connect();
		expect(await update).toEqual({ cached: 'new', previous: 'old' });
		await client.destroy();
	});

	test('emit-first runs listeners while the cache still holds the old state', async () => {
		const client = connect({ order: 'emit-first' });
		const update = roleUpdate(client);
		await client.connect();
		expect(await update).toEqual({ cached: 'old', previous: undefined });
		await Bun.sleep(10);
		expect(client.cache!.roles!.get('10', '20')?.name).toBe('new');
		await client.destroy();
	});

	test('unknown events still reach listeners and guilds ready fires', async () => {
		const client = connect();
		const unknown = new Promise((resolve) => {
			(client as unknown as { on(event: string, listener: (data: unknown) => void): void }).on(
				'SOMETHING_DISCORD_ADDED_LATER',
				resolve,
			);
		});
		const ready = new Promise((resolve) => client.once('guildsReady', () => resolve(true)));
		await client.connect();
		expect(await unknown).toEqual({ hello: true });
		expect(await ready).toBe(true);
		await client.destroy();
	});

	test('drops events nothing wants but keeps the sequence', async () => {
		const client = connect();
		const seen: string[] = [];
		const done = new Promise((resolve) => {
			(client as unknown as { on(event: string, listener: (data: unknown) => void): void }).on(
				'SOMETHING_DISCORD_ADDED_LATER',
				resolve,
			);
		});
		const shard = () => [...client.gateway.shards.values()][0]!;
		const original = JSON.parse;
		JSON.parse = ((text: string, ...rest: []) => {
			if (text.includes('TYPING_START')) seen.push('parsed typing');
			return original(text, ...rest) as unknown;
		}) as typeof JSON.parse;
		try {
			await client.connect();
			await done;
			await Bun.sleep(20);
		} finally {
			JSON.parse = original;
		}
		expect(seen).toEqual([]);
		expect(shard().session?.sequence).toBe(dispatches.length);
		await client.destroy();
	});

	test('starts parsing an event once something listens to it', async () => {
		const client = connect();
		const typing = new Promise((resolve) => client.on('TYPING_START', resolve));
		await client.connect();
		expect(await typing).toMatchObject({ user_id: '2' });
		await client.destroy();
	});
});
