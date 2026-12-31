import { composite, contrast, mix, parseQtColor, rgba, toHex } from './color';
import { indexedColor } from './terminal-profile';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type Color,
  type ContrastCheck,
  type Field,
  type NativeTheme,
  type Value,
} from './types';

export const CLAUDE_BASES = [
  'dark',
  'light',
  'dark-daltonized',
  'light-daltonized',
  'dark-ansi',
  'light-ansi',
] as const;
// Public override tokens from Claude Code's terminal configuration reference.
// Unspecified values remain in the native base preset, rather than being baked
// into the export from a guessed copy of that preset.
export const CLAUDE_ROLES: Record<string, string> = {
  claude: 'normal.blue',
  text: 'primary.foreground',
  inverseText: 'primary.background',
  inactive: 'primary.dim_foreground',
  subtle: 'primary.dim_foreground',
  suggestion: 'normal.blue',
  permission: 'normal.magenta',
  remember: 'normal.cyan',
  success: 'normal.green',
  error: 'normal.red',
  warning: 'normal.yellow',
  merged: 'normal.magenta',
  promptBorder: 'primary.dim_foreground',
  planMode: 'normal.cyan',
  autoAccept: 'normal.green',
  bashBorder: 'normal.magenta',
  ide: 'normal.blue',
  fastMode: 'normal.yellow',
  effortUltra: 'normal.magenta',
  diffAdded: 'normal.green',
  diffRemoved: 'normal.red',
  diffAddedDimmed: 'normal.green',
  diffRemovedDimmed: 'normal.red',
  diffAddedWord: 'normal.green',
  diffRemovedWord: 'normal.red',
  userMessageBackground: 'primary.background',
  userMessageBackgroundHover: 'primary.background',
  bashMessageBackgroundColor: 'primary.background',
  memoryBackgroundColor: 'primary.background',
  selectionBg: 'selection.background',
  rate_limit_fill: 'normal.blue',
  rate_limit_empty: 'primary.dim_foreground',
  briefLabelYou: 'primary.foreground',
  briefLabelClaude: 'normal.blue',
};
for (const token of ['claude', 'warning', 'permission', 'promptBorder', 'inactive', 'fastMode'])
  CLAUDE_ROLES[token + 'Shimmer'] = CLAUDE_ROLES[token];
for (const [color, role] of Object.entries({
  red: 'red',
  blue: 'blue',
  green: 'green',
  yellow: 'yellow',
  purple: 'magenta',
  orange: 'yellow',
  pink: 'magenta',
  cyan: 'cyan',
}))
  CLAUDE_ROLES[color + '_FOR_SUBAGENTS_ONLY'] = `normal.${role}`;
for (const [color, role] of Object.entries({
  red: 'red',
  orange: 'yellow',
  yellow: 'yellow',
  green: 'green',
  blue: 'blue',
  indigo: 'blue',
  violet: 'magenta',
})) {
  CLAUDE_ROLES['rainbow_' + color] = `normal.${role}`;
  CLAUDE_ROLES['rainbow_' + color + '_shimmer'] = `bright.${role}`;
}
export const claudeKey = (token: string) => `overrides.${token}`;
export function claudeLabel(key: string): string {
  const token = key.replace(/^overrides\./, '');
  const labels: Record<string, string> = {
    claude: 'Assistant accent',
    text: 'Message text',
    inverseText: 'Badge text',
    inactive: 'Secondary text',
    subtle: 'Faint borders and text',
    suggestion: 'Suggestions',
    permission: 'Dialog border',
    remember: 'Memory accent',
    promptBorder: 'Input border',
    autoAccept: 'Accept edits mode',
    bashBorder: 'Shell input border',
    ide: 'IDE connection',
    effortUltra: 'Ultra mode',
    selectionBg: 'Selected text background',
    userMessageBackground: 'Your message background',
    userMessageBackgroundHover: 'Hovered message background',
    bashMessageBackgroundColor: 'Shell message background',
    memoryBackgroundColor: 'Memory message background',
    diffAdded: 'Added line background',
    diffRemoved: 'Removed line background',
    diffAddedDimmed: 'Rejected addition background',
    diffRemovedDimmed: 'Rejected removal background',
    diffAddedWord: 'Added word background',
    diffRemovedWord: 'Removed word background',
    rate_limit_fill: 'Usage meter fill',
    rate_limit_empty: 'Usage meter track',
    briefLabelYou: 'Your speaker label',
    briefLabelClaude: 'Assistant speaker label',
  };
  return (
    labels[token] ??
    token
      .replace(/_FOR_SUBAGENTS_ONLY$/, ' subagent')
      .replaceAll('_', ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/^./, (c) => c.toUpperCase())
  );
}
const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
export function claudeColor(input: string): Pick<Value, 'color' | 'nativeLiteral'> {
  const text = input.trim();
  if (/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(text)) {
    const hex =
      text.length === 4 ? '#' + [...text.slice(1)].map((c) => c.repeat(2)).join('') : text;
    return { color: parseQtColor(hex) };
  }
  const rgb = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.exec(text);
  if (rgb && rgb.slice(1).every((v) => Number(v) <= 255))
    return { color: rgba(Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255) };
  const indexed = /^ansi256\((\d{1,3})\)$/.exec(text);
  if (indexed && Number(indexed[1]) <= 255)
    return {
      color: indexedColor(Number(indexed[1])),
      nativeLiteral: `ansi256(${Number(indexed[1])})`,
    };
  const name = /^ansi:([a-z]+)(Bright)?$/.exec(text);
  if (name && ansiNames.includes(name[1])) {
    return {
      color: indexedColor(ansiNames.indexOf(name[1]) + (name[2] ? 8 : 0)),
      nativeLiteral: text,
    };
  }
  return fail('CLAUDE_CODE_COLOR', 'Use #RGB, #RRGGBB, rgb(r,g,b), ansi256(0–255), or ansi:color.');
}
export const claudeColorText = (value: Pick<Value, 'color' | 'nativeLiteral'>) =>
  value.nativeLiteral ?? toHex({ ...value.color, a: 1 });

