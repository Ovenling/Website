import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseFuzzel } from '../../src/adapters/fuzzel';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { FUZZEL_KEYS } from '../../src/core/fuzzel-profile';
import { decode, detect, textFile } from '../../src/core/input';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const fixture = textFile(
  'Fuzzel.ini',
  readFileSync(new URL('../fixtures/Fuzzel.ini', import.meta.url), 'utf8'),
);
const job = (file: InputFile, source: Format | 'auto', target: Format): Job => ({
  files: [file],
  rootId: file.id,
  options: { source, target, overrides: {}, selection: 'row', replaceParent: false },
});

describe('Fuzzel colors', () => {
  it('detects RGBA INI, preserves alpha order, applies defaults, and reports inert settings', () => {
    expect(detect(decode(fixture))).toEqual({
      formats: ['fuzzel'],
      reasons: ['Contains a Fuzzel RGBA color section.'],
    });
    const parsed = parseFuzzel(fixture);
    expect(parsed.variant).toBe('dark');
    expect(toHex(parsed.colors.background.color)).toBe('#E6101820');
    expect(parsed.extras).toContain('main.include');

    const minimal = parseFuzzel(textFile('minimal.ini', '[colors]\ntext=11223344\n'));
    expect(minimal.colors.text.origin).toBe('explicit');
    expect(minimal.colors.background.origin).toBe('inherited');
    expect(toHex(minimal.colors.text.color)).toBe('#44112233');
  });

  it('round trips all native fields and keeps the editor and file syntaxes distinct', () => {
    const output = convert(job(fixture, 'auto', 'fuzzel'));
    expect(output.fields.map((field) => field.key)).toEqual(FUZZEL_KEYS);
    expect(output.text).toContain('background=101820e6');
    const reparsed = parseNative('fuzzel', textFile('again.ini', output.text));
    for (const field of output.fields)
      expect(toHex(reparsed.colors[field.key].color), field.key).toBe(toHex(field.color));
    expect(toHex(parseColorEdit('fuzzel', 'background', '#80112233').color)).toBe('#80112233');
    expect(nativeColorText('fuzzel', 'background', output.fields[0])).toBe('101820e6');
  });

  it('rejects non-RGBA colors and empty color sections', () => {
    for (const value of ['#11223344', '112233', 'transparent', '1122334455'])
      expect(() => parseFuzzel(textFile('bad.ini', `[colors]\ntext=${value}\n`))).toThrow();
    expect(() => parseFuzzel(textFile('empty.ini', '[colors]\n'))).toThrow('supported colors');
  });

  it('converts Fuzzel to every registered format and accepts cross-format output', () => {
    for (const target of FORMATS) {
      const fromFuzzel = convert(job(fixture, 'fuzzel', target));
      expect(fromFuzzel.fields.length, target).toBeGreaterThan(0);
      expect(convert(job(fixture, 'fuzzel', target)).text, target).toBe(fromFuzzel.text);
    }
    expect(convert(job(butterlight, 'kde', 'fuzzel')).fields).toHaveLength(12);
  });
});
