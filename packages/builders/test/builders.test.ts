import { describe, expect, test } from 'bun:test';
import { ButtonStyles, ComponentTypes, SeparatorSpacingSizes, TextInputStyles } from '@smolcord/constants';
import {
	ActionRowBuilder,
	attachment,
	ButtonBuilder,
	ChannelSelectBuilder,
	CheckboxBuilder,
	CheckboxGroupBuilder,
	ContainerBuilder,
	EmbedBuilder,
	FileBuilder,
	FileUploadBuilder,
	LabelBuilder,
	MediaGalleryBuilder,
	ModalBuilder,
	RadioGroupBuilder,
	SectionBuilder,
	SeparatorBuilder,
	StringSelectBuilder,
	TextDisplayBuilder,
	TextInputBuilder,
	ThumbnailBuilder,
} from '../src/index.ts';

describe('components v2', () => {
	test('builds nested raw payloads and accepts raw children', () => {
		const container = new ContainerBuilder().setAccentColor(0xff0000).addComponents(
			new SectionBuilder()
				.addComponents(new TextDisplayBuilder().setContent('# Title'), {
					type: ComponentTypes.TEXT_DISPLAY,
					content: 'raw',
				})
				.setAccessory(new ThumbnailBuilder().setMedia('https://example.com/a.png').setDescription('alt')),
			new SeparatorBuilder().setDivider(false).setSpacing(SeparatorSpacingSizes.LARGE),
			new MediaGalleryBuilder().addItems('https://example.com/b.png', {
				media: { url: 'https://example.com/c.png' },
				spoiler: true,
			}),
			new FileBuilder().setFile(attachment('log.txt')),
			new ActionRowBuilder().addComponents(
				new ButtonBuilder().setStyle(ButtonStyles.PRIMARY).setLabel('Go').setCustomId('go').setEmoji('👍'),
				new ButtonBuilder().setStyle(ButtonStyles.LINK).setLabel('Docs').setURL('https://discord.com'),
			),
			new ActionRowBuilder().addComponents(new ChannelSelectBuilder().setCustomId('ch').setChannelTypes(0, 2)),
		);

		expect(container.toJSON()).toEqual({
			type: 17,
			accent_color: 0xff0000,
			components: [
				{
					type: 9,
					components: [
						{ type: 10, content: '# Title' },
						{ type: 10, content: 'raw' },
					],
					accessory: { type: 11, media: { url: 'https://example.com/a.png' }, description: 'alt' },
				},
				{ type: 14, divider: false, spacing: 2 },
				{
					type: 12,
					items: [
						{ media: { url: 'https://example.com/b.png' } },
						{ media: { url: 'https://example.com/c.png' }, spoiler: true },
					],
				},
				{ type: 13, file: { url: 'attachment://log.txt' } },
				{
					type: 1,
					components: [
						{ type: 2, style: 1, label: 'Go', custom_id: 'go', emoji: { name: '👍' } },
						{ type: 2, style: 5, label: 'Docs', url: 'https://discord.com' },
					],
				},
				{ type: 1, components: [{ type: 8, custom_id: 'ch', channel_types: [0, 2] }] },
			],
		});
	});

	test('builders can start from raw data and set ids', () => {
		expect(new TextDisplayBuilder({ content: 'a' }).setId(5).toJSON()).toEqual({ type: 10, content: 'a', id: 5 });
	});
});

describe('modals', () => {
	test('labels wrap every modal input', () => {
		const modal = new ModalBuilder()
			.setCustomId('report')
			.setTitle('Report')
			.addComponents(
				new TextDisplayBuilder().setContent('Tell us more'),
				new LabelBuilder()
					.setLabel('Reason')
					.setComponent(new TextInputBuilder().setCustomId('reason').setStyle(TextInputStyles.PARAGRAPH)),
				new LabelBuilder()
					.setLabel('Severity')
					.setComponent(
						new RadioGroupBuilder()
							.setCustomId('severity')
							.addOptions({ value: 'low', label: 'Low' }, { value: 'high', label: 'High' }),
					),
				new LabelBuilder()
					.setLabel('Tags')
					.setComponent(
						new CheckboxGroupBuilder()
							.setCustomId('tags')
							.addOptions({ value: 'spam', label: 'Spam' })
							.setMaxValues(1),
					),
				new LabelBuilder()
					.setLabel('Urgent')
					.setComponent(new CheckboxBuilder().setCustomId('urgent').setDefault()),
				new LabelBuilder()
					.setLabel('Evidence')
					.setComponent(new FileUploadBuilder().setCustomId('files').setMaxValues(3).setFileTypes('image')),
				new LabelBuilder()
					.setLabel('Pick')
					.setComponent(new StringSelectBuilder().setCustomId('pick').addOptions({ label: 'A', value: 'a' })),
			)
			.toJSON();

		expect(modal.custom_id).toBe('report');
		expect(modal.components.map((c) => c.type)).toEqual([10, 18, 18, 18, 18, 18, 18]);
		expect(modal.components[2]).toEqual({
			type: 18,
			label: 'Severity',
			component: {
				type: 21,
				custom_id: 'severity',
				options: [
					{ value: 'low', label: 'Low' },
					{ value: 'high', label: 'High' },
				],
			},
		});
		expect(modal.components[4]).toEqual({
			type: 18,
			label: 'Urgent',
			component: { type: 23, custom_id: 'urgent', default: true },
		});
	});
});

describe('embeds', () => {
	test('builds raw embeds', () => {
		const embed = new EmbedBuilder()
			.setTitle('Nuke blocked')
			.setColor(0xed4245)
			.addFields({ name: 'User', value: '<@1>', inline: true })
			.addFields({ name: 'Action', value: 'Channel delete' })
			.setFooter({ text: 'smolcord' })
			.setTimestamp(0)
			.toJSON();
		expect(embed).toEqual({
			title: 'Nuke blocked',
			color: 0xed4245,
			fields: [
				{ name: 'User', value: '<@1>', inline: true },
				{ name: 'Action', value: 'Channel delete' },
			],
			footer: { text: 'smolcord' },
			timestamp: '1970-01-01T00:00:00.000Z',
		});
	});
});
