import { describe, expect, it } from 'vitest';
import { parse } from 'smol-toml';
import { parseApplication } from '../../src/adapters/application-themes';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { applicationColor, APPLICATION_KEYS } from '../../src/core/application-profile';
import { DESKTOP_DEFAULTS, type DesktopAppFormat } from '../../src/core/desktop-app-profile';
import { sameColor, toHex } from '../../src/core/color';
import { FORMATS } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

function conversion(
  format: DesktopAppFormat,
  text: string,
  target = format as (typeof FORMATS)[number],
) {
  const file = textFile(`${format}.theme`, text);
  return convert({
    files: [file],
    rootId: file.id,
    options: { source: format, target, overrides: {}, selection: 'row', replaceParent: false },
  });
}
const samples = {
  driftwm: '[decorations]\nbg_color = "#11223380"\nfg_color = "#ffffff"',
  walker: '@define-color window_bg_color #112233;\n@define-color theme_fg_color #eeeeee;',
  'ytm-player': '[colors]\nbackground = "#112233"\nprogress_filled = "#61afef"',
} as const;

describe('desktop application color contracts', () => {
  it('generates readable ytm-player text on a light palette, including selected tracks', () => {
    const result = convert({
      files: [butterlight],
      rootId: butterlight.id,
      options: {
        source: 'kde',
        target: 'ytm-player',
        overrides: {},
        selection: 'row',
        replaceParent: false,
      },
    });
    expect(result.checks.every((check) => check.passes === true)).toBe(true);
  });
  it('Walker accepts GTK 4 alpha hex and local custom-property helpers', () => {
    const result = conversion(
      'walker',
      ':root { --base: #11223380; }\n@define-color window_bg_color var(--base);',
    );
    expect(result.text).toContain('rgba(17, 34, 51,');
    expect(result.fields.find((f) => f.key === 'window_bg_color')!.color.a).toBeCloseTo(128 / 255);
  });
  it('Walker respects custom-property precedence and tracks helper provenance', () => {
    const result = conversion(
      'walker',
      ':root { --base: #112233 !important; } * { --base: #abcdef; } @define-color window_bg_color var(--base);',
    );
    expect(toHex(result.fields.find((f) => f.key === 'window_bg_color')!.color)).toBe('#112233');
    expect(result.source.extras).not.toContain('--base');
    expect(
      result.source.colors.window_bg_color.sourcePaths.some((path) => path.endsWith(':--base')),
    ).toBe(true);
  });
  it('Walker resolves references to omitted default palette colors', () => {
    const result = conversion('walker', '@define-color window_bg_color @accent_bg_color;');
    expect(toHex(result.source.colors.window_bg_color.color)).toBe(
      DESKTOP_DEFAULTS.walker.accent_bg_color,
    );
  });
  it('rejects out-of-range ytm-player RGB components', () => {
    expect(() => applicationColor('rgb(999,0,0)', 'ytm-player', 'text')).toThrow();
  });
  for (const format of Object.keys(samples) as DesktopAppFormat[]) {
    it(`${format} preserves every explicit color and completes native defaults`, () => {
      const result = conversion(format, samples[format]);
      expect(result.fields).toHaveLength(Object.keys(DESKTOP_DEFAULTS[format]).length);
      expect(detect(result.text).formats).toEqual([format]);
      const reparsed = parseApplication(format, textFile('theme', result.text));
      for (const field of result.fields)
        expect(sameColor(field.color, reparsed.colors[field.key].color)).toBe(true);
      expect(result.diagnostics.some((d) => d.severity === 'error')).toBe(false);
    });
    for (const target of FORMATS)
      it(`${format} converts to ${target}`, () => {
        expect(conversion(format, samples[format], target).fields.length).toBeGreaterThan(0);
      });
    it(`${format} rejects wrong types and malformed input`, () => {
      expect(() =>
        conversion(
          format,
          format === 'walker'
            ? '@define-color window_bg_color url(https://example.com/);'
            : '[colors',
        ),
      ).toThrow();
    });
  }
  it('DriftWM preserves RGBA order and omits execution/layout settings', () => {
    const result = conversion(
      'driftwm',
      'autostart = ["do-not-run"]\n' + samples.driftwm + '\nborder_width = 10',
    );
    const doc = parse(result.text);
    expect(doc.decorations).toMatchObject({ bg_color: '#11223380' });
    expect(result.text).not.toMatch(/autostart|do-not-run|border_width/);
    expect(result.source.extras).toContain('autostart');
    expect(result.source.extras).toContain('decorations.border_width');
    expect(() => applicationColor('red', 'driftwm', 'decorations.bg_color')).toThrow();
  });
  it('rejects invalid typed native fields', () => {
    expect(() => conversion('driftwm', '[decorations]\nbg_color = 42')).toThrow();
    expect(() => conversion('ytm-player', '[colors]\nbackground = true')).toThrow();
  });
  it('Walker resolves local palette expressions without replaying widget CSS', () => {
    const result = conversion(
      'walker',
      '@define-color base #112233;\n@define-color window_bg_color @base;\n@define-color theme_fg_color mix(@base, #ffffff, 0.5);\n.box-wrapper { background-image: url(https://example.com/private); }',
    );
    expect(toHex(result.fields.find((f) => f.key === 'window_bg_color')!.color)).toBe('#112233');
    expect(result.text).not.toContain('https:');
    expect(result.diagnostics.some((d) => d.code === 'WALKER_PALETTE_ONLY')).toBe(true);
    expect(result.text).toContain('row:selected .item-box');
  });
  it('Walker rejects imports, cycles and unresolved references', () => {
    for (const text of [
      '@import "remote.css";',
      '@define-color window_bg_color @missing;',
      '@define-color window_bg_color @theme_fg_color; @define-color theme_fg_color @window_bg_color;',
    ])
      expect(() => conversion('walker', text)).toThrow();
  });
  it('ytm-player supports root legacy colors and does not copy credentials', () => {
    const result = conversion(
      'ytm-player',
      'background = "#112233"\nlyrics_current = "rgb(10, 20, 30)"\n[auth]\ntoken = "private"',
    );
    expect(parse(result.text).colors).toMatchObject({
      background: '#112233',
      lyrics_current: '#0A141E',
    });
    expect(result.text).not.toMatch(/private|token|\[auth\]/);
    expect(result.fields).toHaveLength(APPLICATION_KEYS['ytm-player'].length);
    expect(() => conversion('ytm-player', '[colors]\ntext = "ansi_cyan"')).toThrow(/Runtime ANSI/);
  });
});
