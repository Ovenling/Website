import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseLauncher, launcherColor } from '../../src/adapters/launchers';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { sameColor, toHex } from '../../src/core/color';
import { HEROIC_KEYS, PRISM_KEYS, launcherAsDesktop } from '../../src/core/launcher-profile';
import { FORMATS, type Format, type InputFile } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';
const fixture = (name: string) =>
  textFile(name, readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8'));
const files = { heroic: fixture('Heroic.css'), prism: fixture('Prism.json') };
const run = (file: InputFile, target: Format, source: Format | 'auto' = 'auto', overrides = {}) =>
  convert({
    files: [file],
    rootId: file.id,
    options: { source, target, overrides, selection: 'row', replaceParent: false },
  });
const heroic = (css: string, name = 'custom.css') => parseLauncher('heroic', textFile(name, css));
const prism = (doc: unknown) => parseLauncher('prism', textFile('theme.json', JSON.stringify(doc)));
describe('Heroic and Prism native themes', () => {
  for (const format of ['heroic', 'prism'] as const) {
    it(`${format} detects, edits alpha and round trips without changing other colors`, () => {
      expect(detect(new TextDecoder().decode(files[format].bytes)).formats).toEqual([format]);
      const source = parseLauncher(format, files[format]),
        result = run(files[format], format);
      expect(detect(result.text).formats).toEqual([format]);
      const parsed = parseLauncher(format, textFile(result.filename, result.text));
      expect(Object.keys(parsed.colors).sort()).toEqual(Object.keys(source.colors).sort());
      for (const [key, value] of Object.entries(source.colors))
        expect(sameColor(value.color, parsed.colors[key].color), key).toBe(true);
      const key = format === 'heroic' ? '--body-background' : 'colors.Window';
      const literal = format === 'heroic' ? '#12345680' : '#80123456';
      const edit = run(files[format], format, 'auto', { [key]: literal });
      expect(edit.fields.find((f) => f.key === key)!.color.a).toBeCloseTo(128 / 255, 3);
      for (const field of edit.fields.filter((f) => f.key !== key))
        expect(sameColor(field.color, source.colors[field.key].color), field.key).toBe(true);
    });
    for (const target of FORMATS)
      it(`${format} converts to ${target} deterministically`, () => {
        const bytes = new Uint8Array(files[format].bytes);
        const a = run(files[format], target),
          b = run(files[format], target);
        expect(a.text).toBe(b.text);
        expect(files[format].bytes).toEqual(bytes);
        expect(a.fields.length).toBeGreaterThan(0);
      });
    for (const source of [butterlight, midnight])
      it(`generates ${format} from ${source.name}`, () => {
        const result = run(source, format);
        expect(result.fields.length).toBe(
          format === 'heroic' ? HEROIC_KEYS.length : PRISM_KEYS.length,
        );
        expect(result.checks.filter((check) => check.passes === false)).toEqual([]);
        expect(result.text).not.toMatch(/url\(|@import|qssFilePath/);
      });
  }
  it('Heroic resolves variables, fallbacks and source provenance before flattening', () => {
    const source = heroic(
      'body { --body-background:#121212; --custom:#badcab; --text-default:var(--missing,var(--custom)); }',
    );
    expect(toHex(source.colors['--text-default'].color)).toBe('#BADCAB');
    expect(source.colors['--text-default'].sourcePaths).toContain('custom.css:--custom');
    expect(source.colors['--text-default'].gtkExpression).toBeUndefined();
  });
  it('Heroic follows body inheritance, selector specificity, !important and declaration order', () => {
    const inherited = heroic(
      ':root {--helper:red; --text-title:var(--helper);} body {--helper:blue;--text-default:white;}',
    );
    expect(toHex(inherited.colors['--text-title'].color)).toBe('#FF0000');
    const source = heroic(
      ':root { --text-default:red!important; } body.custom { --text-default:blue; } body { --text-default:green; --body-background:black; }',
    );
    expect(toHex(source.colors['--text-default'].color)).toBe('#0000FF');
    const important = heroic(
      'body.custom { --text-default:blue; } body { --text-default:red!important; --text-default:green!important; }',
    );
    expect(toHex(important.colors['--text-default'].color)).toBe('#008000');
    expect(
      toHex(
        heroic('body.My_Theme {--text-default:white;}', 'My Theme.css').colors['--text-default']
          .color,
      ),
    ).toBe('#FFFFFF');
  });
  it('Heroic ignores assets, gradients, layout values and widget-scoped variables', () => {
    const source = heroic(
      'body { --text-default:white; --body-background:black; --gap:20px; --gradient-body-background:linear-gradient(red,blue); background-image:url(https://example.com/private); } .card { --text-default:red; }',
    );
    expect(toHex(source.colors['--text-default'].color)).toBe('#FFFFFF');
    expect(source.extras).toContain('--gap');
    expect(Object.keys(source.colors)).not.toContain('--gradient-body-background');
    expect(() => heroic('body.other {--text-default:red;}')).toThrow(/filename/);
  });
  it('Heroic rejects unresolved/cyclic references and non-web expressions', () => {
    for (const value of ['gray50', 'color-mix(in srgb,gray50,white)'])
      expect(() => launcherColor('heroic', value)).toThrow();
    for (const expr of [
      'var(--missing)',
      'var(--text-default)',
      'shade(red,0.2)',
      '@name',
      '#123456789',
      'url(https://example.com/x)',
      'currentColor',
    ])
      expect(() => heroic(`body {--text-default:${expr};}`), expr).toThrow();
    expect(() => heroic('@import "remote.css"; body {--text-default:white;}')).toThrow();
    expect(() =>
      heroic('@media (prefers-color-scheme:dark) {body {--text-default:white;}}'),
    ).toThrow(/appearance/);
    expect(() => heroic('body {--text-default:white;')).toThrow();
    expect(launcherColor('heroic', 'gray')).toEqual(launcherColor('heroic', '#808080'));
  });
  it('Prism preserves style, fade, explicit logs and QColor alpha order without loading QSS', () => {
    const doc = {
      name: 'Test',
      widgets: 'Fusion',
      qssFilePath: 'https://example.com/style.css',
      colors: { Window: '#80402010', fadeColor: '#102030', fadeAmount: 0.25 },
      logColors: { Fatal: '#ff112233' },
    };
    const native = prism(doc);
    expect(native.prismOptions).toEqual({ widgets: 'Fusion', fadeAmount: 0.25 });
    expect(native.colors['colors.Window'].color.a).toBeCloseTo(128 / 255, 3);
    const output = JSON.parse(run(textFile('theme.json', JSON.stringify(doc)), 'prism').text);
    expect(output.widgets).toBe('Fusion');
    expect(output.colors.fadeAmount).toBe(0.25);
    expect(output.logColors).toEqual({ Fatal: '#112233' });
    expect(output.qssFilePath).toBeUndefined();
    expect(native.extras).toContain('qssFilePath');
  });
  it('Prism keeps unspecified log colors absent and uses its native Dark base for sparse palettes', () => {
    const native = prism({
      name: 'Sparse',
      widgets: 'Fusion',
      colors: { Window: '#123456', fadeColor: '#123456' },
    });
    expect(toHex(native.colors['colors.Base'].color)).toBe('#222222');
    expect(Object.keys(native.colors)).toHaveLength(14);
    const output = JSON.parse(
      run(
        textFile(
          'theme.json',
          JSON.stringify({ name: 'Sparse', widgets: 'Fusion', colors: { Window: '#123456' } }),
        ),
        'prism',
      ).text,
    );
    expect(output.logColors).toBeUndefined();
  });
  it('Prism applies disabled blending but keeps inactive colors unchanged in reverse Qt mappings', () => {
    const native = prism({
      name: 'Fade',
      widgets: 'Fusion',
      colors: { Window: '#000000', WindowText: '#ffffff', fadeColor: '#000000', fadeAmount: 0.25 },
    });
    const qt = launcherAsDesktop(native);
    expect(toHex(qt.colors['Disabled.WindowText'].color)).toBe('#BFBFBF');
    expect(toHex(qt.colors['Inactive.WindowText'].color)).toBe('#FFFFFF');
    const result = run(
      textFile(
        'theme.json',
        JSON.stringify({ name: 'Fade', widgets: 'Fusion', colors: { Window: '#123456' } }),
      ),
      'gtk3',
    );
    expect(toHex(result.fields.find((f) => f.key === 'theme_bg_color')!.color)).toBe('#123456');
  });
  it('Prism rejects invalid JSON, malformed colors and out-of-range fade amounts', () => {
    for (const amount of [-1, 2, '0.5', null])
      expect(() =>
        prism({ name: 'Bad', widgets: 'Fusion', colors: { Window: 'white', fadeAmount: amount } }),
      ).toThrow();
    for (const input of ['#12345', 'rgba(1,2,3,0.5)', null, ''])
      expect(() => prism({ name: 'Bad', widgets: 'Fusion', colors: { Window: input } })).toThrow();
    expect(() => prism({ name: 'Missing', colors: { Window: 'white' } })).toThrow();
    expect(() => prism({ name: 'Empty', widgets: 'Fusion', colors: {} })).toThrow();
    expect(() =>
      parseLauncher('prism', textFile('theme.json', '{"name":"a","name":"b"}')),
    ).toThrow();
  });
});
