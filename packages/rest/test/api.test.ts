import { expect, test } from 'bun:test';
import { API } from '../src/index.ts';
import type { REST } from '../src/index.ts';

test('every route helper builds a clean path', () => {
	const calls: { method: string; path: string; options: { auth?: boolean } }[] = [];
	const rest = new Proxy(
		{},
		{
			get:
				(_target, method: string) =>
				(path: string, options: { auth?: boolean } = {}) => {
					calls.push({ method, path, options });
					return Promise.resolve();
				},
		},
	) as unknown as REST;
	const api = new API(rest);

	for (const [name, resource] of Object.entries(api)) {
		if (name === 'rest') continue;
		const proto = Object.getPrototypeOf(resource) as Record<string, (...args: unknown[]) => unknown>;
		for (const method of Object.getOwnPropertyNames(proto)) {
			if (method === 'constructor') continue;
			void proto[method]!.apply(resource, ['111', '222', '333', '444', '555', '666']);
		}
	}

	expect(calls.length).toBeGreaterThan(200);
	for (const { path } of calls) {
		expect(path).toMatch(/^\/[\w@/%.:-]+$/);
		expect(path).not.toContain('undefined');
	}
	for (const { path, options } of calls)
		if (path.startsWith('/interactions/') || /^\/webhooks\/\d+\/\d+/.test(path)) expect(options.auth).toBe(false);
});
