import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ZED_GENERATED_KEYS } from '../../src/core/zed-profile';
import { NVIM_KEYS } from '../../src/core/neovim-profile';
import {
  btopGradientColor,
  parseBtop,
  parseBtopColor,
  serializeBtop,
} from '../../src/adapters/btop';
import { BTOP_KEYS } from '../../src/core/btop-profile';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { decode, detect, safeFilename, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';

const terminal = textFile(
  'Terminal.theme',
  readFileSync(new URL('../fixtures/terminal.theme', import.meta.url), 'utf8'),
);
const job = (file: InputFile = terminal, target: Format = 'btop'): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides: {}, selection: 'row', replaceParent: false },
});
const hex = (source: ReturnType<typeof parseBtop>, key: string) => toHex(source.colors[key].color);

describe('btop native input', () => {
  it('detects native assignments and accepts grayscale, RGB, comments and last-key-wins values', () => {
    const file = textFile(
      'RGB.theme',
      '# comment\r\ntheme[main_bg] = "#80"\r\ntheme[main_fg]=10 20 30\r\ntheme[main_fg]="#ffeedd" # note\r\ntheme[future_color]="ignored"',
    );
    expect(detect(decode(file)).formats).toEqual(['btop']);
    const source = parseBtop(file);
    expect(source.name).toBe('RGB');
    expect(hex(source, 'main_bg')).toBe('#808080');
    expect(hex(source, 'main_fg')).toBe('#FFEEDD');
    expect(source.colors.main_fg.sourcePaths).toEqual(['RGB.theme:theme[main_fg]']);
    expect(source.diagnostics[0]).toMatchObject({ code: 'DUPLICATE_KEY', line: 4 });
    expect(source.extras).toEqual(['future_color']);
    expect(detect('# theme[main_bg]="#ff"').formats).toEqual([]);
  });
  it.each([
    '#abc',
    '#80ffffff',
    'red',
    '256 0 0',
    '-1 0 0',
    '1,2,3',
    '$(touch /tmp/no)',
    '1 2',
    '"',
  ])('rejects malformed or unsupported color %s', (value) => {
    expect(() => parseBtopColor(value, 'main_fg')).toThrow();
  });
  it('rejects invalid declarations, unterminated strings, binary bytes and excessive declarations', () => {
    for (const body of [
      'main_fg="#ff"',
      'theme[main_fg]="#ff',
      'theme[main_fg]="#ff" trailing',
      'theme[main_fg]="$(bad)"',
      'theme[main_fg]="#ff"\u0000',
    ])
      expect(() => parseBtop(textFile('bad.theme', body))).toThrow();
    expect(() => parseBtop(textFile('big.theme', 'theme[main_fg]="#ff"\n'.repeat(10_001)))).toThrow(
      '10,000',
    );
  });
  it('resolves native missing/empty defaults and the CPU-to-process gradient fallback', () => {
    const source = parseBtop(
      textFile(
        'fallback.theme',
        'theme[inactive_fg]="#ab"\ntheme[main_fg]=""\ntheme[cpu_start]="#123456"\ntheme[cpu_mid]=""\ntheme[cpu_end]=""\ntheme[process_mid]="#ff"',
      ),
    );
    expect(Object.keys(source.colors)).toHaveLength(48);
    expect(hex(source, 'main_fg')).toBe('#CCCCCC');
    expect(hex(source, 'meter_bg')).toBe('#ABABAB');
    expect(hex(source, 'graph_text')).toBe('#ABABAB');
    expect(hex(source, 'process_start')).toBe('#123456');
    expect(source.colors.process_mid.color.a).toBe(0);
    expect(source.colors.process_end.color.a).toBe(0);
    expect(source.colors.process_mid.rule).toBe('btop.native.cpu_mid');
    const lone = parseBtop(textFile('lone.theme', 'theme[process_start]="#ff"'));
    expect(hex(lone, 'process_mid')).toBe('#000000');
    expect(hex(lone, 'process_end')).toBe('#000000');
  });
  it('preserves terminal-default backgrounds and omitted stops through native export', () => {
    const file = textFile('transparent.theme', decode(terminal) + '\ntheme[main_bg]=""');
    const result = convert(job(file));
    expect(result.text).toContain('theme[main_bg]=""');
    expect(result.text).toContain('theme[temp_mid]=""');
    expect(result.text).toContain('theme[free_end]=""');
    expect(result.checks.find((check) => check.foreground === 'main_fg')?.ratio).toBeNull();
    const reparsed = parseBtop(textFile('result.theme', result.text));
    for (const field of result.fields)
      expect(reparsed.colors[field.key].color).toEqual(field.color);
  });
  it('keeps empty stop overrides as real adjustments and rejects alpha in opaque btop fields', () => {
    const j = job();
    j.options.overrides = { cpu_mid: '', main_bg: '' };
    const result = convert(j);
    expect(result.fields.find((field) => field.key === 'cpu_mid')).toMatchObject({
      treatment: 'adjusted',
      color: { a: 0 },
    });
    expect(result.text).toContain('theme[cpu_mid]=""');
    j.options.overrides = { main_fg: '#80FFFFFF' };
    expect(() => convert(j)).toThrow('valid hexadecimal color');
  });
});

