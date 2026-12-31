import { describe, expect, it } from 'vitest';
import { convert } from '../../src/core/engine';
import { contrast, parseQtColor, parseKdeColor, rgba, toCss, toHex } from '../../src/core/color';
import { decode, safeFilename, textFile } from '../../src/core/input';
import { KDE_KEYS, VIC_KEYS } from '../../src/core/profiles';
import { butterlight, midnight } from '../fixtures/themes';
import type { InputFile, Job, Format } from '../../src/core/types';

const job = (file = butterlight, target: Format = 'vicinae', files: InputFile[] = [file]): Job => ({
  files,
  rootId: file.id,
  options: { source: 'auto', target, overrides: {}, selection: 'row', replaceParent: false },
});
const theme = (body: string, name = 'sample.toml', meta = '') =>
  textFile(
    name,
    `[meta]\nname = "Example"\ndescription = "Original test fixture"\nvariant = "light"\n${meta}\n${body}`,
  );
const value = (j: Job, key: string) => toHex(convert(j).fields.find((f) => f.key === key)!.color);

describe('color interpretation and actual compositing', () => {
  it('interprets Qt alpha first and emits explicit CSS RGBA', () => {
    const c = parseQtColor('#80FF0000');
    expect(c.r).toBe(1);
    expect(c.g).toBe(0);
    expect(c.a).toBe(128 / 255);
    expect(toCss(c)).toBe('rgba(255, 0, 0, 0.5019607843137255)');
    expect(toHex(c)).toBe('#80FF0000');
  });
  it('supports native high-precision hex without early truncation', () => {
    expect(parseQtColor('#800000FFF').r).toBe(2048 / 4095);
    expect(toHex(parseQtColor('#FFFF00000000'))).toBe('#FF0000');
  });
  it('distinguishes alpha-last KDE component lists from ARGB hex', () => {
    expect(toHex(parseKdeColor('255,0,0,128'))).toBe('#80FF0000');
  });
  it.each(['url(https://example.org)', '#1234', '256,0,0', 'NaN,0,0', 'rgba(0,0,0,0)', '#GGGGGG'])(
    'rejects unsupported or executable values: %s',
    (c) => expect(() => parseKdeColor(c)).toThrow(),
  );
  it('scores black/white at 21:1 and composites transparency before luminance', () => {
    expect(contrast(rgba(0, 0, 0), rgba(1, 1, 1), rgba(1, 1, 1))).toBe(21);
    expect(contrast(rgba(0, 0, 0, 0.5), rgba(1, 1, 1), rgba(1, 1, 1))).toBeCloseTo(3.97665, 4);
    expect(contrast(rgba(0, 0, 0), rgba(1, 1, 1, 0), rgba(0, 0, 0, 0))).toBeNull();
  });
});

