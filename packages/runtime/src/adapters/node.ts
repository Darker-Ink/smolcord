import { StreamDecompressor } from '../compression/decompressor.ts';
import { connectNodeSocket } from '../sockets/node.ts';
import { connectWebSocket } from '../sockets/web.ts';
import type { Runtime } from '../types.ts';

/** Only the built in WebSocket goes through HTTP proxies. */
const useProxy = (): boolean =>
	process.env.NODE_USE_ENV_PROXY === '1' && Boolean(process.env.HTTPS_PROXY ?? process.env.https_proxy);

export const node: Runtime = {
	name: 'node',
	fetch: globalThis.fetch,
	compression: ['zstd-stream', 'zlib-stream'],
	connect: (url, handlers) => (useProxy() ? connectWebSocket(url, handlers) : connectNodeSocket(url, handlers)),
	createDecompressor: (compression) => new StreamDecompressor(compression),
};
