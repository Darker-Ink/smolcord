import {
	ApplicationCommandOptionTypes,
	InteractionCallbackTypes,
	MessageFlags,
	Permissions,
	snowflakeFromTimestamp,
} from 'smolcord';
import { option } from './command.ts';
import type { Command } from './command.ts';

const TWO_WEEKS = 14 * 24 * 60 * 60 * 1000;

export const purge: Command = {
	data: {
		name: 'purge',
		description: 'Bulk deletes recent messages',
		default_member_permissions: String(Permissions.MANAGE_MESSAGES),
		options: [
			{
				name: 'amount',
				description: 'How many messages to delete',
				type: ApplicationCommandOptionTypes.INTEGER,
				min_value: 2,
				max_value: 100,
				required: true,
			},
		],
	},
	run: async (interaction, client) => {
		const channelId = interaction.channel.id;
		// Deferring gives us 15 minutes instead of 3 seconds.
		await client.api.interactions.createResponse(interaction.id, interaction.token, {
			type: InteractionCallbackTypes.DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE,
			data: { flags: MessageFlags.EPHEMERAL },
		});

		// Bulk delete only accepts messages younger than two weeks.
		const after = snowflakeFromTimestamp(Date.now() - TWO_WEEKS);
		const messages = await client.api.messages.list(channelId, {
			limit: (option(interaction, 'amount') as number | undefined) ?? 100,
		});
		const ids = messages.filter((message) => message.id > after).map((message) => message.id);
		if (ids.length > 1)
			await client.api.messages.bulkDelete(
				channelId,
				{ messages: ids },
				{ reason: `Purge by ${interaction.member?.user.id}` },
			);

		return client.api.interactions.editOriginalResponse(interaction.application_id, interaction.token, {
			content: `Deleted ${ids.length} messages`,
		});
	},
};
