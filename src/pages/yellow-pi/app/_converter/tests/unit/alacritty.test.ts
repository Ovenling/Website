import { readFileSync } from 'node:fs';
import { parse } from 'smol-toml';
import { describe, expect, it } from 'vitest';
import { ZED_GENERATED_KEYS } from '../../src/core/zed-profile';
import { NVIM_KEYS } from '../../src/core/neovim-profile';
import {
  dimAlacritty,
  parseAlacritty,
  parseAlacrittyColor,
  serializeAlacritty,
} from '../../src/adapters/alacritty';
import { alacrittyPalette } from '../../src/core/alacritty-palette';
import { ALACRITTY_KEYS } from '../../src/core/alacritty-profile';
import { parseQtColor, sameColor, toHex } from '../../src/core/color';
import { convert, readability } from '../../src/core/engine';
import { decode, detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { APPLICATION_KEYS, isApplication } from '../../src/core/application-profile';
import { butterlight, midnight } from '../fixtures/themes';

const terminal = textFile(
  'Terminal.toml',
  readFileSync(new URL('../fixtures/terminal.toml', import.meta.url), 'utf8'),
);
const btop = textFile(
  'Terminal.theme',
  readFileSync(new URL('../fixtures/terminal.theme', import.meta.url), 'utf8'),
);
const native = (text: string) => parseAlacritty(textFile('Theme.toml', text));
const hex = (theme: ReturnType<typeof parseAlacritty>, key: string) =>
  toHex(theme.colors[key].color);
const job = (file: InputFile = terminal, target: Format = 'alacritty'): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides: {}, selection: 'row', replaceParent: false },
});

