import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type { APITextInputComponent } from 'discord-api-types/v10';
import { ComponentBuilder } from '../builder.ts';

type TextInput = Loose<APITextInputComponent>;

/**
 * @see https://discord.com/developers/docs/components/reference#text-input
 */
export class TextInputBuilder extends ComponentBuilder<TextInput> {
	constructor(data: Partial<TextInput> = {}) {
		super(ComponentTypes.TEXT_INPUT, data);
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	setStyle(style: TextInput['style']): this {
		this.data.style = style;
		return this;
	}

	setMinLength(min: number): this {
		this.data.min_length = min;
		return this;
	}

	setMaxLength(max: number): this {
		this.data.max_length = max;
		return this;
	}

	setRequired(required = true): this {
		this.data.required = required;
		return this;
	}

	setValue(value: string): this {
		this.data.value = value;
		return this;
	}

	setPlaceholder(placeholder: string): this {
		this.data.placeholder = placeholder;
		return this;
	}
}
