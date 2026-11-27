import { Agent } from 'node:https';
import { WebsocketShard } from 'tiny-discord';
import { config, target, tick } from './common.ts';

if (config.compress === 'zstd-stream') {
	console.log(JSON.stringify({ error: 'unsupported' }));
	process.exit(0);
}

const shard = new WebsocketShard({
	token: config.token,
	intents: 513,
	url: '127.0.0.1',
	encoding: config.encoding,
	compression: config.compress === 'zlib-stream' ? 2 : 0,
	agent: new Agent({ rejectUnauthorized: false }),
});
shard.on('event', (payload: { t: string }) => {
	if (payload.t === target) tick();
});
await shard.connect();
