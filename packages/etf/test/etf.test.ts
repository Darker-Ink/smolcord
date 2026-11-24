import { describe, expect, test } from 'bun:test';
import { decode, encode, Tags } from '../src/index.ts';

const bytes = (...values: number[]) => new Uint8Array([Tags.VERSION, ...values]);

describe('decode', () => {
	test('integers', () => {
		expect(decode(bytes(Tags.SMALL_INTEGER, 42))).toBe(42);
		expect(decode(bytes(Tags.INTEGER, 0xff, 0xff, 0xff, 0xfe))).toBe(-2);
	});

	test('atoms', () => {
		expect(decode(bytes(Tags.SMALL_ATOM_UTF8, 3, 110, 105, 108))).toBeNull();
		expect(decode(bytes(Tags.ATOM, 0, 4, 116, 114, 117, 101))).toBe(true);
		expect(decode(bytes(Tags.SMALL_ATOM, 5, 102, 97, 108, 115, 101))).toBe(false);
		expect(decode(bytes(Tags.SMALL_ATOM_UTF8, 2, 104, 105))).toBe('hi');
	});

	test('snowflakes become strings', () => {
		const id = 1551727976629149787n;
		const le = [...Array(8).keys()].map((i) => Number((id >> BigInt(i * 8)) & 0xffn));
		expect(decode(bytes(Tags.SMALL_BIG, 8, 0, ...le))).toBe('1551727976629149787');
		expect(decode(bytes(Tags.SMALL_BIG, 8, 1, ...le))).toBe('-1551727976629149787');
	});

	test('safe bigs stay numbers', () => {
		expect(decode(bytes(Tags.SMALL_BIG, 6, 0, 0x00, 0x10, 0xa5, 0xd4, 0xe8, 0x00))).toBe(
			1_000_000_000_000_000 / 1000,
		);
	});

	test('u64 decimal conversion matches BigInt', () => {
		for (let i = 0; i < 10_000; i++) {
			const hi = 0x200000 + Math.floor(Math.random() * (0x100000000 - 0x200000));
			const lo = Math.floor(Math.random() * 0x100000000);
			const value = (BigInt(hi) << 32n) | BigInt(lo);
			const le = [...Array(8).keys()].map((j) => Number((value >> BigInt(j * 8)) & 0xffn));
			expect(decode(bytes(Tags.SMALL_BIG, 8, 0, ...le))).toBe(value.toString());
		}
	});

	test('string ext is a list of bytes', () => {
		expect(decode(bytes(Tags.STRING, 0, 2, 0, 1))).toEqual([0, 1]);
	});

	test('rejects unknown tags', () => {
		expect(() => decode(bytes(1))).toThrow();
		expect(() => decode(new Uint8Array([1]))).toThrow();
	});
});

describe('round trip', () => {
	const cases: [string, unknown][] = [
		['string', 'hello'],
		['unicode', 'héllo 🌍 世界'],
		['long string', 'x'.repeat(10_000)],
		['empty string', ''],
		['float', 1.5],
		['negative int', -123456],
		['big number', 2 ** 40],
		['null', null],
		['booleans', [true, false]],
		['empty array', []],
		[
			'nested',
			{ op: 2, d: { token: 'abc', intents: 513, properties: { os: 'linux' }, shard: [0, 1], presence: null } },
		],
	];

	for (const [name, value] of cases) test(name, () => expect(decode(encode(value))).toEqual(value));

	test('skips undefined properties', () => expect(decode(encode({ a: 1, b: undefined }))).toEqual({ a: 1 }));

	test('bigint snowflakes', () => expect(decode(encode(1551727976629149787n))).toBe('1551727976629149787'));
});
