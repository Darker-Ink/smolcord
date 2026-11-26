import type {
	APIActionRowComponent,
	APILabelComponent,
	APITextDisplayComponent,
	APITextInputComponent,
} from 'discord-api-types/v10';

/**
 * discord-api-types leaves out text displays.
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-modal
 */
export type APIModalTopLevelComponent =
	APILabelComponent | APITextDisplayComponent | APIActionRowComponent<APITextInputComponent>;
