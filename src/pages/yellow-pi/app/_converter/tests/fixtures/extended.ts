import { readFileSync } from 'node:fs';
import { textFile } from '../../src/core/input';

export const cava = textFile(
  'Spectrum.conf',
  readFileSync(new URL('./Spectrum.conf', import.meta.url), 'utf8'),
);
export const foot = textFile(
  'Terminal.ini',
  readFileSync(new URL('./Terminal.ini', import.meta.url), 'utf8'),
);
export const emacs = textFile(
  'palette-theme.el',
  readFileSync(new URL('./palette-theme.el', import.meta.url), 'utf8'),
);
