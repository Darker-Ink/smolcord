import {
	ApplicationCommandOptionTypes,
	ApplicationCommandTypes,
	Client,
	GatewayIntents,
	InteractionCallbackTypes,
	InteractionTypes,
	MessageFlags,
	defaultAvatarURL,
	snowflakeTimestamp,
	userAvatarURL,
} from 'smolcord';

const client = new Client({ token: process.env.DISCORD_TOKEN!, intents: GatewayIntents.GUILDS });

client.on('READY', async (ready) => {
	for (const command of [
		{ name: 'ping', description: 'Shows the gateway latency', type: ApplicationCommandTypes.CHAT_INPUT },
		{
			name: 'avatar',
			description: 'Shows a user avatar',
			options: [{ name: 'user', description: 'Whose avatar', type: ApplicationCommandOptionTypes.USER }],
		},
	])
		await client.api.commands.createGlobal(ready.application.id, command);
	console.log(`Logged in as ${ready.user.username}`);
});

client.on('INTERACTION_CREATE', async (interaction, shard) => {
	if (interaction.type !== InteractionTypes.APPLICATION_COMMAND) return;
	const reply = (content: string) =>
		client.api.interactions.createResponse(interaction.id, interaction.token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: { content, flags: MessageFlags.EPHEMERAL },
		});

	switch (interaction.data.name) {
		case 'ping': {
			const sent = Date.now() - snowflakeTimestamp(interaction.id);
			await reply(`Gateway ${shard.latency}ms, interaction took ${sent}ms to reach us`);
			break;
		}
		case 'avatar': {
			if (interaction.data.type !== ApplicationCommandTypes.CHAT_INPUT) return;
			const option = interaction.data.options?.find((o) => o.name === 'user');
			const userId = option?.type === ApplicationCommandOptionTypes.USER ? option.value : undefined;
			const user =
				(userId ? interaction.data.resolved?.users?.[userId] : undefined) ??
				interaction.member?.user ??
				interaction.user;
			if (!user) return;
			await reply(user.avatar ? userAvatarURL(user.id, user.avatar, { size: 1024 }) : defaultAvatarURL(user.id));
			break;
		}
	}
});

await client.connect();
