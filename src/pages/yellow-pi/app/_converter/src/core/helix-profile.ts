import { contrast, parseQtColor, rgba, toCss } from './color';
import { indexedColor } from './terminal-profile';
import {
  LIMITS,
  TEXT_CONTRAST_TARGET,
  fail,
  type Color,
  type ContrastCheck,
  type Field,
  type HelixOptions,
  type Value,
} from './types';

export const HELIX_FOREGROUND = 'ui.text.foreground';
export const HELIX_BACKGROUND = 'ui.background.background';
export const HELIX_ANSI: Record<string, number> = {
  black: 0,
  red: 1,
  green: 2,
  yellow: 3,
  blue: 4,
  magenta: 5,
  cyan: 6,
  'light-gray': 7,
  gray: 8,
  'light-red': 9,
  'light-green': 10,
  'light-yellow': 11,
  'light-blue': 12,
  'light-magenta': 13,
  'light-cyan': 14,
  white: 15,
};
export const helixPaletteKey = (name: string) =>
  'palette.' + encodeURIComponent(name).replaceAll('.', '%2E');
export function helixColor(input: string, palette = false): Pick<Value, 'color' | 'nativeLiteral'> {
  if (/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(input)) return { color: parseQtColor(input) };
  if (/^\+?\d+$/.test(input) && Number(input) <= 255)
    return { color: indexedColor(Number(input)), nativeLiteral: input };
  if (!palette && input === 'default') return { color: rgba(0, 0, 0, 0), nativeLiteral: 'default' };
  if (!palette && Object.hasOwn(HELIX_ANSI, input))
    return { color: indexedColor(HELIX_ANSI[input]), nativeLiteral: input };
  fail(
    'HELIX_COLOR',
    palette
      ? 'Helix palette colors must be #RGB, #RRGGBB, or an ANSI index from 0 to 255.'
      : 'Use #RGB, #RRGGBB, a Helix palette color, a terminal color name, or an ANSI index from 0 to 255.',
  );
}
export function resolveHelix(values: Record<string, Value>): void {
  const done = new Set<string>(),
    active = new Set<string>();
  function visit(key: string, depth = 0): Color {
    const value = Object.hasOwn(values, key) ? values[key] : undefined;
    if (!value) fail('HELIX_REFERENCE', `Missing color ${key}.`);
    if (done.has(key)) return value.color;
    if (depth > LIMITS.depth || active.has(key))
      fail('HELIX_REFERENCE', 'Helix colors contain a reference cycle.');
    active.add(key);
    if (value.derived) value.color = { ...visit(value.derived.key, depth + 1) };
    active.delete(key);
    done.add(key);
    return value.color;
  }
  for (const key of Object.keys(values)) visit(key);
}
export function helixPalette(
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
) {
  const values = Object.fromEntries(
    fields.map((field) => [
      field.key,
      {
        ...field,
        color: original ? field.original : (changes[field.key] ?? field.color),
        derived: original
          ? field.originalDerived
          : Object.hasOwn(changes, field.key)
            ? undefined
            : field.derived,
      },
    ]),
  );
  resolveHelix(values);
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.color]));
}
export function helixStyleKeys(options: HelixOptions | undefined, scope: string) {
  let found = scope;
  while (found && !Object.hasOwn(options?.styles ?? {}, found))
    found = found.includes('.') ? found.slice(0, found.lastIndexOf('.')) : '';
  const style = options?.styles[found];
  let foreground = style?.foreground ? found + '.foreground' : HELIX_FOREGROUND;
  let background = style?.background ? found + '.background' : HELIX_BACKGROUND;
  if (style?.modifiers.includes('reversed')) [foreground, background] = [background, foreground];
  return {
    foreground,
    background,
    underline: style?.underline ? found + '.underline' : undefined,
    modifiers: style?.modifiers ?? [],
    underlineStyle: style?.underlineStyle,
  };
}
export function helixCss(
  options: HelixOptions | undefined,
  colors: Record<string, Color>,
  scope: string,
) {
  const keys = helixStyleKeys(options, scope);
  // Resolve terminal defaults before reversing a style, so reversed default
  // text and background still appear swapped in the illustrative palette.
  const display = (key: string) =>
    colors[key].a ? toCss(colors[key]) : key.endsWith('.background') ? '#1e1e2e' : '#cdd6f4';
  const line =
    [
      keys.modifiers.includes('crossed_out') ? 'line-through' : '',
      keys.underlineStyle ? 'underline' : '',
    ]
      .filter(Boolean)
      .join(' ') || 'none';
  const decoration =
    keys.underlineStyle === 'curl'
      ? 'wavy'
      : keys.underlineStyle === 'double_line'
        ? 'double'
        : ['dashed', 'dotted'].includes(keys.underlineStyle ?? '')
          ? keys.underlineStyle
          : 'solid';
  return `color:${display(keys.foreground)};background:${display(keys.background)};font-weight:${keys.modifiers.includes('bold') ? 700 : 400};font-style:${keys.modifiers.includes('italic') ? 'italic' : 'normal'};text-decoration-line:${line};text-decoration-style:${decoration};text-decoration-color:${keys.underline ? display(keys.underline) : 'currentColor'}`;
}
export const HELIX_CHECK_SCOPES = [
  ['Editor text', 'ui.text'],
  ['Comment', 'comment'],
  ['Keyword', 'keyword'],
  ['String', 'string'],
  ['Function', 'function'],
  ['Type', 'type'],
  ['Number', 'constant.numeric'],
  ['Variable', 'variable'],
  ['Line numbers', 'ui.linenr'],
  ['Current line number', 'ui.linenr.selected'],
  ['Status line', 'ui.statusline'],
  ['Inactive status line', 'ui.statusline.inactive'],
  ['Selection', 'ui.selection'],
  ['Cursor', 'ui.cursor'],
  ['Completion menu', 'ui.menu'],
  ['Selected completion', 'ui.menu.selected'],
  ['Popup text', 'ui.popup'],
  ['Focused text', 'ui.text.focus'],
  ['Error', 'error'],
  ['Warning', 'warning'],
  ['Hint', 'hint'],
  ['Information', 'info'],
] as const;
export function helixChecks(
  colors: Record<string, Color>,
  fields: Field[],
  options?: HelixOptions,
): ContrastCheck[] {
  const values = Object.fromEntries(fields.map((field) => [field.key, field]));
  const runtime = (key: string, depth = 0): boolean => {
    const field = values[key];
    if (!field || depth > LIMITS.depth) return true;
    return field.derived
      ? runtime(field.derived.key, depth + 1)
      : !!field.nativeLiteral || field.color.a === 0;
  };
  return HELIX_CHECK_SCOPES.map(([label, scope], i) => {
    const { foreground, background } = helixStyleKeys(options, scope);
    const backing = colors[HELIX_BACKGROUND];
    const ratio =
      runtime(foreground) || runtime(background)
        ? null
        : contrast(colors[foreground], colors[background], backing);
    return {
      id: `helix-${i}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
