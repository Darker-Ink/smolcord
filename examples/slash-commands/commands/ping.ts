import { InteractionCallbackTypes, MessageFlags, snowflakeTimestamp } from 'smolcord';
import type { Command } from './command.ts';

export const ping: Command = {
	data: { name: 'ping', description: 'Shows the bot latency' },
	run: (interaction, client, shard) =>
		client.api.interactions.createResponse(interaction.id, interaction.token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: {
				content: `Gateway ${shard.latency}ms, interaction delivered in ${Date.now() - snowflakeTimestamp(interaction.id)}ms`,
				flags: MessageFlags.EPHEMERAL,
			},
		}),
};
