import { describe, expect, test } from 'bun:test';
import { Permissions } from '@smolcord/constants';
import {
	AllPermissions,
	cdnURL,
	computePermissions,
	deconstructSnowflake,
	defaultAvatarURL,
	flagNames,
	hasFlags,
	removeFlags,
	snowflakeFromTimestamp,
	snowflakeTimestamp,
	timestamp,
	verifyInteraction,
} from '../src/index.ts';

const guild = { id: 'g', owner_id: 'owner' };
const roles = [
	{ id: 'g', permissions: String(Permissions.VIEW_CHANNEL | Permissions.SEND_MESSAGES) },
	{ id: 'mod', permissions: String(Permissions.KICK_MEMBERS | Permissions.BAN_MEMBERS) },
	{ id: 'admin', permissions: String(Permissions.ADMINISTRATOR) },
];
const member = (id: string, memberRoles: string[], timeout?: string) => ({
	user: { id },
	roles: memberRoles,
	communication_disabled_until: timeout ?? null,
});

describe('permissions', () => {
	test('owner and administrator get everything', () => {
		expect(computePermissions(guild, roles, member('owner', []))).toBe(AllPermissions);
		expect(computePermissions(guild, roles, member('u', ['admin']))).toBe(AllPermissions);
	});

	test('combines @everyone with member roles', () => {
		const permissions = computePermissions(guild, roles, member('u', ['mod']));
		expect(hasFlags(permissions, Permissions.BAN_MEMBERS | Permissions.SEND_MESSAGES)).toBe(true);
		expect(hasFlags(permissions, Permissions.MANAGE_GUILD)).toBe(false);
	});

	test('applies overwrites in order', () => {
		const overwrites = [
			{ id: 'g', type: 0 as const, allow: '0', deny: String(Permissions.SEND_MESSAGES) },
			{ id: 'mod', type: 0 as const, allow: String(Permissions.SEND_MESSAGES), deny: '0' },
			{ id: 'u', type: 1 as const, allow: '0', deny: String(Permissions.VIEW_CHANNEL) },
		];
		expect(hasFlags(computePermissions(guild, roles, member('x', []), overwrites), Permissions.SEND_MESSAGES)).toBe(
			false,
		);
		const mod = computePermissions(guild, roles, member('u', ['mod']), overwrites);
		expect(hasFlags(mod, Permissions.SEND_MESSAGES)).toBe(true);
		expect(hasFlags(mod, Permissions.VIEW_CHANNEL)).toBe(false);
	});

	test('timed out members keep only view and history', () => {
		const until = new Date(Date.now() + 60_000).toISOString();
		expect(computePermissions(guild, roles, member('u', ['mod'], until))).toBe(Permissions.VIEW_CHANNEL);
		expect(computePermissions(guild, roles, member('u', ['admin'], until))).toBe(AllPermissions);
	});
});

describe('bitfields', () => {
	test('names and removal', () => {
		const value = Permissions.KICK_MEMBERS | Permissions.BAN_MEMBERS;
		expect(flagNames(value, Permissions)).toEqual(['KICK_MEMBERS', 'BAN_MEMBERS']);
		expect(removeFlags(value, Permissions.KICK_MEMBERS)).toBe(Permissions.BAN_MEMBERS);
		expect(flagNames(0b101, { A: 1, B: 2, C: 4 })).toEqual(['A', 'C']);
	});
});

describe('snowflakes', () => {
	test('timestamps round trip', () => {
		expect(snowflakeTimestamp('175928847299117063')).toBe(1462015105796);
		expect(deconstructSnowflake('175928847299117063')).toEqual({
			timestamp: 1462015105796,
			workerId: 1,
			processId: 0,
			increment: 7,
		});
		expect(snowflakeTimestamp(snowflakeFromTimestamp(1462015105796))).toBe(1462015105796);
	});
});

describe('cdn and formatting', () => {
	test('urls', () => {
		expect(cdnURL('avatars/1', 'abc', { size: 128 })).toBe(
			'https://cdn.discordapp.com/avatars/1/abc.webp?size=128',
		);
		expect(cdnURL('avatars/1', 'a_abc')).toBe('https://cdn.discordapp.com/avatars/1/a_abc.webp?animated=true');
		expect(cdnURL('avatars/1', 'a_abc', { format: 'gif' })).toBe('https://cdn.discordapp.com/avatars/1/a_abc.gif');
		expect(defaultAvatarURL('175928847299117063')).toMatch(/embed\/avatars\/[0-5]\.png$/);
	});

	test('timestamps', () => expect(timestamp(1_700_000_000_000, 'R')).toBe('<t:1700000000:R>'));
});

describe('interaction verification', () => {
	test('accepts valid signatures and rejects tampering', async () => {
		const pair = (await crypto.subtle.generateKey({ name: 'Ed25519' }, true, [
			'sign',
			'verify',
		])) as unknown as CryptoKeyPair;
		const publicKey = Buffer.from(await crypto.subtle.exportKey('raw', pair.publicKey)).toString('hex');
		const body = '{"type":1}';
		const time = '1700000000';
		const signature = Buffer.from(
			await crypto.subtle.sign('Ed25519', pair.privateKey, new TextEncoder().encode(time + body)),
		).toString('hex');
		expect(await verifyInteraction(body, signature, time, publicKey)).toBe(true);
		expect(await verifyInteraction(`${body} `, signature, time, publicKey)).toBe(false);
		expect(await verifyInteraction(body, 'zz', time, publicKey)).toBe(false);
	});
});
