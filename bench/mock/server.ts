import { readFileSync } from 'node:fs';
import zlib from 'node:zlib';
import type { ServerWebSocket } from 'bun';
import { decode, encode } from '../../packages/etf/src/index.ts';
import { guild, message, ready, SETUP_CHANNEL_ID, SETUP_GUILD_ID } from './payloads.ts';

// A fake Discord: REST answers gateway discovery, the gateway sends HELLO, waits for IDENTIFY, then blasts
// READY followed by COUNT dispatches. Every frame is encoded and compressed up front, so the server costs
// next to nothing while clients are measured. Fresh connections always start a new compression stream,
// so one precomputed sequence works for every connection with the same settings.

const SCENARIO = (process.env.SCENARIO ?? 'messages') as 'guilds' | 'messages';
const COUNT = Number(process.env.COUNT ?? 50_000);
const PORT = Number(process.env.PORT ?? 443);

type Frame = string | Uint8Array;
interface Connection {
	frames: Frame[];
	encoding: string;
	index: number;
	started: boolean;
}

// Same field order as Discord.
const dispatch = (t: string, s: number, d: unknown) => ({ t, s, op: 0, d });

// Exactly what Discord sends, some libraries only parse a bare `application/json`.
const json = (data: unknown) => new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json' } });

const payloads = (() => {
	const list: object[] = [{ op: 10, d: { heartbeat_interval: 3_600_000, _trace: ['mock'] } }];
	let seq = 1;
	list.push(dispatch('READY', seq++, ready()));
	if (SCENARIO === 'messages') list.push(dispatch('GUILD_CREATE', seq++, guild(SETUP_GUILD_ID, SETUP_CHANNEL_ID)));
	for (let i = 0; i < COUNT; i++)
		list.push(
			SCENARIO === 'guilds'
				? dispatch('GUILD_CREATE', seq++, guild())
				: dispatch('MESSAGE_CREATE', seq++, message()),
		);
	// Lets runners that ignore the flood know when it's over.
	list.push(dispatch('BENCH_END', seq++, {}));
	return list;
})();

interface NativeStream {
	_handle: { writeSync(...args: unknown[]): void };
	_writeState: Uint32Array;
}

/** Same trick as the runtime decompressor: drive the native handle directly to keep one context across frames. */
const syncStream = (stream: unknown, flush: number) => {
	const { _handle: handle, _writeState: state } = stream as NativeStream;
	return (input: Uint8Array): Uint8Array => {
		const chunks: Uint8Array[] = [];
		let offset = 0;
		let available = input.byteLength;
		for (;;) {
			const out = new Uint8Array(1024 * 1024);
			handle.writeSync(flush, input, offset, available, out, 0, out.byteLength);
			const [outLeft = 0, inLeft = 0] = state;
			chunks.push(out.subarray(0, out.byteLength - outLeft));
			offset += available - inLeft;
			available = inLeft;
			if (outLeft !== 0 && available === 0) break;
		}
		return chunks.length === 1 ? chunks[0]!.slice() : new Uint8Array(Buffer.concat(chunks));
	};
};

const cache = new Map<string, Frame[]>();

const framesFor = (encoding: string, compress: string): Frame[] => {
	const key = `${encoding}:${compress}`;
	let frames = cache.get(key);
	if (frames) return frames;
	const encoded = payloads.map((payload) => (encoding === 'etf' ? encode(payload) : JSON.stringify(payload)));
	if (compress === 'zlib-stream' || compress === 'zstd-stream') {
		const compressor =
			compress === 'zlib-stream'
				? syncStream(zlib.createDeflate({ level: 6 }), zlib.constants.Z_SYNC_FLUSH)
				: syncStream(zlib.createZstdCompress(), zlib.constants.ZSTD_e_flush);
		frames = encoded.map((frame) => compressor(typeof frame === 'string' ? Buffer.from(frame) : frame));
	} else frames = encoded;
	cache.set(key, frames);
	return frames;
};

const pump = (ws: ServerWebSocket<Connection>) => {
	const data = ws.data;
	while (data.index < data.frames.length) {
		if (ws.send(data.frames[data.index++]!) === -1) return;
	}
};

const server = Bun.serve<Connection>({
	port: PORT,
	hostname: '127.0.0.1',
	tls: {
		cert: readFileSync(new URL('../.certs/cert.pem', import.meta.url)),
		key: readFileSync(new URL('../.certs/key.pem', import.meta.url)),
	},
	fetch(req, srv) {
		const url = new URL(req.url);
		if (url.pathname.endsWith('/gateway/bot') || url.pathname.endsWith('/gateway'))
			return json({
				url: 'wss://127.0.0.1',
				shards: 1,
				session_start_limit: { total: 1000, remaining: 1000, reset_after: 0, max_concurrency: 1 },
			});
		if (url.pathname.endsWith('/users/@me')) return json(ready().user);
		if (url.pathname.endsWith('/oauth2/applications/@me')) return json({ id: ready().application.id, flags: 0 });
		const encoding = url.searchParams.get('encoding') ?? 'json';
		const frames = framesFor(encoding, url.searchParams.get('compress') ?? 'none');
		if (srv.upgrade(req, { data: { frames, encoding, index: 0, started: false } })) return undefined;
		return new Response('not found', { status: 404 });
	},
	websocket: {
		maxPayloadLength: 64 * 1024 * 1024,
		backpressureLimit: 16 * 1024 * 1024,
		perMessageDeflate: false,
		open(ws) {
			// Some clients only start reading after the upgrade completes, give them a moment like Discord does.
			setTimeout(() => ws.send(ws.data.frames[ws.data.index++]!), 20);
		},
		message(ws, raw) {
			if (ws.data.started) return;
			const payload = (
				ws.data.encoding === 'etf' && typeof raw !== 'string' ? decode(raw) : JSON.parse(String(raw))
			) as { op: number };
			if (payload.op !== 2) return;
			ws.data.started = true;
			pump(ws);
		},
		drain: pump,
	},
});

// Precompute up front so the first connection isn't slowed down by encoding.
for (const encoding of (process.env.ENCODINGS ?? 'json').split(','))
	for (const compress of (process.env.COMPRESSIONS ?? 'none').split(',')) framesFor(encoding, compress);
console.log(`ready ${server.port}`);
