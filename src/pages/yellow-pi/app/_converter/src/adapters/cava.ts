import { CAVA_KEYS, CAVA_DEFAULT_OPTIONS } from '../core/extended-profiles';
import { ALACRITTY_DEFAULTS, ANSI_NAMES } from '../core/alacritty-profile';
import { composite, luminance, mix, parseQtColor, quantize, rgba, toHex } from '../core/color';
import { readIni } from '../core/ini';
import {
  fail,
  type Color,
  type CavaOptions,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

export function cavaColor(input: string, key: string): Pick<Value, 'color' | 'nativeLiteral'> {
  if (!input && key.includes('gradient_color_')) return { color: rgba(0, 0, 0, 0) };
  if (key === 'background' || key === 'foreground') {
    if (input === 'default')
      return {
        color: key === 'background' ? rgba(0, 0, 0, 0) : parseQtColor('#D8D8D8'),
        nativeLiteral: input,
      };
    if ((ANSI_NAMES as readonly string[]).includes(input))
      return {
        color: parseQtColor(ALACRITTY_DEFAULTS[`normal.${input as (typeof ANSI_NAMES)[number]}`]),
        nativeLiteral: input,
      };
  }
  if (!/^#[0-9a-f]{6}$/i.test(input))
    throw new Error('Use #RRGGBB, or a terminal color name for foreground/background.');
  return { color: parseQtColor(input) };
}
export const cavaColorText = (key: string, value: Pick<Value, 'color' | 'nativeLiteral'>) =>
  value.nativeLiteral ??
  (value.color.a === 0 && key.includes('gradient_color_') ? '' : toHex(value.color));

export function completeCava(
  mapped: Record<string, Value>,
  variant: Variant,
  native = false,
): Record<string, Value> {
  const values: Record<string, Value> = Object.create(null);
  for (const key of CAVA_KEYS)
    values[key] = mapped[key] ?? {
      ...cavaColor(key.includes('gradient') ? '' : 'default', key),
      origin: 'inherited',
      sourcePaths: [],
      rule: `cava.default.${key}`,
    };
  if (!native) {
    const backing = parseQtColor(variant === 'light' ? '#FFFFFF' : '#181818');
    const background = composite(values.background.color, backing);
    for (const [key, value] of Object.entries(values)) {
      if (key.includes('gradient') && value.color.a === 0) continue;
      values[key] = {
        ...value,
        color: quantize(composite(value.color, key === 'background' ? backing : background)),
        nativeLiteral: undefined,
      };
    }
  }
  return values;
}

export function validateCava(values: Record<string, Value>, options: CavaOptions): void {
  for (const [prefix, enabled] of [
    ['gradient_color_', options.gradient],
    ['horizontal_gradient_color_', options.horizontalGradient],
  ] as const) {
    let gap = false,
      count = 0;
    for (let i = 1; i <= 8; i++) {
      if (values[prefix + i].color.a === 0) gap = true;
      else {
        if (gap && enabled)
          fail('CAVA_GRADIENT', 'Active gradient stops must be consecutive, starting at 1.');
        count++;
      }
    }
    if (enabled && count < 2)
      fail('CAVA_GRADIENT', 'An active Cava gradient needs at least two colors.');
  }
}

export function parseCava(file: InputFile): NativeTheme {
  const mapped: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  const options: CavaOptions = { ...CAVA_DEFAULT_OPTIONS, gradient: false };
  let recognized = false;
  for (const entry of readIni(file, { quoted: true, lowercase: true })) {
    const { section, key, value, line } = entry;
    if (section !== 'color') {
      extras.push(`${section}.${key}`);
      continue;
    }
    recognized = true;
    if (key === 'theme') {
      if (value && value !== 'none')
        fail(
          'CAVA_THEME',
          'Open the referenced Cava color file directly. External theme paths are not loaded.',
          { file: file.name, line },
        );
    } else if (CAVA_KEYS.includes(key)) {
      try {
        mapped[key] = {
          ...cavaColor(value, key),
          origin: 'explicit',
          sourcePaths: [`${file.id}:color.${key}`],
          rule: 'cava.explicit',
        };
      } catch (error) {
        fail('COLOR_VALUE', (error as Error).message, {
          file: file.name,
          line,
          nativePath: `color.${key}`,
        });
      }
    } else if (key === 'gradient' || key === 'horizontal_gradient') {
      if (!/^[01]$/.test(value))
        fail('CAVA_OPTION', `${key} must be 0 or 1.`, { file: file.name, line });
      options[key === 'gradient' ? 'gradient' : 'horizontalGradient'] = value === '1';
    } else if (key === 'blend_direction') {
      if (!['up', 'down', 'left', 'right'].includes(value))
        fail('CAVA_OPTION', 'Choose up, down, left, or right for blend_direction.', {
          file: file.name,
          line,
        });
      options.blendDirection = value as CavaOptions['blendDirection'];
    } else extras.push(`color.${key}`);
  }
  if (!recognized) fail('SOURCE_MISMATCH', 'A Cava color file needs a [color] section.');
  const colors = completeCava(mapped, 'dark', true);
  validateCava(colors, options);
  return {
    format: 'cava',
    name: file.name.replace(/\.[^.]*$/, ''),
    description: '',
    variant:
      colors.background.color.a && luminance(colors.background.color) > 0.4 ? 'light' : 'dark',
    colors,
    diagnostics: [],
    extras,
    cavaOptions: options,
  };
}

export function serializeCava(
  name: string,
  values: Record<string, Value>,
  options: CavaOptions,
): string {
  validateCava(values, options);
  const lines = [
    `# ${name.replace(/[\r\n]+/g, ' ')}`,
    '[color]',
    'theme = none',
    `gradient = ${Number(options.gradient)}`,
    `horizontal_gradient = ${Number(options.horizontalGradient)}`,
    `blend_direction = '${options.blendDirection}'`,
  ];
  for (const key of CAVA_KEYS) {
    const value = cavaColorText(key, values[key]);
    if (value) lines.push(`${key} = '${value}'`);
  }
  return lines.join('\n') + '\n';
}

/** Cava 1.0.0 reads seven effective stops; the eighth declaration is retained on export. */
export function cavaGradient(
  colors: Record<string, Color>,
  prefix: string,
  position: number,
): Color {
  const stops: Color[] = [];
  for (let i = 1; i <= 7; i++) {
    const color = colors[prefix + i];
    if (!color?.a) break;
    stops.push(color);
  }
  if (!stops.length) return colors.foreground;
  const index = Math.max(0, Math.min(1, position)) * (stops.length - 1),
    start = Math.floor(index);
  return quantize(mix(stops[start], stops[Math.min(start + 1, stops.length - 1)], index - start));
}
