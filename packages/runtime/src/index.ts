import { bun } from './adapters/bun.ts';
import { node } from './adapters/node.ts';
import type { Runtime } from './types.ts';

export * from './adapters/bun.ts';
export * from './adapters/node.ts';
export * from './compression/decompressor.ts';
export * from './emitter.ts';
export type * from './loose.ts';
export * from './sockets/node.ts';
export * from './sockets/web.ts';
export type * from './types.ts';

export const detectRuntime = (): Runtime => ('Bun' in globalThis ? bun : node);
