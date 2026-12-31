import { ANSI_NAMES } from './alacritty-profile';
import { composite, parseQtColor, quantize, rgba } from './color';
import { fail, LIMITS, type Color, type Field, type Format, type Value } from './types';

export type TerminalFormat = 'ghostty' | 'kitty' | 'wezterm';
export const isTerminal = (format: Format): format is TerminalFormat =>
  format === 'ghostty' || format === 'kitty' || format === 'wezterm';
export const isNewPalette = (format: Format) => isTerminal(format) || format === 'starship';
export const ansiKey = (index: number) =>
  `${index < 8 ? 'normal' : 'bright'}.${ANSI_NAMES[index % 8]}`;
export function nativeAnsiKey(format: TerminalFormat, index: number): string {
  return format === 'ghostty'
    ? `palette.${index}`
    : format === 'kitty'
      ? `color${index}`
      : index < 16
        ? `${index < 8 ? 'ansi' : 'brights'}.${index % 8}`
        : `indexed.${index}`;
}
export function terminalIndex(format: TerminalFormat, key: string): number | undefined {
  const match = (
    format === 'ghostty'
      ? /^palette\.(\d+)$/
      : format === 'kitty'
        ? /^color(\d+)$/
        : /^(ansi|brights|indexed)\.(\d+)$/
  ).exec(key);
  if (!match) return undefined;
  const index =
    format === 'wezterm' ? Number(match[2]) + (match[1] === 'brights' ? 8 : 0) : Number(match[1]);
  return index >= 0 && index <= 255 ? index : undefined;
}
// Native key -> terminal role. GUI-only details use the closest shared surface.
export const TERMINAL_MAP: Record<TerminalFormat, Record<string, string>> = {
  ghostty: {
    foreground: 'primary.foreground',
    background: 'primary.background',
    'cursor-color': 'cursor.cursor',
    'cursor-text': 'cursor.text',
    'selection-foreground': 'selection.text',
    'selection-background': 'selection.background',
    'split-divider-color': 'primary.dim_foreground',
    'unfocused-split-fill': 'primary.background',
  },
  kitty: {
    foreground: 'primary.foreground',
    background: 'primary.background',
    cursor: 'cursor.cursor',
    cursor_text_color: 'cursor.text',
    selection_foreground: 'selection.text',
    selection_background: 'selection.background',
    url_color: 'normal.blue',
    active_border_color: 'normal.blue',
    inactive_border_color: 'primary.dim_foreground',
    bell_border_color: 'normal.red',
    active_tab_foreground: 'selection.text',
    active_tab_background: 'selection.background',
    inactive_tab_foreground: 'primary.foreground',
    inactive_tab_background: 'primary.background',
    tab_bar_background: 'primary.background',
    tab_bar_margin_color: 'primary.background',
    mark1_foreground: 'hints.start.foreground',
    mark1_background: 'hints.start.background',
    mark2_foreground: 'search.matches.foreground',
    mark2_background: 'search.matches.background',
    mark3_foreground: 'search.focused_match.foreground',
    mark3_background: 'search.focused_match.background',
  },
  wezterm: {
    foreground: 'primary.foreground',
    background: 'primary.background',
    cursor_bg: 'cursor.cursor',
    cursor_fg: 'cursor.text',
    cursor_border: 'cursor.cursor',
    selection_fg: 'selection.text',
    selection_bg: 'selection.background',
    scrollbar_thumb: 'primary.dim_foreground',
    split: 'primary.dim_foreground',
    visual_bell: 'primary.foreground',
    compose_cursor: 'normal.yellow',
    'tab_bar.background': 'primary.background',
    'tab_bar.inactive_tab_edge': 'primary.dim_foreground',
    'tab_bar.inactive_tab_edge_hover': 'normal.blue',
    ...Object.fromEntries(
      ['active_tab', 'inactive_tab', 'inactive_tab_hover', 'new_tab', 'new_tab_hover'].flatMap(
        (tab) => [
          [
            `tab_bar.${tab}.fg_color`,
            tab === 'active_tab' ? 'selection.text' : 'primary.foreground',
          ],
          [
            `tab_bar.${tab}.bg_color`,
            tab === 'active_tab' ? 'selection.background' : 'primary.background',
          ],
        ],
      ),
    ),
  },
};
for (const format of ['ghostty', 'kitty', 'wezterm'] as const)
  for (let i = 0; i < 16; i++) TERMINAL_MAP[format][nativeAnsiKey(format, i)] = ansiKey(i);

