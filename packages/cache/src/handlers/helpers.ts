import type { MaybePromise, ScopedStore, Store } from '../stores/types.ts';

type AnyStore<V> = Store<V, boolean>;
type AnyScopedStore<V> = ScopedStore<V, boolean>;

export const DM_SCOPE = '@me';

/**
 * Runs `fn` straight away for sync values so the sync path never touches the microtask queue.
 */
export const chain = <T, R>(value: MaybePromise<T>, fn: (value: T) => R): R | Promise<Awaited<R>> =>
	value instanceof Promise ? (value.then(fn) as Promise<Awaited<R>>) : fn(value);

export const all = (values: MaybePromise<unknown>[]): MaybePromise<unknown> =>
	values.some((value) => value instanceof Promise) ? Promise.all(values) : undefined;

/** Sets a value, resolving with the one it replaced. */
export const replace = <V>(store: AnyStore<V> | null, id: string, value: V) =>
	store ? chain(store.get(id), (old) => chain(store.set(id, value), () => old)) : undefined;

export const replaceScoped = <V>(store: AnyScopedStore<V> | null, scope: string, id: string, value: V) =>
	store ? chain(store.get(scope, id), (old) => chain(store.set(scope, id, value), () => old)) : undefined;

/** Shallow merges into the existing value, resolving with the previous one. */
export const mergeScoped = <V>(store: AnyScopedStore<V> | null, scope: string, id: string, value: Partial<V>) =>
	store
		? chain(store.get(scope, id), (old) =>
				chain(store.set(scope, id, (old ? { ...old, ...value } : value) as V), () => old),
			)
		: undefined;

/** Replaces everything in a scope, resolving with what was there before. */
export const replaceScope = <V>(
	store: AnyScopedStore<V> | null,
	scope: string,
	values: V[],
	key: (value: V) => string | null,
) =>
	store
		? chain(store.list(scope), (old) =>
				chain(store.clear(scope), () =>
					chain(
						all(
							values.map((value) => {
								const id = key(value);
								return id === null ? undefined : store.set(scope, id, value);
							}),
						),
						() => old,
					),
				),
			)
		: undefined;
