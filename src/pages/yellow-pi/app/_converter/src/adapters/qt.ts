import { decode } from '../core/input';
import { luminance, parseQtColor, quantize, toHex } from '../core/color';
import { QT_GROUPS, QT_SLOTS, qtGroupKey, qtKey } from '../core/qt-profile';
import names from '../core/qt-color-names.json' with { type: 'json' };
import {
  LIMITS,
  fail,
  type Color,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

export function qtPaletteColor(input: string): Color {
  const value = input.trim();
  if (value.startsWith('#')) return parseQtColor(value);
  // QColor's SVG names are case insensitive and ignore spaces and tabs.
  const name = value.toLowerCase().replace(/[ \t]/g, '');
  if (Object.hasOwn(names, name)) return parseQtColor(names[name as keyof typeof names]);
  fail('QT_COLOR', 'Use a Qt hexadecimal color or an SVG color name.');
}

/** A bounded QSettings string-list subset. Never interpret QVariant data or paths. */
function colorList(input: string): string[] {
  const values: string[] = [];
  let value = '',
    quoted = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"') quoted = !quoted;
    else if (ch === '\\') {
      const next = input[++i];
      if (next === '"' || next === '\\' || next === "'") value += next;
      else if (next === 't') value += '\t';
      else fail('QT_LIST', 'Unsupported escape in the Qt color list. Use literal colors.');
    } else if ((ch === ',' || ch === ';') && !quoted) {
      values.push(value.trim());
      value = '';
      if (ch === ';') return values;
      if (values.length >= QT_SLOTS.length)
        fail('QT_LIST', 'Qt palettes support at most 22 color slots per group.');
    } else value += ch;
  }
  if (quoted) fail('QT_LIST', 'Close the quoted Qt color before continuing.');
  values.push(value.trim());
  return values;
}

export function parseQt(file: InputFile): NativeTheme {
  const lists = new Map<string, { values: string[]; line: number }>();
  const extras: string[] = [];
  let section = '',
    declarations = 0;
  const lines = decode(file).split('\n');
  for (let index = 0; index < lines.length; index++) {
    const lineNumber = index + 1;
    let line = lines[index].trim();
    while (line.endsWith('\\') && index + 1 < lines.length)
      line = line.slice(0, -1) + lines[++index].trimStart();
    if (!line || /^[#;]/.test(line)) continue;
    const group = /^\[([^\]]+)\]\s*(?:;.*)?$/.exec(line);
    if (group) {
      section = group[1];
      continue;
    }
    if (++declarations > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const assignment = /^([^=]+?)\s*=\s*(.*)$/.exec(line);
    if (!assignment)
      fail('QT_SYNTAX', 'Expected a Qt section or key=value assignment.', {
        file: file.name,
        line: lineNumber,
      });
    const key = assignment[1].trim();
    if (section !== 'ColorScheme' || !QT_GROUPS.some((group) => qtGroupKey(group) === key)) {
      extras.push(`${section}.${key}`);
      continue;
    }
    try {
      lists.set(key, { values: colorList(assignment[2]), line: lineNumber });
    } catch (error) {
      fail('QT_LIST', (error as Error).message, {
        file: file.name,
        line: lineNumber,
        nativePath: `ColorScheme.${key}`,
      });
    }
  }
  const colors: Record<string, Value> = Object.create(null);
  const legacy = QT_GROUPS.every((group) => lists.get(qtGroupKey(group))?.values.length === 20);
  for (const group of QT_GROUPS) {
    const key = qtGroupKey(group),
      list = lists.get(key);
    if (!list || !(legacy || list.values.length === 21 || list.values.length === 22))
      fail(
        'QT_PALETTE',
        'Provide active_colors, inactive_colors, and disabled_colors with 21 or 22 colors each (or 20 each for a legacy palette).',
        {
          file: file.name,
          line: list?.line,
          nativePath: `ColorScheme.${key}`,
        },
      );
    for (const [index, input] of list.values.entries()) {
      const role = QT_SLOTS[index];
      if (role === 'NoRole') continue;
      try {
        colors[qtKey(group, role)] = {
          color: qtPaletteColor(input),
          origin: 'explicit',
          sourcePaths: [`${file.id}:ColorScheme.${key}[${index}]`],
          rule: 'qt.explicit',
        };
      } catch {
        fail('QT_COLOR', `Invalid Qt color for ${group} ${role}.`, {
          file: file.name,
          line: list.line,
          nativePath: `ColorScheme.${key}[${index}]`,
        });
      }
    }
  }
  for (const group of QT_GROUPS) {
    if (legacy)
      colors[qtKey(group, 'PlaceholderText')] = {
        ...colors['Active.Text'],
        color: { ...colors['Active.Text'].color, a: 128 / 255 },
        origin: 'inherited',
        rule: 'qt.legacy.placeholder-from-active-text',
      };
    colors[qtKey(group, 'Accent')] ??= {
      ...colors[qtKey(group, 'Highlight')],
      origin: 'inherited',
      rule: 'qt.accent-from-highlight',
    };
  }
  return {
    format: 'qt',
    name: file.name.replace(/\.(?:conf|ini)$/i, ''),
    description: '',
    variant: luminance(colors['Active.Window'].color) > 0.4 ? 'light' : 'dark',
    colors,
    extras,
    diagnostics: [],
  };
}

export function serializeQt(name: string, values: Record<string, Value>): string {
  const argb = (color: Color) => {
    const hex = toHex(quantize(color));
    return hex.length === 7 ? '#FF' + hex.slice(1) : hex;
  };
  return [
    `; ${name.replace(/[\r\n\u2028\u2029]/g, ' ')}`,
    '[ColorScheme]',
    ...QT_GROUPS.map(
      (group) =>
        `${qtGroupKey(group)}=${QT_SLOTS.map((role) => (role === 'NoRole' ? '#FF000000' : argb(values[qtKey(group, role)].color))).join(', ')}`,
    ),
    '',
  ].join('\n');
}
