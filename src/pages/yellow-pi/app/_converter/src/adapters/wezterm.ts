import { parse, stringify } from 'smol-toml';
import { decode } from '../core/input';
import { luminance, rgba } from '../core/color';
import { TERMINAL_MAP, terminalIndex, terminalValue } from '../core/terminal-profile';
import { completeTerminal, terminalColor, terminalColorText } from './terminal';
import {
  LIMITS,
  ThemeError,
  fail,
  type InputFile,
  type NativeTheme,
  type TerminalOptions,
  type Value,
} from '../core/types';

export const isTable = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date);
export function readToml(file: InputFile): Record<string, unknown> {
  try {
    return parse(decode(file), { maxDepth: LIMITS.depth, integersAsBigInt: true });
  } catch (error) {
    if (error instanceof ThemeError) throw error;
    fail('TOML_SYNTAX', error instanceof Error ? error.message : 'Invalid TOML.', {
      file: file.name,
    });
  }
}
export function parseWezterm(file: InputFile): NativeTheme {
  const text = decode(file);
  if (
    /\b(?:return|local|require)\b/.test(text.replace(/^\s*#.*$/gm, '')) &&
    !/^\s*\[colors\]/m.test(text)
  )
    fail(
      'WEZTERM_LUA',
      'Open a WezTerm TOML color scheme from its colors directory. Lua configurations are not executed.',
      { file: file.name },
    );
  const doc = readToml(file);
  if (!isTable(doc.colors))
    fail('SOURCE_MISMATCH', 'Expected a WezTerm TOML scheme with a [colors] table.', {
      file: file.name,
    });
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [],
    settings: TerminalOptions['settings'] = Object.create(null);
  let count = 0;
  function walk(table: Record<string, unknown>, prefix = '') {
    for (const [name, value] of Object.entries(table)) {
      if (++count > LIMITS.declarations)
        fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
      const key = prefix + name;
      if (name === 'ansi' || name === 'brights') {
        if (prefix || !Array.isArray(value) || value.length !== 8)
          fail('WEZTERM_PALETTE', 'ANSI and brights must each contain exactly eight colors.', {
            nativePath: key,
          });
        walk(Object.fromEntries(value.map((c, i) => [String(i), c])), key + '.');
        continue;
      }
      if (isTable(value)) {
        if (
          /^tab_bar\.(active_tab|inactive_tab|inactive_tab_hover|new_tab|new_tab_hover)$/.test(
            key,
          ) &&
          (!Object.hasOwn(value, 'fg_color') || !Object.hasOwn(value, 'bg_color'))
        )
          fail('WEZTERM_TAB', 'A tab style needs both fg_color and bg_color.', { nativePath: key });
        walk(value, key + '.');
        continue;
      }
      if (
        key.startsWith('indexed.') &&
        (!/^indexed\.(?:[1-9]\d*)$/.test(key) ||
          Number(key.slice(8)) < 16 ||
          terminalIndex('wezterm', key) === undefined)
      )
        fail('TERMINAL_INDEX', 'Indexed colors must be between 16 and 255.', { nativePath: key });
      if (
        !Object.hasOwn(TERMINAL_MAP.wezterm, key) &&
        terminalIndex('wezterm', key) === undefined
      ) {
        if (
          /^tab_bar\.(active_tab|inactive_tab|inactive_tab_hover|new_tab|new_tab_hover)\.(intensity|underline|italic|strikethrough)$/.test(
            key,
          )
        ) {
          const valid =
            name === 'italic' || name === 'strikethrough'
              ? typeof value === 'boolean'
              : typeof value === 'string' &&
                (name === 'intensity'
                  ? ['Normal', 'Bold', 'Half']
                  : ['None', 'Single', 'Double', 'Curly', 'Dotted', 'Dashed']
                ).includes(value);
          if (!valid) fail('WEZTERM_TAB', 'Invalid tab text style.', { nativePath: key });
          settings[key] = value as string | boolean;
        } else extras.push(key);
        continue;
      }
      if (typeof value !== 'string')
        fail('WEZTERM_COLOR', 'WezTerm colors must be strings.', { nativePath: key });
      try {
        const color =
          value === 'none' && key === 'selection_fg'
            ? rgba(0, 0, 0, 0)
            : terminalColor(value, 'wezterm', key);
        colors[key] = {
          ...terminalValue(color, 'wezterm.explicit', [`${file.id}:colors.${key}`]),
          ...(key === 'selection_fg' && color.a === 0
            ? { cellReference: 'CellForeground' as const, nativeLiteral: 'none' }
            : {}),
        };
      } catch (error) {
        if (error instanceof ThemeError)
          Object.assign(error.diagnostic, { file: file.name, nativePath: `colors.${key}` });
        throw error;
      }
    }
  }
  walk(doc.colors);
  if (!Object.keys(colors).length)
    fail('SOURCE_MISMATCH', 'This file contains no supported WezTerm colors.');
  const completed = completeTerminal(colors, 'wezterm', 'dark', true);
  const metadata = isTable(doc.metadata) ? doc.metadata : {};
  return {
    format: 'wezterm',
    name: typeof metadata.name === 'string' ? metadata.name : file.name.replace(/\.toml$/i, ''),
    description: '',
    variant: luminance(completed.background.color) > 0.5 ? 'light' : 'dark',
    colors: completed,
    diagnostics: [],
    extras,
    terminalOptions: { settings },
  };
}
export function setPath(target: Record<string, unknown>, path: string[], value: unknown): void {
  let table = target;
  for (const key of path.slice(0, -1)) {
    if (!Object.hasOwn(table, key))
      Object.defineProperty(table, key, {
        value: Object.create(null),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    if (!isTable(table[key])) fail('COLOR_PATH', 'Conflicting color paths.');
    table = table[key] as Record<string, unknown>;
  }
  Object.defineProperty(table, path.at(-1)!, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}
export function serializeWezterm(
  name: string,
  values: Record<string, Value>,
  options?: TerminalOptions,
): string {
  const colors: Record<string, unknown> = Object.create(null);
  for (const [key, value] of Object.entries(values)) {
    if (/^(ansi|brights)\./.test(key)) continue;
    setPath(colors, key.split('.'), terminalColorText('wezterm', key, value));
  }
  for (const family of ['ansi', 'brights'])
    colors[family] = Array.from({ length: 8 }, (_, i) =>
      terminalColorText('wezterm', `${family}.${i}`, values[`${family}.${i}`]),
    );
  for (const [key, value] of Object.entries(options?.settings ?? {}))
    if (key.startsWith('tab_bar.')) setPath(colors, key.split('.'), value);
  return stringify({ colors, metadata: { name } });
}
