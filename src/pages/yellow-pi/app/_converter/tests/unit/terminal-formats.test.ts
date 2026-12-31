import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'smol-toml';
import { convert } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { parseNative } from '../../src/adapters/registry';
import { parseGhostty } from '../../src/adapters/ghostty';
import { parseKitty } from '../../src/adapters/kitty';
import { parseWezterm } from '../../src/adapters/wezterm';
import { parseStarship } from '../../src/adapters/starship';
import { terminalColor } from '../../src/adapters/terminal';
import { terminalPalette } from '../../src/core/terminal-profile';
import { parseQtColor, toHex } from '../../src/core/color';
import { suggestRepair } from '../../src/core/repair';
const formats = ['ghostty', 'kitty', 'starship', 'wezterm'] as const;
const files = Object.fromEntries(
  formats.map((format) => {
    const name =
      format[0].toUpperCase() +
      format.slice(1) +
      (format === 'ghostty' || format === 'kitty' ? '.conf' : '.toml');
    return [
      format,
      textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8')),
    ];
  }),
) as Record<(typeof formats)[number], InputFile>;
const job = (file: InputFile, target: Format, overrides: Record<string, string> = {}): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const color = (result: ReturnType<typeof convert>, key: string) =>
  result.fields.find((field) => field.key === key)!;

