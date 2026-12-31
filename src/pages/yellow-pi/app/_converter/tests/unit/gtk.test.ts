import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseGtk } from '../../src/adapters/gtk';
import { parseNative, nativeColorText } from '../../src/adapters/registry';
import { toHex, sameColor } from '../../src/core/color';
import { gtkPalette, parseGtkColor } from '../../src/core/gtk-color';
import { gtkKey, type GtkFormat } from '../../src/core/gtk-profile';
import { convert, readability } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import {
  FORMATS,
  emptyOverrides,
  type Format,
  type InputFile,
  type Job,
} from '../../src/core/types';
import {
  emptyHistory,
  recordAdjustment,
  travelHistory,
} from '../../src/session/adjustment-history';
export const gtk3 = textFile(
  'Forest-gtk3.css',
  readFileSync(new URL('../fixtures/gtk3.css', import.meta.url), 'utf8'),
);
export const gtk4 = textFile(
  'Forest-gtk4.css',
  readFileSync(new URL('../fixtures/gtk4.css', import.meta.url), 'utf8'),
);
const job = (source: InputFile, target: Format, overrides: Record<string, string> = {}): Job => ({
  files: [source],
  rootId: source.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});

describe('GTK palette input', () => {
  it('detects modern palettes, preserves ambiguous legacy CSS and ignores comments', () => {
    expect(detect('/* @define-color fake red; */').formats).toEqual([]);
    expect(detect('@define-color theme_bg_color #fff;').formats).toEqual(['gtk3', 'gtk4']);
    expect(detect(new TextDecoder().decode(gtk3.bytes)).formats).toEqual(['gtk3']);
    expect(detect(new TextDecoder().decode(gtk4.bytes)).formats).toEqual(['gtk4']);
    expect(() =>
      convert(job(textFile('gtk.css', '@define-color theme_bg_color white;'), 'gtk4')),
    ).toThrow(/Choose its source/);
    const explicit = job(textFile('gtk.css', '@define-color theme_bg_color white;'), 'gtk4');
    explicit.options.source = 'gtk3';
    expect(convert(explicit).source.format).toBe('gtk3');
  });
  it('resolves GTK 3 references, transformations, CSS names, and custom colors', () => {
    const source = parseGtk(gtk3, 'gtk3');
    expect(source.variant).toBe('dark');
    expect(toHex(source.colors.theme_text_color.color)).toBe('#E8ECF2');
    expect(source.colors.borders.color.a).toBeCloseTo(0.2);
    expect(toHex(source.colors.accent_bg_color.color)).toBe('#3974B5');
    expect(source.colors.custom_tint).toBeDefined();
    expect(toHex(parseGtkColor('green', 'gtk3'))).toBe('#008000');
    expect(toHex(parseGtkColor('gray', 'gtk3'))).toBe('#808080');
    expect(toHex(parseGtkColor('rebeccapurple', 'gtk4'))).toBe('#663399');
    expect(toHex(parseGtkColor('hsl(120, 100%, 25%)', 'gtk4'))).toBe('#008000');
    expect(() => parseGtkColor('hsl(120, 100%, 25%)', 'gtk3')).toThrow(/does not support HSL/);
  });
  it('honors root specificity and important declarations when reading global variables', () => {
    const source = parseGtk(
      textFile(
        'gtk.css',
        ':root { --window-bg-color: red; --window-fg-color: white !important; } * { --window-bg-color: blue; } :root { --window-fg-color: black; }',
      ),
      'gtk4',
    );
    expect(toHex(source.colors['--window-bg-color'].color)).toBe('#FF0000');
    expect(toHex(source.colors['--window-fg-color'].color)).toBe('#FFFFFF');
  });
  it('does not substitute a fallback for a declared non-color value', () => {
    expect(() =>
      parseGtk(
        textFile('gtk.css', ':root { --space: 12px; --window-bg-color: var(--space, red); }'),
        'gtk4',
      ),
    ).toThrow(/does not contain a supported color/);
  });
  it('keeps CSS alpha ordering separate from KDE ARGB', () => {
    expect(toHex(parseGtkColor('#1234', 'gtk4'))).toBe('#44112233');
    expect(toHex(parseGtkColor('#11223380', 'gtk4'))).toBe('#80112233');
    expect(toHex(parseGtkColor('rgb(17 34 51 / 50%)', 'gtk4'))).toBe('#80112233');
    expect(toHex(parseGtkColor('rgba(17,34,51,0.5)', 'gtk3'))).toBe('#80112233');
    expect(() => parseGtkColor('#80112233', 'gtk3')).toThrow(/rgba/);
    expect(() => parseGtkColor('rgb(17 34 51)', 'gtk3')).toThrow(/commas/);
  });
  it('uses premultiplied alpha for CSS color-mix but straight components for GTK mix', () => {
    const css = parseGtkColor('color-mix(in srgb, rgba(255,0,0,0), blue)', 'gtk4');
    expect(toHex(css)).toBe('#800000FF');
    const gtk = parseGtkColor('mix(rgba(255,0,0,0), blue, 0.5)', 'gtk3');
    expect(toHex(gtk)).toBe('#80800080');
    expect(toHex(parseGtkColor('alpha(rgba(1,2,3,0.4),0.5)', 'gtk3'))).toBe('#33010203');
  });
  it('selects light/dark blocks without loading their assets, and preserves native source paths', () => {
    const light = parseGtk(gtk4, 'gtk4'),
      dark = parseGtk(gtk4, 'gtk4', 'dark');
    expect(light.availableVariants).toEqual(['light', 'dark']);
    expect(toHex(light.colors['--window-bg-color'].color)).toBe('#F6F4F0');
    expect(toHex(dark.colors['--window-bg-color'].color)).toBe('#202631');
    expect(toHex(dark.colors['--view-fg-color'].color)).toBe('#E8ECF2');
    expect(light.extras).toContain('--window-radius');
    expect(light.colors['--custom-color'].sourcePaths).toEqual([`${gtk4.id}:--custom-color`]);
    expect(convert(job(gtk3, 'gtk3')).text).not.toContain('not-loaded.png');
  });
  it('honors final named definitions, forward references, and missing-variable fallbacks', () => {
    const source = parseGtk(
      textFile(
        'gtk.css',
        '@define-color theme_fg_color @later; @define-color later red; @define-color later blue;',
      ),
      'gtk3',
    );
    expect(toHex(source.colors.theme_fg_color.color)).toBe('#0000FF');
    const modern = parseGtk(
      textFile('gtk.css', ':root { --window-bg-color: var(--absent, #123456); }'),
      'gtk4',
    );
    expect(toHex(modern.colors['--window-bg-color'].color)).toBe('#123456');
  });
  it.each([
    ['gtk3', '@import url("theme.css"); @define-color theme_bg_color red;'],
    ['gtk3', '@define-color theme_bg_color @unknown;'],
    ['gtk3', '@define-color a @b; @define-color b @a;'],
    ['gtk4', ':root { --window-bg-color: var(--window-bg-color, red); }'],
    ['gtk4', 'button { --window-bg-color: red; }'],
    ['gtk4', ':root { --window-bg-color: currentColor; }'],
    ['gtk3', '/* unterminated'],
    ['gtk3', '@define-color theme_bg_color #ffffff'],
    ['gtk4', ':root { --window-bg-color: #123;'],
    ['gtk3', ':root { --window-bg-color: #123; }'],
    ['gtk4', ':root { --window-bg-color: color-mix(in srgb, red 0%, blue 0%); }'],
  ] as [GtkFormat, string][])('rejects unresolved or malformed %s palette %s', (format, text) =>
    expect(() => parseGtk(textFile('Bad.css', text), format)).toThrow(),
  );
});

