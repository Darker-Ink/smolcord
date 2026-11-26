import type { Loose } from '@smolcord/runtime';
import type { APIEmbed, APIEmbedAuthor, APIEmbedField, APIEmbedFooter } from 'discord-api-types/v10';
import { Builder } from './builder.ts';

type Embed = Loose<APIEmbed>;

/**
 * @see https://discord.com/developers/docs/resources/message#embed-object
 */
export class EmbedBuilder extends Builder<Embed> {
	setTitle(title: string): this {
		this.data.title = title;
		return this;
	}

	setDescription(description: string): this {
		this.data.description = description;
		return this;
	}

	setURL(url: string): this {
		this.data.url = url;
		return this;
	}

	setColor(color: number): this {
		this.data.color = color;
		return this;
	}

	/** Defaults to now. */
	setTimestamp(timestamp: Date | number | string = Date.now()): this {
		this.data.timestamp = new Date(timestamp).toISOString();
		return this;
	}

	setAuthor(author: Loose<APIEmbedAuthor>): this {
		this.data.author = author;
		return this;
	}

	setFooter(footer: Loose<APIEmbedFooter>): this {
		this.data.footer = footer;
		return this;
	}

	/** Use `attachment://name` for uploaded files. */
	setImage(url: string): this {
		this.data.image = { url };
		return this;
	}

	setThumbnail(url: string): this {
		this.data.thumbnail = { url };
		return this;
	}

	addFields(...fields: Loose<APIEmbedField>[]): this {
		this.data.fields = [...((this.data.fields as Loose<APIEmbedField>[] | undefined) ?? []), ...fields];
		return this;
	}

	setFields(...fields: Loose<APIEmbedField>[]): this {
		this.data.fields = fields;
		return this;
	}
}
