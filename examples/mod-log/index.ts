import { channelMention, Client, GatewayIntents } from 'smolcord';
import type { EmbedBuilder } from 'smolcord';
import { Colors, logEmbed, permissionDiff, truncate, userField, whenField } from './embeds.ts';

const logChannel = process.env.LOG_CHANNEL_ID!;

const client = new Client({
	token: process.env.DISCORD_TOKEN!,
	// GUILD_MEMBERS and MESSAGE_CONTENT are privileged, enable them in the developer portal.
	intents:
		GatewayIntents.GUILDS |
		GatewayIntents.GUILD_MEMBERS |
		GatewayIntents.GUILD_MESSAGES |
		GatewayIntents.MESSAGE_CONTENT,
	// Messages aren't cached by default, keep the last 200 per channel so deletes and edits can show what changed.
	cache: { messages: true, messageStore: { limit: 200 } },
});

const log = (embed: EmbedBuilder) =>
	client.api.messages
		.create(logChannel, { embeds: [embed.toJSON()], allowed_mentions: { parse: [] } })
		.catch((error: unknown) => {
			console.error('Failed to send log', error);
		});

client.on('MESSAGE_DELETE', async (data, _shard, previous) => {
	if (!data.guild_id || data.channel_id === logChannel) return;
	const embed = logEmbed('Message deleted', Colors.Red).addFields(
		{ name: 'Channel', value: channelMention(data.channel_id), inline: true },
		whenField(),
	);
	if (previous)
		embed.setDescription(truncate(previous.content || '*no text*', 4000)).addFields(userField(previous.author.id));
	await log(embed);
});

client.on('MESSAGE_UPDATE', async (message, _shard, previous) => {
	if (!message.guild_id || message.author.bot || !previous || previous.content === message.content) return;
	await log(
		logEmbed('Message edited', Colors.Yellow)
			.setURL(`https://discord.com/channels/${message.guild_id}/${message.channel_id}/${message.id}`)
			.addFields(
				{ name: 'Before', value: truncate(previous.content || '*no text*') },
				{ name: 'After', value: truncate(message.content || '*no text*') },
				userField(message.author.id),
			),
	);
});

client.on('GUILD_MEMBER_ADD', async (member) => {
	await log(logEmbed('Member joined', Colors.Green).addFields(userField(member.user.id), whenField()));
});

client.on('GUILD_MEMBER_REMOVE', async (data, _shard, previous) => {
	const embed = logEmbed('Member left', Colors.Red).addFields(userField(data.user.id), whenField());
	if (previous?.roles.length)
		embed.addFields({ name: 'Roles', value: previous.roles.map((id) => `<@&${id}>`).join(' ') });
	await log(embed);
});

client.on('GUILD_ROLE_UPDATE', async (data, _shard, previous) => {
	if (!previous || previous.permissions === data.role.permissions) return;
	await log(
		logEmbed(`Role @${data.role.name} permissions changed`, Colors.Blurple).setDescription(
			permissionDiff(previous.permissions, data.role.permissions),
		),
	);
});

client.on('CHANNEL_DELETE', async (channel, _shard, previous) => {
	const name = previous && 'name' in previous ? previous.name : channel.id;
	await log(logEmbed(`Channel #${name} deleted`, Colors.Red).addFields(whenField()));
});

await client.connect();
