import { fail, ThemeError, LIMITS, type Color, type Field, type Value } from './types';
import { mix, parseQtColor, quantize, rgba, toCss, toHex } from './color';
import x11 from './x11-colors.json' with { type: 'json' };
import type { GtkFormat } from './gtk-profile';

export type GtkExpression =
  | { kind: 'literal'; color: Color }
  | { kind: 'ref'; key: string; fallback?: GtkExpression }
  | { kind: 'alpha'; color: GtkExpression; amount: number }
  | { kind: 'shade'; color: GtkExpression; amount: number }
  | {
      kind: 'mix';
      left: GtkExpression;
      right: GtkExpression;
      amount: number;
      premultiplied?: boolean;
      alpha?: number;
    };
const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const gtkColorText = (c: Color) =>
  c.a < 1 ? toCss({ ...c, a: Number(c.a.toFixed(4)) }) : toHex(c);
export const gtkRef = (key: string): GtkExpression => ({ kind: 'ref', key });
export const gtkLit = (color: Color): GtkExpression => ({ kind: 'literal', color });
const number = (s: string) => {
  if (!/^[+-]?(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?$/i.test(s.trim()) || !Number.isFinite(Number(s)))
    fail('GTK_COLOR', 'Expected a finite CSS color component.');
  return Number(s);
};
const component = (s: string, scale: number) =>
  clamp(s.endsWith('%') ? number(s.slice(0, -1)) / 100 : number(s) / scale);
export function cssArguments(text: string): string[] {
  let depth = 0,
    start = 0;
  const parts: string[] = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') {
      if (++depth > LIMITS.depth) fail('GTK_DEPTH', 'Color expression exceeds 32 levels.');
    } else if (text[i] === ')') {
      if (--depth < 0) fail('GTK_COLOR', 'Unbalanced color expression.');
    } else if (text[i] === ',' && depth === 0) {
      parts.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  if (depth) fail('GTK_COLOR', 'Unbalanced color expression.');
  parts.push(text.slice(start).trim());
  return parts;
}
function hsl(h: number, s: number, l: number, a = 1): Color {
  h = (((h % 360) + 360) % 360) / 360;
  s = clamp(s);
  l = clamp(l);
  const f = (n: number) => {
    const k = (n + h * 12) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return rgba(f(0), f(8), f(4), a);
}
function shade(c: Color, amount: number): Color {
  const max = Math.max(c.r, c.g, c.b),
    min = Math.min(c.r, c.g, c.b),
    delta = max - min,
    l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  const h =
    delta === 0
      ? 0
      : 60 *
        (max === c.r
          ? (c.g - c.b) / delta
          : max === c.g
            ? 2 + (c.b - c.r) / delta
            : 4 + (c.r - c.g) / delta);
  return hsl(h, s * amount, l * amount, c.a);
}
export function gtkExpression(input: string, format: GtkFormat, depth = 0): GtkExpression {
  if (depth > LIMITS.depth) fail('GTK_DEPTH', 'Color expression exceeds 32 levels.');
  const value = input.trim();
  const named = /^@([\w-]+)$/.exec(value);
  if (named) return gtkRef(format === 'gtk3' ? named[1] : `@${named[1]}`);
  if (value.toLowerCase() === 'transparent') return gtkLit(rgba(0, 0, 0, 0));
  if (/^#[0-9a-f]+$/i.test(value)) {
    const hex = value.slice(1);
    if (format === 'gtk4' && [4, 8].includes(hex.length)) {
      const normalized = hex.length === 4 ? [...hex].map((x) => x + x).join('') : hex;
      return gtkLit(
        rgba(
          ...([0, 2, 4, 6].map((i) => parseInt(normalized.slice(i, i + 2), 16) / 255) as [
            number,
            number,
            number,
            number,
          ]),
        ),
      );
    }
    if (![3, 6, 9, 12].includes(hex.length))
      fail(
        'GTK_COLOR',
        format === 'gtk3'
          ? 'GTK 3 alpha colors use rgba(), not eight-digit hex.'
          : 'Use a CSS hexadecimal color.',
      );
    return gtkLit(parseQtColor(value));
  }
  const fn = /^([a-z-]+)\(([\s\S]*)\)$/i.exec(value);
  if (fn) {
    const name = fn[1].toLowerCase(),
      args = cssArguments(fn[2]);
    const expr = (s: string) => gtkExpression(s, format, depth + 1);
    if (name === 'var' && format === 'gtk4' && args.length <= 2 && /^--[\w-]+$/.test(args[0]))
      return {
        kind: 'ref',
        key: args[0],
        ...(args.length === 2 ? { fallback: expr(args[1]) } : {}),
      };
    if (['rgb', 'rgba', 'hsl', 'hsla'].includes(name)) {
      if (format === 'gtk3' && name.startsWith('hsl'))
        fail('GTK_COLOR', 'GTK 3 does not support HSL colors. Use hex or rgb()/rgba().');
      const modern = !fn[2].includes(',');
      if (modern && format === 'gtk3')
        fail('GTK_COLOR', 'GTK 3 rgb()/rgba() components need commas.');
      const components = modern ? fn[2].trim().split(/\s*\/\s*|\s+/) : args;
      if (
        ![3, 4].includes(components.length) ||
        (format === 'gtk3' && (name.endsWith('a') ? 4 : 3) !== components.length)
      )
        fail('GTK_COLOR', 'Expected three color components and optional alpha.');
      const alpha = components[3] === undefined ? 1 : component(components[3], 1);
      if (name.startsWith('rgb'))
        return gtkLit(
          rgba(
            component(components[0], 255),
            component(components[1], 255),
            component(components[2], 255),
            alpha,
          ),
        );
      const hue = /^([+-]?[\d.e+-]+)(deg|grad|rad|turn)?$/i.exec(components[0]);
      if (!hue || !components[1].endsWith('%') || !components[2].endsWith('%'))
        fail('GTK_COLOR', 'HSL needs a hue and two percentages.');
      const angle =
        number(hue[1]) *
        ({ deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 }[hue[2] as 'deg'] ?? 1);
      return gtkLit(hsl(angle, component(components[1], 1), component(components[2], 1), alpha));
    }
    if ((name === 'shade' || name === 'alpha') && args.length === 2)
      return { kind: name, color: expr(args[0]), amount: number(args[1]) };
    if ((name === 'lighter' || name === 'darker') && args.length === 1)
      return { kind: 'shade', color: expr(args[0]), amount: name === 'lighter' ? 1.3 : 0.7 };
    if (name === 'mix' && args.length === 3)
      return { kind: 'mix', left: expr(args[0]), right: expr(args[1]), amount: number(args[2]) };
    if (
      name === 'color-mix' &&
      format === 'gtk4' &&
      args.length === 3 &&
      args[0].toLowerCase() === 'in srgb'
    ) {
      const stop = (s: string) => {
        const match = /^([\s\S]+?)\s+([\d.]+)%$/.exec(s);
        return {
          color: expr(match ? match[1] : s),
          weight: match ? number(match[2]) / 100 : undefined,
        };
      };
      const left = stop(args[1]),
        right = stop(args[2]);
      const a = left.weight ?? (right.weight === undefined ? 0.5 : 1 - right.weight),
        b = right.weight ?? 1 - a,
        sum = a + b;
      if (a < 0 || b < 0 || a > 1 || b > 1 || sum <= 0)
        fail('GTK_COLOR', 'Color mix percentages must be between 0 and 100, with a nonzero sum.');
      return {
        kind: 'mix',
        left: left.color,
        right: right.color,
        amount: b / sum,
        premultiplied: true,
        alpha: Math.min(1, sum),
      };
    }
  }
  const cssNames: Record<string, string> = {
    aqua: '#00FFFF',
    fuchsia: '#FF00FF',
    lime: '#00FF00',
    olive: '#808000',
    silver: '#C0C0C0',
    teal: '#008080',
    green: '#008000',
    gray: '#808080',
    grey: '#808080',
    maroon: '#800000',
    purple: '#800080',
    rebeccapurple: '#663399',
  };
  const name = value.toLowerCase();
  const namedHex = cssNames[name] ?? (x11 as Record<string, string>)[name];
  if (/^[a-z][a-z0-9]*$/i.test(name) && namedHex) return gtkLit(parseQtColor(namedHex));
  fail(
    'GTK_COLOR',
    `Unsupported GTK color expression: ${value.slice(0, 100)}. Use hex, rgb(), hsl(), or a supported named-color expression.`,
  );
}
export function evaluateGtk(expr: GtkExpression, lookup: (key: string) => Color, depth = 0): Color {
  if (depth > LIMITS.depth) fail('GTK_DEPTH', 'Color expression exceeds 32 levels.');
  const run = (e: GtkExpression) => evaluateGtk(e, lookup, depth + 1);
  if (expr.kind === 'literal') return expr.color;
  if (expr.kind === 'ref') {
    try {
      return lookup(expr.key);
    } catch (error) {
      if (
        expr.fallback &&
        error instanceof ThemeError &&
        error.diagnostic.code === 'GTK_MISSING_REFERENCE'
      )
        return run(expr.fallback);
      throw error;
    }
  }
  if (expr.kind === 'alpha') {
    const c = run(expr.color);
    return { ...c, a: clamp(c.a * expr.amount) };
  }
  if (expr.kind === 'shade') return shade(run(expr.color), expr.amount);
  const left = run(expr.left),
    right = run(expr.right),
    t = expr.amount;
  if (!expr.premultiplied) {
    const c = mix(left, right, t);
    return rgba(clamp(c.r), clamp(c.g), clamp(c.b), clamp(c.a));
  }
  const alpha = left.a * (1 - t) + right.a * t;
  if (alpha === 0) return rgba(0, 0, 0, 0);
  const c = (key: 'r' | 'g' | 'b') =>
    (left[key] * left.a * (1 - t) + right[key] * right.a * t) / alpha;
  return rgba(c('r'), c('g'), c('b'), alpha * (expr.alpha ?? 1));
}
export function resolveGtk(values: Record<string, Value>): Record<string, Color> {
  const colors: Record<string, Color> = Object.create(null),
    active = new Set<string>();
  let operations = 0;
  const lookup = (key: string): Color => {
    if (++operations > LIMITS.declarations * 32)
      fail('GTK_LIMIT', 'Color resolution exceeds the operation limit.');
    if (colors[key]) return colors[key];
    if (active.has(key) || active.size >= LIMITS.depth)
      fail('GTK_REFERENCE', 'Cyclic or excessively deep color reference.');
    const value = Object.hasOwn(values, key) ? values[key] : undefined;
    if (!value) fail('GTK_MISSING_REFERENCE', `Missing color ${key}.`);
    active.add(key);
    try {
      const color = quantize(
        value.gtkExpression ? evaluateGtk(value.gtkExpression, lookup) : value.color,
      );
      colors[key] = color;
      return color;
    } finally {
      active.delete(key);
    }
  };
  for (const key of Object.keys(values)) lookup(key);
  return colors;
}
export function gtkPalette(fields: Field[], changes: Record<string, Color> = {}, original = false) {
  return resolveGtk(
    Object.fromEntries(
      fields.map((field) => [
        field.key,
        {
          ...field,
          color: original ? field.original : (changes[field.key] ?? field.color),
          gtkExpression: original
            ? field.originalGtkExpression
            : Object.hasOwn(changes, field.key)
              ? undefined
              : field.gtkExpression,
        },
      ]),
    ),
  );
}
export function parseGtkColor(input: string, format: GtkFormat): Color {
  return evaluateGtk(gtkExpression(input, format), () =>
    fail('GTK_REFERENCE', 'Apply a fixed color; named references belong in the source CSS.'),
  );
}
