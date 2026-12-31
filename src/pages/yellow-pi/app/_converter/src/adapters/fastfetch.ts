import { decode } from '../core/input';
import { readJson, jsonObject } from '../core/json-reader';
import {
  tuiBuilder,
  tuiColor,
  tuiColorText,
  putPath,
  type StyleDefinition,
} from '../core/tui-profile';
import { toHex } from '../core/color';
import { fail, type InputFile, type TuiOptions, type TuiStyle, type Value } from '../core/types';
export const FASTFETCH_STYLES: Record<string, StyleDefinition> = {
  'display.color.keys': { fg: 'normal.blue' },
  'display.color.title': { fg: 'normal.cyan' },
  'display.color.output': { fg: 'primary.foreground' },
  'display.color.separator': { fg: 'primary.dim_foreground' },
};
for (let i = 1; i <= 9; i++)
  FASTFETCH_STYLES[`logo.color.${i}`] = {
    fg: [
      'normal.blue',
      'normal.cyan',
      'normal.green',
      'normal.yellow',
      'normal.magenta',
      'normal.red',
      'primary.foreground',
      'bright.blue',
      'bright.cyan',
    ][i - 1],
  };
const codes: Record<string, number> = {
  reset: 0,
  bold: 1,
  dim: 2,
  italic: 3,
  underline: 4,
  blink: 5,
  inverse: 7,
  hidden: 8,
  strike: 9,
};
export function fastfetchStyle(input: string | null) {
  const values: Partial<Record<'fg' | 'bg', string>> = {},
    attrs: string[] = [];
  if (input === null || input === '') return { values, attrs };
  if (/^#|^@/.test(input)) {
    const value = tuiColor(input, 'fastfetch');
    return { values: { fg: tuiColorText(value) }, attrs };
  }
  let numbers: number[];
  if (/^\d+(?:;\d+)*$/.test(input)) numbers = input.split(';').map(Number);
  else {
    const parts = input.toLowerCase().split('_');
    let bright = false,
      bg = false;
    numbers = [];
    for (const part of parts) {
      if (['bright', 'light'].includes(part)) bright = true;
      else if (part === 'bg') bg = true;
      else if (part in codes) numbers.push(codes[part]);
      else {
        const index = [
          'black',
          'red',
          'green',
          'yellow',
          'blue',
          'magenta',
          'cyan',
          'white',
        ].indexOf(part);
        if (index >= 0) numbers.push((bg ? 40 : 30) + (bright ? 60 : 0) + index);
        else if (part === 'default') numbers.push(bg ? 49 : 39);
        else fail('FASTFETCH_COLOR', `Unknown Fastfetch color “${input}”.`);
      }
    }
  }
  for (let i = 0; i < numbers.length; i++) {
    const n = numbers[i];
    if (n === 0) {
      delete values.fg;
      delete values.bg;
      attrs.length = 0;
      attrs.push('0');
    } else if ([1, 2, 3, 4, 5, 7, 8, 9, 22, 23, 24, 25, 27, 28, 29].includes(n))
      attrs.push(String(n));
    else if (n === 39 || n === 49) values[n === 39 ? 'fg' : 'bg'] = 'default';
    else if (
      (n >= 30 && n <= 37) ||
      (n >= 90 && n <= 97) ||
      (n >= 40 && n <= 47) ||
      (n >= 100 && n <= 107)
    ) {
      const bg = (n >= 40 && n <= 47) || n >= 100,
        index = (n % 10) + (n >= 90 ? 8 : 0);
      values[bg ? 'bg' : 'fg'] = '@' + index;
    } else if (n === 38 || n === 48) {
      const channel = n === 38 ? 'fg' : 'bg',
        mode = numbers[++i];
      if (mode === 5 && numbers[i + 1] >= 0 && numbers[i + 1] <= 255)
        values[channel] = '@' + numbers[++i];
      else if (
        mode === 2 &&
        numbers.slice(i + 1, i + 4).length === 3 &&
        numbers.slice(i + 1, i + 4).every((v) => v >= 0 && v <= 255)
      ) {
        values[channel] =
          '#' +
          numbers
            .slice(i + 1, i + 4)
            .map((v) => v.toString(16).padStart(2, '0'))
            .join('');
        i += 3;
      } else fail('FASTFETCH_SGR', 'Invalid Fastfetch RGB or indexed color sequence.');
    } else fail('FASTFETCH_SGR', `Unsupported Fastfetch SGR code ${n}.`);
  }
  return { values, attrs };
}
function styleText(style: TuiStyle, colors: Record<string, Value>) {
  const parts = [...style.attrs];
  for (const channel of ['fg', 'bg'] as const)
    if (style[channel]) {
      const value = colors[style[channel]!],
        prefix = channel === 'fg' ? 38 : 48;
      if (value.color.a === 0) parts.push(channel === 'fg' ? '39' : '49');
      else if (value.nativeLiteral?.startsWith('@'))
        parts.push(`${prefix};5;${value.nativeLiteral.slice(1)}`);
      else {
        const hex = toHex(value.color);
        parts.push(
          `${prefix};2;${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(';')}`,
        );
      }
    }
  return parts.join(';');
}
export function parseFastfetch(file: InputFile) {
  const doc = readJson(decode(file), file.name);
  if (!jsonObject(doc)) fail('FASTFETCH_JSON', 'Expected a Fastfetch JSONC object.');
  const b = tuiBuilder('fastfetch', file, doc);
  const color = (path: string[], value: unknown) => {
    if (value !== null && typeof value !== 'string')
      fail('FASTFETCH_COLOR', 'Fastfetch colors must be strings or null.');
    const { values, attrs } = fastfetchStyle(value as string | null);
    b.add(path, values, attrs);
  };
  const walk = (value: unknown, path: string[]) => {
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, [...path, String(i)]));
    else if (jsonObject(value))
      for (const [key, v] of Object.entries(value)) {
        const p = [...path, key];
        if (
          (path.join('.') === 'display' && key === 'color' && typeof v === 'string') ||
          ['keyColor', 'outputColor'].includes(key)
        )
          color(p, v);
        else if (key === 'color' && jsonObject(v))
          for (const [k, c] of Object.entries(v)) color([...p, k], c);
        else if (key === 'color' && (typeof v === 'string' || v === null)) color(p, v);
        else if (
          [
            'colorUser',
            'colorAt',
            'colorHost',
            'colorSuccess',
            'colorError',
            'colorWarning',
          ].includes(key)
        )
          color(p, v);
        else if (typeof v === 'string' && ['format', 'key', 'separator'].includes(key)) {
          let i = 0;
          for (const m of v.matchAll(/\{#([^{}]*)\}/g)) {
            if (m[1] && !['keys', 'title', 'output', 'separator'].includes(m[1]))
              color([...p, '$inline', String(i)], m[1]);
            i++;
          }
        } else walk(v, p);
      }
  };
  walk(doc, []);
  return b.finish();
}
export function serializeFastfetch(
  _name: string,
  colors: Record<string, Value>,
  options: TuiOptions,
) {
  const doc = structuredClone(options.document),
    inlines = new Map<string, Map<number, string>>();
  for (const style of Object.values(options.styles)) {
    const text = styleText(style, colors),
      i = style.path.indexOf('$inline');
    if (i >= 0) {
      const id = JSON.stringify(style.path.slice(0, i));
      if (!inlines.has(id)) inlines.set(id, new Map());
      inlines.get(id)!.set(Number(style.path[i + 1]), text);
    } else {
      let existing: any = options.document;
      for (const p of style.path) existing = existing?.[p];
      putPath(doc, style.path, text || existing === null ? text || null : '');
    }
  }
  for (const [id, entries] of inlines) {
    const path = JSON.parse(id) as string[];
    let raw: any = options.document;
    for (const p of path) raw = raw[p];
    let i = 0;
    putPath(
      doc,
      path,
      raw.replace(/\{#([^{}]*)\}/g, (whole: string) => {
        const text = entries.get(i++);
        return text === undefined ? whole : `{#${text}}`;
      }),
    );
  }
  return JSON.stringify(doc, null, 2) + '\n';
}
