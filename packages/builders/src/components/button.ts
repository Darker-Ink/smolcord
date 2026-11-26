import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type { APIButtonComponent, APIMessageComponentEmoji } from 'discord-api-types/v10';
import { ComponentBuilder } from '../builder.ts';

type Button = Loose<APIButtonComponent>;

/**
 * Unicode emojis can be passed as a string.
 */
export const emoji = (value: string | Loose<APIMessageComponentEmoji>): Loose<APIMessageComponentEmoji> =>
	typeof value === 'string' ? { name: value } : value;

/**
 * @see https://discord.com/developers/docs/components/reference#button
 */
export class ButtonBuilder extends ComponentBuilder<Button> {
	constructor(data: Partial<Button> = {}) {
		super(ComponentTypes.BUTTON, data);
	}

	setStyle(style: Button['style']): this {
		this.data.style = style;
		return this;
	}

	setLabel(label: string): this {
		this.data.label = label;
		return this;
	}

	setEmoji(value: string | Loose<APIMessageComponentEmoji>): this {
		this.data.emoji = emoji(value);
		return this;
	}

	setCustomId(customId: string): this {
		this.data.custom_id = customId;
		return this;
	}

	/** Only for link buttons. */
	setURL(url: string): this {
		this.data.url = url;
		return this;
	}

	/** Only for premium buttons. */
	setSKUId(skuId: string): this {
		this.data.sku_id = skuId;
		return this;
	}

	setDisabled(disabled = true): this {
		this.data.disabled = disabled;
		return this;
	}
}
