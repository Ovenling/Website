import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { convert } from '../../src/core/engine';
import { parseQtColor, qtDarker, qtLighter, toHex } from '../../src/core/color';
import { butterlight, midnight } from '../fixtures/themes';
import { textFile } from '../../src/core/input';
import type { InputFile } from '../../src/core/types';

const oracle = process.env.YELLOW_PI_NATIVE_ORACLE;
const artifacts = fileURLToPath(new URL('../../artifacts/native/', import.meta.url));
describe.skipIf(!oracle)('independent native Vicinae / Qt reference', () => {
  it('matches QColor literal parsing and 120 transformation results', () => {
    const native = JSON.parse(execFileSync(oracle!, ['--colors'], { encoding: 'utf8' }));
    mkdirSync(artifacts, { recursive: true });
    writeFileSync(resolve(artifacts, 'qcolor-results.json'), JSON.stringify(native, null, 2));
    for (const row of native.samples) {
      const color = parseQtColor(row.input);
      expect(toHex(color), row.input).toBe(row.literal);
      for (const transform of row.transforms) {
        expect(
          toHex(qtLighter(color, transform.factor)),
          `${row.input} lighter ${transform.factor}`,
        ).toBe(transform.lighter);
        expect(
          toHex(qtDarker(color, transform.factor)),
          `${row.input} darker ${transform.factor}`,
        ).toBe(transform.darker);
      }
    }
  });
  function check(file: InputFile, parents: InputFile[] = []) {
    const result = convert({
      files: [file, ...parents],
      rootId: file.id,
      options: {
        source: 'auto',
        target: 'vicinae',
        overrides: {},
        selection: 'row',
        replaceParent: false,
      },
    });
    mkdirSync(artifacts, { recursive: true });
    const output = resolve(artifacts, `export-${file.name}.toml`);
    writeFileSync(output, result.text);
    const exported = JSON.parse(execFileSync(oracle!, [output], { encoding: 'utf8' }));
    expect(exported.name).toBe(result.name);
    for (const field of result.fields)
      expect(exported.colors[field.key], field.key).toBe(toHex(field.color));
    if (file.name.endsWith('.toml')) {
      const originals = [file, ...parents].map((f) => {
        const path = resolve(artifacts, f.name);
        writeFileSync(path, f.bytes);
        return path;
      });
      const native = JSON.parse(execFileSync(oracle!, originals, { encoding: 'utf8' }));
      for (const field of result.fields)
        expect(toHex(field.color), `${file.name}: ${field.key}`).toBe(native.colors[field.key]);
    }
  }
  it('loads all 53 exported fields through the actual native parser', () => {
    check(butterlight);
    check(midnight);
  });
  it('matches native reference opacity, modifier order, and local inheritance', () => {
    const parent = textFile(
      'base.toml',
      '[meta]\nname="Display name"\ndescription=""\nvariant="light"\n[colors.core]\nbackground="#ECE8DE"\n',
    );
    const child = textFile(
      'child.toml',
      '[meta]\nname="Synthetic fixture"\ndescription=""\nvariant="light"\ninherits="base"\n[colors.core]\nforeground="#315BEF"\n[colors.text]\nmuted={name="colors.core.foreground",opacity=0.5,lighter=10,darker=20}\nplaceholder={name="#E4B960",opacity=0.4,lighter=110,darker=120}',
    );
    check(child, [parent]);
  });
});