describe('btop gradients', () => {
  const colors = (start: string, mid: string, end: string) =>
    Object.fromEntries(
      [
        ['cpu_start', start],
        ['cpu_mid', mid],
        ['cpu_end', end],
      ].map(([key, value]) => [key, parseBtopColor(value, key)]),
    );
  it('uses one color when the end is empty, even when a midpoint is present', () => {
    for (const percent of [0, 25, 50, 75, 100])
      expect(toHex(btopGradientColor(colors('#123456', '#ffffff', ''), 'cpu', percent))).toBe(
        '#123456',
      );
  });
  it('matches native integer interpolation for increasing and decreasing two-stop gradients', () => {
    expect(toHex(btopGradientColor(colors('#000000', '', '#ffffff'), 'cpu', 33))).toBe('#545454');
    expect(toHex(btopGradientColor(colors('#ffffff', '', '#000000'), 'cpu', 33))).toBe('#ABABAB');
  });
  it('uses the exact midpoint and endpoints of three-stop gradients', () => {
    const palette = colors('#000000', '#ff0000', '#ffffff');
    expect(
      [0, 25, 50, 75, 100].map((point) => toHex(btopGradientColor(palette, 'cpu', point))),
    ).toEqual(['#000000', '#7F0000', '#FF0000', '#FF7F7F', '#FFFFFF']);
  });
});

