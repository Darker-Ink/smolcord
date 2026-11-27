import { afterAll, describe, expect, test } from 'bun:test';
import { connectNodeSocket } from '../src/index.ts';
import type { GatewaySocket } from '../src/index.ts';

const received: (string | Uint8Array)[] = [];
const server = Bun.serve({
	port: 0,
	hostname: '127.0.0.1',
	fetch: (req, srv) => (srv.upgrade(req) ? undefined : new Response('no', { status: 400 })),
	websocket: {
		open(ws) {
			ws.send('hello');
			ws.send(new Uint8Array([1, 2, 3]));
			ws.send('x'.repeat(70_000));
		},
		message(ws, message) {
			received.push(message);
			if (message === 'close me') ws.close(4321, 'bye');
		},
	},
});
const url = `ws://127.0.0.1:${server.port}/?v=10`;

afterAll(() => server.stop(true));

const connect = () => {
	const messages: (string | Uint8Array)[] = [];
	let closed: [number, string] | null = null;
	const socket: GatewaySocket = connectNodeSocket(url, {
		message: (data) => messages.push(typeof data === 'string' ? data : new Uint8Array(data)),
		close: (code, reason) => {
			closed = [code, reason];
		},
	});
	return { socket, messages, closed: () => closed };
};

const until = async (check: () => boolean) => {
	for (let i = 0; i < 200 && !check(); i++) await Bun.sleep(10);
};

describe('NodeSocket', () => {
	test('receives text, binary and extended length frames', async () => {
		const { messages, socket } = connect();
		await until(() => messages.length === 3);
		expect(messages[0]).toBe('hello');
		expect([...(messages[1] as Uint8Array)]).toEqual([1, 2, 3]);
		expect((messages[2] as string).length).toBe(70_000);
		socket.close(1000);
	});

	test('sends masked frames the server can read', async () => {
		const { socket } = connect();
		await until(() => socket.open);
		socket.send('{"op":1,"d":null}');
		socket.send(new Uint8Array([9, 8, 7]));
		await until(() => received.length >= 2);
		expect(received[0]).toBe('{"op":1,"d":null}');
		expect([...(received[1] as Uint8Array)]).toEqual([9, 8, 7]);
		socket.close(1000);
	});

	test('reports the close code and reason from the server', async () => {
		const { socket, closed } = connect();
		await until(() => socket.open);
		socket.send('close me');
		await until(() => closed() !== null);
		expect(closed()).toEqual([4321, 'bye']);
		expect(socket.open).toBe(false);
	});

	test('calls no handler after closing locally', async () => {
		const { socket, closed, messages } = connect();
		await until(() => socket.open);
		socket.close(4900);
		await Bun.sleep(50);
		expect(closed()).toBeNull();
		expect(messages.length).toBeLessThanOrEqual(3);
	});
});
