import { describe, expect, it } from 'vitest';
import { colorOpacity } from '../../src/core/color-capabilities';
import { quantize, rgba, toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import { terminalPalette } from '../../src/core/terminal-profile';
import { terminalColor } from '../../src/adapters/terminal';
import { textFile } from '../../src/core/input';
import { FORMATS, type Format, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const job = (target: Format, overrides: Record<string, string> = {}): Job => ({
  files: [butterlight],
  rootId: butterlight.id,
  options: { target, source: 'auto', overrides, selection: 'row', replaceParent: false },
});

describe('destination opacity capabilities', () => {
  it.each([
    ['blender', 'view_3d.grid', 'alpha'],
    ['blender', 'properties.space.back', 'none'],
    ['blender', 'unknown', 'none'],
    ['foot', 'background', 'setting'],
    ['foot', 'flash', 'setting'],
    ['foot', 'csd.color', 'alpha'],
    ['foot', 'foreground', 'none'],
    ['wezterm', 'selection_bg', 'alpha'],
    ['wezterm', 'selection_fg', 'alpha'],
    ['wezterm', 'background', 'none'],
    ['wezterm', 'tab_bar.active_tab.bg_color', 'none'],
    ['sway', 'output.*.background', 'none'],
    ['scroll', 'output.*.background', 'none'],
    ['sway', 'client.focused.background', 'alpha'],
    ['scroll', 'jump_labels_background', 'alpha'],
    ['btop', 'main_bg', 'none'],
    ['cava', 'gradient_color_1', 'none'],
    ['starship', 'directory.style.background', 'none'],
  ] as const)('%s %s exposes %s opacity', (format, key, expected) => {
    expect(colorOpacity(format, key)).toBe(expected);
  });

  for (const format of FORMATS) {
    it(`${format}: every field offering opacity preserves it through export`, () => {
      const initial = convert(job(format));
      const fields = initial.fields.filter((field) => colorOpacity(format, field.key) !== 'none');
      const translucent = quantize(rgba(0.2, 0.4, 0.6, 0.5));
      const overrides = Object.fromEntries(
        fields.map((field) => [
          field.key,
          nativeColorText(format, field.key, { color: translucent }),
        ]),
      );
      const changed = convert(job(format, overrides));
      const imported = parseNative(format, textFile(changed.filename, changed.text));
      for (const field of fields) {
        expect(changed.fields.find((f) => f.key === field.key)!.color, field.key).toEqual(
          translucent,
        );
        expect(quantize(imported.colors[field.key].color), field.key).toEqual(translucent);
      }
    });
  }

  for (const format of ['ghostty', 'kitty'] as const) {
    it(`${format}: background opacity exports as a separate setting`, () => {
      const separator = format === 'ghostty' ? ' = ' : ' ';
      const setting = format === 'ghostty' ? 'background-opacity' : 'background_opacity';
      for (const a of [0, 0.5, 1]) {
        const color = quantize(rgba(0x12 / 255, 0x34 / 255, 0x56 / 255, a));
        const input = nativeColorText(format, 'background', { color });
        const result = convert(job(format, { background: input }));
        expect(result.text).toContain(`background${separator}#123456\n`);
        if (a < 1) expect(result.text).toContain(`${setting}${separator}${color.a.toFixed(6)}`);
        expect(result.fields.find((field) => field.key === 'background')!.color).toEqual(color);
        expect(parseColorEdit(format, 'background', input).color).toEqual(color);
      }
      // This editor representation does not loosen either native RGB parser.
      expect(() => terminalColor('#80123456', format, 'background')).toThrow();
      expect(() => parseColorEdit(format, 'foreground', '#80123456')).toThrow();
    });
  }

  it('WezTerm zero-opacity selection text follows the cell in preview and export', () => {
    const baseline = convert(job('wezterm'));
    const zero = rgba(0.2, 0.4, 0.6, 0);
    const input = nativeColorText('wezterm', 'selection_fg', { color: zero });
    const edited = convert(job('wezterm', { selection_fg: input }));
    const field = edited.fields.find((f) => f.key === 'selection_fg')!;
    expect(field.cellReference).toBe('CellForeground');
    expect(field.nativeLiteral).toBe('none');
    expect(edited.text).toContain('selection_fg = "none"');
    expect(terminalPalette(baseline.fields, { selection_fg: zero }).selection_fg).toEqual(
      field.color,
    );
    const raised = convert(job('wezterm', { selection_fg: '#33669980' }));
    expect(raised.fields.find((f) => f.key === 'selection_fg')!.cellReference).toBeUndefined();
    expect(toHex(raised.fields.find((f) => f.key === 'selection_fg')!.color)).toBe('#80336699');

    const source = textFile(
      'Selection.toml',
      '[colors]\nforeground = "#112233"\nselection_fg = "#ABCDEF"',
    );
    const explicit = convert({ ...job('wezterm'), files: [source], rootId: source.id });
    expect(toHex(terminalPalette(explicit.fields, { selection_fg: zero }, true).selection_fg)).toBe(
      '#ABCDEF',
    );
  });
});