for (const source of [gtk3, gtk4])
  for (const target of FORMATS)
    it(`converts ${source.name} to ${target} with complete verified output`, () => {
      const bytes = new Uint8Array(source.bytes),
        result = convert(job(source, target));
      expect(source.bytes).toEqual(bytes);
      expect(result.text).toBe(convert(job(source, target)).text);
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
      const back = parseNative(target, textFile(result.filename, result.text));
      for (const field of result.fields)
        expect(sameColor(field.color, back.colors[field.key].color), field.key).toBe(true);
    });
for (const [source, target] of [
  [gtk3, 'gtk3'],
  [gtk4, 'gtk4'],
] as const) {
  it(`${target} changes dependent colors, comparison, export and repair consistently`, () => {
    const key = gtkKey(target, 'windowFg'),
      derived = gtkKey(target, 'viewFg');
    const result = convert(
      job(source, target, { [key]: target === 'gtk3' ? 'rgba(30,40,50,0.9)' : '#1E2832E6' }),
    );
    const palette = gtkPalette(result.fields);
    expect(toHex(palette[derived])).toBe(toHex(palette[key]));
    expect(toHex(gtkPalette(result.fields, {}, true)[derived])).not.toBe(toHex(palette[derived]));
    expect(convert(job(source, target)).text).not.toBe(result.text);
    const failing = result.checks.find((c) => c.passes === false)!;
    const repair = suggestRepair(result, failing.id);
    expect(repair).not.toBeNull();
    const overrides = Object.fromEntries(
      repair!.changes.map((c) => [c.key, nativeColorText(target, c.key, { color: c.after })]),
    );
    const applied = convert(
      job(source, target, {
        [key]: nativeColorText(target, key, { color: palette[key] }),
        ...overrides,
      }),
    );
    expect(applied.checks.map((c) => c.ratio)).toEqual(repair!.checks.map((c) => c.ratio));
    const temporary = gtkPalette(
      result.fields,
      Object.fromEntries(repair!.changes.map((c) => [c.key, c.after])),
    );
    expect(readability(target, temporary).map((c) => c.ratio)).toEqual(
      applied.checks.map((c) => c.ratio),
    );
  });
}
it('keeps destination-specific GTK overrides in undo history', () => {
  const before = {
    overrides: emptyOverrides(),
    target: 'gtk3' as Format,
    selection: 'row' as const,
  };
  const after = {
    ...before,
    overrides: {
      ...emptyOverrides(),
      gtk3: { theme_fg_color: '#112233' },
      gtk4: { '--window-fg-color': '#445566' },
    },
  };
  const history = recordAdjustment(emptyHistory(), before, after);
  const undone = travelHistory(history, 'undo')!;
  expect(undone.state).toEqual(before);
  expect(travelHistory(undone.history, 'redo')?.state).toEqual(after);
});

