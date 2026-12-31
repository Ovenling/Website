import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { convert } from '../../src/core/engine';
import { textFile } from '../../src/core/input';
import { FORMATS, type InputFile } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

// Uses an existing executable only. Every theme and cache lives in this test's temp directory.
describe.skipIf(process.env.YELLOW_PI_BAT_NATIVE !== '1')('native bat themes', () => {
  it('loads every generated format and verifies actual ANSI colors, styles and background behavior', () => {
    const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-bat-native-'));
    try {
      const source = join(directory, 'source'),
        themes = join(source, 'themes'),
        cache = join(directory, 'compiled');
      mkdirSync(themes, { recursive: true });
      const env: NodeJS.ProcessEnv = {
        ...process.env,
        BAT_CONFIG_PATH: '/dev/null',
        BAT_CACHE_PATH: cache,
        BAT_THEME: 'default',
        BAT_STYLE: 'plain',
        COLORTERM: 'truecolor',
        TERM: 'xterm-256color',
        NO_COLOR: '',
      };
      delete env.NO_COLOR;
      const run = (args: string[], input?: string) => {
        const inputPath = join(directory, 'sample.txt');
        if (input !== undefined) {
          writeFileSync(inputPath, input);
          args = [...args, inputPath];
        }
        const output = spawnSync(
          process.env.YELLOW_PI_BAT ?? 'bat',
          args[0] === 'cache' ? args : ['--no-config', ...args],
          {
            encoding: 'utf8',
            env,
            cwd: directory,
            timeout: 30000,
          },
        );
        expect(output.status, `${output.error ?? ''}\n${output.stdout}\n${output.stderr}`).toBe(0);
        expect(output.stderr).not.toMatch(/warning|error|unknown|failed/i);
        return output.stdout;
      };
      const convertFile = (file: InputFile, target: (typeof FORMATS)[number]) =>
        convert({
          files: [file],
          rootId: file.id,
          options: {
            source: 'auto',
            target,
            overrides: {},
            selection: 'row',
            replaceParent: false,
          },
        });
      for (const format of FORMATS) {
        const intermediate = convertFile(butterlight, format);
        const result = convertFile(textFile(intermediate.filename, intermediate.text), 'bat');
        writeFileSync(join(themes, `Native-${format}.tmTheme`), result.text);
      }
      const references = process.env.YELLOW_PI_BAT_REFERENCE_DIR
        ? readdirSync(process.env.YELLOW_PI_BAT_REFERENCE_DIR).filter((name) =>
            name.endsWith('.tmTheme'),
          )
        : [];
      references.forEach((name, index) => {
        const text = readFileSync(join(process.env.YELLOW_PI_BAT_REFERENCE_DIR!, name), 'utf8');
        writeFileSync(join(themes, `Reference-${index}.tmTheme`), text);
        writeFileSync(
          join(themes, `Reexport-${index}.tmTheme`),
          convertFile(textFile(name, text), 'bat').text,
        );
      });
      const fixture = readFileSync(new URL('../fixtures/Bat.tmTheme', import.meta.url), 'utf8');
      writeFileSync(join(themes, 'Original.tmTheme'), fixture);
      writeFileSync(
        join(themes, 'UnsupportedStyle.tmTheme'),
        convertFile(
          textFile(
            'UnsupportedStyle.tmTheme',
            fixture.replace('>italic<', '>italic strikethrough<'),
          ),
          'bat',
        ).text,
      );
      const encodings = {
        RGB: '#123456',
        Partial: '#12345680',
        Shorthand: '#ABC',
        ANSI: '#01000000',
        Default: '#00000001',
      };
      for (const [name, color] of Object.entries(encodings))
        writeFileSync(join(themes, `${name}.tmTheme`), fixture.replace('#E4EAF0', color));
      run(['cache', '--build', '--source', source, '--target', cache]);
      const listing = run(['--list-themes', '--color=never']);
      references.forEach((name, index) => {
        const render = (theme: string) =>
          run(
            [
              '--theme',
              theme,
              '--color=always',
              '--paging=never',
              '--style=numbers,grid,header',
              '--italic-text=always',
              '--language=Rust',
              '--highlight-line=3',
            ],
            '// comment\nfn main() {\n  let number: u8 = 16;\n  println!("colors");\n}\n',
          );
        expect(render(`Reexport-${index}`), name).toBe(render(`Reference-${index}`));
      });
      for (const format of FORMATS) {
        expect(listing).toContain(`Native-${format}`);
        expect(
          run(
            [
              '--theme',
              `Native-${format}`,
              '--color=always',
              '--paging=never',
              '--style=plain',
              '--language=Rust',
            ],
            'fn main() { let n = 16; }\n',
          ),
        ).toContain('main');
      }
      const plain = (theme: string) =>
        run(
          ['--theme', theme, '--color=always', '--paging=never', '--style=plain', '--language=txt'],
          'sample\n',
        );
      expect(plain('RGB')).toContain('\u001b[38;2;18;52;86m');
      expect(plain('Partial')).toContain('\u001b[38;2;18;52;86m');
      expect(plain('Shorthand')).toContain('\u001b[38;2;10;11;12m');
      expect(plain('ANSI')).toContain('\u001b[31m');
      expect(plain('Default')).not.toContain('\u001b[');
      const highlighted = run(
        [
          '--theme',
          'Original',
          '--color=always',
          '--paging=never',
          '--style=plain',
          '--language=txt',
          '--highlight-line=1',
        ],
        'sample\n',
      );
      expect(highlighted).toMatch(/48;2;36;51;68/);
      expect(plain('Original')).not.toMatch(/48;2/);
      const syntax = run(
        [
          '--theme',
          'Original',
          '--color=always',
          '--paging=never',
          '--style=plain',
          '--italic-text=always',
          '--language=Rust',
        ],
        '// comment\nfn main() { let text = "colors"; }\n',
      );
      expect(syntax).toMatch(/\u001b\[3;38;2;102;119;136m/);
      expect(syntax).toMatch(/38;2;187;153;238m/);
      expect(syntax).toMatch(/38;2;195;232;141m/);
      const ignoredStyle = run(
        [
          '--theme',
          'UnsupportedStyle',
          '--color=always',
          '--paging=never',
          '--style=plain',
          '--language=Rust',
        ],
        '// comment\n',
      );
      expect(ignoredStyle).toContain('38;2;228;234;240m');
      expect(ignoredStyle).not.toContain('38;2;102;119;136m');
      const decorated = run(
        [
          '--theme',
          'Original',
          '--color=always',
          '--paging=never',
          '--style=numbers,grid,header',
          '--terminal-width=50',
          '--language=txt',
        ],
        'sample\n',
      );
      expect(decorated).toContain('38;2;119;136;153m');
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }, 60000);
});
