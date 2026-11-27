import { Client, GatewayIntents } from '../../packages/smolcord/dist/index.js';
import { config, target, tick } from './common.ts';

// The full client with its default memory cache, what a normal bot runs.
const client = new Client({
	token: config.token,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MESSAGES,
	api: config.api,
	encoding: config.encoding,
	compression: config.compress === 'none' ? null : config.compress,
	order: process.env.ORDER === 'emit-first' ? 'emit-first' : 'cache-first',
	...(process.env.CACHE === 'false' ? { cache: false as const } : {}),
});
client.on(target, tick);
await client.connect();
