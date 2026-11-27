import { describe, expect, test } from 'bun:test';
import { Cache, MemoryScopedStore, MemoryStore } from '../src/index.ts';

describe('memory stores', () => {
	test('drop entries that go unused for the ttl', async () => {
		const store = new MemoryStore<number>({ ttl: 60 });
		store.set('a', 1);
		store.set('b', 2);
		await Bun.sleep(40);
		expect(store.get('a')).toBe(1);
		await Bun.sleep(80);
		expect(store.get('a')).toBeUndefined();
		expect(store.get('b')).toBeUndefined();
		store.destroy();
	});

	test('reads keep entries alive', async () => {
		const store = new MemoryScopedStore<number>({ ttl: 60 });
		store.set('guild', 'a', 1);
		store.set('guild', 'b', 2);
		for (let i = 0; i < 6; i++) {
			await Bun.sleep(25);
			expect(store.get('guild', 'a')).toBe(1);
		}
		expect(store.list('guild')).toEqual([1]);
		store.destroy();
	});

	test('limit evicts the oldest written', () => {
		const store = new MemoryScopedStore<number>({ limit: 2 });
		for (const [id, value] of [
			['a', 1],
			['b', 2],
			['c', 3],
		] as const)
			store.set('scope', id, value);
		expect(store.list('scope')).toEqual([2, 3]);
	});

	test('fields and transform keep only what you ask for', () => {
		const roles = new MemoryScopedStore<{ id: string; name?: string; permissions: string; position?: number }>({
			fields: ['id', 'permissions'],
		});
		roles.set('guild', '1', { id: '1', name: 'admin', permissions: '8', position: 3 });
		expect(roles.get('guild', '1')).toEqual({ id: '1', permissions: '8' });

		const members = new MemoryStore<{ roles: string[]; user: { id: string; username?: string } }>({
			transform: (member) => ({ roles: member.roles, user: { id: member.user.id } }),
		});
		members.set('1', { roles: ['2'], user: { id: '1', username: 'someone' } });
		expect(members.get('1')).toEqual({ roles: ['2'], user: { id: '1' } });
	});
});

describe('cache defaults', () => {
	test('only guilds, channels and roles are cached unless asked', () => {
		const cache = new Cache();
		const enabled = Object.entries(cache)
			.filter(([key, value]) => key !== 'handlers' && value !== null)
			.map(([key]) => key);
		expect(enabled.sort()).toEqual(['channels', 'guilds', 'roles']);
		expect(cache.wants('GUILD_MEMBER_ADD')).toBe(false);
		expect(cache.wants('GUILD_ROLE_UPDATE')).toBe(true);
		cache.destroy();
	});

	test('memory options apply to the stores the cache creates', () => {
		const cache = new Cache({ roles: { fields: ['id', 'permissions'] }, members: { ttl: 60_000, limit: 10 } });
		cache.handle({
			t: 'GUILD_ROLE_CREATE',
			d: { guild_id: 'g', role: { id: 'r', name: 'mod', permissions: '4' } },
		});
		expect(cache.roles!.get('g', 'r')).toEqual({ id: 'r', permissions: '4' } as never);
		expect(cache.members).toBeInstanceOf(MemoryScopedStore);
		cache.destroy();
	});
});
