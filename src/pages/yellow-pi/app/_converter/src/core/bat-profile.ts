import { composite, contrast, luminance, mix, parseQtColor, rgba, toCss, toHex } from './color';
import { indexedColor } from './terminal-profile';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type BatOptions,
  type Color,
  type ContrastCheck,
  type Field,
  type NativeTheme,
  type Value,
} from './types';

export const BAT_GLOBALS = [
  'foreground',
  'background',
  'caret',
  'lineHighlight',
  'misspelling',
  'minimapBorder',
  'accent',
  'bracketContentsForeground',
  'bracketsForeground',
  'bracketsBackground',
  'tagsForeground',
  'highlight',
  'findHighlight',
  'findHighlightForeground',
  'gutter',
  'gutterForeground',
  'selection',
  'selectionForeground',
  'selectionBorder',
  'inactiveSelection',
  'inactiveSelectionForeground',
  'guide',
  'activeGuide',
  'stackGuide',
  'shadow',
] as const;
export const BAT_FOREGROUND = 'settings.foreground';
export const BAT_BACKGROUND = 'settings.background';
export const BAT_GUTTER = 'settings.gutterForeground';
export const BAT_HIGHLIGHT = 'settings.lineHighlight';

/** syntect's native #RGB shorthand uses nibble values, not CSS nibble expansion.
 * bat reserves alpha bytes 00 for ANSI indices and 01 for terminal defaults;
 * every other alpha byte displays as opaque RGB. Keep those native encodings. */
export function batColor(input: string): Pick<Value, 'color' | 'nativeLiteral'> {
  if (!/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(input))
    fail('BAT_COLOR', 'Use a bat color in #RGB, #RRGGBB or #RRGGBBAA format.');
  const hex = input.slice(1).toUpperCase();
  if (hex.length === 3)
    return {
      color: rgba(...(hex.split('').map((c) => parseInt(c, 16) / 255) as [number, number, number])),
    };
  const color = parseQtColor('#' + hex.slice(0, 6));
  if (hex.length === 6 || hex.endsWith('FF')) return { color };
  const alpha = parseInt(hex.slice(6), 16);
  return {
    color:
      alpha === 0
        ? indexedColor(parseInt(hex.slice(0, 2), 16))
        : alpha === 1
          ? rgba(0, 0, 0, 0)
          : color,
    nativeLiteral: '#' + hex,
  };
}
export const batColorText = (value: Pick<Value, 'color' | 'nativeLiteral'>) =>
  value.nativeLiteral ?? toHex({ ...value.color, a: 1 });

export interface BatSelector {
  path: string[];
  excludes: string[][];
}
export function batSelectors(scope: string): BatSelector[] {
  if (scope.length > 8192) fail('BAT_SCOPE', 'A bat scope selector is too long.');
  const path = (input: string) => {
    const parts = input.trim() ? input.trim().split(/\s+/) : [];
    if (parts.some((part) => part.split('.').length > 8))
      fail('BAT_SCOPE', 'A syntect scope can contain at most eight dotted atoms.');
    return parts;
  };
  return scope.split(/[,|]/).map((selector) => {
    const [first, ...rest] = selector.split(' -');
    return { path: path(first), excludes: rest.map(path) };
  });
}
const prefix = (scope: string, actual: string) =>
  actual === scope || actual.startsWith(scope + '.');
// syntect skips the entire rule when any font-style word is unsupported.
// Preserve such rules for re-export (common themes contain strikethrough).
export const batSupportsStyle = (style?: string) =>
  style === undefined ||
  style
    .split(/\s+/)
    .every((part) => !part || ['bold', 'italic', 'underline', 'normal', 'regular'].includes(part));
function pathScore(path: string[], stack: string[]): number | null {
  if (!path.length) return 1;
  let next = 0,
    score = 0;
  for (let i = 0; i < stack.length; i++) {
    if (prefix(path[next], stack[i])) {
      score += path[next].split('.').length * 8 ** i;
      if (++next === path.length) return score;
    }
  }
  return null;
}

/** Match syntect's single-scope cache before its compound selectors. Properties
 * resolve independently; the first equally specific rule wins. */
