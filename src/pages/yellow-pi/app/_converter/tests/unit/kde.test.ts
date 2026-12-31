import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseKde } from '../../src/adapters/kde';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { textFile } from '../../src/core/input';
import { LIMITS, type Job } from '../../src/core/types';

const file = {
  id: 'states',
  name: 'inactive-header.colors',
  bytes: new Uint8Array(
    readFileSync(new URL('../fixtures/inactive-header.colors', import.meta.url)),
  ),
};
const job: Job = {
  files: [file],
  rootId: file.id,
  options: {
    source: 'auto',
    target: 'vicinae',
    overrides: {},
    selection: 'row',
    replaceParent: false,
  },
};

describe('KDE nested state groups', () => {
  it('imports active colors without replacing them with the following inactive palette', () => {
    const result = convert(job);
    const color = (key: string) => toHex(result.fields.find((field) => field.key === key)!.color);
    expect(color('main_window.footer.background')).toBe('#FAFBFC');
    expect(toHex(result.source.colors['Header.ForegroundNormal'].color)).toBe('#141E28');
    expect(color('list.item.selection.background')).toBe('#3DAEE9');
    expect(color('text.selection.background')).toBe('#315BEF');
    expect(result.diagnostics.some((diagnostic) => diagnostic.code === 'DUPLICATE_KEY')).toBe(
      false,
    );
    expect(
      result.diagnostics.find((diagnostic) => diagnostic.code === 'KDE_EXTRAS')?.message,
    ).toContain('Nested state colors');
    expect(result.unused).toContain('[Colors:Header][Inactive].ForegroundNormal');
  });

  it('applies duplicate and immutable handling within each full group path', () => {
    const source = parseKde(
      textFile(
        'repeat.colors',
        `
[Colors:Header][$i]
BackgroundNormal=250,251,252
[Colors:Header][Inactive]
BackgroundNormal=230,231,232
[Colors:Header][Inactive][$i]
BackgroundNormal=210,211,212
[Colors:Header]
ForegroundNormal=20,30,40
`,
      ),
    );
    expect(toHex(source.colors['Header.BackgroundNormal'].color)).toBe('#FAFBFC');
    expect(toHex(source.colors['Header.ForegroundNormal'].color)).toBe('#141E28');
    expect(source.extras).toEqual(['[Colors:Header][Inactive].BackgroundNormal']);
    expect(
      source.diagnostics.filter((diagnostic) => diagnostic.code === 'DUPLICATE_KEY'),
    ).toMatchObject([{ nativePath: '[Colors:Header][Inactive].BackgroundNormal', line: 7 }]);
  });

  it.each(['[Colors:Header][Inactive', '[Colors:Header][]', '[Colors:Header][Inactive]tail'])(
    'rejects malformed nested headers: %s',
    (header) =>
      expect(() =>
        parseKde(textFile('invalid.colors', `${header}\nBackgroundNormal=1,2,3`)),
      ).toThrow(),
  );

  it.each([
    '[Colors:Header][Inactive][$e]\nBackgroundNormal=1,2,3',
    '[Colors:Header][Inactive]\nBackgroundNormal[$e]=1,2,3',
    '[Colors:Header][Inactive]\nBackgroundNormal[$d]=1,2,3',
  ])('keeps unsupported flags blocked inside nested groups: %s', (body) => {
    expect(() =>
      parseKde(textFile('flags.colors', `${body}\n[Colors:Header]\nBackgroundNormal=1,2,3`)),
    ).toThrow('flags');
  });

  it('bounds group depth without counting the trailing immutable flag as a subgroup', () => {
    const nested = '[State]'.repeat(LIMITS.depth);
    const source = (header: string) =>
      textFile('deep.colors', `[Colors:Header]\nBackgroundNormal=1,2,3\n${header}\nUnused=value`);
    expect(parseKde(source(`${nested}[$i]`)).extras).toEqual([`${nested}.Unused`]);
    expect(() => parseKde(source(`${nested}[TooDeep]`))).toThrow('32');
  });
});
