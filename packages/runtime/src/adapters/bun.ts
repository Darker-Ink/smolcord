import { StreamDecompressor } from '../compression/decompressor.ts';
import { connectWebSocket } from '../sockets/web.ts';
import type { Runtime } from '../types.ts';

/** Bun's native WebSocket is already the fastest option there. */
export const bun: Runtime = {
	name: 'bun',
	fetch: globalThis.fetch,
	compression: ['zstd-stream', 'zlib-stream'],
	connect: (url, handlers) => connectWebSocket(url, handlers),
	createDecompressor: (compression) => new StreamDecompressor(compression),
};