describe('btop conversion', () => {
  for (const source of [butterlight, midnight, terminal])
    for (const target of FORMATS) {
      it(`converts ${source.name} to ${target} deterministically without mutating source bytes`, () => {
        const original = new Uint8Array(source.bytes),
          j = job(source, target);
        const result = convert(j);
        expect(result.fields).toHaveLength(
          {
            btop: 48,
            vicinae: 53,
            alacritty: 46,
            kde: 84,
            cava: 18,
            emacs: 106,
            foot: 62,
            gtk3: 45,
            gtk4: 45,
            qt: 63,
            blender: 648,
            gimp: 17,
            inkscape: 45,
            heroic: HEROIC_KEYS.length,
            prism: PRISM_KEYS.length,
            bat: 23,
            fzf: 46,
            fuzzel: 12,
            driftwm: 5,
            walker: 5,
            'ytm-player': 21,
            glow: 30,
            herdr: 19,
            halloy: 79,
            konsole: 30,
            nchat: 38,
            'pi-agent': 59,
            rio: 44,
            rofi: 25,
            fastfetch: 13,
            lazygit: 12,
            tmux: 37,
            yazi: 95,
            codex: 20,
            'claude-code': 62,
            'antigravity-ide': 72,
            vscode: 72,
            zed: ZED_GENERATED_KEYS.length,
            neovim: NVIM_KEYS.length,
            brave: 24,
            'brave-origin': 24,
            ghostty: 24,
            kitty: 38,
            wezterm: 40,
            starship: 36,
            helix: 97,
            hyprland: 22,
            labwc: 30,
            mango: 21,
            niri: 13,
            sway: 24,
            scroll: 60,
            umbriel: 18,
          }[target],
        );
        expect(convert(j).text).toBe(result.text);
        expect(source.bytes).toEqual(original);
      });
    }
  it('maps KDE surfaces and Vicinae selections while generating graph shades from the source palette', () => {
    const kde = convert(job(butterlight));
    const color = (key: string) => toHex(kde.fields.find((field) => field.key === key)!.color);
    expect(color('main_bg')).toBe('#FFFCF5');
    expect(color('selected_bg')).toBe('#DCE5FF');
    expect(color('free_end')).toBe('#2B7748');
    expect(kde.fields.find((field) => field.key === 'free_start')).toMatchObject({
      treatment: 'generated',
      rule: 'btop.gradient.free_end.0.35',
    });
    const vicinae = convert(job(midnight));
    expect(toHex(vicinae.fields.find((field) => field.key === 'selected_bg')!.color)).toBe(
      '#394963',
    );
    expect(toHex(vicinae.fields.find((field) => field.key === 'hi_fg')!.color)).toBe('#E4B960');
  });
  it('maps btop text, selection and surfaces into the two GUI formats', () => {
    const vicinae = convert(job(terminal, 'vicinae'));
    expect(toHex(vicinae.fields.find((field) => field.key === 'core.accent')!.color)).toBe(
      '#EDBB52',
    );
    expect(
      toHex(vicinae.fields.find((field) => field.key === 'list.item.selection.background')!.color),
    ).toBe('#28567A');
    const kde = convert(job(terminal, 'kde'));
    expect(
      toHex(kde.fields.find((field) => field.key === 'Selection.BackgroundNormal')!.color),
    ).toBe('#28567A');
    expect(toHex(kde.fields.find((field) => field.key === 'View.ForegroundInactive')!.color)).toBe(
      '#8795A3',
    );
  });
  it('composites imported alpha before btop preview and serialization', () => {
    const source = textFile(
      'alpha.toml',
      '[meta]\nname="Alpha"\ndescription=""\nvariant="light"\n[colors.core]\nbackground="#FFFFFF"\nforeground="#80000000"\nsecondary_background="#80FF0000"',
    );
    const result = convert(job(source));
    const main = result.fields.find((field) => field.key === 'main_fg')!;
    expect(toHex(main.color)).toBe('#7F7F7F');
    expect(main.rule).toContain('composite-over-main-background');
    expect(result.text).toContain('theme[main_fg]="#7F7F7F"');
    expect(toHex(result.fields.find((field) => field.key === 'meter_bg')!.color)).toBe('#FF7F7F');
  });
  it('flattens a translucent main background once before compositing other colors', () => {
    const source = textFile(
      'alpha-root.toml',
      '[meta]\nname="Alpha"\ndescription=""\nvariant="light"\n[colors.core]\nbackground="#80FF0000"\nforeground="#80000000"',
    );
    const result = convert(job(source));
    expect(toHex(result.fields.find((field) => field.key === 'main_bg')!.color)).toBe('#FF7F7F');
    expect(toHex(result.fields.find((field) => field.key === 'main_fg')!.color)).toBe('#7F3F3F');
  });
  it('repairs muted btop text with a small shade change without changing its surface', () => {
    const j = job(
      textFile('light.theme', 'theme[main_bg]="#ffffff"\ntheme[inactive_fg]="#909090"'),
    );
    const result = convert(j),
      muted = result.checks.find((check) => check.foreground === 'inactive_fg')!;
    const repair = suggestRepair(result, muted.id)!;
    expect(repair.changes.map((change) => [change.key, toHex(change.after)])).toEqual([
      ['inactive_fg', '#888888'],
    ]);
  });
  it('uses .theme filenames and emits only the supported native inventory', () => {
    const result = convert(job());
    expect(safeFilename('../../Test name', 'btop')).toBe('Test-name-btop.theme');
    expect(result.filename).toBe('Terminal-btop.theme');
    expect([...result.text.matchAll(/^theme\[(.+)\]=/gm)].map((match) => match[1])).toEqual(
      BTOP_KEYS,
    );
    const colors = Object.fromEntries(result.fields.map((field) => [field.key, field.color]));
    expect(serializeBtop('Title\ntheme[main_bg]="oops"', colors).split('\n')[0]).toBe(
      '# Title theme[main_bg]="oops"',
    );
  });
});
import { HEROIC_KEYS, PRISM_KEYS } from '../../src/core/launcher-profile';
