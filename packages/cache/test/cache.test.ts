import { describe, expect, test } from 'bun:test';
import { Cache, MemoryScopedStore } from '../src/index.ts';
import type { ScopedStore } from '../src/index.ts';

const user = (id: string) => ({ id, username: `user${id}`, discriminator: '0', global_name: null, avatar: null });
const role = (id: string, name: string) => ({ id, name, permissions: '8', position: 1, color: 0 });

const guildCreate = {
	id: 'g1',
	name: 'guild',
	unavailable: false,
	channels: [{ id: 'c1', type: 0, name: 'general' }],
	threads: [{ id: 't1', type: 11, name: 'thread' }],
	members: [{ user: user('u1'), roles: ['r1'], nick: null }],
	roles: [role('r1', 'admin')],
	emojis: [{ id: 'e1', name: 'emoji' }],
	stickers: [],
	voice_states: [],
	presences: [],
	stage_instances: [{ id: 's1', guild_id: 'g1', channel_id: 'c1', topic: 'stage' }],
	guild_scheduled_events: [],
	soundboard_sounds: [{ sound_id: 'snd1', name: 'boom', guild_id: 'g1' }],
};

const everything = {
	users: true,
	members: true,
	emojis: true,
	stageInstances: true,
	soundboardSounds: true,
} as const;

describe('memory cache', () => {
	test('splits guild create into stores', () => {
		const cache = new Cache(everything);
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		expect(cache.guilds!.get('g1')).toEqual({ id: 'g1', name: 'guild', unavailable: false } as never);
		expect(cache.channels!.list('g1').map((c) => c.id)).toEqual(['c1', 't1']);
		expect(cache.roles!.get('g1', 'r1')?.name).toBe('admin');
		expect(cache.members!.get('g1', 'u1')?.roles).toEqual(['r1']);
		expect(cache.users!.get('u1')?.username).toBe('useru1');
		expect(cache.emojis!.get('g1', 'e1')?.name).toBe('emoji');
		expect(cache.stageInstances!.get('g1', 's1')?.topic).toBe('stage');
		expect(cache.soundboardSounds!.get('g1', 'snd1')?.name).toBe('boom');
	});

	test('update events return the previous value', () => {
		const cache = new Cache(everything);
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		const old = cache.handle({ t: 'GUILD_ROLE_UPDATE', d: { guild_id: 'g1', role: role('r1', 'renamed') } });
		expect(old).toMatchObject({ name: 'admin' });
		expect(cache.roles!.get('g1', 'r1')?.name).toBe('renamed');

		const deleted = cache.handle({ t: 'CHANNEL_DELETE', d: { id: 'c1', guild_id: 'g1', type: 0 } });
		expect(deleted).toMatchObject({ name: 'general' });
		expect(cache.channels!.get('g1', 'c1')).toBeUndefined();
	});

	test('member update merges and keeps the old object intact', () => {
		const cache = new Cache(everything);
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		const old = cache.handle({ t: 'GUILD_MEMBER_UPDATE', d: { guild_id: 'g1', user: user('u1'), roles: [] } });
		expect(old).toMatchObject({ roles: ['r1'], nick: null });
		expect(cache.members!.get('g1', 'u1')).toMatchObject({ roles: [], nick: null });
	});

	test('guild delete clears every scope', () => {
		const cache = new Cache(everything);
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		expect(cache.handle({ t: 'GUILD_DELETE', d: { id: 'g1' } })).toMatchObject({ name: 'guild' });
		expect(cache.guilds!.get('g1')).toBeUndefined();
		expect(cache.roles!.list('g1')).toEqual([]);
		expect(cache.members!.list('g1')).toEqual([]);
	});

	test('outages mark the guild unavailable', () => {
		const cache = new Cache(everything);
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		cache.handle({ t: 'GUILD_DELETE', d: { id: 'g1', unavailable: true } });
		expect(cache.guilds!.get('g1')?.unavailable).toBe(true);
		expect(cache.roles!.list('g1')).toHaveLength(1);
	});

	test('resources can be turned off and messages are limited', () => {
		const cache = new Cache({ members: false, messages: { limit: 2 } });
		cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		expect(cache.members).toBeNull();
		for (const id of ['m1', 'm2', 'm3'])
			cache.handle({ t: 'MESSAGE_CREATE', d: { id, channel_id: 'c1', content: id } });
		expect(cache.messages!.list('c1').map((m) => m.id)).toEqual(['m2', 'm3']);
	});

	test('handlers can be added for new events', () => {
		const cache = new Cache(everything);
		const seen: unknown[] = [];
		cache.handlers.SOME_NEW_EVENT = (_cache, data) => seen.push(data);
		cache.handle({ t: 'SOME_NEW_EVENT', d: { a: 1 } });
		expect(seen).toEqual([{ a: 1 }]);
	});
});

describe('async stores', () => {
	const asyncScoped = <V>(): ScopedStore<V, true> => {
		const inner = new MemoryScopedStore<V>();
		const delay = <T>(value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), 1));
		return {
			get: (scope, id) => delay(inner.get(scope, id)),
			set: (scope, id, value) => {
				inner.set(scope, id, value);
				return delay(undefined);
			},
			delete: (scope, id) => delay(inner.delete(scope, id)),
			list: (scope) => delay(inner.list(scope)),
			clear: (scope) => {
				inner.clear(scope);
				return delay(undefined);
			},
		};
	};

	test('handlers resolve with the previous value', async () => {
		const cache = new Cache<true>({ ...everything, roles: asyncScoped() });
		await cache.handle({ t: 'GUILD_CREATE', d: guildCreate });
		const old = await cache.handle({ t: 'GUILD_ROLE_UPDATE', d: { guild_id: 'g1', role: role('r1', 'renamed') } });
		expect(old).toMatchObject({ name: 'admin' });
		expect((await cache.roles!.get('g1', 'r1'))?.name).toBe('renamed');
	});
});