export const XTERM_ANSI = [
  '000000',
  '800000',
  '008000',
  '808000',
  '000080',
  '800080',
  '008080',
  'c0c0c0',
  '808080',
  'ff0000',
  '00ff00',
  'ffff00',
  '0000ff',
  'ff00ff',
  '00ffff',
  'ffffff',
];
export function indexedColor(index: number): Color {
  if (index < 16) return parseQtColor('#' + XTERM_ANSI[index]);
  if (index >= 232) {
    const c = (8 + (index - 232) * 10) / 255;
    return rgba(c, c, c);
  }
  const ramp = [0, 95, 135, 175, 215, 255],
    n = index - 16;
  return rgba(ramp[Math.floor(n / 36)] / 255, ramp[Math.floor(n / 6) % 6] / 255, ramp[n % 6] / 255);
}
export const GHOSTTY_DEFAULTS: Record<string, string> = {
  background: '#282c34',
  foreground: '#ffffff',
  ...Object.fromEntries(
    [
      '1d1f21',
      'cc6666',
      'b5bd68',
      'f0c674',
      '81a2be',
      'b294bb',
      '8abeb7',
      'c5c8c6',
      '666666',
      'd54e53',
      'b9ca4a',
      'e7c547',
      '7aa6da',
      'c397d8',
      '70c0b1',
      'eaeaea',
    ].map((hex, i) => [`palette.${i}`, '#' + hex]),
  ),
};
export const KITTY_DEFAULTS: Record<string, string> = {
  foreground: '#dddddd',
  background: '#000000',
  cursor: '#cccccc',
  cursor_text_color: '#111111',
  selection_foreground: '#000000',
  selection_background: '#fffacd',
  url_color: '#0087bd',
  active_border_color: '#00ff00',
  inactive_border_color: '#cccccc',
  bell_border_color: '#ff5a00',
  active_tab_foreground: '#000000',
  active_tab_background: '#eeeeee',
  inactive_tab_foreground: '#444444',
  inactive_tab_background: '#999999',
  mark1_foreground: '#000000',
  mark1_background: '#98d3cb',
  mark2_foreground: '#000000',
  mark2_background: '#f2dcd3',
  mark3_foreground: '#000000',
  mark3_background: '#f274bc',
  ...Object.fromEntries(
    [
      '000000',
      'cc0403',
      '19cb00',
      'cecb00',
      '0d73cc',
      'cb1ed1',
      '0dcdcd',
      'dddddd',
      '767676',
      'f2201f',
      '23fd00',
      'fffd00',
      '1a8fff',
      'fd28ff',
      '14ffff',
      'ffffff',
    ].map((hex, i) => [`color${i}`, '#' + hex]),
  ),
};
export const WEZTERM_DEFAULTS: Record<string, string> = {
  foreground: '#b2b2b2',
  background: '#000000',
  cursor_bg: '#52ad70',
  cursor_fg: '#000000',
  cursor_border: '#52ad70',
  selection_bg: '#80669980',
  scrollbar_thumb: '#222222',
  split: '#444444',
  compose_cursor: '#ffb52a',
  'tab_bar.background': '#333333',
  'tab_bar.inactive_tab_edge': '#575757',
  'tab_bar.inactive_tab_edge_hover': '#363636',
  ...Object.fromEntries(
    [
      '000000',
      'cc5555',
      '55cc55',
      'cdcd55',
      '5455cb',
      'cc55cc',
      '7acaca',
      'cccccc',
      '555555',
      'ff5555',
      '55ff55',
      'ffff55',
      '5555ff',
      'ff55ff',
      '55ffff',
      'ffffff',
    ].map((hex, i) => [nativeAnsiKey('wezterm', i), '#' + hex]),
  ),
  ...Object.fromEntries(
    ['active_tab', 'inactive_tab', 'inactive_tab_hover', 'new_tab', 'new_tab_hover'].flatMap(
      (tab) => [
        [
          `tab_bar.${tab}.fg_color`,
          tab === 'active_tab' ? '#c0c0c0' : tab.endsWith('hover') ? '#909090' : '#808080',
        ],
        [
          `tab_bar.${tab}.bg_color`,
          tab === 'active_tab' ? '#000000' : tab.endsWith('hover') ? '#1f1f1f' : '#333333',
        ],
      ],
    ),
  ),
};

