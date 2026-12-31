import { composite, luminance, mix, parseQtColor, quantize, rgba, toHex } from '../core/color';
import { decode } from '../core/input';
import {
  BTOP_DEFAULTS,
  BTOP_GRADIENTS,
  BTOP_KEYS,
  btopCanBeEmpty,
  type BtopGradient,
  type BtopKey,
} from '../core/btop-profile';
import {
  LIMITS,
  ThemeError,
  fail,
  type Color,
  type Diagnostic,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

// Empty main_bg means terminal default; empty mid/end means an omitted gradient stop.
// Transparent black is an internal sentinel for these native non-color values.
export function parseBtopColor(input: string, key: string): Color {
  const value = input.trim();
  if (!value && btopCanBeEmpty(key)) return rgba(0, 0, 0, 0);
  if (/^#[\da-f]{2}$/i.test(value)) return parseQtColor('#' + value.slice(1).repeat(3));
  if (/^#[\da-f]{6}$/i.test(value)) return parseQtColor(value);
  if (/^\d{1,3}(?: +\d{1,3}){2}$/.test(value)) {
    const parts = value.split(/ +/).map(Number);
    if (parts.every((component) => component <= 255))
      return rgba(parts[0] / 255, parts[1] / 255, parts[2] / 255);
  }
  fail(
    'INVALID_COLOR',
    'Expected a btop color: #RRGGBB, #BW grayscale, or three space-separated RGB components (0–255).',
    { nativePath: key },
  );
}

export const btopColorText = (key: string, color: Color): string =>
  btopCanBeEmpty(key) && color.a === 0 ? '' : toHex(color);

export function parseBtop(file: InputFile): NativeTheme {
  const declarations = new Map<string, { value: string; line: number }>();
  const diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  let count = 0;
  for (const [index, raw] of decode(file).split('\n').entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (++count > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const match = /^theme\[([a-z_]+)\]\s*=\s*(?:"([^"\n]*)"\s*(?:#.*)?|([^"\n]*))$/.exec(line);
    if (!match)
      fail('BTOP_SYNTAX', 'Expected theme[color_name]="color".', {
        file: file.name,
        line: index + 1,
      });
    const key = match[1],
      value = (match[2] ?? match[3]).trim();
    if (!BTOP_KEYS.includes(key as BtopKey)) {
      extras.push(key);
      continue;
    }
    if (declarations.has(key))
      diagnostics.push({
        code: 'DUPLICATE_KEY',
        severity: 'warning',
        message: 'Repeated key: the last value is used.',
        file: file.name,
        nativePath: key,
        line: index + 1,
      });
    declarations.set(key, { value, line: index + 1 });
  }
  if (!declarations.size)
    fail('SOURCE_MISMATCH', 'This file contains no supported btop color declarations.', {
      file: file.name,
    });
  const colors: Record<string, Value> = Object.create(null);
  const processFallback = !declarations.get('process_start')?.value;
  for (const key of BTOP_KEYS) {
    const entry = declarations.get(key);
    const related =
      key === 'meter_bg' || key === 'graph_text'
        ? 'inactive_fg'
        : key.startsWith('process_') && processFallback
          ? key.replace('process_', 'cpu_')
          : undefined;
    if (related && (!entry?.value || (processFallback && key.startsWith('process_')))) {
      colors[key] = {
        ...colors[related],
        origin: 'source-derived',
        rule: `btop.native.${related}`,
      };
      continue;
    }
    try {
      if (entry && (entry.value || btopCanBeEmpty(key))) {
        colors[key] = {
          color: parseBtopColor(entry.value, key),
          origin: 'explicit',
          sourcePaths: [`${file.id}:theme[${key}]`],
          rule: 'btop.explicit',
        };
      } else {
        // Native process mid/end default to zero RGB when start is present on its own.
        const value =
          key.startsWith('process_') && !processFallback ? '#000000' : BTOP_DEFAULTS[key];
        colors[key] = {
          color: parseBtopColor(value, key),
          origin: 'inherited',
          sourcePaths: [],
          rule: `btop.v1.4.7.default.${key}`,
        };
      }
    } catch (error) {
      if (error instanceof ThemeError)
        Object.assign(error.diagnostic, { file: file.name, line: entry?.line, nativePath: key });
      throw error;
    }
  }
  return {
    format: 'btop',
    name: file.name.replace(/\.theme$/i, ''),
    description: '',
    variant: colors.main_bg.color.a && luminance(colors.main_bg.color) > 0.4 ? 'light' : 'dark',
    colors,
    diagnostics,
    extras,
  };
}

