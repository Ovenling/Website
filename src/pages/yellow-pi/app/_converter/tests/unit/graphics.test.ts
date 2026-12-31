import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseGraphics } from '../../src/adapters/graphics';
import { nativeColorText, parseColorEdit } from '../../src/adapters/registry';
import { convert } from '../../src/core/engine';
import { sameColor, toHex } from '../../src/core/color';
import { gimpDefaults, GIMP_KEYS, type GraphicsFormat } from '../../src/core/graphics-profile';
import { gtkKey, GTK_ROLES } from '../../src/core/gtk-profile';
import { detect, textFile } from '../../src/core/input';
import { FORMATS, type Format, type InputFile } from '../../src/core/types';
import { butterlight, midnight } from '../fixtures/themes';

const files = {
  gimp: textFile(
    'Gimp.css',
    readFileSync(new URL('../fixtures/Gimp.css', import.meta.url), 'utf8'),
  ),
  inkscape: textFile(
    'Inkscape.css',
    readFileSync(new URL('../fixtures/Inkscape.css', import.meta.url), 'utf8'),
  ),
};
const run = (
  source: GraphicsFormat,
  target: Format = source,
  input: InputFile[] = [files[source]],
  overrides = {},
) =>
  convert({
    files: input,
    rootId: input[0].id,
    options: { source, target, overrides, selection: 'row', replaceParent: false },
  });

