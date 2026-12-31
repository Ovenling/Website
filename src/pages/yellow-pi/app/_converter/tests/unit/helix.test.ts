import { readFileSync } from 'node:fs';
import { parse } from 'smol-toml';
import { describe, expect, it } from 'vitest';
import { parseHelix } from '../../src/adapters/helix';
import { parseNative } from '../../src/adapters/registry';
import { convert } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import {
  helixPalette,
  helixPaletteKey,
  helixStyleKeys,
  helixColor,
  helixCss,
} from '../../src/core/helix-profile';
import { parseQtColor, toHex } from '../../src/core/color';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';
const fixture = textFile(
  'Harbor.toml',
  readFileSync(new URL('../fixtures/Helix.toml', import.meta.url), 'utf8'),
);
const native = (text: string) => parseHelix(textFile('theme.toml', text));
const job = (
  file: InputFile = fixture,
  target: Format = 'helix',
  overrides: Record<string, string> = {},
  files = [file],
): Job => ({
  files,
  rootId: file.id,
  options: { source: 'auto', target, overrides, replaceParent: false, selection: 'row' },
});
const field = (result: ReturnType<typeof convert>, key: string) =>
  result.fields.find((field) => field.key === key)!;

describe('Helix native themes', () => {
  it('detects scopes, quoted tables, palettes and root inheritance without confusing other TOML formats', () => {
    for (const text of [
      decode(fixture),
      '"ui.text"="#abc"',
      '["ui.text"]\nfg="#abcdef"',
      '[palette]\nbase="#fff"',
      'inherits="default"',
    ])
      expect(detect(text).formats).toEqual(['helix']);
    expect(detect(decode(midnight)).formats).toEqual(['vicinae']);
    expect(detect('palette="custom"\n[palettes.custom]\nblue="#123456"').formats).toEqual([
      'starship',
    ]);
  });
  it('preserves palette references, modifiers, underlines and rainbow styles', () => {
    const result = convert(job()),
      doc = parse(result.text);
    expect(doc['ui.text']).toEqual({ fg: 'text' });
    expect(doc['diagnostic.error']).toEqual({ underline: { color: 'red', style: 'curl' } });
    expect(doc['markup.link.url']).toEqual({ fg: 'cyan', underline: { style: 'line' } });
    expect(doc.rainbow).toEqual([{ fg: 'red' }, { fg: 'blue', modifiers: ['bold'] }]);
    expect(result.helixOptions?.styles['markup.bold']).toEqual({ modifiers: ['bold'] });
    expect(field(result, 'ui.text.foreground').derived?.key).toBe('palette.text');
  });
  it('uses case-sensitive palettes before built-in names and supports native RGB and ANSI syntax', () => {
    const result = native(
      '"ui.text"="white"\n"keyword"="White"\n"string"="+123"\n[palette]\nWhite="#aBc"',
    );
    expect(toHex(result.colors['keyword.foreground'].color)).toBe('#AABBCC');
    expect(result.colors['ui.text.foreground'].nativeLiteral).toBe('white');
    expect(result.colors['string.foreground'].nativeLiteral).toBe('+123');
    expect(toHex(helixColor('light-gray').color)).toBe('#C0C0C0');
    expect(toHex(helixColor('gray').color)).toBe('#808080');
    expect(result.colors['ui.background.background'].nativeLiteral).toBe('default');
    expect(result.colors['ui.background.background'].color.a).toBe(0);
    expect(helixPaletteKey('a.b')).toBe('palette.a%2Eb');
  });
  it('uses the longest matching whole scope, without taking missing properties from parent styles', () => {
    const theme = native(
      '"ui.background"={bg="#101010"}\n"ui.text"="#eeeeee"\nfunction={fg="#ff0000",bg="#222222"}\n"function.builtin"={modifiers=["bold"]}',
    );
    expect(helixStyleKeys(theme.helixOptions, 'function.method').foreground).toBe(
      'function.foreground',
    );
    expect(helixStyleKeys(theme.helixOptions, 'function.builtin.static')).toMatchObject({
      foreground: 'ui.text.foreground',
      background: 'ui.background.background',
      modifiers: ['bold'],
    });
  });
  it('resolves local inheritance by replacing scope styles and merging palettes, then exports standalone', () => {
    const parent = textFile(
      'Parent.toml',
      '"ui.text"="text"\n"ui.background"={bg="base"}\nkeyword={fg="accent",bg="base",modifiers=["bold"]}\n[palette]\ntext="#eeeeee"\nbase="#111111"\naccent="#ff0000"',
    );
    const child = textFile(
      'Child.toml',
      'inherits="Parent"\nkeyword={fg="accent"}\n[palette]\naccent="#00aaee"',
    );
    const result = convert(job(child, 'helix', {}, [child, parent]));
    expect(result.source.inherits).toBe('Parent');
    expect(result.helixOptions?.styles.keyword).toEqual({ foreground: true, modifiers: [] });
    expect(toHex(field(result, 'keyword.foreground').color)).toBe('#00AAEE');
    expect(field(result, 'ui.text.foreground').sourcePaths).toContain('Parent.toml:ui.text.fg');
    expect(parse(result.text).inherits).toBeUndefined();
    expect(
      parseNative('helix', textFile(result.filename, result.text)).colors['keyword.foreground']
        .color,
    ).toEqual(field(result, 'keyword.foreground').color);
  });
  for (const parent of ['default', 'base16_default'])
    it('bundles Helix parent ' + parent + ' without reading external paths', () => {
      const result = convert(job(textFile('Child.toml', 'inherits="' + parent + '"')));
      expect(result.fields.length).toBeGreaterThan(40);
      expect(result.source.inherits).toBe(parent);
      expect(convert(job(textFile(result.filename, result.text))).fields.length).toBe(
        result.fields.length,
      );
    });
  it('keeps terminal names and indices unassessed, even through palette aliases', () => {
    const result = convert(
      job(
        textFile(
          'Runtime.toml',
          '"ui.background"={bg="#111111"}\n"ui.text"="fg"\n[palette]\nfg="15"',
        ),
      ),
    );
    expect(result.checks.every((check) => check.passes === null)).toBe(true);
    expect(parse(result.text)).not.toHaveProperty('ui.background.foreground');
  });
  it('allows editing implicit UI defaults, retaining omitted properties when unchanged', () => {
    const source = textFile('Minimal.toml', 'keyword="#123456"');
    expect(parse(convert(job(source)).text)).not.toHaveProperty('ui.text');
    const result = convert(
      job(source, 'helix', {
        'ui.text.foreground': '#EEEEEE',
        'ui.background.background': '#111111',
      }),
    );
    expect(parse(result.text)['ui.text']).toEqual({ fg: '#EEEEEE' });
    expect(field(result, 'ui.background.background').color).toEqual(parseQtColor('#111111'));
  });
  it('preserves unknown scope names as data, including names that resemble object properties', () => {
    const theme = native('"__proto__"={fg="__proto__"}\n[palette]\n"__proto__"="#123456"');
    expect(toHex(theme.colors['__proto__.foreground'].color)).toBe('#123456');
    expect(({} as Record<string, unknown>).fg).toBeUndefined();
  });
  for (const text of [
    '"ui.text"="#11223344"',
    '"ui.text"="missing"',
    '"ui.text"={fg=12}',
    'ui.background={bg="#ffffff"}',
    'keyword={modifiers=["neon"]}',
    'keyword={underline={style="reset"}}',
    'keyword={underline={bad="x"}}',
    'rainbow="red"',
    '[palette]\nred="blue"',
    '[palette]\nred="256"',
    '[palette]\nred="#ffff"',
  ])
    it('rejects invalid active color data: ' + text, () => expect(() => native(text)).toThrow());
  it('blocks missing, cyclic, ambiguous, path-like and over-deep parents', () => {
    const a = textFile('a.toml', 'inherits="b"'),
      b = textFile('b.toml', 'inherits="a"');
    expect(() => parseHelix(a)).toThrow(/Choose b.toml/);
    expect(() => parseHelix(a, [a, b])).toThrow(/cycle/);
    expect(() => parseHelix(a, [a, b, { ...b, id: 'duplicate' }])).toThrow(/More than one/);
    expect(() => native('inherits="../base"')).toThrow(/directory path/);
    const chain = Array.from({ length: 9 }, (_, i) =>
      textFile('p' + i + '.toml', i === 8 ? 'keyword="#123456"' : 'inherits="p' + (i + 1) + '"'),
    );
    expect(() => parseHelix(chain[0], chain)).toThrow(/eight/);
    expect(parseHelix(a, [a], true).colors['ui.text.foreground']).toBeDefined();
  });
});

