import { toCss } from '../../core/color';
import type { Color, Conversion, TuiStyle } from '../../core/types';
export function tuiPaint(
  result: Conversion,
  ids: string[],
  colors: Record<string, Color> | undefined,
  original: boolean,
  backdrop: { background: string; foreground: string },
) {
  const style: TuiStyle = { path: [], attrs: [] };
  for (const id of ids) {
    const next = result.tuiOptions?.styles[id];
    if (next) {
      if (next.fg) style.fg = next.fg;
      if (next.bg) style.bg = next.bg;
      if (next.us) style.us = next.us;
      style.attrs.push(...next.attrs);
    }
  }
  let fg = style.fg,
    bg = style.bg;
  const attributes = new Set<string>();
  for (const attr of style.attrs) {
    if (['none', 'regular', '0'].includes(attr)) attributes.clear();
    else if (attr === '22') {
      attributes.delete('1');
      attributes.delete('2');
    } else if (['23', '24', '25', '27', '28', '29'].includes(attr))
      attributes.delete(String(Number(attr) - 20));
    else if (attr.startsWith('no')) attributes.delete(attr.slice(2));
    else attributes.add(attr);
  }
  if (['reverse', 'reversed', '7'].some((a) => attributes.has(a))) [fg, bg] = [bg, fg];
  const color = (key: string | undefined, fallback: string) => {
    const field = result.fields.find((f) => f.key === key);
    const value = field && (colors?.[field.key] ?? (original ? field.original : field.color));
    return value?.a ? toCss(value) : fallback;
  };
  return {
    fg,
    bg,
    foreground: color(fg, backdrop.foreground),
    background: color(bg, backdrop.background),
    css: `color:${color(fg, backdrop.foreground)};background:${color(bg, backdrop.background)};font-weight:${['bold', 'strong', 'bright', '1'].some((a) => attributes.has(a)) ? 700 : 400};font-style:${['italic', 'italics', '3'].some((a) => attributes.has(a)) ? 'italic' : 'normal'};text-decoration:${['underline', 'underscore', '4'].some((a) => attributes.has(a)) ? 'underline' : ['strikethrough', 'crossed', '9'].some((a) => attributes.has(a)) ? 'line-through' : 'none'}`,
  };
}
export const tuiBackdrops = [
  { name: 'White', background: '#FFFFFF', foreground: '#000000' },
  { name: 'Gray', background: '#808080', foreground: '#FFFFFF' },
  { name: 'Black', background: '#000000', foreground: '#FFFFFF' },
];

// Multiple terminal backdrops are useful only while the theme leaves colors unresolved.
export function tuiPreviewBackdrops(
  result: Conversion,
  body: string[],
  colors: Record<string, Color> | undefined,
  original: boolean,
) {
  const value = (key: string | undefined) => {
    const field = result.fields.find((f) => f.key === key);
    return field && (colors?.[field.key] ?? (original ? field.original : field.color));
  };
  const painted = tuiPaint(result, body, colors, original, tuiBackdrops[0]);
  if (
    value(painted.fg)?.a !== 1 ||
    value(painted.bg)?.a !== 1 ||
    result.fields.some((f) => value(f.key)?.a !== 1)
  )
    return tuiBackdrops;
  return [{ name: 'Theme', foreground: painted.foreground, background: painted.background }];
}
