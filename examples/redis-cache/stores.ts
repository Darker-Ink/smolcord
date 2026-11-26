import { RedisClient } from 'bun';
import type { ScopedStore, SessionInfo, SessionStore, Store } from 'smolcord';

// Bun ships a Redis client, so this example has no dependencies. Values are stored as JSON in hashes:
// top level stores use `smolcord:<name>` and scoped stores use `smolcord:<name>:<scope>`.

export const redis = new RedisClient(process.env.REDIS_URL ?? 'redis://localhost:6379');

const parse = (value: string | null): unknown => (value === null ? undefined : JSON.parse(value));

const take = async (key: string, field: string): Promise<unknown> => {
	const old = await redis.hget(key, field);
	await redis.send('HDEL', [key, field]);
	return parse(old);
};

export class RedisStore<V> implements Store<V, true> {
	readonly key: string;

	constructor(name: string) {
		this.key = `smolcord:${name}`;
	}

	async get(id: string): Promise<V | undefined> {
		return parse(await redis.hget(this.key, id)) as V | undefined;
	}

	async set(id: string, value: V): Promise<void> {
		await redis.hset(this.key, { [id]: JSON.stringify(value) });
	}

	async delete(id: string): Promise<V | undefined> {
		return (await take(this.key, id)) as V | undefined;
	}
}

export class RedisScopedStore<V> implements ScopedStore<V, true> {
	readonly prefix: string;

	constructor(name: string) {
		this.prefix = `smolcord:${name}`;
	}

	async get(scope: string, id: string): Promise<V | undefined> {
		return parse(await redis.hget(`${this.prefix}:${scope}`, id)) as V | undefined;
	}

	async set(scope: string, id: string, value: V): Promise<void> {
		await redis.hset(`${this.prefix}:${scope}`, { [id]: JSON.stringify(value) });
	}

	async delete(scope: string, id: string): Promise<V | undefined> {
		return (await take(`${this.prefix}:${scope}`, id)) as V | undefined;
	}

	async list(scope: string): Promise<V[]> {
		const values = (await redis.send('HVALS', [`${this.prefix}:${scope}`])) as string[];
		return values.map((value) => JSON.parse(value) as V);
	}

	async clear(scope: string): Promise<void> {
		await redis.del(`${this.prefix}:${scope}`);
	}
}

/** Lets a restarted process, or another machine, resume the shards' sessions. */
export class RedisSessionStore implements SessionStore {
	async get(shardId: number): Promise<SessionInfo | undefined> {
		return parse(await redis.hget('smolcord:sessions', String(shardId))) as SessionInfo | undefined;
	}

	async set(shardId: number, session: SessionInfo | null): Promise<void> {
		if (session) await redis.hset('smolcord:sessions', { [String(shardId)]: JSON.stringify(session) });
		else await redis.send('HDEL', ['smolcord:sessions', String(shardId)]);
	}
}
