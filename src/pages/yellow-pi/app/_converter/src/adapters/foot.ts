import {
  FOOT_ANSI,
  FOOT_CSD,
  FOOT_KEYS,
  FOOT_PAIRS,
  FOOT_SIXEL,
  footIndexedKey,
} from '../core/extended-profiles';
import { composite, luminance, parseQtColor, quantize, rgba, toHex } from '../core/color';
import { resolveDerived } from '../core/derived-palette';
import { readIni } from '../core/ini';
import {
  fail,
  type Color,
  type FootOptions,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

export function footColor(input: string, key: string, native = false): Color {
  const raw = native ? input : input.replace(/^#/, '');
  const alpha = key.startsWith('csd.') || (!native && ['background', 'flash'].includes(key));
  if (
    !(alpha ? /^(?:[0-9a-f]{6}|[0-9a-f]{8})$/i : /^[0-9a-f]{6}$/i).test(raw) ||
    (native && key.startsWith('csd.') && raw.length !== 8)
  )
    throw new Error(
      key.startsWith('csd.')
        ? 'Use eight hex digits in AARRGGBB order.'
        : 'Use six hex digits in RRGGBB order.',
    );
  return parseQtColor('#' + raw);
}
export function footColorText(key: string, color: Color): string {
  const hex = toHex(color).slice(1);
  return key.startsWith('csd.') && hex.length === 6 ? 'FF' + hex : hex;
}

export function completeFoot(
  mapped: Record<string, Value>,
  variant: Variant,
  options: FootOptions = {},
  native = false,
): Record<string, Value> {
  const values: Record<string, Value> = Object.fromEntries(
    Object.entries(mapped).map(([key, value]) => [key, { ...value }]),
  );
  const literal = (key: string, text: string) => {
    values[key] ??= {
      color: parseQtColor('#' + text),
      origin: 'inherited',
      sourcePaths: [],
      rule: `foot.1.28.0.default.${key}`,
    };
  };
  const related = (key: string, source: string, dim = false) => {
    values[key] ??= {
      color: rgba(0, 0, 0),
      origin: 'source-derived',
      sourcePaths: values[source]?.sourcePaths ?? [],
      rule: `foot.related.${source}`,
      derived: {
        key: source,
        kind: dim ? 'dim' : 'copy',
        amount: options.dimAmount ?? 1.5,
        light: (options.dimBlend ?? (variant === 'light' ? 'white' : 'black')) === 'white',
      },
    };
  };
  literal('background', native || variant === 'dark' ? '242424' : 'FFFFFF');
  literal('foreground', native || variant === 'dark' ? 'FFFFFF' : '242424');
  FOOT_ANSI.forEach((color, i) => literal(i < 8 ? `regular${i}` : `bright${i - 8}`, color));
  for (let i = 0; i < 8; i++) related(`dim${i}`, `regular${i}`, true);
  related('selection-foreground', 'background');
  related('selection-background', 'foreground');
  const pairs: Record<string, [string, string]> = {
    cursor: ['background', 'foreground'],
    'jump-labels': ['regular0', 'regular3'],
    'scrollback-indicator': ['regular0', 'bright4'],
    'search-box-no-match': ['regular0', 'regular1'],
    'search-box-match': ['regular0', 'regular3'],
  };
  for (const [key, [fg, bg]] of Object.entries(pairs)) {
    related(`${key}.foreground`, fg);
    related(`${key}.background`, bg);
  }
  related('urls', 'regular3');
  literal('flash', '7F7F00');
  if (!mapped.flash) values.flash.color = { ...values.flash.color, a: 127 / 255 };
  FOOT_SIXEL.forEach((color, i) => literal(`sixel${i}`, color));
  for (const [key, source] of Object.entries({
    color: 'foreground',
    'border-color': 'csd.color',
    'button-color': 'background',
    'button-minimize-color': 'regular4',
    'button-maximize-color': 'regular2',
    'button-close-color': 'regular1',
  }))
    related(`csd.${key}`, source);
  if (!native) {
    const backing = composite(
      values.background.color,
      parseQtColor(variant === 'dark' ? '#181818' : '#FFFFFF'),
    );
    for (const [key, value] of Object.entries(values))
      if (key !== 'background' && key !== 'flash' && !key.startsWith('csd.'))
        value.color = quantize(composite(value.color, backing));
  }
  resolveDerived(values);
  return Object.fromEntries(
    [
      ...FOOT_KEYS,
      ...Object.keys(values)
        .filter(footIndexedKey)
        .sort((a, b) => Number(a.slice(8)) - Number(b.slice(8))),
    ].map((key) => [key, values[key]]),
  );
}

export function parseFoot(file: InputFile, requested?: Variant): NativeTheme {
  const entries = readIni(file);
  const variants = [
    ...new Set(
      entries
        .filter((e) => e.section === 'colors-light' || e.section === 'colors-dark')
        .map((e) => e.section.slice(7) as Variant),
    ),
  ];
  const legacy = entries.some((e) => e.section === 'colors');
  if (!legacy && !variants.length)
    fail(
      'SOURCE_MISMATCH',
      'A Foot color file needs a [colors-dark], [colors-light], or legacy [colors] section.',
    );
  const preferred = entries
    .filter((e) => ['', 'main'].includes(e.section) && e.key === 'initial-color-theme')
    .at(-1)?.value;
  if (preferred !== undefined && preferred !== 'dark' && preferred !== 'light')
    fail('FOOT_OPTION', 'initial-color-theme must be dark or light.');
  const variant =
    requested ??
    (preferred as Variant | undefined) ??
    (variants.length === 1 ? variants[0] : 'dark');
  const mapped: Record<string, Value> = Object.create(null),
    options: FootOptions = {},
    extras: string[] = [];
  let alpha = 1,
    flashAlpha = 0x7fff / 65535;
  for (const { section, key, value, line } of entries) {
    if (['', 'main'].includes(section) && key === 'include' && value)
      fail(
        'FOOT_INCLUDE',
        'Open the included Foot color file directly. Include paths are not loaded.',
        { file: file.name, line },
      );
    if (section === 'tweak' && key === 'dim-amount') {
      const n = Number(value);
      if (!value.trim() || !Number.isFinite(Math.fround(n)) || (n !== 0 && n < 1))
        fail('FOOT_OPTION', 'dim-amount must be 0 (disabled) or at least 1.');
      options.dimAmount = n;
      continue;
    }
    if (
      (section === 'colors-dark' && variant !== 'dark') ||
      (section === 'colors-light' && variant !== 'light')
    )
      continue;
    const csd = section === 'csd',
      oldCursor = section === 'cursor' && key === 'color';
    if (!['colors', `colors-${variant}`].includes(section) && !csd && !oldCursor) {
      extras.push(`${section}.${key}`);
      continue;
    }
    const set = (field: string, input: string) => {
      try {
        mapped[field] = {
          color: footColor(input, field, true),
          origin: 'explicit',
          sourcePaths: [`${file.id}:${section}.${key}`],
          rule: 'foot.explicit',
        };
      } catch (error) {
        fail('COLOR_VALUE', (error as Error).message, {
          file: file.name,
          line,
          nativePath: `${section}.${key}`,
        });
      }
    };
    if (csd) {
      if (FOOT_CSD.includes(key)) set(`csd.${key}`, value);
      else extras.push(`${section}.${key}`);
      continue;
    }
    if (key === 'alpha' || key === 'flash-alpha') {
      const n = Number(value);
      if (!value || !Number.isFinite(n) || n < 0 || n > 1)
        fail('FOOT_ALPHA', `${key} must be from 0 to 1.`, { file: file.name, line });
      const q = Math.trunc(n * 65535) / 65535;
      if (key === 'alpha') alpha = q;
      else flashAlpha = q;
    } else if (key === 'alpha-mode') {
      if (!['default', 'matching', 'all'].includes(value))
        fail('FOOT_OPTION', 'alpha-mode must be default, matching, or all.');
      options.alphaMode = value as FootOptions['alphaMode'];
    } else if (key === 'dim-blend-towards') {
      if (value !== 'black' && value !== 'white')
        fail('FOOT_OPTION', 'dim-blend-towards must be black or white.');
      options.dimBlend = value;
    } else if (key === 'blur') {
      if (!['yes', 'no', 'true', 'false', 'on', 'off', '1', '0'].includes(value))
        fail('FOOT_OPTION', 'blur must be a boolean.');
      options.blur = ['yes', 'true', 'on', '1'].includes(value);
    } else if (FOOT_PAIRS.includes(key) || oldCursor) {
      const pair = value.split(/\s+/);
      if (pair.length !== 2)
        fail('FOOT_PAIR', `${key} needs foreground and background RGB colors.`, {
          file: file.name,
          line,
        });
      set(`${oldCursor ? 'cursor' : key}.foreground`, pair[0]);
      set(`${oldCursor ? 'cursor' : key}.background`, pair[1]);
    } else if (/^\d/.test(key)) {
      const n = /^0x[0-9a-f]+$/i.test(key)
        ? parseInt(key.slice(2), 16)
        : /^0[0-7]+$/.test(key)
          ? parseInt(key, 8)
          : /^\d+$/.test(key)
            ? Number(key)
            : NaN;
      if (!Number.isInteger(n) || n < 0 || n > 255)
        fail('FOOT_INDEX', 'Foot palette indices must be from 0 to 255.');
      set(n < 8 ? `regular${n}` : n < 16 ? `bright${n - 8}` : `indexed.${n}`, value);
    } else if (FOOT_KEYS.includes(key)) set(key, value);
    else if (/^(regular|bright|dim|sixel)\d/.test(key))
      fail('FOOT_INDEX', `Unsupported palette slot ${key}.`);
    else extras.push(`${section}.${key}`);
  }
  options.dimBlend ??= variant === 'light' ? 'white' : 'black';
  const colors = completeFoot(mapped, variant, options, true);
  colors.background.color = { ...colors.background.color, a: alpha };
  colors.flash.color = { ...colors.flash.color, a: flashAlpha };
  return {
    format: 'foot',
    name: file.name.replace(/\.[^.]*$/, ''),
    description: '',
    variant:
      variants.length || preferred
        ? variant
        : luminance(colors.background.color) > 0.4
          ? 'light'
          : 'dark',
    colors,
    diagnostics: [],
    extras,
    footOptions: options,
    availableVariants: variants.length > 1 ? ['dark', 'light'] : undefined,
  };
}

export function serializeFoot(
  name: string,
  values: Record<string, Value>,
  variant: Variant,
  options: FootOptions = {},
): string {
  const lines = [
    `# ${name.replace(/[\r\n]+/g, ' ')}`,
    `initial-color-theme=${variant}`,
    '',
    `[colors-${variant}]`,
  ];
  const rgb = (key: string) =>
    toHex({ ...values[key].color, a: 1 })
      .slice(1)
      .toLowerCase();
  lines.push(`alpha=${values.background.color.a}`, `flash-alpha=${values.flash.color.a}`);
  if (options.alphaMode) lines.push(`alpha-mode=${options.alphaMode}`);
  if (options.dimBlend) lines.push(`dim-blend-towards=${options.dimBlend}`);
  if (options.blur !== undefined) lines.push(`blur=${options.blur ? 'yes' : 'no'}`);
  for (const key of [...FOOT_KEYS, ...Object.keys(values).filter(footIndexedKey)]) {
    if (
      key.startsWith('csd.') ||
      FOOT_PAIRS.some((pair) => key.startsWith(pair + '.')) ||
      values[key].derived
    )
      continue;
    lines.push(`${key.startsWith('indexed.') ? key.slice(8) : key}=${rgb(key)}`);
  }
  for (const key of FOOT_PAIRS)
    if (!values[`${key}.foreground`].derived || !values[`${key}.background`].derived)
      lines.push(`${key}=${rgb(`${key}.foreground`)} ${rgb(`${key}.background`)}`);
  const csd = FOOT_CSD.filter((key) => !values[`csd.${key}`].derived);
  if (csd.length)
    lines.push(
      '',
      '[csd]',
      ...csd.map(
        (key) => `${key}=${footColorText(`csd.${key}`, values[`csd.${key}`].color).toLowerCase()}`,
      ),
    );
  if (options.dimAmount !== undefined) lines.push('', '[tweak]', `dim-amount=${options.dimAmount}`);
  return lines.join('\n') + '\n';
}