export function completeBtop(
  mapped: Record<string, Value>,
  variant: Variant,
): Record<string, Value> {
  const colors: Record<string, Value> = { ...mapped };
  const derive = (key: string, from: string, color: Color, rule: string) => {
    if (!colors[key]) colors[key] = { ...colors[from], color, origin: 'source-derived', rule };
  };
  for (const key of BTOP_KEYS)
    if (!colors[key])
      colors[key] = {
        color: parseBtopColor(BTOP_DEFAULTS[key], key),
        origin: 'inherited',
        sourcePaths: [],
        rule: `btop.v1.4.7.default.${key}`,
      };
  // Derived graph shades keep the imported palette instead of the native default hues.
  for (const family of BTOP_GRADIENTS) {
    const end = `${family}_end`,
      start = `${family}_start`,
      mid = `${family}_mid`;
    if (!mapped[end]) continue;
    for (const [key, fraction] of [
      [start, 0.35],
      [mid, 0.68],
    ] as const) {
      if (mapped[key]) continue;
      const backdrop = composite(
        colors.main_bg.color,
        variant === 'light' ? rgba(1, 1, 1) : rgba(0, 0, 0),
      );
      colors[key] = {
        color: mix(backdrop, colors[end].color, fraction),
        origin: 'source-derived',
        sourcePaths: [...new Set([...colors.main_bg.sourcePaths, ...colors[end].sourcePaths])],
        rule: `btop.gradient.${end}.${fraction}`,
      };
    }
  }
  if (!mapped.proc_banner_bg) {
    delete colors.proc_banner_bg;
    derive(
      'proc_banner_bg',
      'proc_follow_bg',
      mix(colors.proc_follow_bg.color, colors.proc_pause_bg.color, 0.5),
      'btop.banner.pause-and-follow',
    );
    colors.proc_banner_bg.sourcePaths = [
      ...new Set([...colors.proc_follow_bg.sourcePaths, ...colors.proc_pause_bg.sourcePaths]),
    ];
  }
  return colors;
}

export function opaqueBtopPalette(
  values: Record<string, Value>,
  variant: Variant,
): Record<string, Value> {
  const fallback = variant === 'light' ? rgba(1, 1, 1) : rgba(0, 0, 0);
  const backdrop = composite(values.main_bg.color, fallback);
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => {
      if (value.color.a === 1 || (btopCanBeEmpty(key) && value.color.a === 0)) return [key, value];
      return [
        key,
        {
          ...value,
          color: quantize(key === 'main_bg' ? backdrop : composite(value.color, backdrop)),
          origin: 'source-derived',
          rule: `btop.composite-over-${values.main_bg.color.a === 1 ? 'main-background' : variant + '-backdrop'}:${value.rule}`,
        },
      ];
    }),
  );
}

export function serializeBtop(name: string, colors: Record<string, Color>): string {
  const lines = [`# ${name.replace(/[\r\n]/g, ' ')}`, ''];
  for (const key of BTOP_KEYS) {
    const color = colors[key];
    if (color.a !== 1 && !(color.a === 0 && btopCanBeEmpty(key)))
      fail(
        'BTOP_OPACITY',
        'btop colors must be opaque. Only the terminal background or an omitted gradient stop can be empty.',
        { nativePath: key },
      );
    lines.push(`theme[${key}]="${btopColorText(key, color)}"`);
  }
  return lines.join('\n') + '\n';
}

export function btopGradientColor(
  colors: Record<string, Color>,
  family: BtopGradient,
  percent: number,
): Color {
  const start = colors[`${family}_start`],
    mid = colors[`${family}_mid`],
    end = colors[`${family}_end`];
  if (!end.a) return start;
  const point = Math.max(0, Math.min(100, Math.round(percent)));
  const range = mid.a ? 50 : 100;
  const left = mid.a && point > 50 ? mid : start;
  const right = mid.a && point <= 50 ? mid : end;
  const step = mid.a && point > 50 ? point - 50 : point;
  // btop interpolates integer RGB deltas using C++ division (truncation toward zero).
  const parts = (['r', 'g', 'b'] as const).map((channel) => {
    const first = Math.round(left[channel] * 255),
      last = Math.round(right[channel] * 255);
    return (first + Math.trunc((step * (last - first)) / range)) / 255;
  });
  return rgba(parts[0], parts[1], parts[2]);
}
