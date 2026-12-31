import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { parseBlender } from '../../src/adapters/blender';
import { blenderColorText, BLENDER_SCHEMA } from '../../src/core/blender-profile';
import { convert } from '../../src/core/engine';
import { decode, textFile } from '../../src/core/input';
import { butterlight, midnight } from '../fixtures/themes';

// Opt-in only. This uses an existing binary and never downloads one.
describe.skipIf(process.env.YELLOW_PI_BLENDER_NATIVE !== '1')(
  'native Blender theme presets',
  () => {
    it('loads exported presets and compares all colors and theme settings with native RNA values', () => {
      const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-blender-native-'));
      try {
        const fixture = textFile(
          'Harbor.xml',
          readFileSync(new URL('../fixtures/Blender.xml', import.meta.url), 'utf8'),
        );
        const sources = [fixture, butterlight, midnight];
        if (process.env.YELLOW_PI_BLENDER_PRESETS)
          for (const name of ['Blender_Dark.xml', 'Blender_Light.xml'])
            sources.push(
              textFile(
                name,
                readFileSync(join(process.env.YELLOW_PI_BLENDER_PRESETS, name), 'utf8'),
              ),
            );
        const cases: {
          file: string;
          colors: Record<string, string>;
          settings: Record<string, string | number | boolean>;
        }[] = [];
        for (const [i, file] of sources.entries()) {
          const result = convert({
            files: [file],
            rootId: file.id,
            options: {
              source: 'auto',
              target: 'blender',
              overrides: {},
              selection: 'row',
              replaceParent: false,
            },
          });
          const path = join(directory, `${i}-export.xml`);
          writeFileSync(path, result.text);
          cases.push({
            file: path,
            colors: Object.fromEntries(
              result.fields.map((f) => [f.key, blenderColorText(f.key, f.color)]),
            ),
            settings: result.blenderOptions!.settings,
          });
          if (file.name.endsWith('.xml')) {
            const original = join(directory, `${i}-original.xml`),
              parsed = parseBlender(file);
            writeFileSync(original, decode(file));
            cases.push({
              file: original,
              colors: Object.fromEntries(
                Object.entries(parsed.colors).map(([key, value]) => [
                  key,
                  blenderColorText(key, value.color),
                ]),
              ),
              settings: parsed.blenderOptions!.settings,
            });
          }
        }
        const manifest = join(directory, 'cases.json'),
          output = join(directory, 'native.json');
        writeFileSync(manifest, JSON.stringify({ cases, output }));
        const native = spawnSync(
          process.env.YELLOW_PI_BLENDER ?? 'blender',
          [
            '--background',
            '--factory-startup',
            '--disable-autoexec',
            '--threads',
            '1',
            '--python-exit-code',
            '1',
            '--python',
            fileURLToPath(new URL('../native/blender-theme.py', import.meta.url)),
            '--',
            manifest,
          ],
          {
            encoding: 'utf8',
            timeout: 45000,
            env: {
              ...process.env,
              BLENDER_USER_CONFIG: join(directory, 'config'),
              BLENDER_USER_SCRIPTS: join(directory, 'scripts'),
            },
          },
        );
        expect(native.status, native.stdout + '\n' + native.stderr).toBe(0);
        expect(native.stdout + native.stderr).not.toMatch(
          /Error|Traceback|Size Mismatch|not found|not allowed|not a valid|unrecognized/i,
        );
        const loaded = JSON.parse(readFileSync(output, 'utf8')) as {
          version: string;
          results: ((typeof cases)[number] & { messages: string })[];
        };
        expect(loaded.version).toBe(BLENDER_SCHEMA.version);
        expect(loaded.results).toHaveLength(cases.length);
        for (const [index, actual] of loaded.results.entries()) {
          if (actual.file.endsWith('-export.xml')) expect(actual.messages).toBe('');
          // Blender's own 5.1.1 Light XML still includes two removed properties;
          // the native reader ignores them, just as our schema-filtered importer does.
          else
            expect(
              actual.messages.replace(
                /ThemeCommonAnim.channels_selected not found\n|ThemeProperties.active_modifier not found\n/g,
                '',
              ),
            ).toBe('');
          expect(actual.colors, cases[index].file).toEqual(cases[index].colors);
          for (const [key, value] of Object.entries(cases[index].settings)) {
            if (typeof value === 'number') expect(actual.settings[key], key).toBeCloseTo(value, 5);
            else expect(actual.settings[key], key).toBe(value);
          }
        }
      } finally {
        rmSync(directory, { recursive: true, force: true });
      }
    }, 60000);
  },
);