describe('bidirectional conversion', () => {
  it('maps Window Active to selected rows independently of the accent and text selection', () => {
    const input = textFile(
      'distinct-colors.colors',
      `[Colors:Window]
ForegroundActive=208,128,64
DecorationFocus=187,85,102
[Colors:View]
ForegroundActive=170,51,68
DecorationFocus=49,91,239
[Colors:Selection]
BackgroundNormal=17,34,51`,
    );
    const result = convert(job(input));
    const selected = result.fields.find((field) => field.key === 'list.item.selection.background')!;
    expect(toHex(selected.color)).toBe('#D08040');
    expect(selected.sourcePaths).toEqual([`${input.id}:Colors:Window.ForegroundActive`]);
    expect(value(job(input), 'core.accent')).toBe('#315BEF');
    expect(value(job(input), 'input.border_focus')).toBe('#315BEF');
    expect(value(job(input), 'text.selection.background')).toBe('#112233');

    const reverse = job(textFile('converted.toml', result.text), 'kde');
    expect(value(reverse, 'Window.ForegroundActive')).toBe('#D08040');
    expect(value(reverse, 'View.DecorationFocus')).toBe('#315BEF');
    expect(value(reverse, 'Selection.BackgroundNormal')).toBe('#D08040');
    reverse.options.selection = 'text';
    expect(value(reverse, 'Selection.BackgroundNormal')).toBe('#112233');
  });
  it('exports the complete Vicinae inventory using semantic mappings', () => {
    const result = convert(job());
    expect(result.fields).toHaveLength(VIC_KEYS.length);
    expect(value(job(), 'core.accent')).toBe('#315BEF');
    expect(value(job(), 'list.item.selection.background')).toBe('#DCE5FF');
    expect(value(job(), 'accents.blue')).toBe('#1F6FEB'); // named palette slot is not the source accent
    expect(result.fields.find((f) => f.key === 'core.accent')?.treatment).toBe('mapped');
    expect(result.fields.find((f) => f.key === 'accents.blue')?.treatment).toBe('generated');
    expect(result.text).not.toContain('version =');
    expect(result.text).not.toContain('icon =');
    expect(result.checks.find((c) => c.label === 'Selected row secondary text')?.passes).toBe(true);
  });
  it('preserves source colors even with bad contrast', () => {
    const bad = textFile(
      'bad.colors',
      '[General]\nName=Bad contrast\n[Colors:View]\nForegroundInactive=240,240,240\n[Colors:Window]\nBackgroundNormal=255,255,255',
    );
    const result = convert(job(bad));
    expect(value(job(bad), 'text.muted')).toBe('#F0F0F0');
    expect(result.diagnostics.some((d) => d.code === 'LOW_CONTRAST')).toBe(true);
  });
  it('exports every KDE color field with an explicit state-effects policy', () => {
    const j = job(midnight, 'kde'),
      result = convert(j);
    expect(result.fields).toHaveLength(KDE_KEYS.length);
    expect(value(j, 'Window.BackgroundNormal')).toBe('#161C2B');
    expect(value(j, 'Selection.BackgroundNormal')).toBe('#394963');
    expect(result.text).toContain('[Colors:Header]');
    expect(result.text).toContain('[ColorEffects:Disabled]\nEnable=false');
    expect(result.diagnostics.some((d) => d.code === 'COLLAPSED_SELECTION')).toBe(true);
  });
  it('keeps selection foreground/background pairs together when switching priority', () => {
    const j = job(midnight, 'kde');
    j.options.selection = 'text';
    expect(value(j, 'Selection.BackgroundNormal')).toBe('#E4B960');
    expect(value(j, 'Selection.ForegroundNormal')).toBe('#161C2B');
  });
  it('makes deterministic output, with adjustments separate from the original', () => {
    const j = job();
    const original = convert(j);
    j.options.overrides['core.accent'] = '#AA3344';
    const changed = convert(j);
    expect(changed.fields.find((f) => f.key === 'core.accent')?.treatment).toBe('adjusted');
    expect(toHex(changed.fields.find((f) => f.key === 'core.accent')!.original)).toBe('#315BEF');
    expect(decode(butterlight)).toContain('DecorationFocus=49,91,239');
    j.options.overrides = {};
    expect(convert(j).text).toBe(original.text);
    expect(convert(j).text).toBe(convert(j).text);
  });
  it('escapes metadata without injecting KDE groups or TOML keys', () => {
    const j = job();
    j.options.name = 'Name\n[colors.core]\nbackground = "#000000"';
    const out = convert(j);
    const back = convert(job(textFile('round.toml', out.text), 'kde'));
    expect(back.name).toBe(j.options.name);
    expect(back.fields.find((f) => f.key === 'Window.BackgroundNormal')?.color).toEqual(
      parseQtColor('#FFFCF5'),
    );
  });
  it('blocks invalid overrides and a wrong manual source', () => {
    const j = job();
    j.options.overrides['core.background'] = 'url(https://invalid.test)';
    expect(() => convert(j)).toThrow();
    j.options.overrides = {};
    j.options.source = 'vicinae';
    expect(() => convert(j)).toThrow();
  });
  it('keeps provenance available when inspecting destination fields', () => {
    const result = convert(job());
    expect(result.fields.every((field) => !!field.rule)).toBe(true);
    expect(result.profile).toBe('vicinae-d3abfbc-v1');
  });
});

