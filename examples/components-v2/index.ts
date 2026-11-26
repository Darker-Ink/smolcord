import {
	ApplicationCommandTypes,
	Client,
	ComponentTypes,
	EmbedBuilder,
	GatewayIntents,
	guildIconURL,
	InteractionCallbackTypes,
	InteractionTypes,
	MessageFlags,
} from 'smolcord';
import { OPEN_REPORT, reportModal, reportPanel, SUBMIT_REPORT } from './panel.ts';

const client = new Client({ token: process.env.DISCORD_TOKEN!, intents: GatewayIntents.GUILDS });
const reportsChannel = process.env.REPORTS_CHANNEL_ID!;

client.once('READY', async (ready) => {
	await client.api.commands.createGlobal(ready.application.id, {
		name: 'report-panel',
		description: 'Posts the report panel',
		type: ApplicationCommandTypes.CHAT_INPUT,
	});
});

client.on('INTERACTION_CREATE', async (interaction) => {
	const { id, token } = interaction;

	if (interaction.type === InteractionTypes.APPLICATION_COMMAND && interaction.data.name === 'report-panel') {
		const guild = interaction.guild_id ? client.cache!.guilds!.get(interaction.guild_id) : undefined;
		const icon = guild?.icon
			? guildIconURL(guild.id, guild.icon)
			: 'https://cdn.discordapp.com/embed/avatars/0.png';
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: { flags: MessageFlags.IS_COMPONENTS_V2, components: [reportPanel(icon).toJSON()] },
		});
		return;
	}

	if (interaction.type === InteractionTypes.MESSAGE_COMPONENT && interaction.data.custom_id === OPEN_REPORT) {
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.MODAL,
			data: reportModal.toJSON(),
		});
		return;
	}

	if (interaction.type === InteractionTypes.MODAL_SUBMIT && interaction.data.custom_id === SUBMIT_REPORT) {
		// Submitted values come back as raw components, read them by custom_id.
		const values = new Map<string, string | string[] | boolean>();
		for (const label of interaction.data.components)
			if (label.type === ComponentTypes.LABEL) {
				const input = label.component as { custom_id: string; value?: string | boolean; values?: string[] };
				values.set(input.custom_id, input.values ?? input.value ?? '');
			}

		const reporter = interaction.member?.user ?? interaction.user!;
		await client.api.messages.create(reportsChannel, {
			content: values.get('urgent') === true ? '@here' : undefined,
			embeds: [
				new EmbedBuilder()
					.setTitle(`Report from ${reporter.username}`)
					.setDescription(String(values.get('reason')))
					.addFields({ name: 'Severity', value: String(values.get('severity')), inline: true })
					.setColor(values.get('severity') === 'high' ? 0xed4245 : 0xfee75c)
					.setTimestamp()
					.toJSON(),
			],
		});
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: { content: 'Thanks, the moderators got your report.', flags: MessageFlags.EPHEMERAL },
		});
	}
});

await client.connect();
