import { contrast, rgba, mix, quantize } from './color';
import { ANSI_NAMES } from './alacritty-profile';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type Color,
  type ContrastCheck,
  type EditorOptions,
  type NativeTheme,
  type Value,
} from './types';

// A compact workbench palette. Unknown imported extension color IDs are retained too.
export const EDITOR_ROLES: Record<string, string> = {
  'editor.background': 'primary.background',
  'editor.foreground': 'primary.foreground',
  'editorCursor.foreground': 'cursor.cursor',
  'editor.selectionBackground': 'selection.background',
  'editor.selectionForeground': 'selection.text',
  'editor.lineHighlightBackground': 'primary.background',
  'editorLineNumber.foreground': 'primary.dim_foreground',
  'editorLineNumber.activeForeground': 'primary.foreground',
  'editorGutter.background': 'primary.background',
  'editorWhitespace.foreground': 'primary.dim_foreground',
  'editorIndentGuide.background1': 'primary.dim_foreground',
  'editorIndentGuide.activeBackground1': 'primary.foreground',
  'activityBar.background': 'primary.background',
  'activityBar.foreground': 'primary.foreground',
  'activityBar.inactiveForeground': 'primary.dim_foreground',
  'activityBarBadge.background': 'normal.blue',
  'activityBarBadge.foreground': 'primary.background',
  'sideBar.background': 'primary.background',
  'sideBar.foreground': 'primary.foreground',
  'sideBarSectionHeader.background': 'primary.background',
  'sideBarSectionHeader.foreground': 'primary.foreground',
  'list.activeSelectionBackground': 'selection.background',
  'list.activeSelectionForeground': 'selection.text',
  'tab.activeBackground': 'primary.background',
  'tab.activeForeground': 'primary.foreground',
  'tab.inactiveBackground': 'primary.background',
  'tab.inactiveForeground': 'primary.dim_foreground',
  'editorGroupHeader.tabsBackground': 'primary.background',
  'panel.background': 'primary.background',
  'panel.border': 'primary.dim_foreground',
  'panelTitle.activeForeground': 'primary.foreground',
  'panelTitle.inactiveForeground': 'primary.dim_foreground',
  'statusBar.background': 'normal.blue',
  'statusBar.foreground': 'selection.text',
  'titleBar.activeBackground': 'primary.background',
  'titleBar.activeForeground': 'primary.foreground',
  'input.background': 'primary.background',
  'input.foreground': 'primary.foreground',
  'input.border': 'primary.dim_foreground',
  'button.background': 'normal.blue',
  'button.foreground': 'selection.text',
  focusBorder: 'normal.blue',
  'textLink.foreground': 'normal.blue',
  descriptionForeground: 'primary.dim_foreground',
  errorForeground: 'normal.red',
  'terminal.background': 'primary.background',
  'terminal.foreground': 'primary.foreground',
  'terminalCursor.foreground': 'cursor.cursor',
  'terminal.selectionBackground': 'selection.background',
};
for (const [i, key] of ANSI_NAMES.entries()) {
  const suffix = key[0].toUpperCase() + key.slice(1);
  EDITOR_ROLES[`terminal.ansi${suffix}`] = `normal.${key}`;
  EDITOR_ROLES[`terminal.ansiBright${suffix}`] = `bright.${ANSI_NAMES[i]}`;
}
export const editorKey = (id: string) => `colors.${id}`;
export function editorColor(input: string): Color {
  let hex = input.trim();
  if (!/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(hex))
    return fail('EDITOR_COLOR', 'Use #RGB, #RGBA, #RRGGBB or #RRGGBBAA.');
  hex = hex.slice(1);
  if (hex.length < 5) hex = [...hex].map((digit) => digit.repeat(2)).join('');
  return rgba(
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
    hex.length === 8 ? parseInt(hex.slice(6), 16) / 255 : 1,
  );
}
export function editorColorText(color: Color): string {
  const channel = (n: number) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return '#' + [color.r, color.g, color.b, ...(color.a < 1 ? [color.a] : [])].map(channel).join('');
}
const baseColors = (light: boolean): Record<string, string> => ({
  'primary.background': light ? '#FFFFFF' : '#1F1F1F',
  'primary.foreground': light ? '#3B3B3B' : '#CCCCCC',
  'primary.dim_foreground': light ? '#6E7681' : '#9D9D9D',
  'cursor.cursor': light ? '#000000' : '#AEAFAD',
  'selection.background': light ? '#ADD6FF' : '#264F78',
  'selection.text': light ? '#000000' : '#FFFFFF',
  ...Object.fromEntries(
    ANSI_NAMES.flatMap((name, i) => [
      [
        `normal.${name}`,
        ['#000000', '#CD3131', '#0DBC79', '#E5E510', '#2472C8', '#BC3FBC', '#11A8CD', '#E5E5E5'][i],
      ],
      [
        `bright.${name}`,
        ['#666666', '#F14C4C', '#23D18B', '#F5F543', '#3B8EEA', '#D670D6', '#29B8DB', '#FFFFFF'][i],
      ],
    ]),
  ),
});
export function completeEditor(
  explicit: Record<string, Value>,
  light: boolean,
): Record<string, Value> {
  const result = { ...explicit },
    fallback = baseColors(light);
  for (const [key, role] of Object.entries(EDITOR_ROLES)) {
    if (!result[editorKey(key)])
      result[editorKey(key)] = {
        color: editorColor(fallback[role]),
        origin: 'inherited',
        sourcePaths: [],
        rule: `antigravity-ide.bundled-${light ? 'light' : 'dark'}.${key}`,
      };
  }
  // These workbench defaults follow another surface rather than a fixed theme
  // color. Resolve them before making the standalone palette explicit.
  for (const [key, parent] of Object.entries({
    'editorGutter.background': 'editor.background',
    'editor.selectionForeground': 'editor.foreground',
    'panel.background': 'editor.background',
    'tab.activeBackground': 'editor.background',
    'tab.activeForeground': 'editor.foreground',
    'terminal.background': 'panel.background',
    'terminal.foreground': 'editor.foreground',
    'terminalCursor.foreground': 'editorCursor.foreground',
    'terminal.selectionBackground': 'editor.selectionBackground',
  })) {
    if (!explicit[editorKey(key)])
      result[editorKey(key)] = {
        ...result[editorKey(parent)],
        origin: 'inherited',
        rule: `antigravity-ide.related.${parent}`,
      };
  }
  if (!explicit[editorKey('editor.lineHighlightBackground')])
    result[editorKey('editor.lineHighlightBackground')] = {
      color: rgba(0, 0, 0, 0),
      origin: 'inherited',
      sourcePaths: [],
      rule: 'antigravity-ide.bundled-line-highlight',
    };
  return result;
}
export const EDITOR_SAMPLES = [
  { scope: 'comment', role: 'primary.dim_foreground', text: '// A small palette, a fresh setting' },
  { scope: 'keyword', role: 'normal.magenta', text: 'fn' },
  { scope: 'entity.name.function', role: 'normal.blue', text: 'main' },
  { scope: 'string', role: 'normal.green', text: '"Hello, colors!"' },
  { scope: 'constant.numeric', role: 'normal.yellow', text: '42' },
  { scope: 'entity.name.type', role: 'normal.cyan', text: 'Palette' },
  { scope: 'variable', role: 'primary.foreground', text: 'colors' },
] as const;
export function editorTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  if (source.format === 'antigravity-ide' || source.format === 'vscode') return source;
  const colors: Record<string, Value> = {},
    options: EditorOptions = {
      type: source.variant,
      rules: [],
      semantic: [],
      semanticHighlighting: false,
    };
  const put = (key: string, role: string) => {
    colors[key] = {
      ...terminal[role],
      nativeLiteral: undefined,
      cellReference: undefined,
      derived: undefined,
      rule: `mapping.antigravity-ide.${role}`,
    };
  };
  for (const [key, role] of Object.entries(EDITOR_ROLES)) put(editorKey(key), role);
  for (const [i, sample] of EDITOR_SAMPLES.entries()) {
    options.rules.push({ scope: sample.scope, foreground: true });
    put(`tokenColors.${i}.foreground`, sample.role);
  }
  // Imported themes bypass this path; only synthesized text colors are adjusted.
  const palette = Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [key, value.color]),
  );
  for (const check of editorChecks(palette, options)) {
    if (check.passes !== false || palette[check.background].a < 1) continue;
    const background = palette[check.background],
      original = colors[check.foreground];
    const dark = rgba(0, 0, 0),
      light = rgba(1, 1, 1);
    const toward =
      (contrast(dark, background, background) ?? 0) > (contrast(light, background, background) ?? 0)
        ? dark
        : light;
    for (let step = 1; step <= 100; step++) {
      const candidate = quantize(mix(original.color, toward, step / 100));
      if ((contrast(candidate, background, background) ?? 0) >= TEXT_CONTRAST_TARGET + 0.05) {
        colors[check.foreground] = {
          ...original,
          color: candidate,
          rule: original.rule + '.readable',
        };
        palette[check.foreground] = candidate;
        break;
      }
    }
  }
  return {
    format: 'antigravity-ide',
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    editorOptions: options,
    diagnostics: [],
    extras: [],
  };
}
export function editorTerminal(source: NativeTheme): Record<string, Value> {
  const result: Record<string, Value> = {};
  for (const [key, role] of Object.entries(EDITOR_ROLES))
    if (source.colors[editorKey(key)] && (!result[role] || key.startsWith('terminal.')))
      result[role] = {
        ...source.colors[editorKey(key)],
        nativeLiteral: undefined,
        derived: undefined,
      };
  // A theme often defines syntax colors without overriding terminal ANSI.
  // Keep its palette when bridging those missing ANSI entries to another app.
  for (const sample of EDITOR_SAMPLES) {
    if (
      sample.role === 'primary.foreground' ||
      !result[sample.role]?.rule.startsWith('antigravity-ide.bundled')
    )
      continue;
    const key = editorStyle(source.editorOptions, `${sample.scope}.rust`).foreground;
    if (key.startsWith('tokenColors.') || key.startsWith('semanticTokenColors.'))
      result[sample.role] = source.colors[key];
  }
  return result;
}
export function editorLabel(key: string, options?: EditorOptions): string {
  const rule = /^tokenColors\.(\d+)\.(.+)$/.exec(key);
  if (rule) {
    const value = options?.rules[Number(rule[1])];
    return `${value?.name || (Array.isArray(value?.scope) ? value.scope.join(', ') : value?.scope) || 'Default token'} ${rule[2]}`;
  }
  const semantic = /^semanticTokenColors\.(\d+)\.(.+)$/.exec(key);
  if (semantic)
    return `${options?.semantic[Number(semantic[1])]?.selector ?? 'Semantic token'} ${semantic[2]}`;
  return key
    .replace(/^colors\./, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replaceAll('.', ' · ');
}
// Fixed preview scopes; compound selectors are preserved in output, even when
// they cannot be illustrated by this small Rust example.
export function editorStyle(options: EditorOptions | undefined, scope: string) {
  const result: { foreground: string; fontStyle?: string } = {
    foreground: editorKey('editor.foreground'),
  };
  let best = -1,
    styleBest = -1;
  options?.rules.forEach((rule, i) => {
    const scopes = Array.isArray(rule.scope) ? rule.scope : (rule.scope ?? '').split(',');
    for (const selector of scopes) {
      const parts = selector.trim().split(/\s+/);
      if (!selector.trim() || parts.some((part) => !/^[\w.*-]+$/.test(part))) continue;
      const last = parts.at(-1)!;
      const ancestors = parts.slice(0, -1);
      if (ancestors.some((p) => p !== 'source' && p !== 'source.rust')) continue;
      if (last !== '*' && scope !== last && !scope.startsWith(last + '.')) continue;
      const score = (last === '*' ? 0 : last.split('.').length) + ancestors.length * 100;
      if (rule.foreground && score >= best) {
        result.foreground = `tokenColors.${i}.foreground`;
        best = score;
      }
      if (rule.fontStyle !== undefined && score >= styleBest) {
        result.fontStyle = rule.fontStyle;
        styleBest = score;
      }
    }
  });
  if (options?.semanticHighlighting) {
    const type = scope.startsWith('entity.name.function')
      ? 'function'
      : scope.startsWith('entity.name.type')
        ? 'type'
        : scope.startsWith('variable')
          ? 'variable'
          : undefined;
    let fgScore = -1;
    const styles: Record<string, { score: number; enabled: boolean }> = {};
    if (type)
      options.semantic.forEach((rule, i) => {
        const [selector, language] = rule.selector.split(':');
        const [tokenType, ...modifiers] = selector.split('.');
        if (
          (language && language !== 'rust') ||
          (tokenType !== '*' && tokenType !== type) ||
          modifiers.some((modifier) => type !== 'variable' || modifier !== 'readonly')
        )
          return;
        const score = (tokenType === '*' ? 0 : 100) + modifiers.length * 100 + (language ? 10 : 0);
        if (rule.foreground && score >= fgScore) {
          result.foreground = `semanticTokenColors.${i}.foreground`;
          fgScore = score;
        }
        for (const [flag, name] of [
          ['bold', 'bold'],
          ['italic', 'italic'],
          ['underline', 'underline'],
          ['strikethrough', 'strikethrough'],
        ] as const) {
          const enabled =
            rule[flag] ??
            (rule.fontStyle === undefined ? undefined : rule.fontStyle.split(/\s+/).includes(name));
          if (enabled !== undefined && score >= (styles[flag]?.score ?? -1))
            styles[flag] = { score, enabled };
        }
      });
    if (Object.keys(styles).length) {
      const flags = new Set(result.fontStyle?.split(/\s+/).filter(Boolean));
      for (const [flag, { enabled }] of Object.entries(styles)) {
        if (enabled) flags.add(flag);
        else flags.delete(flag);
      }
      result.fontStyle = [...flags].join(' ');
    }
  }
  return result;
}
export function editorChecks(
  colors: Record<string, Color>,
  options?: EditorOptions,
): ContrastCheck[] {
  const pairs = [
    ['editor.foreground', 'editor.background'],
    ['editorLineNumber.foreground', 'editorGutter.background'],
    ['sideBar.foreground', 'sideBar.background'],
    ['list.activeSelectionForeground', 'list.activeSelectionBackground'],
    ['tab.activeForeground', 'tab.activeBackground'],
    ['tab.inactiveForeground', 'tab.inactiveBackground'],
    ['statusBar.foreground', 'statusBar.background'],
    ['input.foreground', 'input.background'],
    ['button.foreground', 'button.background'],
    ['terminal.foreground', 'terminal.background'],
  ].map(([fg, bg]) => [editorKey(fg), editorKey(bg)]);
  options?.rules.forEach((rule, i) => {
    if (rule.foreground && rule.scope)
      pairs.push([`tokenColors.${i}.foreground`, editorKey('editor.background')]);
  });
  options?.semantic.forEach((rule, i) => {
    if (rule.foreground)
      pairs.push([`semanticTokenColors.${i}.foreground`, editorKey('editor.background')]);
  });
  return pairs
    .filter(([fg, bg]) => colors[fg] && colors[bg])
    .map(([foreground, background]) => {
      const root = colors[editorKey('editor.background')];
      const ratio = contrast(colors[foreground], colors[background], root);
      return {
        id: `antigravity-ide.${foreground}`,
        label: editorLabel(foreground, options),
        foreground,
        background,
        backing: root,
        ratio,
        passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      };
    });
}
