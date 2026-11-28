import { SettingItemType } from '../api/types';
import { defaultText, settingItems } from '../src/settings';
import { DEFAULTS, KEYS } from '../src/shared/settingKeys';

describe('settings tell their default values (design 9)', () => {
	const items = settingItems();

	test('every shown setting ends its description with its default value', () => {
		for (const [key, item] of Object.entries(items)) {
			if (!item.public || key === KEYS.thirdParty) continue;
			expect({ key, description: item.description }).toEqual({ key, description: expect.stringMatching(/Default: [^\n]+$/) });
		}
	});

	test('the default texts', () => {
		expect(items[KEYS.themeMode].description).toBe('Default: Auto (follow Joplin)');
		expect(items[KEYS.transparentBackground].description).toMatch(/\. Default: off$/);
		expect(items[KEYS.defaultHeight].description).toMatch(/\. Default: 400$/);
		expect(items[KEYS.chartWidth].description).toMatch(/\. Default: 800$/);
		expect(items[KEYS.matchNoteFontSize].description).toMatch(/\. Default: off$/);
		expect(items[KEYS.minFontSizePx].description).toMatch(/\. Default: 0$/);
		expect(items[KEYS.showToolbar].description).toMatch(/\. Default: on$/);
		expect(items[KEYS.editorHighlight].description).toMatch(/\. Default: on$/);
		expect(items[KEYS.fenceAliases].description).toMatch(/\. Default: empty$/);
		expect(items[KEYS.maxSourceLength].description).toMatch(/\. Default: 200000$/);
		expect(items[KEYS.cacheSize].description).toBe('Default: 100');
	});

	test('the texts follow the values', () => {
		expect(items[KEYS.maxSourceLength].value).toBe(DEFAULTS.maxSourceLength);
		expect(defaultText({ value: true, type: SettingItemType.Bool, public: true, label: 'x' })).toBe('Default: on');
		expect(defaultText({ value: 'b', type: SettingItemType.String, isEnum: true, options: { a: 'A', b: 'B' }, public: true, label: 'x' })).toBe('Default: B');
		expect(defaultText({ value: '', type: SettingItemType.String, public: true, label: 'x' })).toBe('Default: empty');
	});

	test('the list of bundled software and the hidden setting get no default text', () => {
		expect(items[KEYS.thirdParty].description).not.toMatch(/Default:/);
		expect(items[KEYS.locale].public).toBe(false);
		expect(items[KEYS.locale].description).toBeUndefined();
	});
});
