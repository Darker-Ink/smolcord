import type { Cache } from '../cache.ts';

export type Handler = (cache: Cache<boolean>, data: never) => unknown;
export type Handlers = Record<string, Handler>;
