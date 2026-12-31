import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { convert } from '../../src/core/engine';
import { textFile } from '../../src/core/input';
import { toHex } from '../../src/core/color';
import names from '../../src/core/neovim-color-names.json' with { type: 'json' };
import { butterlight, midnight } from '../fixtures/themes';

describe.skipIf(process.env.YELLOW_PI_NATIVE_NEOVIM !== '1')(
  'installed Neovim independent acceptance',
  () => {
    it('loads controlled generated themes with no user configuration and compares every highlight and ANSI color', () => {
      const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-neovim-'));
      try {
        const fixture = textFile(
          'Neovim.lua',
          readFileSync(new URL('../fixtures/Neovim.lua', import.meta.url), 'utf8'),
        );
        for (const source of [butterlight, midnight, fixture]) {
          const result = convert({
            files: [source],
            rootId: source.id,
            options: {
              source: 'auto',
              target: 'neovim',
              overrides: {},
              selection: 'row',
              replaceParent: false,
            },
          });
          const file = join(directory, result.filename);
          writeFileSync(file, result.text);
          // Execute only generated controlled fixtures, never arbitrary uploaded Lua.
          const expr = `local ok,e=pcall(dofile,${JSON.stringify(file)}); if not ok then error(e) end; local a={};for i=0,15 do a[tostring(i)]=vim.g['terminal_color_'..i] end;io.write(vim.json.encode({groups=vim.api.nvim_get_hl(0,{}),ansi=a,name=vim.g.colors_name,background=vim.o.background}))`;
          const child = spawnSync(
            process.env.YELLOW_PI_NEOVIM ?? 'nvim',
            ['--clean', '-n', '-i', 'NONE', '--headless', '+lua ' + expr, '+qa!'],
            {
              encoding: 'utf8',
              timeout: 10000,
              env: {
                ...process.env,
                XDG_CONFIG_HOME: directory,
                XDG_DATA_HOME: directory,
                XDG_STATE_HOME: directory,
                XDG_CACHE_HOME: directory,
                NVIM_LOG_FILE: '/dev/null',
              },
            },
          );
          expect(child.status, child.stderr).toBe(0);
          expect(child.stderr).not.toMatch(/Error|E\d+:/);
          const actual = JSON.parse(child.stdout);
          expect(actual.name).toBe(result.name);
          expect(actual.background).toBe(result.source.variant);
          for (const field of result.fields) {
            if (field.key.startsWith('terminal_color_')) {
              expect(actual.ansi[field.key.slice(15)].toLowerCase()).toBe(
                toHex(field.color).toLowerCase(),
              );
            } else {
              const end = field.key.lastIndexOf('.'),
                group = field.key.slice(0, end),
                property = field.key.slice(end + 1);
              if (field.nativeLiteral === 'NONE')
                expect(actual.groups[group][property], field.key).toBeUndefined();
              else
                expect(actual.groups[group][property], field.key).toBe(
                  parseInt(toHex(field.color).slice(1), 16),
                );
            }
          }
          for (const [group, attrs] of Object.entries(result.neovimOptions!.groups))
            for (const [key, value] of Object.entries(attrs))
              expect(actual.groups[group][key], `${group}.${key}`).toEqual(value);
        }
      } finally {
        rmSync(directory, { recursive: true, force: true });
      }
    });
    it('pins the named-color table to native color lookup', () => {
      const child = spawnSync(
        process.env.YELLOW_PI_NEOVIM ?? 'nvim',
        [
          '--clean',
          '-n',
          '-i',
          'NONE',
          '--headless',
          '+lua io.write(vim.json.encode(vim.api.nvim_get_color_map()))',
          '+qa',
        ],
        { encoding: 'utf8', timeout: 10000, env: { ...process.env, NVIM_LOG_FILE: '/dev/null' } },
      );
      expect(child.status, child.stderr).toBe(0);
      expect(JSON.parse(child.stdout)).toEqual(names);
    });
  },
);
