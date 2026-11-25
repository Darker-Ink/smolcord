import zlib from 'node:zlib';
import type { Compression, Decompressor } from '../types.ts';

interface NativeHandle {
	writeSync(
		flush: number,
		input: Uint8Array,
		inputOffset: number,
		inputLength: number,
		output: Uint8Array,
		outputOffset: number,
		outputLength: number,
	): void;
}

interface NativeStream {
	_handle: NativeHandle | null;
	_writeState: Uint32Array;
	on(event: 'error', listener: (error: Error) => void): void;
	close(): void;
}

const ZLIB_SUFFIX = 0x0000ffff;

/**
 * Drives the native zlib/zstd handle synchronously so a shared context can be kept across messages
 * without going through the threadpool. Relies on internals that both Bun and Node expose.
 */
export class StreamDecompressor implements Decompressor {
	readonly compression: Compression;
	#stream: NativeStream;
	#handle: NativeHandle;
	#flush: number;
	#output: Uint8Array = new Uint8Array(64 * 1024);
	#pending: Uint8Array[] = [];
	#error: Error | null = null;

	constructor(compression: Compression) {
		this.compression = compression;
		const stream =
			compression === 'zlib-stream'
				? zlib.createInflate({ chunkSize: 64 * 1024 })
				: zlib.createZstdDecompress({ chunkSize: 64 * 1024 });
		this.#stream = stream as unknown as NativeStream;
		this.#flush = compression === 'zlib-stream' ? zlib.constants.Z_SYNC_FLUSH : zlib.constants.ZSTD_e_continue;

		const handle = this.#stream._handle;
		if (handle === null || typeof handle.writeSync !== 'function')
			throw new Error(`This runtime does not expose a native ${compression} handle`);
		this.#handle = handle;
		this.#stream.on('error', (error) => {
			this.#error = error;
		});
	}

	push(data: Uint8Array): Uint8Array | null {
		if (this.compression === 'zlib-stream') {
			const end = data.byteLength;
			const complete =
				end >= 4 && new DataView(data.buffer, data.byteOffset + end - 4, 4).getUint32(0) === ZLIB_SUFFIX;
			if (!complete) {
				this.#pending.push(data);
				return null;
			}
			if (this.#pending.length > 0) {
				this.#pending.push(data);
				data = concat(this.#pending);
				this.#pending = [];
			}
		}
		return this.#decompress(data);
	}

	close(): void {
		this.#pending = [];
		this.#stream.close();
	}

	#decompress(input: Uint8Array): Uint8Array {
		const state = this.#stream._writeState;
		let output = this.#output;
		let inputOffset = 0;
		let inputLength = input.byteLength;
		let outputOffset = 0;

		for (;;) {
			this.#handle.writeSync(
				this.#flush,
				input,
				inputOffset,
				inputLength,
				output,
				outputOffset,
				output.byteLength - outputOffset,
			);
			if (this.#error !== null) throw this.#error;

			const availableOut = state[0]!;
			const availableIn = state[1]!;
			outputOffset = output.byteLength - availableOut;
			inputOffset += inputLength - availableIn;
			inputLength = availableIn;

			if (availableOut === 0) {
				const grown = new Uint8Array(output.byteLength * 2);
				grown.set(output);
				output = this.#output = grown;
				continue;
			}
			if (inputLength === 0) break;
		}

		return output.subarray(0, outputOffset);
	}
}

const concat = (chunks: Uint8Array[]): Uint8Array => {
	let length = 0;
	for (const chunk of chunks) length += chunk.byteLength;
	const result = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		result.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return result;
};