describe('GIMP and Inkscape native interface themes', () => {
  for (const source of ['gimp', 'inkscape'] as const) {
    it(`${source} detects and preserves every imported literal through export`, () => {
      expect(detect(new TextDecoder().decode(files[source].bytes)).formats).toEqual([source]);
      const parsed = parseGraphics(source, files[source], [files[source]]),
        result = run(source);
      expect(detect(result.text).formats).toEqual([source]);
      const reparsed = parseGraphics(source, textFile('out.css', result.text), []);
      for (const [key, value] of Object.entries(parsed.colors))
        expect(sameColor(value.color, reparsed.colors[key].color)).toBe(true);
      expect(result.text).not.toMatch(/@import|url\(/);
      expect(result.filename).toMatch(/\.css$/);
      expect(result.checks.length).toBeGreaterThan(5);
    });
    for (const target of FORMATS)
      it(`${source} converts to ${target}`, () => {
        const result = run(source, target);
        expect(result.fields.length).toBeGreaterThan(0);
        expect(result.text).toBe(run(source, target).text);
      });
    it(`${source} retains supplied helper names and reports their provenance`, () => {
      const key = source === 'gimp' ? 'fg-color' : 'theme_fg_color';
      const base = textFile('base.css', '@define-color shared #123456;');
      const main = textFile('main.css', `@import "base.css"; @define-color ${key} @shared;`);
      const result = run(source, source, [main, base]);
      expect(toHex(result.fields.find((f) => f.key === key)!.color)).toBe('#123456');
      expect(result.fields.find((f) => f.key === key)!.sourcePaths).toEqual(
        expect.arrayContaining([`${base.id}:@shared`, `${main.id}:@${key}`]),
      );
      expect(result.text).toContain('@define-color shared #123456;');
    });
    it(`${source} edits alpha and keeps unedited colors stable`, () => {
      const key = source === 'gimp' ? 'ruler-color' : 'theme_bg_color';
      const edited = run(source, source, [files[source]], { [key]: 'rgba(11,22,33,0.5)' });
      expect(edited.fields.find((f) => f.key === key)!.color.a).toBeCloseTo(0.5, 2);
      const parsed = parseGraphics(source, textFile('edit.css', edited.text), []);
      expect(
        sameColor(parsed.colors[key].color, edited.fields.find((f) => f.key === key)!.color),
      ).toBe(true);
      const value = parseColorEdit(source, key, 'rgba(11,22,33,0.5)');
      expect(nativeColorText(source, key, value)).toContain('rgba(');
    });
    it(`${source} flattens CSS order and never copies widget rules or URLs`, () => {
      const key = source === 'gimp' ? 'fg-color' : 'theme_fg_color';
      const main = textFile(
        'main.css',
        `@define-color ${key} red; @import url("last.css"); window { background-image:url("https://example.com/private"); }`,
      );
      const child = textFile('last.css', `@define-color ${key} #334455;`);
      const result = run(source, source, [main, child]);
      expect(toHex(result.fields.find((f) => f.key === key)!.color)).toBe('#334455');
      expect(result.text).not.toContain('https://');
    });
    it(`${source} rejects remote, missing, cyclic and ambiguous CSS dependencies`, () => {
      for (const url of [
        'https://example.com/base.css',
        'file:///private/base.css',
        'resource:///org/gtk/theme.css',
        'data:text/css,red',
      ])
        expect(() => run(source, source, [textFile('main.css', `@import "${url}";`)])).toThrow();
      expect(() => run(source, source, [textFile('main.css', '@import "missing.css";')])).toThrow(
        /referenced theme/,
      );
      const main = textFile('main.css', '@import "parent.css";'),
        parent = textFile('parent.css', '@import "main.css";');
      expect(() => run(source, source, [main, parent])).toThrow(/cycle/);
      expect(() =>
        run(source, source, [
          main,
          textFile('parent.css', ''),
          { ...textFile('parent.css', ' '), id: 'second-parent' },
        ]),
      ).toThrow(/More than one/);
    });
    it(`${source} rejects malformed colors, unresolved names and conditional CSS`, () => {
      const key = source === 'gimp' ? 'fg-color' : 'theme_fg_color';
      for (const text of [
        `@define-color ${key} @missing;`,
        `@define-color ${key} var(--missing);`,
        `@define-color ${key} url("secret");`,
        `@define-color ${key} @loop; @define-color loop @${key};`,
        `@define-color ${key} red`,
        `@media (prefers-color-scheme: dark) { @define-color ${key} red; }`,
      ])
        expect(() => run(source, source, [textFile('bad.css', text)])).toThrow();
    });
    for (const sourceFile of [butterlight, midnight])
      it(`generates ${source} from ${sourceFile.name} with real native bindings`, () => {
        const result = convert({
          files: [sourceFile],
          rootId: sourceFile.id,
          options: {
            source: 'auto',
            target: source,
            overrides: {},
            selection: 'row',
            replaceParent: false,
          },
        });
        expect(result.fields.length).toBe(source === 'gimp' ? 17 : 45);
        expect(result.text).toContain(source === 'gimp' ? 'GimpRuler' : '#InkRuler');
        expect(result.text).not.toMatch(/@import|url\(/);
      });
  }
  it('uses the actual GIMP Default dark/light/gray fallback palettes', () => {
    for (const [scheme, expected] of [
      ['dark', '#3C3C3C'],
      ['light', '#EBEBEB'],
      ['gray', '#777777'],
    ] as const) {
      expect(toHex(gimpDefaults(scheme)['bg-color'].color)).toBe(expected);
      expect(Object.keys(gimpDefaults(scheme))).toEqual(GIMP_KEYS);
    }
    const gray = textFile('gimp-gray.css', '@define-color fg-color black;');
    expect(toHex(parseGraphics('gimp', gray, [gray]).colors['bg-color'].color)).toBe('#777777');
  });
  it('maps GTK window, view, selection and header colors into Inkscape without losing roles', () => {
    const colors = Object.fromEntries(
      Object.keys(GTK_ROLES).map((role, i) => [
        gtkKey('gtk3', role as keyof typeof GTK_ROLES),
        `#${(0x102030 + i * 111).toString(16)}`,
      ]),
    );
    const css = textFile(
      'gtk.css',
      Object.entries(colors)
        .map(([key, value]) => `@define-color ${key} ${value};`)
        .join('\n'),
    );
    const result = convert({
      files: [css],
      rootId: css.id,
      options: {
        source: 'gtk3',
        target: 'inkscape',
        overrides: {},
        selection: 'row',
        replaceParent: false,
      },
    });
    for (const field of result.fields)
      expect(toHex(field.color)).toBe(colors[field.key].toUpperCase());
  });
  it('preserves GIMP background and foreground when converting to GTK', () => {
    const native = parseGraphics('gimp', files.gimp, [files.gimp]);
    const result = run('gimp', 'gtk3');
    expect(
      sameColor(
        result.fields.find((f) => f.key === 'theme_bg_color')!.color,
        native.colors['bg-color'].color,
      ),
    ).toBe(true);
    expect(
      sameColor(
        result.fields.find((f) => f.key === 'theme_fg_color')!.color,
        native.colors['fg-color'].color,
      ),
    ).toBe(true);
  });
});