describe('terminal and prompt conversion', () => {
  for (const format of formats) {
    it(`detects ${format} by content`, () =>
      expect(detect(decode(files[format])).formats).toEqual([format]));
    for (const target of FORMATS)
      it(`${format} → ${target} preserves source bytes and round trips`, () => {
        const bytes = new Uint8Array(files[format].bytes),
          result = convert(job(files[format], target));
        expect(convert(job(files[format], target)).text).toBe(result.text);
        expect(files[format].bytes).toEqual(bytes);
        const parsed = parseNative(target, textFile(result.filename, result.text));
        for (const field of result.fields)
          expect(parsed.colors[field.key].color).toEqual(field.color);
      });
    it(`edits every ${format} field without breaking native export`, () => {
      const original = convert(job(files[format], format));
      for (const field of original.fields) {
        const result = convert(job(files[format], format, { [field.key]: '#123456' }));
        expect(toHex(color(result, field.key).color), field.key).toBe('#123456');
      }
    });
  }
  it('maps all 16 ANSI slots and extended slots between terminals', () => {
    for (const target of ['kitty', 'wezterm', 'alacritty', 'foot'] as const) {
      const result = convert(job(files.ghostty, target));
      const red =
        target === 'kitty'
          ? 'color1'
          : target === 'wezterm'
            ? 'ansi.1'
            : target === 'foot'
              ? 'regular1'
              : 'normal.red';
      const indexed = target === 'kitty' ? 'color255' : 'indexed.255';
      expect(toHex(color(result, red).color)).toBe('#D86767');
      expect(toHex(color(result, indexed).color)).toBe('#102030');
    }
  });
});
describe('Ghostty and Kitty native rules', () => {
  it('honors Ghostty palette bases, last assignment, named colors and defaults', () => {
    const theme = parseGhostty(
      textFile(
        'config',
        'foreground = white\npalette = 0b1=red\npalette = 0o1=green\npalette = 0x01=#abcdef',
      ),
    );
    expect(toHex(theme.colors['palette.1'].color)).toBe('#ABCDEF');
    expect(toHex(theme.colors['palette.2'].color)).toBe('#B5BD68');
    expect(toHex(theme.colors.background.color)).toBe('#282C34');
    expect(theme.diagnostics.filter((d) => d.code === 'DUPLICATE_KEY')).toHaveLength(2);
    expect(toHex(terminalColor('green', 'ghostty', 'foreground'))).toBe('#00FF00');
  });
  it('preserves Ghostty cell references through edits and repair preview', () => {
    const result = convert(job(files.ghostty, 'ghostty', { foreground: '#123456' }));
    expect(color(result, 'cursor-color').cellReference).toBe('CellForeground');
    expect(result.text).toContain('cursor-color = cell-foreground');
    expect(toHex(color(result, 'cursor-color').color)).toBe('#123456');
    expect(
      toHex(
        terminalPalette(result.fields, { foreground: parseQtColor('#abcdef') })['cursor-color'],
      ),
    ).toBe('#ABCDEF');
    expect(toHex(terminalPalette(result.fields, {}, true)['cursor-color'])).toBe('#E4EAF0');
  });
  it('preserves background opacity and leaves contrast unassessed', () => {
    for (const format of ['ghostty', 'kitty'] as const) {
      const separator = format === 'ghostty' ? ' = ' : ' ',
        key = format === 'ghostty' ? 'background-opacity' : 'background_opacity';
      const result = convert(
        job(textFile('test.conf', decode(files[format]) + `\n${key}${separator}0.6\n`), format),
      );
      expect(color(result, 'background').color.a).toBe(0.6);
      expect(result.checks.find((check) => check.label === 'Terminal text')?.passes).toBe(null);
      expect(result.text).toContain(`${key}${separator}0.600000`);
    }
  });
  it('honors Kitty reverse selection and cursor colors', () => {
    const theme = parseKitty(files.kitty);
    expect(toHex(theme.colors.selection_foreground.color)).toBe('#18212B');
    expect(toHex(theme.colors.selection_background.color)).toBe('#E4EAF0');
    expect(toHex(theme.colors.cursor_text_color.color)).toBe('#18212B');
    const normal = parseKitty(
      textFile(
        'kitty.conf',
        'foreground white\nbackground black\nselection_foreground none\nselection_background #445566',
      ),
    );
    expect(toHex(normal.colors.selection_foreground.color)).toBe('#FFFFFF');
  });
  it('rejects malformed colors, oversized indices, generated palettes and includes', () => {
    for (const text of [
      'foreground = #abc',
      'palette = 256=#abcdef',
      'palette = -1=#abcdef',
      'foreground = #123456\nconfig-file = other',
      'foreground = #123456\npalette-generate = true',
    ])
      expect(() => parseGhostty(textFile('bad', text))).toThrow();
    for (const text of [
      'foreground #aabbccdd',
      'color256 #123456',
      'foreground white\ngeninclude echo colors',
      'foreground white\ninclude other.conf',
    ])
      expect(() => parseKitty(textFile('bad', text))).toThrow();
  });
});
describe('WezTerm TOML', () => {
  it('preserves selection alpha, cell foreground, tab styles and extended colors', () => {
    const result = convert(job(files.wezterm, 'wezterm'));
    expect(color(result, 'selection_bg').color.a).toBe(128 / 255);
    expect(color(result, 'selection_fg').cellReference).toBe('CellForeground');
    const doc = parse(result.text) as any;
    expect(doc.colors.selection_fg).toBe('none');
    expect(doc.colors.tab_bar.active_tab.intensity).toBe('Bold');
    expect(doc.colors.tab_bar.active_tab.italic).toBe(true);
    expect(doc.colors.indexed['255']).toBe('#102030');
  });
  it('rejects non-schemes, Lua programs, invalid arrays and indexed ranges', () => {
    for (const text of [
      'return {colors={background="#123456"}}',
      '[colors]\nansi=["#123456"]',
      '[colors.indexed]\n15="#123456"',
      '[colors.indexed]\n256="#123456"',
      '[colors]\nforeground=123',
    ])
      expect(() => parseWezterm(textFile('bad', text))).toThrow();
  });
  it('interprets CSS RGBA rather than Qt ARGB and ignores non-selection alpha', () => {
    expect(terminalColor('#12345680', 'wezterm', 'selection_bg')).toMatchObject({
      r: 18 / 255,
      g: 52 / 255,
      b: 86 / 255,
      a: 128 / 255,
    });
    expect(terminalColor('#12345680', 'wezterm', 'foreground').a).toBe(1);
  });
});
describe('Starship palettes and styles', () => {
  it('retains prompt settings and command text as inert TOML data', () => {
    const result = convert(job(files.starship, 'starship'));
    const doc = parse(result.text) as any;
    expect(doc.custom.example.command).toBe('printf example');
    expect(doc.custom.example.when).toBe(false);
    expect(doc.directory.truncation_length).toBe(3);
    expect(doc.format).toBe('$directory$git_branch$git_status$character');
    expect(Object.keys(doc.palettes.harbor)).toEqual(
      Object.keys((parse(decode(files.starship)) as any).palettes.harbor),
    );
  });
  it('keeps a style-only source free of generated palettes', () => {
    const result = convert(
      job(textFile('starship.toml', '[directory]\nstyle="bold blue"'), 'starship'),
    );
    const doc = parse(result.text);
    expect(doc).not.toHaveProperty('palette');
    expect(doc).not.toHaveProperty('palettes');
    expect(result.fields).toHaveLength(2);
  });
  it('keeps palette aliases live for edits, repair hover, original and re-export', () => {
    const result = convert(job(files.starship, 'starship', { 'palette.blue': '#123456' }));
    expect(toHex(color(result, 'directory.style.foreground').color)).toBe('#123456');
    expect(
      toHex(
        terminalPalette(result.fields, { 'palette.blue': parseQtColor('#abcdef') })[
          'directory.style.foreground'
        ],
      ),
    ).toBe('#ABCDEF');
    expect(toHex(terminalPalette(result.fields, {}, true)['directory.style.foreground'])).toBe(
      '#80AADD',
    );
    const doc = parse(result.text) as any;
    expect(doc.directory.style).toBe('bold fg:blue bg:background');
    expect(doc.palettes.harbor.blue).toBe('#123456');
    const adjusted = convert(
      job(files.starship, 'starship', { 'directory.style.foreground': '#ffffff' }),
    );
    expect((parse(adjusted.text) as any).directory.style).toBe('bold fg:#FFFFFF bg:background');
  });
  it('honors last colors, inverted styles, none, arrays and multiple inline styles', () => {
    const input = textFile(
      'starship.toml',
      '[directory]\nstyle="fg:#112233 fg:#445566 bg:#ffffff inverted"\n[character]\nsuccess_symbol="[a](red)[b](bold blue)"\n[[battery.display]]\nthreshold=10\nstyle="bold red"',
    );
    const result = convert(job(input, 'starship'));
    expect(toHex(color(result, 'directory.style.foreground').color)).toBe('#FFFFFF');
    expect(toHex(color(result, 'directory.style.background').color)).toBe('#445566');
    const updated = convert(
      job(input, 'starship', {
        'character.success_symbol.inline0.foreground': '#123456',
        'character.success_symbol.inline1.foreground': '#abcdef',
      }),
    );
    expect((parse(updated.text) as any).character.success_symbol).toBe(
      '[a](fg:#123456)[b](bold fg:#ABCDEF)',
    );
    expect((parse(updated.text) as any).battery.display[0].threshold).toBe(10);
    expect(
      parseStarship(
        textFile(
          'starship.toml',
          'palette="extra"\n[directory]\nstyle="red none blue"\n[palettes.extra]\na="#123456"',
        ),
      ),
    ).toBeDefined();
  });
  it('does not claim contrast against an unknown terminal backdrop', () => {
    const result = convert(job(files.starship, 'starship'));
    expect(
      result.checks.find((check) => check.foreground === 'git_branch.style.foreground')?.passes,
    ).toBe(null);
    expect(
      result.checks.find((check) => check.foreground === 'directory.style.foreground')?.passes,
    ).toBe(true);
  });
  it('keeps runtime ANSI palette entries and avoids claiming their contrast', () => {
    const file = textFile(
      'starship.toml',
      'palette="test"\n[palettes.test]\naccent="red"\n[directory]\nstyle="fg:accent bg:#ffffff"',
    );
    const result = convert(job(file, 'starship'));
    expect((parse(result.text) as any).palettes.test.accent).toBe('red');
    expect(result.checks[0].passes).toBe(null);
    const fixed = convert(job(file, 'starship', { 'palette.accent': '#000000' }));
    expect(fixed.checks[0].passes).toBe(true);
  });
  it('normalizes preset ANSI aliases and matches style tokens case-insensitively', () => {
    const file = textFile(
      'starship.toml',
      '[directory]\nstyle="regular BRIGHT-MAGENTA bg:#000000"',
    );
    const result = convert(job(file, 'starship'));
    expect((parse(result.text) as any).directory.style).toBe('fg:bright-purple bg:#000000');
    expect(() =>
      parseStarship(textFile('bad.toml', '[directory]\nstyle="imaginary red"')),
    ).toThrow();
  });
  it('maps custom prompt colors back to terminal roles', () => {
    const result = convert(job(files.starship, 'kitty'));
    expect(toHex(color(result, 'color4').color)).toBe('#80AADD');
    expect(toHex(color(result, 'color1').color)).toBe('#D86767');
  });
  it('offers a verified repair when both prompt colors are explicit', () => {
    const input = textFile('starship.toml', '[directory]\nstyle="fg:#202020 bg:#242424"');
    const result = convert(job(input, 'starship'));
    const repair = suggestRepair(result, result.checks[0].id)!;
    expect(repair).not.toBe(null);
    const overrides = Object.fromEntries(
      repair.changes.map((change) => [change.key, toHex(change.after)]),
    );
    expect(convert(job(input, 'starship', overrides)).checks[0].passes).toBe(true);
  });
  it('rejects missing palettes, unknown colors and mixed runtime styles', () => {
    for (const text of [
      'palette="missing"',
      '[directory]\nstyle="imaginary"',
      '[directory]\nstyle="$style fg:red"',
    ])
      expect(() => parseStarship(textFile('bad', text))).toThrow();
  });
});