export const terminalValue = (color: Color, rule: string, sourcePaths: string[] = []): Value => ({
  color,
  rule,
  sourcePaths,
  origin: sourcePaths.length ? 'explicit' : 'inherited',
});
export function fixedTerminal(value: Value, background?: Color): Value {
  return {
    ...value,
    color: quantize(
      background && value.color.a < 1 ? composite(value.color, background) : value.color,
    ),
    cellReference: undefined,
    nativeLiteral: undefined,
    derived: undefined,
    gtkExpression: undefined,
  };
}

/** Native references and palette aliases must follow both permanent edits and repair previews. */
export function resolveTerminal(values: Record<string, Value>): void {
  if (values.cursor && values.cursor_text_color) {
    if (
      values.cursor.nativeLiteral === 'none' &&
      values.cursor_text_color.cellReference !== 'CellBackground'
    ) {
      values.cursor.cellReference = undefined;
      values.cursor.nativeLiteral = undefined;
      values.cursor.derived = { key: 'foreground', kind: 'copy' };
    }
    if (values.selection_foreground?.nativeLiteral === 'none')
      values.selection_foreground.cellReference =
        values.selection_background?.nativeLiteral === 'none' ? 'CellBackground' : 'CellForeground';
  }
  const visited = new Set<string>(),
    active = new Set<string>();
  function visit(key: string, depth = 0): Color {
    const value = Object.hasOwn(values, key) ? values[key] : undefined;
    if (!value) fail('COLOR_REFERENCE', `Missing color ${key}.`);
    if (visited.has(key)) return value.color;
    if (depth > LIMITS.depth || active.has(key))
      fail('COLOR_REFERENCE', 'Color references contain a cycle or exceed 32 levels.');
    active.add(key);
    const ref =
      value.derived?.key ??
      (value.cellReference === 'CellForeground'
        ? 'foreground'
        : value.cellReference === 'CellBackground'
          ? 'background'
          : undefined);
    if (ref) value.color = { ...visit(ref, depth + 1), a: 1 };
    active.delete(key);
    visited.add(key);
    return value.color;
  }
  for (const key of Object.keys(values)) visit(key);
}
export function terminalPalette(
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
): Record<string, Color> {
  const values = Object.fromEntries(
    fields.map((field) => [
      field.key,
      {
        ...field,
        nativeLiteral: original
          ? field.originalNativeLiteral
          : Object.hasOwn(changes, field.key)
            ? undefined
            : field.nativeLiteral,
        color: original ? field.original : (changes[field.key] ?? field.color),
        derived: original
          ? field.originalDerived
          : Object.hasOwn(changes, field.key)
            ? undefined
            : field.derived,
        cellReference: original
          ? field.originalCellReference
          : Object.hasOwn(changes, field.key)
            ? undefined
            : field.cellReference,
      },
    ]),
  );
  if (!original && values.selection_fg && changes.selection_fg?.a === 0) {
    values.selection_fg.cellReference = 'CellForeground';
    values.selection_fg.nativeLiteral = 'none';
  }
  resolveTerminal(values);
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.color]));
}
export function terminalChecks(format: TerminalFormat): string[][] {
  const map = TERMINAL_MAP[format];
  const find = (role: string) => Object.keys(map).find((key) => map[key] === role)!;
  return [
    ['Terminal text', 'foreground', 'background'],
    ['Cursor text', find('cursor.text'), find('cursor.cursor')],
    ['Selected text', find('selection.text'), find('selection.background')],
    ...(format === 'kitty'
      ? [
          ['Active tab', 'active_tab_foreground', 'active_tab_background'],
          ['Inactive tab', 'inactive_tab_foreground', 'inactive_tab_background'],
          ['URL', 'url_color', 'background'],
          ...[1, 2, 3].map((i) => [`Mark ${i}`, `mark${i}_foreground`, `mark${i}_background`]),
        ]
      : format === 'wezterm'
        ? ['active_tab', 'inactive_tab', 'inactive_tab_hover', 'new_tab', 'new_tab_hover'].map(
            (tab) => [
              tab.replaceAll('_', ' '),
              `tab_bar.${tab}.fg_color`,
              `tab_bar.${tab}.bg_color`,
            ],
          )
        : []),
  ];
}
