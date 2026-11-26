import { ActivityTypes, Client, GatewayIntents, StatusTypes } from 'smolcord';

const client = new Client({
	token: process.env.DISCORD_TOKEN!,
	intents: GatewayIntents.GUILDS | GatewayIntents.GUILD_MESSAGES,
	identify: {
		presence: {
			since: null,
			afk: false,
			status: StatusTypes.ONLINE,
			activities: [{ name: 'smol things', type: ActivityTypes.WATCHING }],
		},
	},
});

let selfId = '';

client.on('READY', (ready, shard) => {
	selfId = ready.user.id;
	console.log(`Shard ${shard.id} logged in as ${ready.user.username} in ${ready.guilds.length} guilds`);
});

client.on('GUILD_CREATE', (guild) => {
	// Fired for every guild on startup too, check `joined_at` to only greet new ones.
	if (Date.now() - Date.parse(guild.joined_at) < 10_000)
		console.log(`Joined ${guild.name} (${guild.member_count} members)`);
});

client.on('GUILD_DELETE', (guild, _shard, previous) => {
	if (!guild.unavailable) console.log(`Removed from ${previous?.name ?? guild.id}`);
});

// Mentions are sent without the privileged message content intent.
client.on('MESSAGE_CREATE', async (message) => {
	if (message.author.bot || !message.mentions.some((user) => user.id === selfId)) return;

	await client.api.messages.create(message.channel_id, {
		content: 'hi! 👋',
		message_reference: { message_id: message.id },
		allowed_mentions: { replied_user: false },
	});
});

await client.connect();
