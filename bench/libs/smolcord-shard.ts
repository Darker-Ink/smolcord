import { Shard } from '../../packages/gateway/dist/index.js';
import { config, target, tick } from './common.ts';

// A bare shard with no cache, the closest match to tiny-discord.
const shard = new Shard({
	id: 0,
	total: 1,
	token: config.token,
	intents: 513,
	url: config.gateway,
	encoding: config.encoding,
	compression: config.compress === 'none' ? null : config.compress,
});
shard.on('dispatch', (payload) => {
	if (payload.t === target) tick();
});
await shard.connect();
