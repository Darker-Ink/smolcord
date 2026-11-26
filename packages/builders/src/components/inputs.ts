import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type {
	APICheckboxComponent,
	APICheckboxGroupComponent,
	APICheckboxGroupOption,
	APIFileUploadComponent,
	APIRadioGroupComponent,
	APIRadioGroupOption,
} from 'discord-api-types/v10';
import { ComponentBuilder } from '../builder.ts';

/**
 * @see https://discord.com/developers/docs/components/reference#file-upload
 */
export class FileUploadBuilder extends ComponentBuilder<Loose<APIFileUploadComponent>> {
	constructor(data: Partial<Loose<APIFileUploadComponent>> = {}) {
		super(ComponentTypes.FILE_UPLOAD, data);
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	setMinValues(min: number): this {
		this.data.min_values = min;
		return this;
	}

	setMaxValues(max: number): this {
		this.data.max_values = max;
		return this;
	}

	setRequired(required = true): this {
		this.data.required = required;
		return this;
	}

	/**
	 * @see https://discord.com/developers/docs/reference#file-type-filtering
	 */
	setFileTypes(...types: string[]): this {
		this.data.file_types = types;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#radio-group
 */
export class RadioGroupBuilder extends ComponentBuilder<Loose<APIRadioGroupComponent>> {
	constructor(data: Partial<Loose<APIRadioGroupComponent>> = {}) {
		super(ComponentTypes.RADIO_GROUP, { options: [], ...data });
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	addOptions(...options: Loose<APIRadioGroupOption>[]): this {
		(this.data.options as Loose<APIRadioGroupOption>[]).push(...options);
		return this;
	}

	setRequired(required = true): this {
		this.data.required = required;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#checkbox-group
 */
export class CheckboxGroupBuilder extends ComponentBuilder<Loose<APICheckboxGroupComponent>> {
	constructor(data: Partial<Loose<APICheckboxGroupComponent>> = {}) {
		super(ComponentTypes.CHECKBOX_GROUP, { options: [], ...data });
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	addOptions(...options: Loose<APICheckboxGroupOption>[]): this {
		(this.data.options as Loose<APICheckboxGroupOption>[]).push(...options);
		return this;
	}

	setMinValues(min: number): this {
		this.data.min_values = min;
		return this;
	}

	setMaxValues(max: number): this {
		this.data.max_values = max;
		return this;
	}

	setRequired(required = true): this {
		this.data.required = required;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#checkbox
 */
export class CheckboxBuilder extends ComponentBuilder<Loose<APICheckboxComponent>> {
	constructor(data: Partial<Loose<APICheckboxComponent>> = {}) {
		super(ComponentTypes.CHECKBOX, data);
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	setDefault(checked = true): this {
		this.data.default = checked;
		return this;
	}
}
