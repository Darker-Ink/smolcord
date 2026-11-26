import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type {
	APIActionRowComponent,
	APIComponentInActionRow,
	APIComponentInMessageActionRow,
} from 'discord-api-types/v10';
import { ComponentBuilder, resolve } from '../builder.ts';
import type { Buildable } from '../builder.ts';

/**
 * Holds buttons or a select in messages. Use `ActionRowBuilder<APITextInputComponent>` for legacy modal rows.
 * @see https://discord.com/developers/docs/components/reference#action-row
 */
export class ActionRowBuilder<
	C extends APIComponentInActionRow = APIComponentInMessageActionRow,
> extends ComponentBuilder<Loose<APIActionRowComponent<C>>> {
	readonly components: Buildable<Loose<C>>[] = [];

	constructor(data: Partial<Loose<APIActionRowComponent<C>>> = {}) {
		super(ComponentTypes.ACTION_ROW, data);
		if (data.components) this.components.push(...(data.components as Loose<C>[]));
	}

	addComponents(...components: Buildable<Loose<C>>[]): this {
		this.components.push(...components);
		return this;
	}

	setComponents(...components: Buildable<Loose<C>>[]): this {
		this.components.splice(0, this.components.length, ...components);
		return this;
	}

	override toJSON(): Loose<APIActionRowComponent<C>> {
		return { ...this.data, components: this.components.map(resolve) } as Loose<APIActionRowComponent<C>>;
	}
}