it('repairs translucent GTK secondary text by raising opacity only as far as needed', () => {
  const result = convert(job(gtk4, 'gtk4'));
  const check = result.checks.find((c) => c.foreground === '--dim-color' && c.passes === false)!;
  const repair = suggestRepair(result, check.id)!;
  expect(repair.changes).toHaveLength(1);
  const { before, after } = repair.changes[0];
  expect([after.r, after.g, after.b]).toEqual([before.r, before.g, before.b]);
  expect(after.a).toBeGreaterThan(before.a);
  expect(after.a).toBeLessThan(1);
  expect(repair.checks.filter((c) => c.foreground === '--dim-color').every((c) => c.passes)).toBe(
    true,
  );
});

it('checks GTK 4 card status text against its actual card background', () => {
  const result = convert(job(gtk4, 'gtk4', { '--card-bg-color': '#22753A' }));
  expect(result.checks.find((c) => c.label === 'Success text on cards')).toMatchObject({
    ratio: 1,
    passes: false,
    background: '--card-bg-color',
  });
  expect(result.checks.find((c) => c.label === 'Success text')?.passes).toBe(true);
});

it('keeps window, view, selection and accent foreground mappings independent', () => {
  const source = textFile(
    'gtk.css',
    ':root { --window-fg-color: #112233; --view-fg-color: #223344; --card-fg-color: #334455; --sidebar-fg-color: #445566; --selection-fg-color: #FFEEDD; --accent-fg-color: #EEDDCC; --accent-bg-color: #4499CC; --accent-color: #116699; }',
  );
  const kde = convert(job(source, 'kde'));
  const vicinae = convert(job(source, 'vicinae'));
  const field = (result: ReturnType<typeof convert>, key: string) =>
    toHex(result.fields.find((f) => f.key === key)!.color);
  expect(field(kde, 'Window.ForegroundNormal')).toBe('#112233');
  expect(field(kde, 'View.ForegroundNormal')).toBe('#223344');
  expect(field(kde, 'Selection.ForegroundNormal')).toBe('#FFEEDD');
  expect(field(vicinae, 'core.foreground')).toBe('#112233');
  expect(field(vicinae, 'core.accent')).toBe('#4499CC');
  expect(field(vicinae, 'core.accent_foreground')).toBe('#EEDDCC');
});
