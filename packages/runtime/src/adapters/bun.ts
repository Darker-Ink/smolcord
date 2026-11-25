import { StreamDecompressor } from '../compression/decompressor.ts';
import type { Runtime } from '../types.ts';

export const bun: Runtime = {
	name: 'bun',
	WebSocket: globalThis.WebSocket,
	fetch: globalThis.fetch,
	compression: ['zstd-stream', 'zlib-stream'],
	createDecompressor: (compression) => new StreamDecompressor(compression),
};
