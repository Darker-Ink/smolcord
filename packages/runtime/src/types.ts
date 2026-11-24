export type Compression = 'zlib-stream' | 'zstd-stream';

export interface Decompressor {
	/**
	 * Returns the decompressed message, or `null` if more data is needed.
	 * The returned view is reused and only valid until the next call.
	 */
	push(data: Uint8Array): Uint8Array | null;
	close(): void;
}

export interface Runtime {
	readonly name: string;
	readonly WebSocket: typeof WebSocket;
	readonly fetch: typeof fetch;
	readonly compression: readonly Compression[];
	createDecompressor(compression: Compression): Decompressor;
}