export function batStyle(options: BatOptions | undefined, stack: string[]) {
  let foreground = BAT_FOREGROUND,
    background = BAT_BACKGROUND,
    fontStyle = '';
  const scores = { foreground: -1, background: -1, fontStyle: -1 };
  const rules = (options?.rules ?? []).flatMap((rule, i) =>
    batSupportsStyle(rule.fontStyle)
      ? batSelectors(rule.scope).map((selector) => ({ rule, i, selector }))
      : [],
  );
  const apply = ({ rule, i }: (typeof rules)[number], score: number) => {
    if (rule.foreground && score > scores.foreground) {
      scores.foreground = score;
      foreground = `rules.${i}.foreground`;
    }
    if (rule.background && score > scores.background) {
      scores.background = score;
      background = `rules.${i}.background`;
    }
    if (rule.fontStyle !== undefined && score > scores.fontStyle) {
      scores.fontStyle = score;
      fontStyle = rule.fontStyle;
    }
  };
  const single = (entry: (typeof rules)[number]) =>
    entry.selector.path.length === 1 && !entry.selector.excludes.length;
  stack.forEach((scope, depth) => {
    for (const entry of rules.filter(single)) {
      const selected = entry.selector.path[0];
      if (prefix(selected, scope)) apply(entry, selected.split('.').length * 8 ** depth);
    }
  });
  for (const entry of rules.filter((entry) => !single(entry))) {
    if (entry.selector.excludes.some((path) => pathScore(path, stack) !== null)) continue;
    const score = pathScore(entry.selector.path, stack);
    if (score !== null) apply(entry, score);
  }
  return { foreground, background, fontStyle };
}

export function batLabel(key: string, options?: BatOptions): string {
  const spaced = (name: string) =>
    name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
  if (key.startsWith('settings.')) return spaced(key.slice(9));
  const [, index, property] = key.split('.');
  const rule = options?.rules[Number(index)];
  return `${rule?.name || rule?.scope || 'All scopes'} ${property}`;
}

export function batPalette(fields: Field[], changes: Record<string, Color> = {}, original = false) {
  return Object.fromEntries(
    fields.map((field) => [
      field.key,
      original ? field.original : (changes[field.key] ?? field.color),
    ]),
  );
}
export const batDisplay = (color: Color, fallback: string) =>
  color.a ? toCss({ ...color, a: 1 }) : fallback;
export function batChecks(
  colors: Record<string, Color>,
  fields: Field[],
  options?: BatOptions,
): ContrastCheck[] {
  if (!colors[BAT_HIGHLIGHT]) return [];
  return fields
    .filter(
      (field) =>
        field.key === BAT_FOREGROUND ||
        (/^rules\.\d+\.foreground$/.test(field.key) &&
          batSupportsStyle(options?.rules[Number(field.key.split('.')[1])]?.fontStyle)),
    )
    .map((field) => {
      const native = (key: string) => fields.find((f) => f.key === key)?.nativeLiteral;
      const runtime = (key: string) => /(?:00|01)$/.test(native(key) ?? '') || !colors[key].a;
      const ratio =
        runtime(field.key) || runtime(BAT_HIGHLIGHT)
          ? null
          : contrast(colors[field.key], colors[BAT_HIGHLIGHT], colors[BAT_HIGHLIGHT]);
      return {
        id: `bat-${field.key}`,
        label: `${batLabel(field.key, options)} on highlighted lines`,
        foreground: field.key,
        background: BAT_HIGHLIGHT,
        backing: colors[BAT_HIGHLIGHT],
        ratio,
        passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      };
    });
}

