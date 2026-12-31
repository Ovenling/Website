import { parseQtColor, luminance, quantize, rgba, toHex } from '../core/color';
import { parseGtkColor, gtkColorText } from '../core/gtk-color';
import x11 from '../core/x11-colors.json' with { type: 'json' };
import { decode } from '../core/input';
import {
  TERMINAL_MAP,
  GHOSTTY_DEFAULTS,
  KITTY_DEFAULTS,
  WEZTERM_DEFAULTS,
  nativeAnsiKey,
  terminalIndex,
  indexedColor,
  terminalValue,
  resolveTerminal,
  fixedTerminal,
  type TerminalFormat,
} from '../core/terminal-profile';
import {
  LIMITS,
  ThemeError,
  fail,
  type Color,
  type InputFile,
  type NativeTheme,
  type TerminalOptions,
  type Value,
  type Variant,
} from '../core/types';

export function terminalColor(input: string, format: TerminalFormat, key: string): Color {
  const value = input.trim();
  if (format === 'wezterm') {
    if (!/^(?:#[\da-f]{3,8}|[a-z]+|(?:rgba?|hsla?)\([^@]*\))$/i.test(value))
      fail('INVALID_COLOR', 'Use a hexadecimal, CSS RGB/HSL, or named color.', { nativePath: key });
    const color = parseGtkColor(value, 'gtk4');
    return key === 'selection_bg' || key === 'selection_fg' ? color : { ...color, a: 1 };
  }
  if (format === 'ghostty' && /^#?[\da-f]{6}$/i.test(value)) return parseQtColor(value);
  if (format === 'kitty') {
    if (/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) return parseQtColor(value);
    const rgb = /^rgb:([\da-f]{1,4})\/([\da-f]{1,4})\/([\da-f]{1,4})$/i.exec(value);
    if (rgb)
      return rgba(
        ...(rgb.slice(1).map((hex) => parseInt(hex, 16) / (16 ** hex.length - 1)) as [
          number,
          number,
          number,
        ]),
      );
  }
  const name = value.toLowerCase().replaceAll(' ', '');
  if (Object.hasOwn(x11, name)) return parseQtColor(x11[name as keyof typeof x11]);
  fail(
    'INVALID_COLOR',
    `Expected ${format === 'ghostty' ? '#RRGGBB' : '#RGB, #RRGGBB, rgb:R/G/B'}, or an X11 color name.`,
    { nativePath: key },
  );
}
export const terminalColorText = (
  format: TerminalFormat,
  key: string,
  value: Pick<Value, 'color' | 'nativeLiteral' | 'cellReference'>,
): string => {
  if (value.nativeLiteral) return value.nativeLiteral;
  if (format === 'ghostty' && value.cellReference)
    return value.cellReference === 'CellForeground' ? 'cell-foreground' : 'cell-background';
  return format === 'wezterm' ? gtkColorText(value.color) : toHex({ ...value.color, a: 1 });
};
export function completeTerminal(
  mapped: Record<string, Value>,
  format: TerminalFormat,
  variant: Variant = 'dark',
  native = false,
): Record<string, Value> {
  const colors: Record<string, Value> = Object.create(null);
  const defaults =
    format === 'kitty'
      ? KITTY_DEFAULTS
      : format === 'wezterm'
        ? WEZTERM_DEFAULTS
        : GHOSTTY_DEFAULTS;
  for (const key of [
    ...Object.keys(TERMINAL_MAP[format]),
    ...Object.keys(mapped).filter((key) => !Object.hasOwn(TERMINAL_MAP[format], key)),
  ]) {
    if (mapped[key]) {
      colors[key] = { ...mapped[key], color: quantize(mapped[key].color) };
      if (!native) {
        const background = {
          ...(mapped.background?.color ?? parseQtColor(variant === 'dark' ? '#000000' : '#ffffff')),
          a: 1,
        };
        colors[key] = fixedTerminal(
          colors[key],
          key === 'background' && format !== 'wezterm' ? undefined : background,
        );
      }
    } else {
      const index = terminalIndex(format, key);
      const literal = defaults[key as keyof typeof defaults];
      const color = literal
        ? terminalColor(literal, format, key)
        : index !== undefined
          ? indexedColor(index)
          : parseQtColor('#ffffff');
      colors[key] = terminalValue(quantize(color), `${format}.default.${key}`);
      const related =
        format === 'ghostty'
          ? (
              {
                'selection-foreground': 'background',
                'selection-background': 'foreground',
                'cursor-color': 'foreground',
                'cursor-text': 'background',
                'unfocused-split-fill': 'background',
                'split-divider-color': 'foreground',
              } as Record<string, string>
            )[key]
          : format === 'kitty' && ['tab_bar_background', 'tab_bar_margin_color'].includes(key)
            ? 'background'
            : format === 'wezterm' && key === 'visual_bell'
              ? 'foreground'
              : undefined;
      if (related) colors[key].derived = { key: related, kind: 'copy' };
      if (format === 'kitty' && ['tab_bar_background', 'tab_bar_margin_color'].includes(key))
        colors[key].nativeLiteral = 'none';
      if (format === 'wezterm' && key === 'selection_fg') {
        colors[key].cellReference = 'CellForeground';
        colors[key].nativeLiteral = 'none';
      }
    }
  }
  // Kitty's reverse cursor ignores cursor_text_color; both selection `none`s invert the cell.
  if (format === 'kitty') {
    if (colors.cursor.nativeLiteral === 'none')
      colors.cursor_text_color = {
        ...colors.cursor_text_color,
        cellReference: 'CellBackground',
        nativeLiteral: 'background',
        derived: undefined,
      };
    if (colors.selection_foreground.nativeLiteral === 'none')
      colors.selection_foreground.cellReference =
        colors.selection_background.nativeLiteral === 'none' ? 'CellBackground' : 'CellForeground';
  }
  resolveTerminal(colors);
  return colors;
}

export function parseTerminalLines(file: InputFile, format: 'ghostty' | 'kitty'): NativeTheme {
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [],
    diagnostics: NativeTheme['diagnostics'] = [];
  const settings: TerminalOptions['settings'] = Object.create(null);
  let count = 0;
  for (const [index, raw] of decode(file).split('\n').entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (++count > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const match = (format === 'ghostty' ? /^([\w-]+)\s*=\s*(.*)$/ : /^([\w-]+)\s+(.*?)\s*$/).exec(
      line,
    );
    if (!match)
      fail('TERMINAL_SYNTAX', `Expected ${format === 'ghostty' ? 'key = value' : 'key value'}.`, {
        file: file.name,
        line: index + 1,
      });
    let [, key, input] = match;
    const context = { file: file.name, line: index + 1, nativePath: key };
    if (
      ['theme', 'config-file', 'include', 'globinclude', 'envinclude', 'geninclude'].includes(
        key,
      ) &&
      input
    )
      fail(
        'EXTERNAL_THEME',
        'Open the referenced theme file itself. Linked configurations are not loaded.',
        context,
      );
    if (
      ['palette-generate', 'palette_generate'].includes(key) &&
      !['false', 'fixed', ''].includes(input)
    )
      fail(
        'GENERATED_PALETTE',
        'Export a fixed terminal palette before importing this generated palette.',
        context,
      );
    if (key === 'background-opacity' || key === 'background_opacity') {
      const opacity = Number(input);
      if (!input || !Number.isFinite(opacity) || opacity < 0 || opacity > 1)
        fail('TERMINAL_OPACITY', 'Background opacity must be between 0 and 1.', context);
      settings[key] = opacity;
      continue;
    }
    if (format === 'ghostty' && key === 'palette') {
      const assignment = /^(0[xX][\da-fA-F]+|0[oO][0-7]+|0[bB][01]+|\d+)\s*=\s*(.+)$/.exec(input);
      if (!assignment || Number(assignment[1]) > 255)
        fail('TERMINAL_INDEX', 'Palette indices must be between 0 and 255.', context);
      key = `palette.${Number(assignment[1])}`;
      input = assignment[2];
    }
    if (format === 'kitty' && /^color\d+$/.test(key) && terminalIndex(format, key) === undefined)
      fail('TERMINAL_INDEX', 'Palette indices must be between 0 and 255.', context);
    if (!Object.hasOwn(TERMINAL_MAP[format], key) && terminalIndex(format, key) === undefined) {
      extras.push(key);
      continue;
    }
    if (colors[key])
      diagnostics.push({
        code: 'DUPLICATE_KEY',
        severity: 'warning',
        message: 'Repeated color: the last value is used.',
        ...context,
      });
    try {
      let reference: Value['cellReference'],
        nativeLiteral: string | undefined,
        derived: Value['derived'];
      if (
        format === 'ghostty' &&
        ['cursor-color', 'cursor-text', 'selection-foreground', 'selection-background'].includes(
          key,
        ) &&
        ['cell-foreground', 'cell-background'].includes(input)
      )
        reference = input === 'cell-foreground' ? 'CellForeground' : 'CellBackground';
      if (format === 'kitty') {
        if (
          input === 'none' &&
          ['cursor', 'selection_foreground', 'selection_background'].includes(key)
        ) {
          reference = 'CellForeground';
          nativeLiteral = 'none';
        }
        if (input === 'background' && key === 'cursor_text_color') {
          reference = 'CellBackground';
          nativeLiteral = input;
        }
        if (
          input === 'none' &&
          ['tab_bar_background', 'tab_bar_margin_color', 'active_border_color'].includes(key)
        ) {
          derived = { key: 'background', kind: 'copy' };
          nativeLiteral = input;
        }
      }
      colors[key] = {
        ...terminalValue(
          reference || derived ? rgba(0, 0, 0) : terminalColor(input, format, key),
          `${format}.explicit`,
          [`${file.id}:${key}`],
        ),
        cellReference: reference,
        nativeLiteral,
        derived,
      };
    } catch (error) {
      if (error instanceof ThemeError) Object.assign(error.diagnostic, context);
      throw error;
    }
  }
  if (!Object.keys(colors).length)
    fail('SOURCE_MISMATCH', `This file contains no supported ${format} colors.`, {
      file: file.name,
    });
  const completed = completeTerminal(colors, format, 'dark', true);
  const opacity = settings[format === 'ghostty' ? 'background-opacity' : 'background_opacity'];
  if (typeof opacity === 'number')
    completed.background.color = { ...completed.background.color, a: opacity };
  return {
    format,
    name: file.name.replace(/\.(?:conf|theme|ghostty)$/i, ''),
    description: '',
    variant: luminance({ ...completed.background.color, a: 1 }) > 0.5 ? 'light' : 'dark',
    colors: completed,
    diagnostics,
    extras,
    terminalOptions: { settings },
  };
}
export function serializeTerminalLines(
  name: string,
  values: Record<string, Value>,
  format: 'ghostty' | 'kitty',
  options?: TerminalOptions,
): string {
  const separator = format === 'ghostty' ? ' = ' : ' ';
  const lines = [`# ${name.replace(/[\r\n]+/g, ' ')} — ${format} colors`];
  for (const [key, value] of Object.entries(values)) {
    const index = terminalIndex(format, key);
    lines.push(
      format === 'ghostty' && index !== undefined
        ? `palette = ${index}=${terminalColorText(format, key, value)}`
        : `${key}${separator}${terminalColorText(format, key, value)}`,
    );
  }
  if (
    values.background.color.a < 1 ||
    options?.settings[format === 'ghostty' ? 'background-opacity' : 'background_opacity'] !==
      undefined
  )
    lines.push(
      `${format === 'ghostty' ? 'background-opacity' : 'background_opacity'}${separator}${values.background.color.a.toFixed(6)}`,
    );
  return lines.join('\n') + '\n';
}
