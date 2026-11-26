import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type {
	APIChannelSelectComponent,
	APIMentionableSelectComponent,
	APIRoleSelectComponent,
	APISelectMenuDefaultValue,
	APISelectMenuOption,
	APIStringSelectComponent,
	APIUserSelectComponent,
	ChannelType,
	SelectMenuDefaultValueType,
} from 'discord-api-types/v10';
import { ComponentBuilder } from '../builder.ts';

type Select =
	| Loose<APIStringSelectComponent>
	| Loose<APIUserSelectComponent>
	| Loose<APIRoleSelectComponent>
	| Loose<APIMentionableSelectComponent>
	| Loose<APIChannelSelectComponent>;

type DefaultValue = Loose<APISelectMenuDefaultValue<SelectMenuDefaultValueType>>;

class SelectBuilder<T extends Select> extends ComponentBuilder<T> {
	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	setPlaceholder(placeholder: string): this {
		this.data.placeholder = placeholder;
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

	setDisabled(disabled = true): this {
		this.data.disabled = disabled;
		return this;
	}

	/** Only used in modals. */
	setRequired(required = true): this {
		this.data.required = required;
		return this;
	}
}

class AutoPopulatedSelectBuilder<T extends Exclude<Select, Loose<APIStringSelectComponent>>> extends SelectBuilder<T> {
	addDefaultValues(...values: DefaultValue[]): this {
		this.data.default_values = [...((this.data.default_values as DefaultValue[] | undefined) ?? []), ...values];
		return this;
	}

	setDefaultValues(...values: DefaultValue[]): this {
		this.data.default_values = values;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#string-select
 */
export class StringSelectBuilder extends SelectBuilder<Loose<APIStringSelectComponent>> {
	constructor(data: Partial<Loose<APIStringSelectComponent>> = {}) {
		super(ComponentTypes.STRING_SELECT, { options: [], ...data });
	}

	addOptions(...options: Loose<APISelectMenuOption>[]): this {
		(this.data.options as Loose<APISelectMenuOption>[]).push(...options);
		return this;
	}

	setOptions(...options: Loose<APISelectMenuOption>[]): this {
		this.data.options = options;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#user-select
 */
export class UserSelectBuilder extends AutoPopulatedSelectBuilder<Loose<APIUserSelectComponent>> {
	constructor(data: Partial<Loose<APIUserSelectComponent>> = {}) {
		super(ComponentTypes.USER_SELECT, data);
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#role-select
 */
export class RoleSelectBuilder extends AutoPopulatedSelectBuilder<Loose<APIRoleSelectComponent>> {
	constructor(data: Partial<Loose<APIRoleSelectComponent>> = {}) {
		super(ComponentTypes.ROLE_SELECT, data);
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#mentionable-select
 */
export class MentionableSelectBuilder extends AutoPopulatedSelectBuilder<Loose<APIMentionableSelectComponent>> {
	constructor(data: Partial<Loose<APIMentionableSelectComponent>> = {}) {
		super(ComponentTypes.MENTIONABLE_SELECT, data);
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#channel-select
 */
export class ChannelSelectBuilder extends AutoPopulatedSelectBuilder<Loose<APIChannelSelectComponent>> {
	constructor(data: Partial<Loose<APIChannelSelectComponent>> = {}) {
		super(ComponentTypes.CHANNEL_SELECT, data);
	}

	setChannelTypes(...types: Loose<ChannelType>[]): this {
		this.data.channel_types = types;
		return this;
	}
}
