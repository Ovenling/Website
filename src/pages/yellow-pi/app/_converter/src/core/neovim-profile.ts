import { ANSI_NAMES } from './alacritty-profile';
import { contrast, composite } from './color';
import {
  TEXT_CONTRAST_TARGET,
  type NativeTheme,
  type Value,
  type Color,
  type ContrastCheck,
} from './types';
export const NVIM_GROUPS: Record<string, [string, string]> = {
  Normal: ['primary.foreground', 'primary.background'],
  NormalNC: ['primary.dim_foreground', 'primary.background'],
  NormalFloat: ['primary.foreground', 'primary.background'],
  FloatBorder: ['normal.blue', 'primary.background'],
  FloatTitle: ['normal.blue', 'primary.background'],
  Cursor: ['primary.background', 'cursor.cursor'],
  CursorLine: ['primary.foreground', 'primary.background'],
  CursorColumn: ['primary.foreground', 'primary.background'],
  ColorColumn: ['primary.foreground', 'primary.background'],
  LineNr: ['primary.dim_foreground', 'primary.background'],
  CursorLineNr: ['normal.yellow', 'primary.background'],
  SignColumn: ['primary.foreground', 'primary.background'],
  EndOfBuffer: ['primary.dim_foreground', 'primary.background'],
  WinSeparator: ['primary.dim_foreground', 'primary.background'],
  StatusLine: ['selection.text', 'selection.background'],
  StatusLineNC: ['primary.dim_foreground', 'primary.background'],
  TabLine: ['primary.dim_foreground', 'primary.background'],
  TabLineFill: ['primary.foreground', 'primary.background'],
  TabLineSel: ['selection.text', 'selection.background'],
  Pmenu: ['primary.foreground', 'primary.background'],
  PmenuSel: ['selection.text', 'selection.background'],
  PmenuSbar: ['primary.foreground', 'primary.background'],
  PmenuThumb: ['primary.foreground', 'normal.blue'],
  Visual: ['selection.text', 'selection.background'],
  Search: ['primary.background', 'normal.yellow'],
  IncSearch: ['primary.background', 'normal.yellow'],
  CurSearch: ['primary.background', 'normal.yellow'],
  MatchParen: ['normal.yellow', 'primary.background'],
  ErrorMsg: ['normal.red', 'primary.background'],
  WarningMsg: ['normal.yellow', 'primary.background'],
  MoreMsg: ['normal.green', 'primary.background'],
  Question: ['normal.green', 'primary.background'],
  Comment: ['primary.dim_foreground', 'primary.background'],
  Constant: ['normal.yellow', 'primary.background'],
  String: ['normal.green', 'primary.background'],
  Character: ['normal.green', 'primary.background'],
  Number: ['normal.yellow', 'primary.background'],
  Boolean: ['normal.yellow', 'primary.background'],
  Float: ['normal.yellow', 'primary.background'],
  Identifier: ['primary.foreground', 'primary.background'],
  Function: ['normal.blue', 'primary.background'],
  Statement: ['normal.magenta', 'primary.background'],
  Conditional: ['normal.magenta', 'primary.background'],
  Repeat: ['normal.magenta', 'primary.background'],
  Label: ['normal.magenta', 'primary.background'],
  Operator: ['normal.magenta', 'primary.background'],
  Keyword: ['normal.magenta', 'primary.background'],
  Exception: ['normal.red', 'primary.background'],
  PreProc: ['normal.magenta', 'primary.background'],
  Include: ['normal.magenta', 'primary.background'],
  Define: ['normal.magenta', 'primary.background'],
  Macro: ['normal.magenta', 'primary.background'],
  PreCondit: ['normal.magenta', 'primary.background'],
  Type: ['normal.cyan', 'primary.background'],
  StorageClass: ['normal.cyan', 'primary.background'],
  Structure: ['normal.cyan', 'primary.background'],
  Typedef: ['normal.cyan', 'primary.background'],
  Special: ['normal.cyan', 'primary.background'],
  SpecialChar: ['normal.cyan', 'primary.background'],
  Tag: ['normal.blue', 'primary.background'],
  Delimiter: ['primary.foreground', 'primary.background'],
  SpecialComment: ['primary.dim_foreground', 'primary.background'],
  Debug: ['normal.red', 'primary.background'],
  Underlined: ['normal.blue', 'primary.background'],
  Ignore: ['primary.dim_foreground', 'primary.background'],
  Error: ['normal.red', 'primary.background'],
  Todo: ['normal.yellow', 'primary.background'],
  DiffAdd: ['normal.green', 'primary.background'],
  DiffChange: ['normal.yellow', 'primary.background'],
  DiffDelete: ['normal.red', 'primary.background'],
  DiffText: ['normal.blue', 'primary.background'],
  DiagnosticError: ['normal.red', 'primary.background'],
  DiagnosticWarn: ['normal.yellow', 'primary.background'],
  DiagnosticInfo: ['normal.blue', 'primary.background'],
  DiagnosticHint: ['normal.cyan', 'primary.background'],
  DiagnosticOk: ['normal.green', 'primary.background'],
  SpellBad: ['normal.red', 'primary.background'],
  SpellCap: ['normal.blue', 'primary.background'],
  SpellRare: ['normal.magenta', 'primary.background'],
  SpellLocal: ['normal.cyan', 'primary.background'],
};
for (const [name, target] of Object.entries({
  '@comment': 'Comment',
  '@string': 'String',
  '@number': 'Number',
  '@boolean': 'Boolean',
  '@function': 'Function',
  '@function.call': 'Function',
  '@keyword': 'Keyword',
  '@type': 'Type',
  '@variable': 'Identifier',
  '@constant': 'Constant',
  '@operator': 'Operator',
  '@punctuation.delimiter': 'Delimiter',
  '@lsp.type.function': 'Function',
  '@lsp.type.variable': 'Identifier',
  '@lsp.type.type': 'Type',
}))
  NVIM_GROUPS[name] = NVIM_GROUPS[target];
