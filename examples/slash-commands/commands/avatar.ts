import {
	ApplicationCommandOptionTypes,
	defaultAvatarURL,
	EmbedBuilder,
	InteractionCallbackTypes,
	userAvatarURL,
} from 'smolcord';
import { option } from './command.ts';
import type { Command } from './command.ts';

export const avatar: Command = {
	data: {
		name: 'avatar',
		description: 'Shows a user avatar',
		options: [{ name: 'user', description: 'Whose avatar to show', type: ApplicationCommandOptionTypes.USER }],
	},
	run: (interaction, client) => {
		const userId = option(interaction, 'user') as string | undefined;
		const user =
			(userId ? interaction.data.resolved?.users?.[userId] : undefined) ??
			interaction.member?.user ??
			interaction.user!;
		const url = user.avatar ? userAvatarURL(user.id, user.avatar, { size: 1024 }) : defaultAvatarURL(user.id);

		return client.api.interactions.createResponse(interaction.id, interaction.token, {
			type: InteractionCallbackTypes.CHANNEL_MESSAGE_WITH_SOURCE,
			data: {
				embeds: [
					new EmbedBuilder()
						.setTitle(user.global_name ?? user.username)
						.setImage(url)
						.toJSON(),
				],
			},
		});
	},
};
