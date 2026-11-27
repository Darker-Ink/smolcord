import type { GatewaySocket, SocketHandlers } from '../types.ts';

/**
 * Wraps a standard `WebSocket`, Bun's native one or Node's built in one.
 */
export const connectWebSocket = (
	url: string,
	handlers: SocketHandlers,
	WebSocketClass: typeof WebSocket = globalThis.WebSocket,
): GatewaySocket => {
	const ws = new WebSocketClass(url);
	ws.binaryType = 'arraybuffer';
	ws.onmessage = (event: MessageEvent<string | ArrayBuffer>) => {
		const data = event.data;
		handlers.message(typeof data === 'string' ? data : new Uint8Array(data));
	};
	ws.onclose = (event) => {
		handlers.close(event.code, event.reason);
	};
	ws.onerror = (event) => handlers.error?.(event);

	return {
		get open() {
			return ws.readyState === 1;
		},
		send: (data) => {
			ws.send(data);
		},
		close: (code) => {
			ws.onmessage = ws.onclose = ws.onerror = null;
			if (ws.readyState === 0 || ws.readyState === 1) ws.close(code);
		},
	};
};
