export type Result<T, Async extends boolean> = Async extends true ? Promise<T> : T;
export type MaybePromise<T> = T | Promise<T>;

/**
 * Store for top level resources such as guilds and users. Implement it to back the cache with anything.
 */
export interface Store<V, Async extends boolean = false> {
	get(id: string): Result<V | undefined, Async>;
	set(id: string, value: V): Result<unknown, Async>;
	/** Resolves with the removed value. */
	delete(id: string): Result<V | undefined, Async>;
}

/**
 * Store for resources that live under another one, e.g. roles under a guild or messages under a channel.
 */
export interface ScopedStore<V, Async extends boolean = false> {
	get(scope: string, id: string): Result<V | undefined, Async>;
	set(scope: string, id: string, value: V): Result<unknown, Async>;
	/** Resolves with the removed value. */
	delete(scope: string, id: string): Result<V | undefined, Async>;
	list(scope: string): Result<V[], Async>;
	clear(scope: string): Result<unknown, Async>;
}

export class MemoryStore<V> implements Store<V> {
	readonly map = new Map<string, V>();

	get(id: string): V | undefined {
		return this.map.get(id);
	}

	set(id: string, value: V): void {
		this.map.set(id, value);
	}

	delete(id: string): V | undefined {
		const value = this.map.get(id);
		this.map.delete(id);
		return value;
	}
}

export interface MemoryScopedStoreOptions {
	/** Max values per scope, the oldest inserted are evicted first. */
	limit?: number;
}

export class MemoryScopedStore<V> implements ScopedStore<V> {
	readonly scopes = new Map<string, Map<string, V>>();
	readonly limit: number;

	constructor(options: MemoryScopedStoreOptions = {}) {
		this.limit = options.limit ?? Infinity;
	}

	get(scope: string, id: string): V | undefined {
		return this.scopes.get(scope)?.get(id);
	}

	set(scope: string, id: string, value: V): void {
		let map = this.scopes.get(scope);
		if (!map) {
			map = new Map();
			this.scopes.set(scope, map);
		}
		map.set(id, value);
		if (map.size > this.limit) map.delete(map.keys().next().value!);
	}

	delete(scope: string, id: string): V | undefined {
		const map = this.scopes.get(scope);
		if (!map) return undefined;
		const value = map.get(id);
		map.delete(id);
		if (map.size === 0) this.scopes.delete(scope);
		return value;
	}

	list(scope: string): V[] {
		const map = this.scopes.get(scope);
		return map ? [...map.values()] : [];
	}

	clear(scope: string): void {
		this.scopes.delete(scope);
	}
}

/**
 * Runs `fn` straight away for sync values so the sync path never touches the microtask queue.
 */
export const then = <T, R>(value: MaybePromise<T>, fn: (value: T) => R): R | Promise<Awaited<R>> =>
	value instanceof Promise ? (value.then(fn) as Promise<Awaited<R>>) : fn(value);
