import { describe, expect, it } from 'vitest';
import { parseMango, serializeMango } from '../../src/adapters/mango';
import { compositorColor, rgbaHex } from '../../src/core/compositor-profile';
import { textFile } from '../../src/core/input';

// Mango e2b9ca8, src/config/parse_config.c: set_default_config, not the wiki.
const defaults = {
  rootcolor: '#323232',
  bordercolor: '#444444',
  focuscolor: '#C66B25',
  urgentcolor: '#AD401F',
  dropcolor: '#D5899D80',
  splitcolor: '#EB441E',
  maximizescreencolor: '#89AA61',
  scratchpadcolor: '#516C93',
  globalcolor: '#B153A7',
  overlaycolor: '#14A57C',
  shadowscolor: '#000000',
  jump_label_decorate_fg_color: '#C4939D',
  jump_label_decorate_bg_color: '#323232',
  jump_label_decorate_focus_fg_color: '#EDA6B4',
  jump_label_decorate_focus_bg_color: '#4E453C',
  jump_label_decorate_border_color: '#8BAA9B',
  group_bar_decorate_fg_color: '#C4939D',
  group_bar_decorate_bg_color: '#323232',
  group_bar_decorate_focus_fg_color: '#EDA6B4',
  group_bar_decorate_focus_bg_color: '#4E453C',
  group_bar_decorate_border_color: '#8BAA9B',
};

describe('Mango native compatibility', () => {
  it('fills partial themes with all 21 source defaults and preserves them on export', () => {
    const theme = parseMango(textFile('partial.conf', 'rootcolor=0x323232ff'));
    const values = (colors: typeof theme.colors) =>
      Object.fromEntries(Object.entries(colors).map(([key, value]) => [key, rgbaHex(value.color)]));
    expect(values(theme.colors)).toEqual(defaults);
    const exported = serializeMango('Partial', theme.colors);
    expect(values(parseMango(textFile('export.conf', exported)).colors)).toEqual(defaults);
  });

  for (const [literal, expected] of [
    ['0x12345678', '#12345678'],
    ['12345678', '#12345678'],
    ['0XAbCdEfFF', '#ABCDEF'],
    ['+0x12345678', '#12345678'],
    ['0x123456', '#00123456'],
    ['ff', '#000000'],
    ['0', '#00000000'],
    ['00000000ffffffff', '#FFFFFF'],
  ])
    it(`parses native hexadecimal integer ${literal}`, () => {
      expect(rgbaHex(compositorColor(literal, 'mango'))).toBe(expected);
      const theme = parseMango(textFile('theme.conf', `focuscolor=${literal}`));
      expect(rgbaHex(theme.colors.focuscolor.color)).toBe(expected);
    });

  for (const literal of ['', '0x', '-1', '100000000', '0x123456ff#invalid', '#12345678', '0x12zz'])
    it(`rejects unsupported or malformed color ${JSON.stringify(literal)}`, () => {
      expect(() => parseMango(textFile('theme.conf', `focuscolor=${literal}`))).toThrow();
    });

  it('recognizes whitespace-delimited comments, without dropping hashes in include filenames', () => {
    const root = textFile(
      'theme.conf',
      '# heading\n  # comment\nsource=palette#1.conf\nfocuscolor=12345678\t# comment',
    );
    const parent = textFile('palette#1.conf', 'rootcolor=323232ff');
    const theme = parseMango(root, [root, parent]);
    expect(rgbaHex(theme.colors.focuscolor.color)).toBe('#12345678');
    expect(rgbaHex(theme.colors.rootcolor.color)).toBe('#323232');
  });

  it('does not strip a quoted hash and accidentally accept a malformed color', () => {
    expect(() => parseMango(textFile('theme.conf', 'focuscolor="12345678 # quote"'))).toThrow();
  });
});
