import { describe, it, expect } from 'vitest';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { convert } from '../../src/core/engine';
import { textFile } from '../../src/core/input';
import { emacs, foot, cava } from '../fixtures/extended';
import { butterlight, midnight } from '../fixtures/themes';
import type { Format, InputFile } from '../../src/core/types';

const enabled = process.env.YELLOW_PI_NATIVE_THEMES === '1';
describe.skipIf(!enabled)('native Emacs, Foot and Cava export acceptance', () => {
  const convertFile = (file: InputFile, target: Format) =>
    convert({
      files: [file],
      rootId: file.id,
      options: { source: 'auto', target, overrides: {}, selection: 'row', replaceParent: false },
    });
  it('loads generated Emacs Custom themes and independently compares every face foreground/background', () => {
    const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-emacs-'));
    try {
      const sources = [emacs, butterlight, midnight];
      if (process.env.YELLOW_PI_EMACS_REFERENCE)
        sources.push(
          textFile('wombat-theme.el', readFileSync(process.env.YELLOW_PI_EMACS_REFERENCE, 'utf8')),
        );
      for (const source of sources) {
        const result = convertFile(source, 'emacs'),
          path = join(directory, result.filename),
          id = result.filename.slice(0, -9);
        writeFileSync(path, result.text);
        const faces = [
          ...new Set(result.fields.map((field) => field.key.slice(0, field.key.lastIndexOf('.')))),
        ];
        const expr = `(progn (require 'json) (dolist (face '(${faces.join(' ')})) (unless (facep face) (make-face face))) (load ${JSON.stringify(path)} nil t) (enable-theme '${id}) (princ (json-serialize (vconcat (mapcar (lambda (face) (vector (symbol-name face) (face-attribute face :foreground nil t) (face-attribute face :background nil t))) '(${faces.join(' ')}))))))`;
        const native = spawnSync(
          process.env.YELLOW_PI_EMACS ?? 'emacs',
          ['--batch', '-Q', '--eval', expr],
          { encoding: 'utf8', timeout: 15000 },
        );
        expect(native.status, native.stderr).toBe(0);
        const colors = JSON.parse(native.stdout) as [string, string, string][];
        for (const [face, fg, bg] of colors)
          for (const [attr, color] of [
            ['foreground', fg],
            ['background', bg],
          ]) {
            const field = result.fields.find((field) => field.key === `${face}.${attr}`)!;
            const expected =
              '#' +
              [field.color.r, field.color.g, field.color.b]
                .map((n) =>
                  Math.round(n * 255)
                    .toString(16)
                    .padStart(2, '0'),
                )
                .join('');
            expect(color.toLowerCase(), `${source.name}:${face}.${attr}`).toBe(expected);
          }
      }
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }, 60000);
  it('accepts Foot exports with its independent --check-config parser', () => {
    const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-foot-'));
    try {
      for (const source of [foot, emacs, cava, butterlight, midnight]) {
        const result = convertFile(source, 'foot'),
          path = join(directory, result.filename);
        writeFileSync(path, result.text);
        const native = spawnSync(
          process.env.YELLOW_PI_FOOT ?? 'foot',
          ['--check-config', `--config=${path}`],
          { encoding: 'utf8', timeout: 10000 },
        );
        expect(native.status, native.stderr).toBe(0);
      }
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
  it('starts Cava on silent input and produces raw frames with the exported color section', () => {
    const directory = mkdtempSync(join(tmpdir(), 'yellow-pi-cava-'));
    try {
      const result = convertFile(cava, 'cava'),
        path = join(directory, result.filename),
        output = join(directory, 'frames.txt');
      const controlled = `[general]\nframerate=10\nbars=10\n[input]\nmethod=fifo\nsource=/dev/zero\nsample_rate=44100\nsample_bits=16\n[output]\nmethod=raw\nraw_target=${output}\ndata_format=ascii\nchannels=mono\n`;
      writeFileSync(path, controlled + result.text);
      // Cava creates a FIFO for a missing target; a regular file avoids a waiting reader.
      writeFileSync(output, '');
      const native = spawnSync(process.env.YELLOW_PI_CAVA ?? 'cava', ['-p', path], {
        encoding: 'utf8',
        timeout: 1200,
        killSignal: 'SIGINT',
        env: { ...process.env, TERM: 'xterm-256color' },
      });
      expect(native.stderr).not.toMatch(/error|invalid|failed/i);
      expect(existsSync(output), native.stdout + ' ' + native.stderr).toBe(true);
      expect(statSync(output).size).toBeGreaterThan(0);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