describe('Alacritty native TOML', () => {
  it('detects table, dotted and inline colors independently of the filename or Vicinae metadata', () => {
    for (const text of [
      decode(terminal),
      '[colors.primary]\nbackground = "#123456"',
      'colors.normal.red = "#123456"',
      'colors = { primary = { foreground = "0xabcdef" } }',
      '[colors]\nnormal={red="#123456"}',
    ])
      expect(detect(text).formats).toEqual(['alacritty']);
    expect(detect(decode(midnight)).formats).toEqual(['vicinae']);
    expect(detect('# [colors.primary]\n[window]\nopacity=0.8').formats).toEqual([]);
    expect(detect('[colors.primary]\nforeground = "unterminated').formats).toEqual(['alacritty']);
    expect(() =>
      convert(job(textFile('Bad.toml', '[colors.primary]\nforeground = "unterminated'))),
    ).toThrow();
  });
  it('completes all 46 default colors and resolves cell-relative and optional colors', () => {
    const theme = native('[colors]\n[colors.primary]\nbackground="#123456"\nforeground="#FFFFFF"');
    expect(Object.keys(theme.colors)).toEqual(ALACRITTY_KEYS);
    expect(hex(theme, 'cursor.text')).toBe('#123456');
    expect(hex(theme, 'cursor.cursor')).toBe('#FFFFFF');
    expect(theme.colors['selection.text'].cellReference).toBe('CellBackground');
    expect(hex(theme, 'primary.bright_foreground')).toBe('#FFFFFF');
    expect(hex(theme, 'primary.dim_foreground')).toBe('#A8A8A8');
    expect(hex(theme, 'footer_bar.background')).toBe('#FFFFFF');
    expect(hex(theme, 'line_indicator.foreground')).toBe('#123456');
    expect(hex(theme, 'normal.red')).toBe('#AC4242');
    expect(hex(theme, 'bright.red')).toBe('#C55555');
  });
  it('uses native truncating f32 dim generation only when the dim table is absent', () => {
    const absent = native('[colors.normal]\nred="#FEDCBA"');
    const partial = native('[colors.normal]\nred="#FEDCBA"\n[colors.dim]\nblue="#102030"');
    expect(hex(absent, 'dim.red')).toBe('#A7917A');
    expect(hex(partial, 'dim.red')).toBe('#712B2B');
    expect(hex(partial, 'dim.blue')).toBe('#102030');
    expect(hex(native('[colors]\ndim="None"\n[colors.normal]\nred="#FEDCBA"'), 'dim.red')).toBe(
      '#A7917A',
    );
    expect(toHex(dimAlacritty(parseQtColor('#FFFFFF')))).toBe('#A8A8A8');
  });
  it('preserves cell references, options and indexed colors when re-exporting, omitting other settings', () => {
    const source = parseAlacritty(terminal);
    expect(source.name).toBe('Terminal');
    expect(source.variant).toBe('dark');
    expect(Object.keys(source.colors)).toHaveLength(48);
    expect(source.colors['indexed.255'].sourcePaths).toEqual([
      'Terminal.toml:colors.indexed_colors[255]',
    ]);
    const serialized = serializeAlacritty('A\n[window]', source.colors, source.alacrittyOptions);
    const doc = parse(serialized);
    expect(Object.keys(doc)).toEqual(['colors']);
    expect(doc).toMatchObject({
      colors: {
        cursor: { text: 'CellBackground', cursor: 'CellForeground' },
        selection: { text: 'CellBackground', background: 'CellForeground' },
        draw_bold_text_with_bright_colors: true,
        transparent_background_colors: false,
        indexed_colors: [
          { index: 16, color: '#446688' },
          { index: 255, color: '#CCDDEE' },
        ],
      },
    });
    const reparsed = native(serialized);
    expect(reparsed.colors['cursor.cursor'].cellReference).toBe('CellForeground');
    for (const [key, value] of Object.entries(source.colors))
      expect(sameColor(value.color, reparsed.colors[key].color)).toBe(true);
  });
  it('normalizes native aliases and optional None values without exporting ambiguous aliases', () => {
    const theme = native(
      '[colors.cursor]\nforeground="CellBackground"\nbackground="#112233"\n[colors.vi_mode_cursor]\nforeground="#FFFFFF"\nbackground="CellForeground"\n[colors.selection]\nforeground="#ABCDEF"\n[colors.line_indicator]\nforeground="None"\n[colors.primary]\nbright_foreground="None"',
    );
    expect(hex(theme, 'cursor.cursor')).toBe('#112233');
    expect(theme.colors['cursor.text'].cellReference).toBe('CellBackground');
    expect(hex(theme, 'selection.text')).toBe('#ABCDEF');
    expect(hex(theme, 'primary.bright_foreground')).toBe('#D8D8D8');
    expect(hex(theme, 'line_indicator.foreground')).toBe('#181818');
    expect(() => native('[colors.cursor]\ntext="#000000"\nforeground="#FFFFFF"')).toThrow(
      /only one name/,
    );
  });
  it('supports search and hint cell references and first-index-wins array tables', () => {
    const theme = native(
      '[colors.search.matches]\nforeground="CellBackground"\nbackground="CellForeground"\n[colors.hints.start]\nforeground="CellForeground"\nbackground="CellBackground"\n[[colors.indexed_colors]]\nindex=17\ncolor="#123456"\n[[colors.indexed_colors]]\nindex=17\ncolor="#ABCDEF"',
    );
    expect(hex(theme, 'indexed.17')).toBe('#123456');
    expect(theme.colors['search.matches.background'].cellReference).toBe('CellForeground');
    expect(theme.colors['hints.start.background'].cellReference).toBe('CellBackground');
  });
  it.each(['#abc', '#80ABCDEF', '#123456789', '0X123456', 'red', '', 'transparent'])(
    'rejects unsupported RGB %s',
    (value) => {
      expect(() => parseAlacrittyColor(value)).toThrow();
      expect(() => native(`[colors.primary]\nbackground=${JSON.stringify(value)}`)).toThrow();
    },
  );
  it.each([
    '[colors.primary]\nforeground="CellForeground"',
    '[colors.primary]\nforeground=23',
    '[colors]\nprimary=[]',
    '[colors]\nnormal="red"',
    '[colors]\nindexed_colors={index=17,color="#123456"}',
    '[colors]\nindexed_colors=[{index=15,color="#123456"}]',
    '[colors]\nindexed_colors=[{index=256,color="#123456"}]',
    '[colors]\nindexed_colors=[{index=17.0,color="#123456"}]',
    '[colors]\nindexed_colors=[{index=17,color="CellForeground"}]',
    '[colors]\nindexed_colors=[{index=17,color="#123456",extra=true}]',
    '[colors]\nindexed_colors=[{index=17,color="#123456"},{index=17,color="invalid"}]',
    '[colors]\ndraw_bold_text_with_bright_colors="true"',
    '[colors]\ntransparent_background_colors=1',
  ])('blocks invalid active fields: %s', (text) => expect(() => native(text)).toThrow());
  it('rejects config imports without resolving paths and applies existing input limits', () => {
    for (const imports of [
      'import=["~/theme.toml"]\n[colors.primary]\nforeground="#FFFFFF"',
      '[general]\nimport=["https://invalid.test/theme.toml"]\n[colors.primary]\nforeground="#FFFFFF"',
    ])
      expect(() => native(imports)).toThrow(/referenced Alacritty color-theme/);
    expect(() =>
      native('[general]\nimport=[]\n[colors.primary]\nforeground="#FFFFFF"'),
    ).not.toThrow();
    expect(() =>
      native(
        '[colors.primary]\nforeground="#FFFFFF"\n' +
          Array.from({ length: 10_001 }, (_, i) => `x${i}=0`).join('\n'),
      ),
    ).toThrow(/10,000 declarations/);
    expect(() => native('colors.' + 'deep.'.repeat(33) + 'a=1')).toThrow();
    expect(() => native('[window]\nopacity=0.8')).toThrow(/\[colors\]/);
    expect(() => native('[colors.primary]\nforeground="#FFFFFF"\nforeground="#000000"')).toThrow();
  });
});