describe('Vicinae native resolution', () => {
  it('derives values under the source overlay before looking in its parent', () => {
    const f = theme('[colors.core]\nforeground="#123456"\naccent="#654321"');
    expect(value(job(f), 'text.default')).toBe('#123456');
    expect(value(job(f), 'text.selection.background')).toBe('#654321');
  });
  it('looks up custom parents by filename stem, not display name', () => {
    const parent = theme('[colors.core]\nbackground="#F1E2D3"', 'base.toml');
    const child = theme('[colors.core]\nforeground="#111111"', 'child.toml', 'inherits="base"');
    expect(value(job(child, 'vicinae', [child, parent]), 'core.background')).toBe('#F1E2D3');
    expect(convert(job(child, 'vicinae', [child, parent])).source.inherits).toBe('base');
    expect(() => convert(job(child))).toThrow('base');
  });
  it('distinguishes a declared parent from the implicit bundled fallback', () => {
    const body = '[colors.core]\nforeground="#111111"';
    expect(convert(job(theme(body))).source.inherits).toBeUndefined();
    expect(
      convert(job(theme(body, 'explicit.toml', 'inherits="vicinae-light"'))).source.inherits,
    ).toBe('vicinae-light');
    expect(convert(job()).source.inherits).toBeUndefined();
  });
  it('only replaces missing parents after an explicit option', () => {
    const f = theme(
      '[colors.core]\nforeground="#111111"',
      'child.toml',
      'inherits="https://invalid.test/parent"',
    );
    expect(() => convert(job(f))).toThrow('inherits');
    const j = job(f);
    j.options.replaceParent = true;
    expect(convert(j).diagnostics.some((d) => d.code === 'REPLACED_PARENT')).toBe(true);
  });
  it('rejects duplicate native IDs and inheritance cycles', () => {
    const a = theme('[colors.core]\naccent="#111111"', 'a.toml', 'inherits="b"');
    const b = theme('[colors.core]\naccent="#111111"', 'b.toml', 'inherits="a"');
    expect(() => convert(job(a, 'vicinae', [a, b]))).toThrow('cycle');
    expect(() => convert(job(a, 'vicinae', [a, { ...a, id: 'different' }]))).toThrow('duplicated');
  });
  it('rejects explicit and implicit reference cycles with useful paths', () => {
    expect(() =>
      convert(job(theme('[colors.core]\naccent="colors.text.selection.background"'))),
    ).toThrow('refer back');
    expect(() => convert(job(theme('[colors.core]\naccent="colors.core.accent"')))).toThrow(
      'refer back',
    );
  });
  it('resolves reference opacity against the current background but preserves literal alpha', () => {
    const f = theme(
      '[colors.core]\nbackground="#FFFFFF"\nforeground="#FF0000"\n[colors.text]\nmuted={name="colors.core.foreground",opacity=0.5}\nplaceholder={name="#FF0000",opacity=0.5}',
    );
    expect(value(job(f), 'text.muted')).toBe('#FF8080');
    expect(value(job(f), 'text.placeholder')).toBe('#80FF0000');
  });
  it('rejects TOML 1.1-only escapes and ill-typed metadata', () => {
    expect(() => convert(job(theme('[colors.core]\naccent="\\e"')))).toThrow();
    expect(() =>
      convert(
        job(
          textFile(
            'invalid.toml',
            '[meta]\nname=9\ndescription=""\nvariant="dark"\n[colors.core]\naccent="#123456"',
          ),
        ),
      ),
    ).toThrow('meta.name');
  });
  it('keeps remote-looking metadata inert and out of exports', () => {
    const f = theme(
      '[colors.core]\nforeground="#333333"',
      'meta.toml',
      'icon="https://invalid.test/image.svg"',
    );
    const result = convert(job(f));
    expect(result.text).not.toContain('invalid.test');
    expect(result.unused).toContain('meta.toml:meta.icon');
  });
});

describe('bounded theme inputs', () => {
  it('rejects malformed UTF-8 and oversized inputs before parsing', () => {
    expect(() =>
      convert(job({ id: 'x', name: 'x.colors', bytes: new Uint8Array([0xff]) })),
    ).toThrow('UTF-8');
    expect(() =>
      convert(job({ id: 'x', name: 'x.colors', bytes: new Uint8Array(1024 * 1024 + 1) })),
    ).toThrow('1 MiB');
  });
  it('handles BOM/CRLF without changing the source bytes', () => {
    const file = textFile('bom.colors', '\uFEFF' + decode(butterlight).replace(/\n/g, '\r\n'));
    const bytes = file.bytes.slice();
    const j = job(file);
    j.options.overrides = { 'core.accent': '#010203' };
    const reference = job();
    reference.options.overrides = j.options.overrides;
    expect(convert(j).text).toBe(convert(reference).text);
    expect(file.bytes).toEqual(bytes);
  });
  it('rejects project JSON as a native theme', () => {
    const file = textFile(
      'theme.yellow-pi.json',
      '{"format":"yellow-pi-project","schemaVersion":1}',
    );
    expect(() => convert(job(file))).toThrow();
  });
  it('sanitizes filenames without allowing paths or reserved names', () => {
    expect(safeFilename('../../foo\\bar\u202E', 'kde')).toBe('foobar-kde.colors');
    expect(safeFilename('CON', 'vicinae')).toBe('theme-vicinae.toml');
    expect(safeFilename('  ', 'kde')).toBe('theme-kde.colors');
  });
});
