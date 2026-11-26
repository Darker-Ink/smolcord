import type { Loose } from '@smolcord/runtime';
import type {
	APIActionRowComponent,
	APILabelComponent,
	APIModalInteractionResponseCallbackData,
	APITextDisplayComponent,
	APITextInputComponent,
} from 'discord-api-types/v10';
import { Builder, resolve } from './builder.ts';
import type { Buildable } from './builder.ts';

type Modal = Loose<APIModalInteractionResponseCallbackData>;

/**
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-modal
 */
export type ModalComponent = Loose<
	APILabelComponent | APITextDisplayComponent | APIActionRowComponent<APITextInputComponent>
>;

/**
 * The data of a modal interaction response.
 * @see https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-modal
 */
export class ModalBuilder extends Builder<Modal> {
	readonly components: Buildable<ModalComponent>[] = [];

	constructor(data: Partial<Modal> = {}) {
		super(data);
		if (data.components) this.components.push(...(data.components as ModalComponent[]));
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	setTitle(title: string): this {
		this.data.title = title;
		return this;
	}

	/** Labels, text displays and action rows. */
	addComponents(...components: Buildable<ModalComponent>[]): this {
		this.components.push(...components);
		return this;
	}

	override toJSON(): Modal {
		return { ...this.data, components: this.components.map(resolve) } as Modal;
	}
}
