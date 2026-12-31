import { parse, stringify, TomlError } from 'smol-toml';
import {
  ALACRITTY_DEFAULTS,
  ALACRITTY_KEYS,
  alacrittyCellKey,
  alacrittyIndexedKey,
  alacrittyOptionalKey,
} from '../core/alacritty-profile';
import { composite, luminance, mix, parseQtColor, quantize, rgba, toHex } from '../core/color';
import { decode } from '../core/input';
import {
  LIMITS,
  ThemeError,
  fail,
  type AlacrittyOptions,
  type Color,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

const isTable = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date);
const isKey = (key: string) => (ALACRITTY_KEYS as readonly string[]).includes(key);
const isCell = (value: unknown) => value === 'CellForeground' || value === 'CellBackground';
const aliases: Record<string, string> = {
  'cursor.foreground': 'cursor.text',
  'cursor.background': 'cursor.cursor',
  'vi_mode_cursor.foreground': 'vi_mode_cursor.text',
  'vi_mode_cursor.background': 'vi_mode_cursor.cursor',
  'selection.foreground': 'selection.text',
  'selection.cursor': 'selection.background',
};
const optionKeys = ['transparent_background_colors', 'draw_bold_text_with_bright_colors'] as const;

export function parseAlacrittyColor(input: string): Color {
  if (!/^(?:#|0x)[\da-fA-F]{6}$/.test(input))
    throw new Error('Use #RRGGBB or 0xRRGGBB. Alacritty palette colors are opaque.');
  return parseQtColor(input.replace(/^0x/, '#'));
}

// Native byte multiplication uses f32 and truncates, rather than rounding to eight bits.
export function dimAlacritty(color: Color): Color {
  const dim = (channel: number) =>
    Math.trunc(Math.fround(Math.round(channel * 255) * Math.fround(0.66))) / 255;
  return rgba(dim(color.r), dim(color.g), dim(color.b));
}

export function completeAlacritty(
  mapped: Record<string, Value>,
  {
    native = false,
    dimTable = false,
    variant = 'dark',
  }: { native?: boolean; dimTable?: boolean; variant?: Variant } = {},
): Record<string, Value> {
  const values: Record<string, Value> = Object.create(null);
  const generated = (color: Color, rule: string, sourcePaths: string[] = []): Value => ({
    color,
    rule,
    sourcePaths,
    origin: sourcePaths.length ? 'source-derived' : 'inherited',
  });
  for (const key of ALACRITTY_KEYS) {
    const explicit = mapped[key];
    if (explicit && !explicit.cellReference) {
      values[key] = { ...explicit };
      continue;
    }
    const fallback = explicit?.cellReference ?? ALACRITTY_DEFAULTS[key];
    if (isCell(fallback)) {
      const related =
        values[fallback === 'CellForeground' ? 'primary.foreground' : 'primary.background'];
      values[key] = {
        ...(explicit ??
          generated(related.color, `alacritty.cell.${fallback}`, related.sourcePaths)),
        color: related.color,
        cellReference: fallback,
      };
    } else if (fallback.startsWith('primary.') || fallback.startsWith('dim:')) {
      const related = values[fallback.replace(/^dim:/, '')];
      values[key] = generated(
        fallback.startsWith('dim:') ? dimAlacritty(related.color) : related.color,
        `alacritty.native.${fallback}`,
        related.sourcePaths,
      );
    } else if (key.startsWith('dim.') && (!native || !dimTable)) {
      const related = values[key.replace(/^dim\./, 'normal.')];
      values[key] = generated(
        dimAlacritty(related.color),
        `alacritty.dim.${key.slice(4)}`,
        related.sourcePaths,
      );
    } else if (!native && (key === 'normal.black' || key === 'normal.white')) {
      const background = values['primary.background'],
        foreground = values['primary.foreground'];
      const backgroundIsDarker = luminance(background.color) <= luminance(foreground.color);
      const related = (key === 'normal.black') === backgroundIsDarker ? background : foreground;
      values[key] = generated(related.color, `alacritty.related.${key}`, related.sourcePaths);
    } else if (!native && key.startsWith('bright.')) {
      const related = values[key.replace(/^bright\./, 'normal.')];
      values[key] = generated(
        quantize(mix(related.color, rgba(1, 1, 1), 0.2)),
        `alacritty.bright.${key.slice(7)}`,
        related.sourcePaths,
      );
    } else
      values[key] = generated(parseAlacrittyColor(fallback), `alacritty.0.17.0.default.${key}`);
  }
  for (const [key, value] of Object.entries(mapped))
    if (alacrittyIndexedKey(key)) values[key] = { ...value };
  if (!native) {
    const backing = parseQtColor(variant === 'dark' ? '#181818' : '#FFFFFF');
    const background = quantize(composite(values['primary.background'].color, backing));
    for (const [key, value] of Object.entries(values)) {
      const color = quantize(
        composite(value.color, key === 'primary.background' ? backing : background),
      );
      values[key] = { ...value, color };
    }
    // Resolve cell references after compositing a source with alpha.
    for (const value of Object.values(values))
      if (value.cellReference)
        value.color =
          values[
            value.cellReference === 'CellForeground' ? 'primary.foreground' : 'primary.background'
          ].color;
  }
  return values;
}

export function parseAlacritty(file: InputFile): NativeTheme {
  let doc: Record<string, unknown>;
  try {
    doc = parse(decode(file), { maxDepth: LIMITS.depth, integersAsBigInt: true });
  } catch (error) {
    if (error instanceof ThemeError) throw error;
    fail(
      'TOML_SYNTAX',
      error instanceof Error ? error.message : 'This TOML file could not be read.',
      {
        file: file.name,
        line: error instanceof TomlError ? error.line : undefined,
      },
    );
  }
  for (const imports of [doc.import, isTable(doc.general) ? doc.general.import : undefined])
    if (imports !== undefined && (!Array.isArray(imports) || imports.length))
      fail(
        'ALACRITTY_IMPORTS',
        'Open the referenced Alacritty color-theme .toml file directly. Config imports are not loaded.',
        { file: file.name },
      );
  if (!isTable(doc.colors))
    fail('SOURCE_MISMATCH', 'An Alacritty theme needs a [colors] table.', { file: file.name });
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  const options: AlacrittyOptions = {};
  let count = 0;
  const countValues = (value: unknown, depth = 0): void => {
    if (depth > LIMITS.depth) fail('DEPTH_LIMIT', 'Theme nesting exceeds 32 levels.');
    if (++count > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    if (Array.isArray(value)) value.forEach((entry) => countValues(entry, depth + 1));
    else if (isTable(value)) Object.values(value).forEach((entry) => countValues(entry, depth + 1));
  };
  countValues(doc);
  const readColor = (key: string, input: unknown, path: string): void => {
    if (colors[key])
      fail('DUPLICATE_COLOR', `Use only one name for ${path}.`, {
        file: file.name,
        nativePath: path,
      });
    if (input === 'None' && alacrittyOptionalKey(key)) return;
    const cellReference = alacrittyCellKey(key) && isCell(input) ? input : undefined;
    let color: Color;
    try {
      if (typeof input !== 'string') throw new Error('Expected a color string.');
      color = cellReference ? rgba(0, 0, 0) : parseAlacrittyColor(input);
    } catch {
      fail(
        'COLOR_VALUE',
        `Use #RRGGBB or 0xRRGGBB${alacrittyCellKey(key) ? ', CellForeground, or CellBackground' : ''}.`,
        { file: file.name, nativePath: path },
      );
    }
    colors[key] = {
      color,
      cellReference,
      origin: 'explicit',
      sourcePaths: [`${file.id}:${path}`],
      rule: 'alacritty.explicit',
    };
  };
  const visit = (obj: Record<string, unknown>, path = ''): void => {
    for (const [name, input] of Object.entries(obj)) {
      const key = path ? `${path}.${name}` : name;
      const canonical = Object.hasOwn(aliases, key) ? aliases[key] : key;
      if (isKey(canonical)) readColor(canonical, input, `colors.${key}`);
      else if (!path && optionKeys.includes(name as (typeof optionKeys)[number])) {
        if (typeof input !== 'boolean')
          fail('COLOR_OPTION', `colors.${name} must be true or false.`, { file: file.name });
        options[name as (typeof optionKeys)[number]] = input;
      } else if (key === 'indexed_colors') {
        if (!Array.isArray(input))
          fail('INDEXED_COLORS', 'colors.indexed_colors must be an array of index/color tables.', {
            file: file.name,
          });
        for (const entry of input) {
          if (
            !isTable(entry) ||
            typeof entry.index !== 'bigint' ||
            entry.index < 16n ||
            entry.index > 255n
          )
            fail(
              'INDEXED_COLOR_INDEX',
              'Alacritty indexed colors need an integer index from 16 to 255.',
              { file: file.name },
            );
          if (Object.keys(entry).some((key) => key !== 'index' && key !== 'color'))
            fail('INDEXED_COLORS', 'Indexed color tables accept only index and color.', {
              file: file.name,
            });
          try {
            if (typeof entry.color !== 'string') throw new Error('Expected a color string.');
            parseAlacrittyColor(entry.color);
          } catch {
            fail('COLOR_VALUE', 'Indexed colors need #RRGGBB or 0xRRGGBB.', {
              file: file.name,
              nativePath: `colors.indexed_colors[${entry.index}]`,
            });
          }
          const indexed = `indexed.${entry.index}`;
          // Like Alacritty, the first entry for an index takes precedence.
          if (!colors[indexed])
            readColor(indexed, entry.color, `colors.indexed_colors[${entry.index}]`);
        }
      } else if (key === 'dim' && input === 'None') {
        // Native Option<DimColors>: compute dim colors from the normal palette.
        continue;
      } else if (ALACRITTY_KEYS.some((field) => field.startsWith(key + '.'))) {
        if (!isTable(input))
          fail('COLOR_TABLE', `colors.${key} must be a table.`, { file: file.name });
        visit(input, key);
      } else extras.push(`colors.${key}`);
    }
  };
  visit(doc.colors);
  for (const key of Object.keys(doc)) if (key !== 'colors') extras.push(key);
  const complete = completeAlacritty(colors, { native: true, dimTable: isTable(doc.colors.dim) });
  return {
    format: 'alacritty',
    name: file.name.replace(/\.[^.]*$/, ''),
    description: '',
    variant: luminance(complete['primary.background'].color) > 0.4 ? 'light' : 'dark',
    colors: complete,
    extras,
    diagnostics: [],
    alacrittyOptions: options,
  };
}

export function serializeAlacritty(
  name: string,
  values: Record<string, Value>,
  options: AlacrittyOptions = {},
): string {
  const colors: Record<string, unknown> = {};
  for (const key of optionKeys) if (options[key] !== undefined) colors[key] = options[key];
  for (const key of ALACRITTY_KEYS) {
    const parts = key.split('.'),
      leaf = parts.pop()!;
    let table = colors;
    for (const part of parts) table = (table[part] ??= {}) as Record<string, unknown>;
    table[leaf] = values[key].cellReference ?? toHex(values[key].color);
  }
  const indexed = Object.keys(values)
    .filter(alacrittyIndexedKey)
    .sort((a, b) => Number(a.slice(8)) - Number(b.slice(8)));
  if (indexed.length)
    colors.indexed_colors = indexed.map((key) => ({
      index: Number(key.slice(8)),
      color: toHex(values[key].color),
    }));
  return `# ${name.replace(/[\r\n]+/g, ' ')}\n# Alacritty color theme\n\n` + stringify({ colors });
}
