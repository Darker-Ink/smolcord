import type {
	APIChatInputApplicationCommandInteraction,
	RESTPostAPIChatInputApplicationCommandsJSONBody,
} from 'discord-api-types/v10';
import type { Client, Loose, Shard } from 'smolcord';

export type ChatInputInteraction = Loose<APIChatInputApplicationCommandInteraction>;

export interface Command {
	data: Loose<RESTPostAPIChatInputApplicationCommandsJSONBody>;
	run: (interaction: ChatInputInteraction, client: Client, shard: Shard) => Promise<unknown>;
}

export const option = (interaction: ChatInputInteraction, name: string): string | number | boolean | undefined =>
	(interaction.data.options?.find((o) => o.name === name) as { value: string | number | boolean } | undefined)?.value;
