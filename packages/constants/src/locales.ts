/**
 * @see https://discord.com/developers/docs/reference#locales
 * @see https://docs.discord.food/reference#locales
 */
export const Locales = {
	INDONESIAN: 'id',
	DANISH: 'da',
	GERMAN: 'de',
	ENGLISH_GB: 'en-GB',
	ENGLISH_US: 'en-US',
	SPANISH_ES: 'es-ES',
	SPANISH_LATAM: 'es-419',
	FRENCH: 'fr',
	CROATIAN: 'hr',
	ITALIAN: 'it',
	LITHUANIAN: 'lt',
	HUNGARIAN: 'hu',
	DUTCH: 'nl',
	NORWEGIAN: 'no',
	POLISH: 'pl',
	PORTUGUESE_BR: 'pt-BR',
	ROMANIAN: 'ro',
	FINNISH: 'fi',
	SWEDISH: 'sv-SE',
	VIETNAMESE: 'vi',
	TURKISH: 'tr',
	CZECH: 'cs',
	GREEK: 'el',
	BULGARIAN: 'bg',
	RUSSIAN: 'ru',
	UKRAINIAN: 'uk',
	HINDI: 'hi',
	THAI: 'th',
	CHINESE_CN: 'zh-CN',
	JAPANESE: 'ja',
	CHINESE_TW: 'zh-TW',
	KOREAN: 'ko',
	/** Undocumented. */
	ARABIC: 'ar',
} as const;

export type Locale = (typeof Locales)[keyof typeof Locales];
