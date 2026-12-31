import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import { convert } from '../../src/core/engine';
import { butterlight, midnight } from '../fixtures/themes';

describe.skipIf(!process.env.YELLOW_PI_GTK3_LIBRARY)(
  'installed GTK 3 graphics theme syntax',
  () => {
    for (const target of ['gimp', 'inkscape'] as const)
      it(`accepts generated ${target} light and dark CSS`, () => {
        for (const source of [butterlight, midnight]) {
          const result = convert({
            files: [source],
            rootId: source.id,
            options: {
              source: 'auto',
              target,
              overrides: {},
              selection: 'row',
              replaceParent: false,
            },
          });
          const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-graphics-'));
          try {
            const requestPath = join(directory, 'request.json');
            writeFileSync(requestPath, JSON.stringify({ css: result.text }));
            const child = spawnSync(
              process.env.YELLOW_PI_PYTHON ?? 'python3',
              [
                fileURLToPath(new URL('../native/gtk-oracle.py', import.meta.url)),
                '3',
                requestPath,
              ],
              { encoding: 'utf8', timeout: 15000 },
            );
            expect(child.status, String(child.error ?? '') + child.stdout + child.stderr).toBe(0);
            expect(JSON.parse(child.stdout)).toEqual({ errors: [], colors: [] });
          } finally {
            rmSync(directory, { recursive: true, force: true });
          }
        }
      });
  },
);
