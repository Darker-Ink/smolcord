import { Client, GatewayIntents } from '../../packages/smolcord/dist/index.js';
import { config } from './common.ts';

// A bot that doesn't care about the flood, like an anti-nuke bot during a message raid. The flood is dropped
// unparsed, so this measures how fast unwanted packets are discarded, from the setup guild to the end marker.
const client = new Client({
	token: config.token,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MESSAGES,
	api: config.api,
	encoding: config.encoding,
	compression: config.compress === 'none' ? null : config.compress,
});

let started = 0;
client.on('GUILD_CREATE', () => {
	started ||= performance.now();
});
(client as unknown as { on(event: string, listener: () => void): void }).on('BENCH_END', () => {
	const seconds = (performance.now() - started) / 1000;
	console.log(JSON.stringify({ rate: Math.round(config.count / seconds), memory: process.memoryUsage().rss }));
	process.exit(0);
});
await client.connect();
