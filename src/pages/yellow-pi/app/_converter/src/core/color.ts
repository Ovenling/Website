import { fail, type Color } from './types';

export const rgba = (r: number, g: number, b: number, a = 1): Color => ({
  space: 'srgb',
  r,
  g,
  b,
  a,
});
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export function validColor(c: Color): boolean {
  return [c.r, c.g, c.b, c.a].every((n) => Number.isFinite(n) && n >= 0 && n <= 1);
}
// This initial profile accepts these Qt/SVG names; other names are reported explicitly.
const names: Record<string, string> = {
  black: '000000',
  white: 'ffffff',
  red: 'ff0000',
  green: '008000',
  blue: '0000ff',
  yellow: 'ffff00',
  cyan: '00ffff',
  aqua: '00ffff',
  magenta: 'ff00ff',
  fuchsia: 'ff00ff',
  gray: '808080',
  grey: '808080',
  silver: 'c0c0c0',
  maroon: '800000',
  olive: '808000',
  lime: '00ff00',
  teal: '008080',
  navy: '000080',
  purple: '800080',
  orange: 'ffa500',
  transparent: '00000000',
};
export function parseQtColor(input: string): Color {
  let value = input.trim().toLowerCase();
  value = names[value] ?? value.replace(/^#/, '');
  if (!/^[0-9a-f]+$/.test(value) || ![3, 6, 8, 9, 12].includes(value.length)) {
    fail('INVALID_COLOR', 'Enter a hex color such as #336699 or a color name such as navy.');
  }
  if (value.length === 8)
    return rgba(
      parseInt(value.slice(2, 4), 16) / 255,
      parseInt(value.slice(4, 6), 16) / 255,
      parseInt(value.slice(6, 8), 16) / 255,
      parseInt(value.slice(0, 2), 16) / 255,
    );
  const width = value.length / 3,
    max = 16 ** width - 1;
  return rgba(
    parseInt(value.slice(0, width), 16) / max,
    parseInt(value.slice(width, width * 2), 16) / max,
    parseInt(value.slice(width * 2), 16) / max,
  );
}
export function parseKdeColor(text: string): Color {
  if (!text.includes(',')) return parseQtColor(text);
  const parts = text.split(',').map((p) => p.trim());
  if (![3, 4].includes(parts.length) || parts.some((p) => !/^\d{1,3}$/.test(p) || Number(p) > 255))
    fail(
      'INVALID_COLOR',
      'Use three or four whole numbers between 0 and 255, separated by commas.',
    );
  const [r, g, b, a = 255] = parts.map(Number);
  return rgba(r / 255, g / 255, b / 255, a / 255);
}
const hex = (n: number) =>
  Math.round(n * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
export function toHex(c: Color): string {
  return `#${c.a < 1 ? hex(c.a) : ''}${hex(c.r)}${hex(c.g)}${hex(c.b)}`;
}
export function toCss(c: Color): string {
  return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${c.a})`;
}
export function toKde(c: Color): string {
  return [c.r, c.g, c.b, ...(c.a < 1 ? [c.a] : [])].map((n) => Math.round(n * 255)).join(',');
}
export function quantize(c: Color): Color {
  return rgba(
    ...([c.r, c.g, c.b, c.a].map((n) => Math.round(n * 255) / 255) as [
      number,
      number,
      number,
      number,
    ]),
  );
}
export const sameColor = (a: Color, b: Color): boolean => toHex(a) === toHex(b);
export function composite(fg: Color, bg: Color): Color {
  const a = fg.a + bg.a * (1 - fg.a);
  if (!a) return rgba(0, 0, 0, 0);
  return rgba(
    (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
    (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
    (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
    a,
  );
}
export function mix(a: Color, b: Color, t: number): Color {
  return rgba(
    a.r + (b.r - a.r) * t,
    a.g + (b.g - a.g) * t,
    a.b + (b.b - a.b) * t,
    a.a + (b.a - a.a) * t,
  );
}
export function luminance(c: Color): number {
  const linear = (n: number) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear(c.r) + 0.7152 * linear(c.g) + 0.0722 * linear(c.b);
}
export function contrast(fg: Color, bg: Color, backing: Color): number | null {
  const surface = composite(bg, backing);
  if (surface.a < 1) return null;
  const l1 = luminance(composite(fg, surface)),
    l2 = luminance(surface);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
// QColor's HSV value/saturation behavior, separate from CSS brightness and contrast math.
export function qtLighter(c: Color, factor: number): Color {
  if (factor <= 0 || factor === 100) return { ...c };
  if (factor < 100) return qtDarker(c, Math.trunc(10000 / factor));
  const max = Math.max(c.r, c.g, c.b),
    min = Math.min(c.r, c.g, c.b);
  let value = Math.round(max * 65535),
    saturation = max ? Math.round(((max - min) / max) * 65535) : 0;
  value = Math.trunc((factor * value) / 100);
  if (value > 65535) {
    saturation = Math.max(0, saturation - (value - 65535));
    value = 65535;
  }
  return hsvResult(c, max, min, saturation / 65535, value / 65535);
}
export function qtDarker(c: Color, factor: number): Color {
  if (factor <= 0 || factor === 100) return { ...c };
  if (factor < 100) return qtLighter(c, Math.trunc(10000 / factor));
  const max = Math.max(c.r, c.g, c.b),
    min = Math.min(c.r, c.g, c.b);
  return hsvResult(
    c,
    max,
    min,
    max ? Math.round(((max - min) / max) * 65535) / 65535 : 0,
    Math.trunc((Math.round(max * 65535) * 100) / factor) / 65535,
  );
}
function hsvResult(c: Color, max: number, min: number, s: number, v: number): Color {
  const range = max - min;
  let h = !range
    ? 0
    : max === c.r
      ? (c.g - c.b) / range
      : max === c.g
        ? 2 + (c.b - c.r) / range
        : 4 + (c.r - c.g) / range;
  h = Math.round(((h + 6) % 6) * 6000) / 6000;
  const k = (n: number) => (n + h) % 6;
  const f = (n: number) =>
    Math.round(clamp(v - v * s * Math.max(0, Math.min(k(n), 4 - k(n), 1))) * 65535) / 65535;
  return rgba(f(5), f(3), f(1), c.a);
}
