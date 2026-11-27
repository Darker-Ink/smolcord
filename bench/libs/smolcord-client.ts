import { Client, GatewayIntents } from '../../packages/smolcord/dist/index.js';
import { config, target, tick } from './common.ts';

/** `full` caches everything, `minimal` keeps only the fields an anti-nuke bot checks. */
const cacheMode = () => {
	switch (process.env.CACHE) {
		case 'false':
			return { cache: false as const };
		case 'full':
			return {
				cache: {
					users: true,
					members: true,
					emojis: true,
					stickers: true,
					voiceStates: true,
					stageInstances: true,
					scheduledEvents: true,
					soundboardSounds: true,
				},
			};
		case 'minimal':
			return {
				cache: {
					guilds: { fields: ['id', 'name', 'owner_id'] },
					channels: { fields: ['id', 'type', 'parent_id', 'permission_overwrites'] },
					roles: { fields: ['id', 'permissions', 'position', 'managed'] },
				},
			};
		default:
			return {};
	}
};

// The full client with its default memory cache, what a normal bot runs.
const client = new Client({
	token: config.token,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MESSAGES,
	api: config.api,
	encoding: config.encoding,
	compression: config.compress === 'none' ? null : config.compress,
	order: process.env.ORDER === 'emit-first' ? 'emit-first' : 'cache-first',
	...cacheMode(),
});
client.on(target, tick);
await client.connect();