export const BAT_SAMPLE_SCOPES = {
  comment: ['source.rust', 'comment.line.double-slash.rust'],
  keyword: ['source.rust', 'meta.function.rust', 'keyword.control.rust'],
  storage: ['source.rust', 'meta.function.rust', 'storage.type.function.rust'],
  string: ['source.rust', 'meta.function.rust', 'string.quoted.double.rust'],
  function: ['source.rust', 'meta.function.rust', 'entity.name.function.rust'],
  type: ['source.rust', 'meta.function.rust', 'entity.name.type.rust'],
  variable: ['source.rust', 'meta.function.rust', 'variable.other.rust'],
  number: ['source.rust', 'meta.function.rust', 'constant.numeric.integer.decimal.rust'],
  constant: ['source.rust', 'meta.function.rust', 'constant.language.rust'],
  error: ['source.rust', 'invalid.illegal.rust'],
};
export function batTerminal(source: NativeTheme): Record<string, Value> {
  const colors: Record<string, Value> = {};
  const copy = (dest: string, key: string) => {
    const value = source.colors[key];
    if (!value?.color.a) return;
    colors[dest] = { ...value, nativeLiteral: undefined };
  };
  for (const [dest, key] of Object.entries({
    'primary.foreground': BAT_FOREGROUND,
    'primary.background': BAT_BACKGROUND,
    'primary.dim_foreground': BAT_GUTTER,
    'selection.background': 'settings.selection',
    'selection.text': 'settings.selectionForeground',
    'cursor.cursor': 'settings.caret',
  }))
    copy(dest, key);
  for (const [role, sample] of [
    ['primary.dim_foreground', 'comment'],
    ['normal.red', 'error'],
    ['normal.green', 'string'],
    ['normal.yellow', 'type'],
    ['normal.blue', 'keyword'],
    ['normal.magenta', 'constant'],
    ['normal.cyan', 'variable'],
  ] as const)
    copy(role, batStyle(source.batOptions, BAT_SAMPLE_SCOPES[sample]).foreground);
  return colors;
}
export function batTemplate(terminal: Record<string, Value>): NativeTheme {
  const colors: Record<string, Value> = {};
  const options: BatOptions = { rules: [], metadata: {}, settings: {} };
  const backdrop = terminal['primary.background'].color;
  const backing = backdrop.a === 1 ? backdrop : rgba(0, 0, 0);
  const copy = (key: string, role: string) => {
    const value = terminal[role];
    colors[key] = {
      ...value,
      color: composite(value.color, backing),
      nativeLiteral: undefined,
      derived: undefined,
      cellReference: undefined,
      gtkExpression: undefined,
      rule: `bat.from.${role}`,
    };
  };
  for (const [key, role] of Object.entries({
    foreground: 'primary.foreground',
    background: 'primary.background',
    gutterForeground: 'primary.dim_foreground',
    selection: 'selection.background',
    selectionForeground: 'selection.text',
    caret: 'cursor.cursor',
  }))
    copy(`settings.${key}`, role);
  colors[BAT_HIGHLIGHT] = {
    ...colors[BAT_BACKGROUND],
    color: mix(colors[BAT_BACKGROUND].color, colors['settings.selection'].color, 0.2),
    rule: 'bat.highlight.related',
  };
  for (const [name, scope, role, fontStyle] of [
    ['Comment', 'comment', 'primary.dim_foreground', 'italic'],
    ['String', 'string', 'normal.green', ''],
    ['Number', 'constant.numeric', 'normal.magenta', ''],
    ['Constant', 'constant.language, constant.other', 'normal.magenta', ''],
    ['Keyword', 'keyword', 'normal.blue', ''],
    ['Storage', 'storage', 'normal.blue', ''],
    ['Function', 'entity.name.function, support.function', 'normal.blue', ''],
    ['Type', 'entity.name.type, support.type, support.class', 'normal.yellow', ''],
    ['Variable', 'variable', 'normal.cyan', ''],
    ['Invalid', 'invalid', 'normal.red', ''],
    ['Added', 'markup.inserted', 'normal.green', ''],
    ['Removed', 'markup.deleted', 'normal.red', ''],
    ['Changed', 'markup.changed', 'normal.yellow', ''],
    ['Heading', 'markup.heading', 'normal.blue', 'bold'],
    ['Bold', 'markup.bold', 'primary.foreground', 'bold'],
    ['Italic', 'markup.italic', 'primary.foreground', 'italic'],
  ]) {
    copy(`rules.${options.rules.length}.foreground`, role);
    options.rules.push({ scope, name, foreground: true, fontStyle });
  }
  return {
    format: 'bat',
    name: 'Theme',
    description: '',
    variant: luminance(backing) > 0.4 ? 'light' : 'dark',
    colors,
    batOptions: options,
    diagnostics: [],
    extras: [],
  };
}
