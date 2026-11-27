import { Client, GatewayIntentBits } from 'discord.js';
import { config, target, tick } from './common.ts';

// discord.js only supports JSON and zlib-stream (through zlib-sync).
if (config.encoding === 'etf' || config.compress === 'zstd-stream') {
	console.log(JSON.stringify({ error: 'unsupported' }));
	process.exit(0);
}
const client = new Client({
	intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
	rest: { api: config.api },
	ws: config.compress === 'zlib-stream' ? { compression: 'zlib-stream' } : {},
} as ConstructorParameters<typeof Client>[0]);
client.on(target === 'GUILD_CREATE' ? 'guildCreate' : 'messageCreate', tick);
await client.login(config.token);
