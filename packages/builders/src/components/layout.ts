import { ComponentTypes } from '@smolcord/constants';
import type { Loose } from '@smolcord/runtime';
import type {
	APIComponentInContainer,
	APIComponentInLabel,
	APIContainerComponent,
	APILabelComponent,
	APISectionAccessoryComponent,
	APISectionComponent,
	APITextDisplayComponent,
} from 'discord-api-types/v10';
import { ComponentBuilder, resolve } from '../builder.ts';
import type { Buildable } from '../builder.ts';

type Section = Loose<APISectionComponent>;
type Container = Loose<APIContainerComponent>;
type Label = Loose<APILabelComponent>;

/**
 * @see https://discord.com/developers/docs/components/reference#section
 */
export class SectionBuilder extends ComponentBuilder<Section> {
	readonly components: Buildable<Loose<APITextDisplayComponent>>[] = [];
	accessory: Buildable<Loose<APISectionAccessoryComponent>> | null = null;

	constructor(data: Partial<Section> = {}) {
		super(ComponentTypes.SECTION, data);
		if (data.components) this.components.push(...data.components);
		if (data.accessory) this.accessory = data.accessory;
	}

	addComponents(...components: Buildable<Loose<APITextDisplayComponent>>[]): this {
		this.components.push(...components);
		return this;
	}

	/** A button or thumbnail shown next to the text. */
	setAccessory(accessory: Buildable<Loose<APISectionAccessoryComponent>>): this {
		this.accessory = accessory;
		return this;
	}

	override toJSON(): Section {
		return {
			...this.data,
			components: this.components.map(resolve),
			...(this.accessory ? { accessory: resolve(this.accessory) } : {}),
		} as Section;
	}
}

/**
 * Messages using it need the `IS_COMPONENTS_V2` message flag.
 * @see https://discord.com/developers/docs/components/reference#container
 */
export class ContainerBuilder extends ComponentBuilder<Container> {
	readonly components: Buildable<Loose<APIComponentInContainer>>[] = [];

	constructor(data: Partial<Container> = {}) {
		super(ComponentTypes.CONTAINER, data);
		if (data.components) this.components.push(...data.components);
	}

	addComponents(...components: Buildable<Loose<APIComponentInContainer>>[]): this {
		this.components.push(...components);
		return this;
	}

	setAccentColor(color: number | null): this {
		this.data.accent_color = color;
		return this;
	}

	setSpoiler(spoiler = true): this {
		this.data.spoiler = spoiler;
		return this;
	}

	override toJSON(): Container {
		return { ...this.data, components: this.components.map(resolve) } as Container;
	}
}

/**
 * @see https://discord.com/developers/docs/components/reference#label
 */
export class LabelBuilder extends ComponentBuilder<Label> {
	component: Buildable<Loose<APIComponentInLabel>> | null = null;

	constructor(data: Partial<Label> = {}) {
		super(ComponentTypes.LABEL, data);
		if (data.component) this.component = data.component;
	}

	setLabel(label: string): this {
		this.data.label = label;
		return this;
	}

	setDescription(description: string): this {
		this.data.description = description;
		return this;
	}

	setComponent(component: Buildable<Loose<APIComponentInLabel>>): this {
		this.component = component;
		return this;
	}

	override toJSON(): Label {
		return { ...this.data, ...(this.component ? { component: resolve(this.component) } : {}) } as Label;
	}
}
