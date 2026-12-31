import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { convert } from '../../src/core/engine';
import { parseGtkColor } from '../../src/core/gtk-color';
import { textFile } from '../../src/core/input';
import { butterlight, midnight } from '../fixtures/themes';
import { cava, emacs, foot } from '../fixtures/extended';

const enabled = process.env.YELLOW_PI_GTK_NATIVE === '1';
const fixture = (name: string) =>
  textFile(name, readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8'));
const sources = [
  butterlight,
  midnight,
  cava,
  emacs,
  foot,
  fixture('terminal.theme'),
  fixture('terminal.toml'),
  fixture('gtk3.css'),
  fixture('gtk4.css'),
];
const oracle = (major: 3 | 4, request: object) => {
  const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-gtk-'));
  try {
    const requestPath = join(directory, 'request.json');
    writeFileSync(requestPath, JSON.stringify(request));
    const result = spawnSync(
      process.env.YELLOW_PI_PYTHON ?? 'python3',
      [
        fileURLToPath(new URL('../native/gtk-oracle.py', import.meta.url)),
        String(major),
        requestPath,
      ],
      {
        encoding: 'utf8',
        timeout: 15000,
      },
    );
    expect(result.status, String(result.error ?? '') + result.stderr + result.stdout).toBe(0);
    const response = JSON.parse(result.stdout) as { errors: string[]; colors: number[][] };
    expect(response.errors).toEqual([]);
    return response;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
};
describe.skipIf(!enabled)('native GTK CSS and color validation without a display', () => {
  for (const major of [3, 4] as const) {
    it(`accepts exports from all nine formats in GTK ${major}`, () => {
      for (const source of sources) {
        const result = convert({
          files: [source],
          rootId: source.id,
          options: {
            source: 'auto',
            target: major === 3 ? 'gtk3' : 'gtk4',
            overrides: {},
            selection: 'row',
            replaceParent: false,
          },
        });
        oracle(major, { css: result.text });
      }
    });
    it(`parses the GTK ${major} source fixture using the native CSS provider`, () => {
      oracle(major, {
        css: readFileSync(new URL(`../fixtures/gtk${major}.css`, import.meta.url), 'utf8').replace(
          'url("not-loaded.png")',
          'none',
        ),
      });
    });
  }
  it('matches GTK 3 color arithmetic, alpha multiplication and named references', () => {
    const cases: [string, unknown][] = [
      ['shade(#326496, 0.7)', ['shade', '#326496', 0.7]],
      ['lighter(#326496)', ['shade', '#326496', 1.3]],
      ['alpha(rgba(1,2,3,0.4),0.5)', ['alpha', 'rgba(1,2,3,0.4)', 0.5]],
      ['mix(rgba(255,0,0,0), blue, 0.5)', ['mix', 'rgba(255,0,0,0)', 'blue', 0.5]],
      ['mix(#123456789, white, 0.3)', ['mix', '#123456789', 'white', 0.3]],
      ['mix(#123456, #ABCDEF, 1.3)', ['mix', '#123456', '#ABCDEF', 1.3]],
      ['shade(gray, 0.7)', ['shade', 'gray', 0.7]],
      ['teal', 'teal'],
    ];
    const native = oracle(3, {
      css: '',
      colors: [...cases.map((c) => c[1]), '@foreground'],
      definitions: { foreground: ['shade', '#326496', 0.7] },
    });
    for (const [i, [expression]] of cases.entries()) {
      const color = parseGtkColor(expression, 'gtk3');
      for (const [channel, value] of ['r', 'g', 'b', 'a']
        .map((key) => color[key as keyof typeof color])
        .entries())
        expect(value, `${expression}:${channel}`).toBeCloseTo(native.colors[i][channel], 5);
    }
    expect(native.colors.at(-1)).toEqual(native.colors[0]);
  });
});
