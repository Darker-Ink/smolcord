export type Compression = 'zlib-stream' | 'zstd-stream';

export interface Decompressor {
	/**
	 * Returns the decompressed message, or `null` if more data is needed.
	 * The returned view is reused and only valid until the next call.
	 */
	push(data: Uint8Array): Uint8Array | null;
	close(): void;
}

export interface SocketHandlers {
	/** Text frames arrive as strings, binary frames as a view that is only valid during the call. */
	message(data: string | Uint8Array): void;
	close(code: number, reason: string): void;
	error?(error: unknown): void;
}

export interface GatewaySocket {
	readonly open: boolean;
	send(data: string | Uint8Array): void;
	/** Closes the socket, no handler is called after this. */
	close(code: number): void;
}

export interface Runtime {
	readonly name: string;
	readonly fetch: typeof fetch;
	readonly compression: readonly Compression[];
	connect(url: string, handlers: SocketHandlers): GatewaySocket;
	createDecompressor(compression: Compression): Decompressor;
}
