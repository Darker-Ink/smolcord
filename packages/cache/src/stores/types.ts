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
