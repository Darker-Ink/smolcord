import { GatewayIntents } from 'smolcord/constants';
import { ShardManager } from 'smolcord/gateway';
import type { DispatchPayload, Shard } from 'smolcord/gateway';

// Just the gateway: no client, no cache, raw payloads straight from Discord. Events you never use can be dropped
// before they're parsed, and anything Discord adds later still arrives untouched.
const gateway = new ShardManager({
	token: process.env.DISCORD_TOKEN!,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MODERATION | GatewayIntents.GUILD_MESSAGES,
	disabledEvents: ['TYPING_START', 'MESSAGE_UPDATE'],
	onDispatch: (payload: DispatchPayload, shard: Shard) => {
		switch (payload.t) {
			case 'GUILD_CREATE':
				console.log(`[${shard.id}] ${payload.d.name}`);
				break;
			case 'GUILD_AUDIT_LOG_ENTRY_CREATE':
				console.log(`[${shard.id}] audit log ${payload.d.action_type} by ${payload.d.user_id}`);
				break;
		}
	},
});

gateway.on('ready', (data, shard) => {
	console.log(`Shard ${shard.id} ready as ${data.user.username}`);
});

await gateway.connect();
