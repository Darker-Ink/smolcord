import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type {
	APIFileComponent,
	APIMediaGalleryComponent,
	APIMediaGalleryItem,
	APISeparatorComponent,
	APITextDisplayComponent,
	APIThumbnailComponent,
	APIUnfurledMediaItem,
} from 'discord-api-types/v10';
import { ComponentBuilder } from '../builder.ts';

type Media = string | Loose<APIUnfurledMediaItem>;

/**
 * URLs can be passed as a string, use `attachment://name` for uploaded files.
 * @see https://discord.com/developers/docs/components/reference#unfurled-media-item
 */
export const media = (value: Media): Loose<APIUnfurledMediaItem> =>
	typeof value === 'string' ? { url: value } : value;

/**
 * @see https://discord.com/developers/docs/components/reference#text-display
 */
export class TextDisplayBuilder extends ComponentBuilder<Loose<APITextDisplayComponent>> {
	constructor(data: Partial<Loose<APITextDisplayComponent>> = {}) {
		super(ComponentTypes.TEXT_DISPLAY, data);
	}

	setContent(content: string): this {
		this.data.content = content;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#thumbnail
 */
export class ThumbnailBuilder extends ComponentBuilder<Loose<APIThumbnailComponent>> {
	constructor(data: Partial<Loose<APIThumbnailComponent>> = {}) {
		super(ComponentTypes.THUMBNAIL, data);
	}

	setMedia(value: Media): this {
		this.data.media = media(value);
		return this;
	}

	setDescription(description: string): this {
		this.data.description = description;
		return this;
	}

	setSpoiler(spoiler = true): this {
		this.data.spoiler = spoiler;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#media-gallery
 */
export class MediaGalleryBuilder extends ComponentBuilder<Loose<APIMediaGalleryComponent>> {
	constructor(data: Partial<Loose<APIMediaGalleryComponent>> = {}) {
		super(ComponentTypes.MEDIA_GALLERY, { items: [], ...data });
	}

	/** Items can be a URL or a full gallery item. */
	addItems(...items: (Media | Loose<APIMediaGalleryItem>)[]): this {
		const list = this.data.items as Loose<APIMediaGalleryItem>[];
		for (const item of items)
			list.push(typeof item === 'object' && 'media' in item ? item : { media: media(item) });
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#file
 */
export class FileBuilder extends ComponentBuilder<Loose<APIFileComponent>> {
	constructor(data: Partial<Loose<APIFileComponent>> = {}) {
		super(ComponentTypes.FILE, data);
	}

	/** Only `attachment://name` references are supported. */
	setFile(value: Media): this {
		this.data.file = media(value);
		return this;
	}

	setSpoiler(spoiler = true): this {
		this.data.spoiler = spoiler;
		return this;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#separator
 */
export class SeparatorBuilder extends ComponentBuilder<Loose<APISeparatorComponent>> {
	constructor(data: Partial<Loose<APISeparatorComponent>> = {}) {
		super(ComponentTypes.SEPARATOR, data);
	}

	setDivider(divider = true): this {
		this.data.divider = divider;
		return this;
	}

	/** `1` for small padding, `2` for large. */
	setSpacing(spacing: Loose<APISeparatorComponent>['spacing'] & number): this {
		this.data.spacing = spacing;
		return this;
	}
}
