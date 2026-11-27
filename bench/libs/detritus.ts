import { ShardClient } from 'detritus-client';
import { config, target, tick } from './common.ts';

if (config.compress === 'zstd-stream') {
	console.log(JSON.stringify({ error: 'unsupported' }));
	process.exit(0);
}
const client = new ShardClient(config.token, {
	isBot: true,
	gateway: {
		intents: 513,
		encoding: config.encoding,
		compress: config.compress === 'zlib-stream',
	},
	rest: { baseUrl: `${config.api}/v10` },
} as ConstructorParameters<typeof ShardClient>[1]);
client.on(target === 'GUILD_CREATE' ? 'guildCreate' : 'messageCreate', tick);
await client.run({ url: config.gateway, wait: false });
