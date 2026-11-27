import Module from 'node:module';
import { config, target, tick } from './common.ts';

// Eris switches to ETF whenever erlpack can be loaded, hide it for the JSON runs.
if (config.encoding === 'json') {
	const resolve = (Module as unknown as { _resolveFilename: (request: string, ...rest: unknown[]) => string })
		._resolveFilename;
	(Module as unknown as { _resolveFilename: typeof resolve })._resolveFilename = (request, ...rest) => {
		if (request === 'erlpack') throw new Error('hidden');
		return resolve(request, ...rest);
	};
}
const { default: Eris } = await import('eris');
type ErisClient = { on(event: string, listener: () => void): void; connect(): Promise<void> };
const ErisClass = Eris as unknown as new (token: string, options: Record<string, unknown>) => ErisClient;
if (config.compress === 'zstd-stream') {
	console.log(JSON.stringify({ error: 'unsupported' }));
	process.exit(0);
}
const client = new ErisClass(`Bot ${config.token}`, {
	intents: 513,
	compress: config.compress === 'zlib-stream',
	rest: { domain: '127.0.0.1' },
	maxShards: 'auto',
});
client.on(target === 'GUILD_CREATE' ? 'guildCreate' : 'messageCreate', tick);
await client.connect();
