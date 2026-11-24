import { bun } from './bun.ts';
import { node } from './node.ts';
import type { Runtime } from './types.ts';

export * from './bun.ts';
export * from './decompressor.ts';
export * from './emitter.ts';
export * from './node.ts';
export type * from './types.ts';

export const detectRuntime = (): Runtime => ('Bun' in globalThis ? bun : node);