describe('Alacritty conversion and adjustments', () => {
  for (const source of [butterlight, midnight, btop, terminal])
    for (const target of FORMATS)
      it(`converts ${source.name} to ${target} with deterministic verified exports`, () => {
        const j = job(source, target),
          bytes = new Uint8Array(source.bytes);
        const result = convert(j);
        expect(result.fields).toHaveLength(
          target === 'heroic'
            ? HEROIC_KEYS.length
            : target === 'prism'
              ? PRISM_KEYS.length
              : target === 'gimp'
                ? 17
                : target === 'inkscape'
                  ? 45
                  : target === 'fzf'
                    ? 46
                    : target === 'fastfetch'
                      ? 13
                      : target === 'lazygit' || target === 'fuzzel'
                        ? 12
                        : isApplication(target)
                          ? APPLICATION_KEYS[target].length
                          : target === 'tmux'
                            ? 37
                            : target === 'yazi'
                              ? 95
                              : target === 'codex'
                                ? 20
                                : target === 'claude-code'
                                  ? 62
                                  : target === 'neovim'
                                    ? NVIM_KEYS.length
                                    : target === 'zed'
                                      ? ZED_GENERATED_KEYS.length
                                      : target === 'antigravity-ide' || target === 'vscode'
                                        ? 72
                                        : target === 'brave' || target === 'brave-origin'
                                          ? 24
                                          : target === 'bat'
                                            ? 23
                                            : target === 'blender'
                                              ? 648
                                              : target === 'sway' ||
                                                  target === 'scroll' ||
                                                  target === 'umbriel'
                                                ? { sway: 24, scroll: 60, umbriel: 18 }[target]
                                                : target === 'qt'
                                                  ? 63
                                                  : target === 'hyprland'
                                                    ? 22
                                                    : target === 'labwc'
                                                      ? 30
                                                      : target === 'mango'
                                                        ? 21
                                                        : target === 'niri'
                                                          ? 13
                                                          : target === 'helix'
                                                            ? 97
                                                            : target === 'starship'
                                                              ? 36
                                                              : target === 'ghostty' ||
                                                                  target === 'kitty' ||
                                                                  target === 'wezterm'
                                                                ? {
                                                                    ghostty: 24,
                                                                    kitty: 38,
                                                                    wezterm: 40,
                                                                  }[target] +
                                                                  (source === terminal ? 2 : 0)
                                                                : target === 'gtk3' ||
                                                                    target === 'gtk4'
                                                                  ? 45
                                                                  : target === 'cava'
                                                                    ? 18
                                                                    : target === 'emacs'
                                                                      ? 106
                                                                      : target === 'foot'
                                                                        ? source === terminal
                                                                          ? 64
                                                                          : 62
                                                                        : target === 'alacritty'
                                                                          ? source === terminal
                                                                            ? 48
                                                                            : 46
                                                                          : target === 'btop'
                                                                            ? 48
                                                                            : target === 'vicinae'
                                                                              ? 53
                                                                              : 84,
        );
        expect(convert(j).text).toBe(result.text);
        expect(source.bytes).toEqual(bytes);
        const next = convert(job(textFile(result.filename, result.text), target));
        for (const field of result.fields)
          expect(next.fields.find((f) => f.key === field.key)?.color).toEqual(field.color);
        if (target !== 'alacritty') expect(result.fields.every((f) => !f.cellReference)).toBe(true);
      });
  it('maps native ANSI colors and selections to semantic destinations', () => {
    const vic = convert(job(terminal, 'vicinae'));
    expect(toHex(vic.fields.find((f) => f.key === 'core.accent')!.color)).toBe('#61AFEF');
    expect(toHex(vic.fields.find((f) => f.key === 'list.item.selection.background')!.color)).toBe(
      '#D8E2EF',
    );
    const kde = convert(job(terminal, 'kde'));
    expect(toHex(kde.fields.find((f) => f.key === 'View.ForegroundNegative')!.color)).toBe(
      '#DF6874',
    );
    const fromVic = convert(job(midnight));
    expect(toHex(fromVic.fields.find((f) => f.key === 'selection.background')!.color)).toBe(
      '#E4B960',
    );
    expect(toHex(fromVic.fields.find((f) => f.key === 'normal.black')!.color)).toBe('#161C2B');
  });
  it('maps ANSI black and white to dark and light neutrals in either appearance', () => {
    const light = convert(job(butterlight));
    expect(toHex(light.fields.find((field) => field.key === 'normal.black')!.color)).toBe(
      '#081C30',
    );
    expect(toHex(light.fields.find((field) => field.key === 'normal.white')!.color)).toBe(
      '#FFFCF5',
    );
    const dark = convert(job(midnight));
    expect(toHex(dark.fields.find((field) => field.key === 'normal.black')!.color)).toBe('#161C2B');
    expect(toHex(dark.fields.find((field) => field.key === 'normal.white')!.color)).toBe('#ECE8DE');
  });
  it('composites incoming alpha into opaque terminal colors and rejects alpha overrides', () => {
    const input = textFile(
      'Alpha.toml',
      decode(midnight).replace('#161C2B', '#80161C2B').replace('#E4B960', '#80E4B960'),
    );
    const j = job(input);
    expect(convert(j).fields.every((field) => field.color.a === 1)).toBe(true);
    j.options.overrides = { 'normal.red': '#80ABCDEF' };
    expect(() => convert(j)).toThrow(/valid hexadecimal/);
  });
  it('updates cell references on primary edits, preserving the original and explicit overrides', () => {
    const j = job(),
      baseline = convert(j);
    j.options.overrides = { 'primary.foreground': '#FFFFFF', 'primary.background': '#010203' };
    const changed = convert(j);
    const cursor = changed.fields.find((f) => f.key === 'cursor.cursor')!;
    expect(toHex(cursor.color)).toBe('#FFFFFF');
    expect(toHex(cursor.original)).toBe('#D8E2EF');
    expect(cursor.cellReference).toBe('CellForeground');
    expect(parse(changed.text)).toMatchObject({ colors: { cursor: { cursor: 'CellForeground' } } });
    expect(toHex(alacrittyPalette(changed.fields, {}, true)['cursor.cursor'])).toBe('#D8E2EF');
    j.options.overrides['cursor.cursor'] = '0x123456';
    const fixed = convert(j).fields.find((f) => f.key === 'cursor.cursor')!;
    expect(toHex(fixed.color)).toBe('#123456');
    expect(fixed.cellReference).toBeUndefined();
    expect(fixed.originalCellReference).toBe('CellForeground');
    j.options.overrides = {};
    expect(convert(j).text).toBe(baseline.text);
  });
  it('repairs dim text without changing passing colors, with identical preview and applied checks', () => {
    const j = job(),
      before = convert(j);
    const check = before.checks.find((check) => check.foreground === 'primary.dim_foreground')!;
    expect(check.passes).toBe(false);
    const repair = suggestRepair(before, check.id)!;
    expect(repair.changes.map((c) => c.key)).toEqual(['primary.dim_foreground']);
    expect(repair.changes[0].after).not.toEqual(parseQtColor('#FFFFFF'));
    const preview = readability(
      'alacritty',
      alacrittyPalette(
        before.fields,
        Object.fromEntries(repair.changes.map((c) => [c.key, c.after])),
      ),
    );
    j.options.overrides = Object.fromEntries(repair.changes.map((c) => [c.key, toHex(c.after)]));
    const after = convert(j);
    expect(after.checks).toEqual(preview);
    expect(after.checks).toEqual(repair.checks);
    for (const previous of before.checks.filter((check) => check.passes))
      expect(after.checks.find((check) => check.id === previous.id)?.passes).toBe(true);
    expect(before.text).toContain('dim_foreground = "#46516B"');
  });
  it('includes cell-reference consequences when proposing a terminal-text repair', () => {
    const j = job(
      textFile('Low.toml', '[colors.primary]\nbackground="#777777"\nforeground="#777777"'),
    );
    const before = convert(j),
      repair = suggestRepair(before, 'alacritty-0')!;
    expect(repair).not.toBeNull();
    j.options.overrides = Object.fromEntries(repair.changes.map((c) => [c.key, toHex(c.after)]));
    const after = convert(j);
    expect(after.checks).toEqual(repair.checks);
    expect(after.checks.find((c) => c.label === 'Cursor text')!.passes).toBe(true);
    expect(after.fields.find((f) => f.key === 'cursor.cursor')!.cellReference).toBe(
      'CellForeground',
    );
  });
});
import { HEROIC_KEYS, PRISM_KEYS } from '../../src/core/launcher-profile';
