import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyles,
	CheckboxBuilder,
	ContainerBuilder,
	LabelBuilder,
	ModalBuilder,
	RadioGroupBuilder,
	SectionBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
	TextInputBuilder,
	TextInputStyles,
	ThumbnailBuilder,
} from 'smolcord';

export const OPEN_REPORT = 'report:open';
export const SUBMIT_REPORT = 'report:submit';

export const reportPanel = (iconURL: string): ContainerBuilder =>
	new ContainerBuilder()
		.setAccentColor(0xed4245)
		.addComponents(
			new SectionBuilder()
				.addComponents(new TextDisplayBuilder().setContent('## Report a user\nModerators review every report.'))
				.setAccessory(new ThumbnailBuilder().setMedia(iconURL)),
			new SeparatorBuilder(),
			new ActionRowBuilder().addComponents(
				new ButtonBuilder().setStyle(ButtonStyles.DANGER).setLabel('Report').setCustomId(OPEN_REPORT),
				new ButtonBuilder()
					.setStyle(ButtonStyles.LINK)
					.setLabel('Rules')
					.setURL('https://discord.com/guidelines'),
			),
		);

export const reportModal: ModalBuilder = new ModalBuilder()
	.setCustomId(SUBMIT_REPORT)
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
