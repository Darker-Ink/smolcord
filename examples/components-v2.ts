import {
	ActionRowBuilder,
	ApplicationCommandTypes,
	ButtonBuilder,
	ButtonStyles,
	CheckboxBuilder,
	Client,
	ComponentTypes,
	ContainerBuilder,
	GatewayIntents,
	InteractionCallbackTypes,
	InteractionTypes,
	LabelBuilder,
	MessageFlags,
	ModalBuilder,
	RadioGroupBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
	TextInputBuilder,
	TextInputStyles,
	ThumbnailBuilder,
	defaultAvatarURL,
} from 'smolcord';

const client = new Client({ token: process.env.DISCORD_TOKEN!, intents: GatewayIntents.GUILDS });

client.on('READY', async (ready) => {
	for (const command of [
		{ name: 'report', description: 'Open the report panel', type: ApplicationCommandTypes.CHAT_INPUT },
	])
		await client.api.commands.createGlobal(ready.application.id, command);
});

const panel = () =>
	new ContainerBuilder()
		.setAccentColor(0xed4245)
		.addComponents(
			new SectionBuilder()
				.addComponents(
					new TextDisplayBuilder().setContent('## Report a user\nOur moderators review every report.'),
				)
				.setAccessory(new ThumbnailBuilder().setMedia(defaultAvatarURL('0'))),
			new SeparatorBuilder(),
			new ActionRowBuilder().addComponents(
				new ButtonBuilder().setStyle(ButtonStyles.DANGER).setLabel('Report').setCustomId('report:open'),
				new ButtonBuilder()
					.setStyle(ButtonStyles.LINK)
					.setLabel('Rules')
					.setURL('https://discord.com/guidelines'),
			),
		);

const modal = new ModalBuilder()
	.setCustomId('report:submit')
	.setTitle('Report')
	.addComponents(
		new LabelBuilder()
			.setLabel('What happened?')
			.setComponent(
				new TextInputBuilder().setCustomId('reason').setStyle(TextInputStyles.PARAGRAPH).setMaxLength(1000),
			),
		new LabelBuilder()
			.setLabel('How bad is it?')
			.setComponent(
				new RadioGroupBuilder()
					.setCustomId('severity')
					.addOptions(
						{ label: 'Annoying', value: 'low' },
						{ label: 'Harmful', value: 'high', default: true },
					),
			),
		new LabelBuilder().setLabel('Ping moderators now').setComponent(new CheckboxBuilder().setCustomId('urgent')),
	);

client.on('INTERACTION_CREATE', async (interaction) => {
	const { id, token } = interaction;

	if (interaction.type === InteractionTypes.APPLICATION_COMMAND && interaction.data.name === 'report') {
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: { flags: MessageFlags.IS_COMPONENTS_V2, components: [panel().toJSON()] },
		});
	} else if (
		interaction.type === InteractionTypes.MESSAGE_COMPONENT &&
		interaction.data.custom_id === 'report:open'
	) {
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.MODAL,
			data: modal.toJSON(),
		});
	} else if (interaction.type === InteractionTypes.MODAL_SUBMIT && interaction.data.custom_id === 'report:submit') {
		// Submitted values come back as raw components, read them by custom_id.
		const values: Record<string, unknown> = {};
		for (const row of interaction.data.components)
			if (row.type === ComponentTypes.LABEL) {
				const input = row.component as { custom_id: string; value?: string; values?: string[] };
				values[input.custom_id] = input.value ?? input.values;
			}
		await client.api.interactions.createResponse(id, token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: {
				content: `Thanks, got:\n\`\`\`json\n${JSON.stringify(values, null, 2)}\n\`\`\``,
				flags: MessageFlags.EPHEMERAL,
			},
		});
	}
});

await client.connect();