export function claudeTerminal(source: NativeTheme): Record<string, Value> {
  const colors: Record<string, Value> = {};
  for (const [role, token] of Object.entries({
    'primary.foreground': 'text',
    'primary.background': 'userMessageBackground',
    'primary.dim_foreground': 'inactive',
    'normal.blue': 'claude',
    'normal.red': 'error',
    'normal.green': 'success',
    'normal.yellow': 'warning',
    'normal.magenta': 'permission',
    'normal.cyan': 'planMode',
    'selection.background': 'selectionBg',
    'cursor.cursor': 'claude',
  })) {
    const value = source.colors[claudeKey(token)];
    if (value) colors[role] = { ...value, nativeLiteral: undefined };
  }
  return colors;
}
export function claudeTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  if (source.format === 'claude-code') return source;
  const colors: Record<string, Value> = {};
  const background = composite(
    terminal['primary.background'].color,
    source.variant === 'light' ? rgba(1, 1, 1) : rgba(0, 0, 0),
  );
  for (const [token, role] of Object.entries(CLAUDE_ROLES)) {
    const value = terminal[role];
    let color = composite(value.color, background);
    if (token.startsWith('diff'))
      color = mix(
        background,
        color,
        token.endsWith('Word') ? 0.38 : token.endsWith('Dimmed') ? 0.08 : 0.18,
      );
    else if (token.endsWith('Shimmer'))
      color = mix(color, terminal['primary.foreground'].color, 0.25);
    else if (token === 'userMessageBackgroundHover')
      color = mix(background, terminal['primary.foreground'].color, 0.08);
    colors[claudeKey(token)] = {
      color,
      origin: value.origin,
      sourcePaths: value.sourcePaths,
      rule: `claude-code.from.${role}${token.startsWith('diff') ? '.tint' : ''}`,
    };
  }
  return {
    format: 'claude-code',
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    claudeCodeOptions: { base: source.variant },
    diagnostics: [],
    extras: [],
  };
}
export function claudeChecks(colors: Record<string, Color>, fields: Field[]): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  for (const token of [
    'userMessageBackground',
    'userMessageBackgroundHover',
    'bashMessageBackgroundColor',
    'memoryBackgroundColor',
    'diffAdded',
    'diffRemoved',
    'diffAddedWord',
    'diffRemovedWord',
  ]) {
    const foreground = claudeKey('text'),
      background = claudeKey(token);
    if (!colors[foreground] || !colors[background]) continue;
    const terminalDependent = [foreground, background].some((key) =>
      fields.find((f) => f.key === key)?.nativeLiteral?.startsWith('ansi'),
    );
    const ratio = terminalDependent
      ? null
      : contrast(colors[foreground], colors[background], colors[background]);
    checks.push({
      id: `claude-code-${token}`,
      label: `Message text on ${claudeLabel(background).toLowerCase()}`,
      foreground,
      background,
      backing: colors[background],
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    });
  }
  return checks;
}
