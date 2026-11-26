import { ApplicationCommandTypes, Client, GatewayIntents, InteractionTypes } from 'smolcord';
import type { ChatInputInteraction } from './commands/command.ts';
import { commands } from './commands/index.ts';

const client = new Client({ token: process.env.DISCORD_TOKEN!, intents: GatewayIntents.GUILDS });

client.once('READY', async (ready) => {
	// Register in one guild while developing, they show up instantly unlike global commands.
	const guildId = process.env.GUILD_ID;
	const appId = ready.application.id;
	for (const { data } of commands.values())
		await (guildId
			? client.api.commands.createGuild(appId, guildId, data)
			: client.api.commands.createGlobal(appId, data));
	console.log(`Registered ${commands.size} commands`);
});

client.on('INTERACTION_CREATE', async (interaction, shard) => {
	if (
		interaction.type !== InteractionTypes.APPLICATION_COMMAND ||
		interaction.data.type !== ApplicationCommandTypes.CHAT_INPUT
	)
		return;
	const command = commands.get(interaction.data.name);
	if (!command) return;

	try {
		await command.run(interaction as ChatInputInteraction, client, shard);
	} catch (error) {
		console.error(`/${interaction.data.name} failed`, error);
	}
});

await client.connect();