export const NVIM_KEYS = [
  ...Object.keys(NVIM_GROUPS).flatMap((k) => [k + '.fg', k + '.bg']),
  ...Array.from({ length: 16 }, (_, i) => 'terminal_color_' + i),
];
export function neovimTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  if (source.format === 'neovim') return source;
  const colors: Record<string, Value> = {};
  const backing = { ...terminal['primary.background'].color, a: 1 };
  for (const [group, roles] of Object.entries(NVIM_GROUPS))
    for (const [i, property] of ['fg', 'bg'].entries()) {
      const value = terminal[roles[i]];
      colors[group + '.' + property] = {
        color: composite(value.color, backing),
        origin: value.origin,
        sourcePaths: value.sourcePaths,
        rule: 'neovim.semantic.' + roles[i],
      };
    }
  for (let i = 0; i < 16; i++) {
    const value = terminal[(i < 8 ? 'normal.' : 'bright.') + ANSI_NAMES[i % 8]];
    colors['terminal_color_' + i] = {
      color: composite(value.color, backing),
      origin: value.origin,
      sourcePaths: value.sourcePaths,
      rule: 'neovim.ansi',
    };
  }
  return {
    format: 'neovim',
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    diagnostics: Object.values(terminal).some((v) => v.color.a < 1)
      ? [
          {
            code: 'NEOVIM_OPACITY',
            severity: 'warning',
            message:
              'Neovim RGB highlights cannot store alpha. Translucent source colors are composited over the source background; terminal backdrop transparency is not exported.',
          },
        ]
      : [],
    extras: [],
    neovimOptions: { groups: { Comment: { italic: true }, Underlined: { underline: true } } },
  };
}
export function neovimTerminal(source: NativeTheme): Record<string, Value> {
  const result: Record<string, Value> = {};
  const put = (role: string, key: string) => {
    const value = source.colors[key];
    if (!value) return;
    if (value.nativeLiteral === 'NONE') {
      const normal =
        source.colors[key.endsWith('.fg') || key.endsWith('.sp') ? 'Normal.fg' : 'Normal.bg'];
      // NONE inherits Normal; an unknown terminal default stays unmapped so the
      // bridge supplies a documented palette fallback, never transparent black.
      if (normal && normal.nativeLiteral !== 'NONE') result[role] = normal;
    } else result[role] = value;
  };
  for (const [group, roles] of Object.entries(NVIM_GROUPS))
    for (const [i, property] of ['fg', 'bg'].entries())
      if (!result[roles[i]]) put(roles[i], group + '.' + property);
  for (let i = 0; i < 16; i++)
    put((i < 8 ? 'normal.' : 'bright.') + ANSI_NAMES[i % 8], 'terminal_color_' + i);
  put('primary.foreground', 'Normal.fg');
  put('primary.background', 'Normal.bg');
  put('primary.dim_foreground', 'Comment.fg');
  put('selection.background', 'Visual.bg');
  put('selection.text', 'Visual.fg');
  put('cursor.cursor', 'Cursor.bg');
  return result;
}
export function neovimChecks(colors: Record<string, Color>): ContrastCheck[] {
  return ['Normal', 'NormalFloat', 'StatusLine', 'Pmenu', 'PmenuSel', 'Visual']
    .filter((g) => colors[g + '.fg'] && colors[g + '.bg'])
    .map((group) => {
      const foreground = group + '.fg',
        background = group + '.bg',
        backing = colors['Normal.bg'],
        ratio = contrast(
          colors[foreground].a === 0 ? colors['Normal.fg'] : colors[foreground],
          colors[background],
          backing,
        );
      return {
        id: group,
        label: group,
        foreground,
        background,
        backing,
        ratio,
        passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      };
    });
}
