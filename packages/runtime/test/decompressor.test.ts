import { describe, expect, test } from 'bun:test';
import zlib from 'node:zlib';
import { StreamDecompressor } from '../src/index.ts';

const messages = [
	'{"op":10,"d":{"heartbeat_interval":41250}}',
	'{"op":11}',
	`{"t":"X","d":"${'abc'.repeat(200_000)}"}`,
];

const sequential = async (stream: zlib.Zlib & NodeJS.ReadWriteStream, flush: number) => {
	const out: Buffer[] = [];
	for (const message of messages) {
		const chunks: Buffer[] = [];
		const onData = (chunk: Buffer) => chunks.push(chunk);
		stream.on('data', onData);
		stream.write(message);
		await new Promise<void>((resolve) => {
			stream.flush(flush, () => resolve());
		});
		stream.off('data', onData);
		out.push(Buffer.concat(chunks));
	}
	return out;
};

const text = (data: Uint8Array | null) => (data === null ? null : Buffer.from(data).toString());

describe('zlib-stream', () => {
	test('decompresses messages with a shared context', async () => {
		const frames = await sequential(zlib.createDeflate(), zlib.constants.Z_SYNC_FLUSH);
		const decompressor = new StreamDecompressor('zlib-stream');
		expect(frames.map((frame) => text(decompressor.push(frame)))).toEqual(messages);
	});

	test('buffers until the sync flush suffix', async () => {
		const [frame] = await sequential(zlib.createDeflate(), zlib.constants.Z_SYNC_FLUSH);
		const decompressor = new StreamDecompressor('zlib-stream');
		expect(decompressor.push(frame!.subarray(0, 5))).toBeNull();
		expect(text(decompressor.push(frame!.subarray(5)))).toBe(messages[0]!);
	});

	test('throws on corrupt data', () => {
		const decompressor = new StreamDecompressor('zlib-stream');
		expect(() => decompressor.push(new Uint8Array([1, 2, 3, 4, 0, 0, 0xff, 0xff]))).toThrow();
	});
});

describe('zstd-stream', () => {
	test('decompresses messages with a shared context', async () => {
		const frames = await sequential(zlib.createZstdCompress(), zlib.constants.ZSTD_e_flush);
		const decompressor = new StreamDecompressor('zstd-stream');
		expect(frames.map((frame) => text(decompressor.push(frame)))).toEqual(messages);
	});
});
