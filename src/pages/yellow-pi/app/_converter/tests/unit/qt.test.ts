import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseQt, qtPaletteColor } from '../../src/adapters/qt';
import { parseNative, parseColorEdit } from '../../src/adapters/registry';
import { convert } from '../../src/core/engine';
import { parseQtColor, toHex } from '../../src/core/color';
import { qtPalette } from '../../src/core/qt-profile';
import { decode, detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';
import { compositorFixtures } from '../fixtures/compositors';
import { cava, foot, emacs } from '../fixtures/extended';

const text = readFileSync(new URL('../fixtures/Qt.conf', import.meta.url), 'utf8');
const fixture = textFile('Qt.conf', text);
const job = (file: InputFile, target: Format, overrides: Record<string, string> = {}): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const color = (result: ReturnType<typeof convert>, key: string) =>
  toHex(result.fields.find((f) => f.key === key)!.color);
const shorten = (count: number) =>
  text.replace(
    /^(\w+_colors=)(.*)$/gm,
    (_, prefix, list) => prefix + list.split(',').slice(0, count).join(','),
  );

describe('Qt palette input', () => {
  it('detects the palette without mistaking a qt5ct application configuration or KDE theme for it', () => {
    expect(detect(text).formats).toEqual(['qt']);
    expect(detect('[Appearance]\ncolor_scheme_path=/tmp/theme.conf').formats).toEqual([]);
    expect(detect(decode(butterlight)).formats).toEqual(['kde']);
    expect(() =>
      parseQt(textFile('qt5ct.conf', '[Appearance]\ncolor_scheme_path=/tmp/theme.conf')),
    ).toThrow('Provide active_colors');
  });
  it('uses native slot ordering across the unused slot, placeholder, and accent', () => {
    const theme = parseQt(fixture);
    expect(Object.keys(theme.colors)).toHaveLength(63);
    for (const [key, hex] of Object.entries({
      'Active.WindowText': '#20242A',
      'Active.Base': '#FFFFFF',
      'Active.Highlight': '#2D70B3',
      'Active.Accent': '#9753BC',
      'Active.ToolTipBase': '#243145',
      'Active.PlaceholderText': '#64748B',
      'Inactive.Text': '#334155',
      'Inactive.Window': '#E8EDF4',
      'Disabled.Text': '#A0A9B5',
    }))
      expect(toHex(theme.colors[key].color), key).toBe(hex);
    expect(theme.colors['Active.ToolTipBase'].sourcePaths).toEqual([
      'Qt.conf:ColorScheme.active_colors[18]',
    ]);
    expect(theme.variant).toBe('light');
    expect(theme.inherits).toBeUndefined();
  });
  it('fills each missing Qt 6 accent from that group’s highlight', () => {
    const theme = parseQt(textFile('Qt5.conf', shorten(21)));
    expect(toHex(theme.colors['Active.Accent'].color)).toBe('#2D70B3');
    expect(toHex(theme.colors['Inactive.Accent'].color)).toBe('#CFD8E3');
    expect(theme.colors['Active.Accent'].origin).toBe('inherited');
  });
  it('upgrades the legacy 20-slot palette with Qt’s Active.Text placeholder and fixed alpha', () => {
    const theme = parseQt(textFile('legacy.conf', shorten(20)));
    for (const group of ['Active', 'Inactive', 'Disabled'])
      expect(toHex(theme.colors[`${group}.PlaceholderText`].color)).toBe('#8020242A');
    const output = convert(job(textFile('legacy.conf', shorten(20)), 'qt'));
    expect(output.text.match(/^\w+_colors=.*$/gm)?.map((line) => line.split(',').length)).toEqual([
      22, 22, 22,
    ]);
  });
  it('handles quoted entries, semicolon comments, CRLF, continuation lines, and duplicate keys', () => {
    const quoted = text.replace(/#[\dA-F]{8}/g, (hex) => `"${hex}"`).replace(/, /g, ', \\\n ');
    const active = text.match(/^active_colors=.*$/m)![0].replace('#FF20242A', 'Dark Slate Gray');
    const theme = parseQt(
      textFile(
        'quoted.conf',
        '\uFEFF' + quoted.replaceAll('\n', '\r\n') + '\n' + active + '; last wins\n',
      ),
    );
    expect(toHex(theme.colors['Active.WindowText'].color)).toBe('#2F4F4F');
    expect(toHex(theme.colors['Inactive.WindowText'].color)).toBe('#465569');
  });
  for (const bad of [
    text.replace(/^disabled_colors=.*$/m, ''),
    shorten(19),
    text.replace(/^(active_colors=.*)$/m, '$1, #123456'),
    text.replace('#FF20242A', 'not-a-color'),
    text.replace('#FF20242A', 'rgb(1,2,3)'),
    text.replace('#FF20242A', '"#FF20242A'),
    text.replace(/^active_colors=.*$/m, 'active_colors=@Variant(private-data)'),
    text.replace(
      /^active_colors=.*$/m,
      'active_colors=' + shorten(20).match(/^active_colors=(.*)$/m)![1],
    ),
  ])
    it('rejects incomplete, malformed, or unsupported palettes', () =>
      expect(() => parseQt(textFile('bad.conf', bad))).toThrow());
  it('attaches the filename, line, group, and slot to invalid colors', () => {
    try {
      parseQt(textFile('broken.conf', text.replace('#FF20242A', 'invalid')));
    } catch (error) {
      expect(error).toMatchObject({
        diagnostic: { file: 'broken.conf', line: 3, nativePath: 'ColorScheme.active_colors[0]' },
      });
      return;
    }
    throw new Error('Expected a Qt color error');
  });
  it('bounds declarations and file size', () => {
    expect(() => parseQt(textFile('many.conf', 'other=1\n'.repeat(10001) + text))).toThrow(
      '10,000',
    );
    expect(() => parseQt(textFile('big.conf', ' '.repeat(1024 * 1024 + 1)))).toThrow('1 MiB');
  });
});

describe('Qt colors', () => {
  for (const [input, output] of [
    ['#123', '#112233'],
    ['#12345678', '#12345678'],
    ['#123456789', '#124578'],
    ['LightGoldenrodYellow', '#FAFAD2'],
    ['dark slate gray', '#2F4F4F'],
    ['gReEn', '#008000'],
    ['gray', '#808080'],
    ['transparent', '#00000000'],
  ])
    it(`reads ${input} as ${output}`, () => expect(toHex(qtPaletteColor(input))).toBe(output));
  for (const input of [
    'bad',
    '123456',
    'gray90',
    'rebeccapurple',
    'currentColor',
    'url(file)',
    '@Color(red)',
  ])
    it(`rejects non-QColor syntax ${input}`, () => expect(() => qtPaletteColor(input)).toThrow());
  it('uses ARGB for both native imports and live color edits', () => {
    const result = convert(job(fixture, 'qt', { 'Active.Window': '#80123456' }));
    expect(parseColorEdit('qt', 'Active.Window', '#80123456').color).toEqual(
      parseQtColor('#80123456'),
    );
    expect(color(result, 'Active.Window')).toBe('#80123456');
    expect(
      result.checks.find((check) => check.foreground === 'Active.WindowText')?.ratio,
    ).toBeNull();
    expect(result.checks.find((check) => check.foreground === 'Active.Text')?.ratio).not.toBeNull();
  });
});

describe('Qt conversion', () => {
  for (const target of FORMATS)
    it(`Qt → ${target} verifies every color and preserves input bytes`, () => {
      const bytes = new Uint8Array(fixture.bytes),
        result = convert(job(fixture, target));
      expect(result.text).toBe(convert(job(fixture, target)).text);
      expect(fixture.bytes).toEqual(bytes);
      // Brave Origin uses the same native manifest as Brave.
      expect(detect(result.text).formats).toContain(
        target === 'antigravity-ide'
          ? 'vscode'
          : target === 'brave-origin'
            ? 'brave'
            : target === 'codex'
              ? 'bat'
              : target,
      );
      const parsed = parseNative(target, textFile(result.filename, result.text));
      for (const field of result.fields)
        expect(toHex(parsed.colors[field.key].color), field.key).toBe(toHex(field.color));
    });
  const imported = [
    'terminal.toml',
    'terminal.theme',
    'gtk3.css',
    'gtk4.css',
    'Ghostty.conf',
    'Kitty.conf',
    'Wezterm.toml',
    'Starship.toml',
    'Helix.toml',
  ].map((name) =>
    textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8')),
  );
  for (const source of [
    butterlight,
    midnight,
    cava,
    foot,
    emacs,
    ...Object.values(compositorFixtures),
    ...imported,
  ])
    it(`${source.name} → Qt is a complete palette`, () => {
      const result = convert(job(source, 'qt'));
      expect(result.fields).toHaveLength(63);
      expect(Object.values(parseQt(textFile(result.filename, result.text)).colors)).toHaveLength(
        63,
      );
      expect(result.text).not.toMatch(
        /QT_QPA_PLATFORMTHEME|color_scheme_path|exec-once|\[Appearance\]/,
      );
    });
  it('keeps window, view, button, selection, and tooltip colors distinct from KDE', () => {
    const result = convert(job(butterlight, 'qt'));
    expect(color(result, 'Active.Window')).toBe('#FFFCF5');
    expect(color(result, 'Active.Base')).toBe('#FFFFFF');
    expect(color(result, 'Active.Button')).toBe('#F5C352');
    expect(color(result, 'Active.Highlight')).toBe('#DCE5FF');
    expect(color(result, 'Inactive.ToolTipBase')).toBe('#081C30');
  });
  it('maps terminal buttons to the main surface rather than an inverted footer', () => {
    const result = convert(
      job(
        textFile(
          'terminal.toml',
          '[colors.primary]\nbackground="#18212B"\nforeground="#E4EAF0"\n[colors.footer_bar]\nbackground="#E4EAF0"\nforeground="#18212B"',
        ),
        'qt',
      ),
    );
    expect(color(result, 'Active.Button')).toBe('#18212B');
    expect(color(result, 'Active.ButtonText')).toBe('#E4EAF0');
  });
  it('maps Qt accent and selection separately, and uses inactive tooltip colors', () => {
    const vic = convert(job(fixture, 'vicinae'));
    expect(color(vic, 'core.accent')).toBe('#9753BC');
    expect(color(vic, 'list.item.selection.background')).toBe('#2D70B3');
    expect(color(vic, 'list.item.selection.secondary_foreground')).toBe('#FFFFFF');
    expect(color(vic, 'tooltip.background')).toBe('#1E293B');
    const gtk = convert(job(fixture, 'gtk4'));
    expect(color(gtk, '--button-bg-color')).toBe('#E7EBF0');
    expect(color(gtk, '--unfocused-bg-color')).toBe('#E8EDF4');
    const back = convert(job(textFile(gtk.filename, gtk.text), 'qt'));
    expect(color(back, 'Inactive.Window')).toBe('#E8EDF4');
  });
  it('edits all 63 colors independently, while the comparison retains the original palette', () => {
    const original = convert(job(fixture, 'qt'));
    for (const field of original.fields) {
      const result = convert(job(fixture, 'qt', { [field.key]: '#80123456' }));
      expect(color(result, field.key)).toBe('#80123456');
      expect(result.fields.filter((f) => f.treatment === 'adjusted')).toHaveLength(1);
      expect(toHex(qtPalette(result.fields, {}, true)[field.key])).toBe(toHex(field.color));
    }
  });
  it('previews a repair without changing export, repairs both group checks, and leaves disabled colors alone', () => {
    const result = convert(
      job(fixture, 'qt', {
        'Active.HighlightedText': '#2D70B3',
        'Inactive.PlaceholderText': '#20FFFFFF',
      }),
    );
    expect(result.checks).toHaveLength(17);
    expect(result.checks.some((check) => check.foreground.startsWith('Disabled.'))).toBe(false);
    expect(
      result.checks
        .filter((check) => check.foreground.endsWith('.ToolTipText'))
        .map((check) => check.foreground),
    ).toEqual(['Inactive.ToolTipText']);
    const before = result.text;
    for (const foreground of ['Active.HighlightedText', 'Inactive.PlaceholderText']) {
      const check = result.checks.find((c) => c.foreground === foreground)!;
      const repair = suggestRepair(result, check.id)!;
      expect(repair).not.toBeNull();
      const changes = Object.fromEntries(
        repair.changes.map((change) => [change.key, change.after]),
      );
      const preview = qtPalette(result.fields, changes);
      expect(toHex(preview[foreground])).not.toBe(color(result, foreground));
      expect(preview['Disabled.Text']).toEqual(qtPalette(result.fields)['Disabled.Text']);
      expect(repair.checks.find((c) => c.id === check.id)?.passes).toBe(true);
    }
    expect(result.text).toBe(before);
  });
});