describe('Helix conversion and editing', () => {
  it('preserves numeric spellings that avoid named palette collisions', () => {
    const result = convert(
      job(textFile('Numbers.toml', 'keyword="+0015"\n[palette]\n"15"="#123456"')),
    );
    expect(field(result, 'keyword.foreground').nativeLiteral).toBe('+0015');
    expect(toHex(field(result, 'keyword.foreground').color)).toBe('#FFFFFF');
  });
  it('reverses illustrative terminal defaults before rendering a selected style', () => {
    const result = convert(
      job(textFile('Reversed.toml', '"ui.menu.selected"={modifiers=["reversed"]}')),
    );
    const css = helixCss(result.helixOptions, helixPalette(result.fields), 'ui.menu.selected');
    expect(css).toContain('color:#1e1e2e;background:#cdd6f4;');
    expect(result.checks.every((check) => check.passes === null)).toBe(true);
  });
  for (const target of FORMATS)
    it(
      'converts Helix to ' + target + ' with deterministic verified output and unchanged input',
      () => {
        const bytes = new Uint8Array(fixture.bytes),
          result = convert(job(fixture, target));
        expect(convert(job(fixture, target)).text).toBe(result.text);
        expect(fixture.bytes).toEqual(bytes);
        const reparsed = parseNative(target, textFile(result.filename, result.text));
        for (const field of result.fields)
          expect(reparsed.colors[field.key].color).toEqual(field.color);
      },
    );
  it('edits every declared Helix color and every generated color through native export', () => {
    for (const source of [fixture, butterlight])
      for (const original of convert(job(source)).fields) {
        const result = convert(job(source, 'helix', { [original.key]: '#123456' }));
        expect(toHex(field(result, original.key).color), original.key).toBe('#123456');
      }
  });
  it('keeps palette edits live in current, original, temporary repair and exported colors', () => {
    const result = convert(job(fixture, 'helix', { 'palette.text': '#123456' }));
    expect(toHex(field(result, 'ui.text.foreground').color)).toBe('#123456');
    expect(toHex(helixPalette(result.fields, {}, true)['ui.text.foreground'])).toBe('#DEE5EF');
    expect(
      toHex(
        helixPalette(result.fields, { 'palette.text': parseQtColor('#ABCDEF') })[
          'ui.text.foreground'
        ],
      ),
    ).toBe('#ABCDEF');
    const low = convert(job(fixture, 'helix', { 'comment.foreground': '#242830' }));
    const check = low.checks.find((check) => check.label === 'Comment')!,
      repair = suggestRepair(low, check.id)!;
    expect(check.passes).toBe(false);
    expect(repair).not.toBeNull();
    const edits = Object.fromEntries(
      repair.changes.map((change) => [change.key, toHex(change.after)]),
    );
    const fixed = convert(job(fixture, 'helix', { 'comment.foreground': '#242830', ...edits }));
    expect(fixed.checks.find((item) => item.id === check.id)?.passes).toBe(true);
    const preview = helixPalette(
      low.fields,
      Object.fromEntries(repair.changes.map((change) => [change.key, change.after])),
    );
    for (const value of fixed.fields) expect(preview[value.key]).toEqual(value.color);
    expect(edits['comment.foreground']).not.toBe('#FFFFFF');
  });
});
