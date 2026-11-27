import { describe, expect, test } from 'bun:test';
import { peekBytes, peekText } from '../src/index.ts';

const cases: [string, ReturnType<typeof peekText>][] = [
	['{"t":"MESSAGE_CREATE","s":42,"op":0,"d":{"id":"1"}}', { t: 'MESSAGE_CREATE', s: 42 }],
	['{"t":"GUILD_CREATE","s":123456789,"op":0,"d":{}}', { t: 'GUILD_CREATE', s: 123456789 }],
	['{"t":null,"s":null,"op":10,"d":{"heartbeat_interval":41250}}', null],
	['{"t":"X","s":1,"op":9,"d":false}', null],
	['{"op":0,"t":"MESSAGE_CREATE","s":1,"d":{}}', null],
	['{"t":"MESSAGE_CREATE","op":0,"s":1,"d":{}}', null],
	['{"t":"MESSAGE_CREATE","s":,"op":0,"d":{}}', null],
	['{"t":"', null],
];

describe('peek', () => {
	for (const [payload, expected] of cases) {
		test(payload.slice(0, 40), () => {
			expect(peekText(payload)).toEqual(expected);
			expect(peekBytes(new TextEncoder().encode(payload))).toEqual(expected);
		});
	}
});
