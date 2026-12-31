import {
  BAT_BACKGROUND,
  BAT_FOREGROUND,
  batColor,
  batColorText,
  batLabel,
  batStyle,
  batSupportsStyle,
  batTemplate,
  batTerminal,
} from './bat-profile';
import { contrast, mix, parseQtColor, quantize } from './color';
import {
  TEXT_CONTRAST_TARGET,
  type BatOptions,
  type Color,
  type ContrastCheck,
  type Field,
  type NativeTheme,
  type Value,
} from './types';

// Codex's syntax foregrounds share bat's ANSI alpha markers. Diff scope
// backgrounds instead use the literal RGB channels, discarding alpha.
export function codexColor(input: string, key: string): Pick<Value, 'color' | 'nativeLiteral'> {
  const value = batColor(input);
  return key.endsWith('.background') && value.nativeLiteral
    ? { ...value, color: parseQtColor(value.nativeLiteral.slice(0, 7)) }
    : value;
}
export function codexTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  if (source.format === 'codex') return source;
  if (source.format === 'bat')
    return {
      ...source,
      format: 'codex',
      colors: Object.fromEntries(
        Object.entries(source.colors).map(([key, value]) => [
          key,
          { ...value, ...codexColor(batColorText(value), key) },
        ]),
      ),
    };
  const theme = batTemplate(terminal);
  theme.format = 'codex';
  for (const key of Object.keys(theme.colors))
    if (key.startsWith('settings.') && ![BAT_BACKGROUND, BAT_FOREGROUND].includes(key))
      delete theme.colors[key];
  for (const [scope, role] of [
    ['markup.inserted', 'normal.green'],
    ['markup.deleted', 'normal.red'],
  ]) {
    const i = theme.batOptions!.rules.findIndex((r) => r.scope === scope);
    const { fontStyle, ...rule } = theme.batOptions!.rules[i];
    theme.batOptions!.rules[i] = { ...rule, background: true, fontStyle };
    theme.colors[`rules.${i}.background`] = {
      ...theme.colors[BAT_BACKGROUND],
      color: quantize(mix(theme.colors[BAT_BACKGROUND].color, terminal[role].color, 0.18)),
      rule: `codex.diff.${role}.tint`,
    };
  }
  return theme;
}
export const codexTerminal = batTerminal;
export function codexDiffKey(
  options: BatOptions | undefined,
  kind: 'inserted' | 'deleted',
): string | undefined {
  for (const prefix of ['markup', 'diff']) {
    const key = batStyle(options, [`${prefix}.${kind}`]).background;
    if (key !== BAT_BACKGROUND) return key;
  }
  return undefined;
}
export const codexDiffFallback = (kind: 'inserted' | 'deleted', light: boolean) =>
  light
    ? kind === 'inserted'
      ? '#DAFBE1'
      : '#FFEBE9'
    : kind === 'inserted'
      ? '#213A2B'
      : '#4A221D';
export function codexChecks(
  colors: Record<string, Color>,
  fields: Field[],
  options?: BatOptions,
): ContrastCheck[] {
  const result: ContrastCheck[] = [];
  for (const kind of ['inserted', 'deleted'] as const) {
    const background = codexDiffKey(options, kind);
    if (!background) continue;
    for (const field of fields.filter(
      (f) =>
        f.key === BAT_FOREGROUND ||
        (/^rules\.\d+\.foreground$/.test(f.key) &&
          batSupportsStyle(options?.rules[Number(f.key.split('.')[1])]?.fontStyle)),
    )) {
      const terminalDependent = /(?:00|01)$/.test(field.nativeLiteral ?? '');
      const ratio = terminalDependent
        ? null
        : contrast(colors[field.key], colors[background], colors[background]);
      result.push({
        id: `codex-${kind}-${field.key}`,
        label: `${batLabel(field.key, options)} on ${kind === 'inserted' ? 'added' : 'removed'} lines`,
        foreground: field.key,
        background,
        backing: colors[background],
        ratio,
        passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      });
    }
  }
  return result;
}
