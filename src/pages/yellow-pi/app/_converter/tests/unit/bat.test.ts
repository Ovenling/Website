import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseBat } from '../../src/adapters/bat';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import {
  BAT_BACKGROUND,
  BAT_FOREGROUND,
  BAT_GUTTER,
  BAT_HIGHLIGHT,
  BAT_SAMPLE_SCOPES,
  batColor,
  batColorText,
  batPalette,
  batStyle,
} from '../../src/core/bat-profile';
import { colorOpacity } from '../../src/core/color-capabilities';
import { parseQtColor, rgba, toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const xml = readFileSync(new URL('../fixtures/Bat.tmTheme', import.meta.url), 'utf8');
const fixture = textFile('Harbor.tmTheme', xml);
const job = (
  file = fixture,
  target: Format = 'bat',
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const minimal = (settings: string, rules = '') =>
  `<plist version="1.0"><dict><key>settings</key><array><dict><key>settings</key><dict>${settings}</dict></dict>${rules}</array></dict></plist>`;
const rule = (scope: string, settings: string) =>
  `<dict><key>scope</key><string>${scope}</string><key>settings</key><dict>${settings}</dict></dict>`;
const pair = (key: string, value: string) => `<key>${key}</key><string>${value}</string>`;

describe('bat tmTheme files', () => {
  it('detects XML plist themes and preserves ordered rules, style resets and provenance', () => {
    expect(detect(xml).formats).toEqual(['bat']);
    const theme = parseBat(fixture);
    expect(theme.name).toBe('Harbor');
    expect(theme.variant).toBe('dark');
    expect(theme.batOptions?.rules).toHaveLength(7);
    expect(theme.batOptions?.rules[5].fontStyle).toBe('');
    expect(theme.colors['rules.6.background'].sourcePaths).toEqual([
      'Harbor.tmTheme:settings[7].settings.background',
    ]);
    expect(toHex(theme.colors[BAT_BACKGROUND].color)).toBe('#18212B');
    const result = convert(job());
    expect(result.fields.find((field) => field.key === 'rules.5.foreground')?.label).toBe(
      'Rust function foreground',
    );
    const reimported = parseBat(textFile(result.filename, result.text));
    expect(reimported.batOptions).toEqual(theme.batOptions);
    expect(result.text).toContain('<key>background</key>\n        <string>#602020</string>');
  });
  it('handles native defaults and gutterSettings with global settings taking precedence', () => {
    const blank = parseBat(textFile('Blank.tmTheme', minimal('')));
    expect(toHex(blank.colors[BAT_FOREGROUND].color)).toBe('#000000');
    expect(toHex(blank.colors[BAT_BACKGROUND].color)).toBe('#FFFFFF');
    expect(blank.colors[BAT_GUTTER].nativeLiteral).toBe('#EE000000');
    expect(blank.colors[BAT_HIGHLIGHT]).toBeUndefined();
    const input = minimal(pair('gutterForeground', '#112233')).replace(
      '</array>',
      '</array><key>gutterSettings</key><dict>' +
        pair('foreground', '#AABBCC') +
        pair('background', '#445566') +
        '</dict>',
    );
    const theme = parseBat(textFile('Gutter.tmTheme', input));
    expect(toHex(theme.colors[BAT_GUTTER].color)).toBe('#112233');
    expect(toHex(theme.colors['settings.gutter'].color)).toBe('#445566');
    expect(convert(job(textFile('Gutter.tmTheme', input))).checks).toEqual([]);
  });
  it('reads UTF-8, Apple Computer doctypes, entities, comments and CDATA as inert text', () => {
    const input = xml
      .replace('-//Apple//', '-//Apple Computer//')
      .replace('<string>Comment</string>', '<string><![CDATA[A & B < C]]></string>')
      .replace('<string>comment</string>', '<string>comm&#101;nt</string>')
      .replace('<dict>', '<!-- inert -->\n<dict>');
    const source = textFile('Café.tmTheme', '\uFEFF' + input.replaceAll('\n', '\r\n'));
    const result = convert(job(source));
    expect(result.source.batOptions?.rules[0].name).toBe('A & B < C');
    expect(result.text).toContain('A &amp; B &lt; C');
    expect(result.source.batOptions?.rules[0].scope).toBe('comment');
  });
  it.each([
    ['#ABC', '#0A0B0C', undefined],
    ['#aabbcc', '#AABBCC', undefined],
    ['#AABBCCFF', '#AABBCC', undefined],
    ['#AABBCC80', '#AABBCC', '#AABBCC80'],
    ['#01000000', '#800000', '#01000000'],
    ['#00000001', '#00000000', '#00000001'],
  ])('retains bat color semantics for %s', (input, expected, literal) => {
    const value = batColor(input);
    expect(toHex(value.color)).toBe(expected);
    expect(value.nativeLiteral).toBe(literal);
    expect(batColor(batColorText(value))).toEqual(value);
    expect(colorOpacity('bat', BAT_FOREGROUND)).toBe('none');
  });
  it.each(['red', '#ABCD', '#GG0000', 'rgba(1, 2, 3, .5)', '#12345'])(
    'rejects non-native color %s',
    (color) => {
      expect(() => batColor(color)).toThrow();
      expect(() => parseBat(textFile('Bad.tmTheme', minimal(pair('foreground', color))))).toThrow();
    },
  );
  it.each([
    '<!DOCTYPE plist [<!ENTITY x "#FFFFFF">]><plist><dict/></plist>',
    '<!DOCTYPE plist SYSTEM "file:///tmp/theme"><plist><dict/></plist>',
    '<plist><dict><key>settings</key><array/><key>settings</key><array/></dict></plist>',
    '<plist><dict><key>settings</key></dict></plist>',
    minimal(pair('foreground', '&outside;')),
    minimal(pair('foreground', '#FFFFFF')).replace(
      '<string>#FFFFFF</string>',
      '<data>#FFFFFF</data>',
    ),
    minimal('', rule('comment', pair('foreground', '#ZZZZZZ'))),
    minimal('', rule('comment', '<key>fontStyle</key><integer>1</integer>')),
    minimal('', rule('a.b.c.d.e.f.g.h.i', pair('foreground', '#FFFFFF'))),
    minimal('', '<dict><key>scope</key><array/><key>settings</key><dict/></dict>'),
    '<plist><dict>'.repeat(35) + '</dict></plist>'.repeat(35),
  ])('rejects malformed or unsupported theme data without reading external resources', (input) => {
    expect(() => parseBat(textFile('Bad.tmTheme', input))).toThrow();
  });
  it('preserves ANSI/default encodings and opaque alpha bytes through edits and export', () => {
    const input = textFile(
      'ANSI.tmTheme',
      minimal(
        pair('foreground', '#00000001') + pair('background', '#00000001'),
        rule('comment', pair('foreground', '#01000000')),
      ),
    );
    const initial = convert(job(input));
    expect(initial.fields.find((f) => f.key === BAT_FOREGROUND)?.nativeLiteral).toBe('#00000001');
    const changed = convert(job(input, 'bat', { 'rules.0.foreground': '#12345680' }));
    expect(changed.text).toContain('#12345680');
    expect(toHex(changed.fields.find((f) => f.key === 'rules.0.foreground')!.color)).toBe(
      '#123456',
    );
    const opaque = convert(job(input, 'bat', { 'rules.0.foreground': '#ABCDEF' }));
    expect(
      opaque.fields.find((f) => f.key === 'rules.0.foreground')!.nativeLiteral,
    ).toBeUndefined();
    expect(
      nativeColorText('bat', BAT_FOREGROUND, parseColorEdit('bat', BAT_FOREGROUND, '#ABCDEF')),
    ).toBe('#ABCDEF');
  });
});

describe('bat scope selection and contrast', () => {
  it('retains unsupported font styles but ignores the whole rule like native bat', () => {
    const input = textFile(
      'Ignored-style.tmTheme',
      minimal(
        pair('foreground', '#FFFFFF') + pair('lineHighlight', '#000000'),
        rule(
          'comment',
          pair('foreground', '#010101') +
            pair('background', '#112233') +
            pair('fontStyle', 'italic strikethrough'),
        ),
      ),
    );
    const result = convert(job(input));
    expect(batStyle(result.batOptions, BAT_SAMPLE_SCOPES.comment)).toEqual({
      foreground: BAT_FOREGROUND,
      background: BAT_BACKGROUND,
      fontStyle: '',
    });
    expect(result.checks.map((check) => check.foreground)).toEqual([BAT_FOREGROUND]);
    expect(result.text).toContain('<string>italic strikethrough</string>');
    expect(parseBat(textFile(result.filename, result.text)).batOptions).toEqual(result.batOptions);
  });
  it('uses the more specific compound selector and an explicit empty style reset', () => {
    const theme = parseBat(fixture);
    expect(batStyle(theme.batOptions, BAT_SAMPLE_SCOPES.function)).toEqual({
      foreground: 'rules.5.foreground',
      background: BAT_BACKGROUND,
      fontStyle: '',
    });
    expect(
      batStyle(theme.batOptions, ['source.python', 'entity.name.function.python']).foreground,
    ).toBe('rules.4.foreground');
    expect(
      batStyle(theme.batOptions, [
        'source.rust',
        'meta.function',
        'comment',
        'entity.name.function.rust',
      ]).foreground,
    ).toBe('rules.4.foreground');
  });
  it('resolves each property independently and gives the first equal-specificity rule precedence', () => {
    const input = minimal(
      '',
      rule('source.rust comment', pair('foreground', '#111111')) +
        rule('comment', pair('foreground', '#222222') + pair('fontStyle', 'italic')) +
        rule('comment', pair('foreground', '#333333') + pair('background', '#444444')) +
        rule('string | constant', pair('foreground', '#555555')),
    );
    const options = parseBat(textFile('Priority.tmTheme', input)).batOptions;
    expect(batStyle(options, ['source.rust', 'comment.line'])).toEqual({
      foreground: 'rules.0.foreground',
      background: 'rules.2.background',
      fontStyle: 'italic',
    });
    expect(batStyle(options, ['text.plain', 'comment.line']).foreground).toBe('rules.1.foreground');
    expect(batStyle(options, ['source.rust', 'constant.numeric']).foreground).toBe(
      'rules.3.foreground',
    );
  });
  it('only checks known highlighted-line backdrops and repairs without changing other passing pairs', () => {
    const input = textFile(
      'Repair.tmTheme',
      minimal(
        pair('foreground', '#FFFFFF') + pair('lineHighlight', '#111111'),
        rule('comment', pair('foreground', '#222222')),
      ),
    );
    const result = convert(job(input));
    const check = result.checks.find((check) => check.foreground === 'rules.0.foreground')!;
    expect(check.passes).toBe(false);
    const repair = suggestRepair(result, check.id)!;
    expect(repair).not.toBeNull();
    expect(repair.changes).toHaveLength(1);
    expect(repair.changes[0].key).toBe('rules.0.foreground');
    expect(toHex(repair.changes[0].after)).not.toBe('#FFFFFF');
    const changed = convert(
      job(
        input,
        'bat',
        Object.fromEntries(
          repair.changes.map((change) => [change.key, batColorText({ color: change.after })]),
        ),
      ),
    );
    expect(changed.checks.every((check) => check.passes)).toBe(true);
    expect(
      batPalette(changed.fields, { 'rules.0.foreground': rgba(1, 0, 0) }, true)[
        'rules.0.foreground'
      ],
    ).toEqual(parseQtColor('#222222'));
  });
});

describe('bat conversion directions', () => {
  for (const format of FORMATS) {
    it(`bat → ${format} preserves input and verifies native exports`, () => {
      const before = decode(fixture);
      const result = convert(job(fixture, format));
      const imported = parseNative(format, textFile(result.filename, result.text));
      expect(Object.keys(imported.colors).length).toBeGreaterThan(0);
      expect(decode(fixture)).toBe(before);
      expect(convert(job(fixture, format)).text).toBe(result.text);
    });
    it(`${format} → bat writes standalone native themes`, () => {
      const source = convert(job(butterlight, format));
      const result = convert(job(textFile(source.filename, source.text)));
      expect(result.filename).toMatch(/-bat\.tmTheme$/);
      expect(detect(result.text).formats).toEqual(['bat']);
      expect(parseBat(textFile(result.filename, result.text)).batOptions).toEqual(
        result.batOptions,
      );
    });
  }
});
