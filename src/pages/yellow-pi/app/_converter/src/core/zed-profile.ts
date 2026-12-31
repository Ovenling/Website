import { editorColor, editorColorText } from './editor-profile';
import { ANSI_NAMES } from './alacritty-profile';
import { contrast } from './color';
import {
  TEXT_CONTRAST_TARGET,
  type NativeTheme,
  type Value,
  type Color,
  type ContrastCheck,
} from './types';
import keys from './zed-color-keys.json' with { type: 'json' };

export const ZED_COLOR_KEYS = keys;
export const ZED_SYNTAX = [
  'attribute',
  'boolean',
  'comment',
  'constant',
  'constructor',
  'embedded',
  'emphasis',
  'emphasis.strong',
  'enum',
  'function',
  'hint',
  'keyword',
  'label',
  'link_text',
  'link_uri',
  'number',
  'operator',
  'predictive',
  'preproc',
  'primary',
  'property',
  'punctuation',
  'punctuation.bracket',
  'punctuation.delimiter',
  'punctuation.list_marker',
  'punctuation.special',
  'string',
  'string.escape',
  'string.regex',
  'string.special',
  'string.special.symbol',
  'tag',
  'text.literal',
  'title',
  'type',
  'variable',
  'variable.special',
  'variant',
];
export const zedRole = (key: string): string => {
  const syntax = key.startsWith('syntax.')
    ? key.slice(7).replace(/\.(color|background_color)$/, '')
    : '';
  if (syntax)
    return key.endsWith('.background_color')
      ? 'primary.background'
      : /comment|hint|predictive/.test(syntax)
        ? 'primary.dim_foreground'
        : /keyword|operator|preproc/.test(syntax)
          ? 'normal.magenta'
          : /string/.test(syntax)
            ? 'normal.green'
            : /number|boolean|constant/.test(syntax)
              ? 'normal.yellow'
              : /function|constructor|title/.test(syntax)
                ? 'normal.blue'
                : /type|enum|attribute/.test(syntax)
                  ? 'normal.cyan'
                  : 'primary.foreground';
  if (key.startsWith('terminal.ansi.')) {
    const name = key.slice(14);
    return name.startsWith('bright_')
      ? 'bright.' + name.slice(7)
      : name.startsWith('dim_')
        ? 'dim.' + name.slice(4)
        : 'normal.' + name;
  }
  if (key === 'terminal.bright_foreground') return 'primary.bright_foreground';
  if (key === 'terminal.dim_foreground') return 'primary.dim_foreground';
  if (key.includes('selection') || key === 'element.selected' || key.includes('match_background'))
    return 'selection.background';
  if (key.includes('cursor')) return 'cursor.cursor';
  if (key.endsWith('background') || key === 'background' || /^(ghost_)?element\./.test(key))
    return 'primary.background';
  if (/error|deleted|conflict/.test(key)) return 'normal.red';
  if (/warning|modified/.test(key)) return 'normal.yellow';
  if (/success|created/.test(key)) return 'normal.green';
  if (/info|renamed|accent|focused|selected/.test(key)) return 'normal.blue';
  if (
    /muted|disabled|placeholder|line_number|invisible|guide|border|predictive|unreachable/.test(key)
  )
    return 'primary.dim_foreground';
  return 'primary.foreground';
};
export const ZED_GENERATED_KEYS = [
  ...keys,
  ...ZED_SYNTAX.map((s) => 'syntax.' + s + '.color'),
  'players.0.cursor',
  'players.0.background',
  'players.0.selection',
  'accents.0',
];
export function zedTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  if (source.format === 'zed') return source;
  const colors: Record<string, Value> = {};
  for (const key of ZED_GENERATED_KEYS) {
    const role =
      key === 'players.0.background' || key === 'accents.0' ? 'normal.blue' : zedRole(key);
    const value = terminal[role] ?? terminal['primary.foreground'];
    colors[key] = {
      color: value.color,
      origin: value.origin,
      sourcePaths: value.sourcePaths,
      rule: 'zed.semantic.' + role,
    };
  }
  const paths = Object.fromEntries(ZED_GENERATED_KEYS.map((key) => [key, zedPath(key)]));
  return {
    format: 'zed',
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    extras: [],
    diagnostics: [],
    zedOptions: {
      familyName: source.name,
      author: 'Yellow Pi',
      selected: 0,
      themes: [{ name: source.name, appearance: source.variant, style: {} }],
      paths,
    },
  };
}
export function zedPath(key: string): (string | number)[] {
  if (key.startsWith('syntax.')) {
    const end = key.lastIndexOf('.');
    return ['syntax', key.slice(7, end), key.slice(end + 1)];
  }
  if (key.startsWith('players.')) {
    const [, i, property] = key.split('.');
    return ['players', +i, property];
  }
  if (key.startsWith('accents.')) return ['accents', +key.slice(8)];
  return [key];
}
export function zedTerminal(source: NativeTheme): Record<string, Value> {
  const result: Record<string, Value> = {};
  for (const key of [...ZED_COLOR_KEYS, ...ZED_SYNTAX.map((s) => 'syntax.' + s + '.color')])
    if (source.colors[key]) result[zedRole(key)] = source.colors[key];
  const put = (role: string, key: string) => {
    if (source.colors[key]) result[role] = source.colors[key];
  };
  put('primary.background', 'editor.background');
  put('primary.foreground', 'editor.foreground');
  put('primary.dim_foreground', 'text.muted');
  put('selection.background', 'players.0.selection');
  put('selection.text', 'editor.foreground');
  put('cursor.cursor', 'players.0.cursor');
  for (const name of ANSI_NAMES)
    for (const [prefix, native] of [
      ['normal', ''],
      ['bright', 'bright_'],
      ['dim', 'dim_'],
    ])
      put(prefix + '.' + name, 'terminal.ansi.' + native + name);
  return result;
}
export function zedFallback(key: string, light: boolean): Color {
  const role = zedRole(key);
  const native: Record<string, string> = {
    'primary.background': light ? '#FAFAFA' : '#282C34',
    'primary.foreground': light ? '#383A42' : '#ABB2BF',
    'primary.dim_foreground': light ? '#696C77' : '#7F848E',
    'selection.background': light ? '#D0DDF0' : '#3E4451',
    'cursor.cursor': light ? '#526FFF' : '#528BFF',
  };
  const ansi = [
    '#282C34',
    '#E06C75',
    '#98C379',
    '#E5C07B',
    '#61AFEF',
    '#C678DD',
    '#56B6C2',
    '#ABB2BF',
  ];
  if (role.startsWith('normal.') || role.startsWith('bright.') || role.startsWith('dim.'))
    return editorColor(
      ansi[ANSI_NAMES.indexOf(role.split('.')[1] as (typeof ANSI_NAMES)[number])] ??
        native['primary.foreground'],
    );
  return editorColor(native[role] ?? native['primary.foreground']);
}
export function zedChecks(colors: Record<string, Color>): ContrastCheck[] {
  return [
    ['Editor text', 'editor.foreground', 'editor.background'],
    ['UI text', 'text', 'background'],
    ['Panel text', 'text', 'panel.background'],
    ['Active tab', 'text', 'tab.active_background'],
    ['Terminal', 'terminal.foreground', 'terminal.background'],
  ].map(([label, foreground, background]) => {
    const ratio = contrast(colors[foreground], colors[background], colors.background);
    return {
      id: foreground + '/' + background,
      label,
      foreground,
      background,
      backing: colors.background,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
export { editorColor as zedColor, editorColorText as zedColorText };
