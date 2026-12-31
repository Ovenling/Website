import {
  composite,
  contrast,
  luminance,
  parseQtColor,
  quantize,
  rgba,
  toCss,
  toHex,
} from './color';
import { parseGtkColor } from './gtk-color';
import x11 from './x11-colors.json' with { type: 'json' };
import { SWAY_SPEC, SCROLL_SPEC, SWAY_CLIENTS, SCROLL_CLIENTS, swayLabel } from './sway-profile';
import { UMBRIEL_SPEC, UMBRIEL_LABELS } from './umbriel-profile';
import {
  fail,
  TEXT_CONTRAST_TARGET,
  type Color,
  type CompositorOptions,
  type ContrastCheck,
  type Field,
  type Format,
  type InputFile,
  type NativeTheme,
  type Value,
} from './types';

export const COMPOSITOR_FORMATS = [
  'hyprland',
  'labwc',
  'mango',
  'niri',
  'sway',
  'scroll',
  'umbriel',
] as const;
export type CompositorFormat = (typeof COMPOSITOR_FORMATS)[number];
export const isCompositor = (format: Format): format is CompositorFormat =>
  (COMPOSITOR_FORMATS as readonly string[]).includes(format);
export const isSway = (format: Format): format is 'sway' | 'scroll' =>
  format === 'sway' || format === 'scroll';
type Role =
  | 'desktop'
  | 'activeBorder'
  | 'inactiveBorder'
  | 'urgent'
  | 'warning'
  | 'activeBg'
  | 'activeFg'
  | 'inactiveBg'
  | 'inactiveFg'
  | 'surface'
  | 'surfaceTint'
  | 'text'
  | 'muted'
  | 'accent'
  | 'shadow'
  | 'inactiveShadow'
  | 'dim'
  | 'overlay';
export type CompositorSpec = Record<string, [string, Role]>;
type Spec = CompositorSpec;
export const COMPOSITOR_SPECS: Record<CompositorFormat, Spec> = {
  sway: SWAY_SPEC,
  scroll: SCROLL_SPEC,
  umbriel: UMBRIEL_SPEC,
  mango: {
    rootcolor: ['#323232', 'desktop'],
    bordercolor: ['#444444', 'inactiveBorder'],
    focuscolor: ['#c66b25', 'activeBorder'],
    urgentcolor: ['#ad401f', 'urgent'],
    dropcolor: ['#d5899d80', 'overlay'],
    splitcolor: ['#eb441e', 'accent'],
    maximizescreencolor: ['#89aa61', 'activeBorder'],
    scratchpadcolor: ['#516c93', 'accent'],
    globalcolor: ['#b153a7', 'accent'],
    overlaycolor: ['#14a57c', 'accent'],
    shadowscolor: ['#000000', 'shadow'],
    ...(Object.fromEntries(
      ['jump_label', 'group_bar'].flatMap((prefix) => [
        [`${prefix}_decorate_fg_color`, ['#c4939d', 'inactiveFg']],
        [`${prefix}_decorate_bg_color`, ['#323232', 'inactiveBg']],
        [`${prefix}_decorate_focus_fg_color`, ['#eda6b4', 'activeFg']],
        [`${prefix}_decorate_focus_bg_color`, ['#4e453c', 'activeBg']],
        [`${prefix}_decorate_border_color`, ['#8baa9b', 'inactiveBorder']],
      ]),
    ) as Spec),
  },
  hyprland: {
    'general.col.active_border': ['#ffffff', 'activeBorder'],
    'general.col.inactive_border': ['#444444', 'inactiveBorder'],
    'general.col.nogroup_border': ['#ffaaff', 'inactiveBorder'],
    'general.col.nogroup_border_active': ['#ff00ff', 'activeBorder'],
    'decoration.shadow.color': ['#1a1a1aee', 'shadow'],
    'decoration.shadow.color_inactive': ['#1a1a1aee', 'inactiveShadow'],
    'decoration.glow.color': ['#33ccffee', 'activeBorder'],
    'decoration.glow.color_inactive': ['#33ccffee', 'inactiveBorder'],
    'misc.background_color': ['#111111', 'desktop'],
    'misc.col.splash': ['#ffffff55', 'muted'],
    ...(Object.fromEntries(
      ['active', 'inactive', 'locked_active', 'locked_inactive'].flatMap((state, i) => [
        [
          `group.col.border_${state}`,
          [
            ['#ffff0066', '#77770066', '#ff550066', '#77550066'][i],
            state.endsWith('inactive') ? 'inactiveBorder' : 'activeBorder',
          ],
        ],
        [
          `group.groupbar.col.${state}`,
          [
            ['#ffff0066', '#77770066', '#ff550066', '#77550066'][i],
            state.endsWith('inactive') ? 'inactiveBg' : 'activeBg',
          ],
        ],
        [
          `group.groupbar.text_color${i ? `_${state}` : ''}`,
          ['#ffffff', state.endsWith('inactive') ? 'inactiveFg' : 'activeFg'],
        ],
      ]),
    ) as Spec),
  },
  niri: {
    'layout.background-color': ['#404040', 'desktop'],
    ...(Object.fromEntries(
      ['focus-ring', 'border', 'tab-indicator'].flatMap((kind) =>
        ['active', 'inactive', 'urgent'].map((state, i) => [
          `layout.${kind}.${state}-color`,
          [
            [kind === 'border' ? '#ffc87f' : '#7fc8ff', '#505050', '#9b0000'][i],
            ['activeBorder', 'inactiveBorder', 'urgent'][i],
          ],
        ]),
      ),
    ) as Spec),
    'layout.shadow.color': ['#00000077', 'shadow'],
    'layout.shadow.inactive-color': ['#00000059', 'inactiveShadow'],
    'layout.insert-hint.color': ['#7fc8ff80', 'overlay'],
  },
  labwc: {
    'window.active.border.color': ['#aaaaaa', 'activeBorder'],
    'window.inactive.border.color': ['#aaaaaa', 'inactiveBorder'],
    'window.active.title.bg.color': ['#e1dedb', 'activeBg'],
    'window.inactive.title.bg.color': ['#f6f5f4', 'inactiveBg'],
    'window.active.label.text.color': ['#000000', 'activeFg'],
    'window.inactive.label.text.color': ['#000000', 'inactiveFg'],
    'window.active.button.unpressed.image.color': ['#000000', 'activeFg'],
    'window.inactive.button.unpressed.image.color': ['#000000', 'inactiveFg'],
    'window.button.hover.bg.color': ['#80808020', 'overlay'],
    'window.active.indicator.toggled-keybind.color': ['#ff0000', 'urgent'],
    'window.active.shadow.color': ['#00000060', 'shadow'],
    'window.inactive.shadow.color': ['#00000040', 'inactiveShadow'],
    'menu.border.color': ['#aaaaaa', 'inactiveBorder'],
    'menu.items.bg.color': ['#fcfbfa', 'surface'],
    'menu.items.text.color': ['#000000', 'text'],
    'menu.items.active.bg.color': ['#e1dedb', 'activeBg'],
    'menu.items.active.text.color': ['#000000', 'activeFg'],
    'menu.separator.color': ['#888888', 'inactiveBorder'],
    'menu.title.bg.color': ['#589bda', 'activeBg'],
    'menu.title.text.color': ['#ffffff', 'activeFg'],
    'osd.bg.color': ['#e1dedb', 'surface'],
    'osd.label.text.color': ['#000000', 'text'],
    'osd.border.color': ['#000000', 'inactiveBorder'],
    ...(Object.fromEntries(
      ['classic', 'thumbnail'].flatMap((kind) => [
        [
          `osd.window-switcher.style-${kind}.item.active.border.color`,
          ['#00000080', 'activeBorder'],
        ],
        [`osd.window-switcher.style-${kind}.item.active.bg.color`, ['#00000026', 'overlay']],
      ]),
    ) as Spec),
    'snapping.overlay.region.bg.color': ['#8080b380', 'overlay'],
    'snapping.overlay.edge.bg.color': ['#8080b380', 'overlay'],
    'magnifier.border.color': ['#ff0000', 'urgent'],
  },
};
export const compositorOptions = (): CompositorOptions => ({
  gradients: Object.create(null),
  textures: Object.create(null),
});
export const rgbaHex = (color: Color): string => {
  const c = quantize(color);
  return (
    toHex({ ...c, a: 1 }) +
    (c.a < 1
      ? Math.round(c.a * 255)
          .toString(16)
          .padStart(2, '0')
          .toUpperCase()
      : '')
  );
};
export function compositorColor(input: string | number, format: CompositorFormat): Color {
  let value = String(input).trim();
  if (format === 'sway' || format === 'scroll' || format === 'umbriel') {
    if (!/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(value))
      fail('COMPOSITOR_COLOR', 'Use #RRGGBB or #RRGGBBAA.');
  } else if (format === 'mango') {
    // Mango uses strtol(..., 16), not CSS shorthand: 0x123456 is 0x00123456.
    // Accept unsigned 32-bit literals, without reproducing native integer overflow.
    if (!/^\+?(?:0x)?[\da-f]+$/i.test(value) || parseInt(value, 16) > 0xffffffff)
      fail('COMPOSITOR_COLOR', 'Use a 32-bit hexadecimal RGBA value, optionally prefixed with 0x.');
    value = '#' + parseInt(value, 16).toString(16).padStart(8, '0');
  } else if (format === 'hyprland') {
    if (typeof input === 'number' || /^\d+$/.test(value)) {
      const number = Number(input);
      if (!Number.isInteger(number) || number < 0 || number > 0xffffffff)
        fail('COMPOSITOR_COLOR', 'Expected an ARGB color integer.');
      value = '0x' + number.toString(16).padStart(8, '0');
    }
    if (/^0x[\da-f]{1,8}$/i.test(value)) {
      const argb = value.slice(2).padStart(8, '0');
      value = '#' + argb.slice(2) + argb.slice(0, 2);
    }
    const hex = /^(?:rgb\(([\da-f]{6})\)|rgba\(([\da-f]{8})\))$/i.exec(value);
    if (hex) value = '#' + (hex[1] ?? hex[2]);
    const decimal = /^(rgb|rgba)\((.*?)\)$/.exec(value);
    if (decimal) {
      const args = decimal[2].split(',').map((s) => s.trim());
      if (
        args.length !== (decimal[1] === 'rgb' ? 3 : 4) ||
        !args.slice(0, 3).every((v) => /^\d+$/.test(v) && +v <= 255) ||
        (args.length === 4 && (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(args[3]) || +args[3] > 1))
      )
        fail('COMPOSITOR_COLOR', 'Use integer RGB bytes and alpha between 0 and 1.');
      return rgba(
        +args[0] / 255,
        +args[1] / 255,
        +args[2] / 255,
        args.length === 4 ? Math.floor(Math.fround(+args[3]) * 255) / 255 : 1,
      );
    }
    if (!/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(value))
      fail('COMPOSITOR_COLOR', 'Use #RGB, #RRGGBB, #RRGGBBAA, rgb(), rgba(), or an ARGB integer.');
  } else if (format === 'labwc') {
    if (/^#[\da-f]{3}$/i.test(value))
      value = '#' + [...value.slice(1)].map((c) => c + '0').join('');
    const percent = /^(#[\da-f]{6})\s+(\d{1,3})$/i.exec(value);
    if (percent) {
      if (+percent[2] > 100) fail('COMPOSITOR_COLOR', 'Alpha must be between 0 and 100 percent.');
      return { ...parseQtColor(percent[1]), a: +percent[2] / 100 };
    }
    const name = value.toLowerCase().replaceAll(' ', '');
    if (Object.hasOwn(x11, name)) value = x11[name as keyof typeof x11];
    if (!/^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(value))
      fail('COMPOSITOR_COLOR', 'Use an X11 name, #RGB, #RRGGBB, or #RRGGBBAA.');
  }
  if (!/^(?:#[\da-f]{3,8}|[a-z]+|(?:rgba?|hsla?)\([^@]*\))$/i.test(value))
    fail('COMPOSITOR_COLOR', 'Use a literal hexadecimal, RGB, HSL, or named color.');
  return quantize(parseGtkColor(value, 'gtk4'));
}
export function decorationValue(color: Color, path?: string): Value {
  return {
    color: quantize(color),
    origin: path ? 'explicit' : 'inherited',
    sourcePaths: path ? [path] : [],
    rule: path ? 'compositor.explicit' : 'compositor.default',
  };
}
export function completeCompositor(
  format: CompositorFormat,
  values: Record<string, Value>,
): Record<string, Value> {
  return Object.fromEntries(
    [...new Set([...Object.keys(COMPOSITOR_SPECS[format]), ...Object.keys(values)])].map((key) => [
      key,
      values[key] ?? decorationValue(parseGtkColor(COMPOSITOR_SPECS[format][key][0], 'gtk4')),
    ]),
  );
}
export function finishCompositor(
  format: CompositorFormat,
  file: InputFile,
  values: Record<string, Value>,
  options: CompositorOptions,
  extras: string[] = [],
): NativeTheme {
  if (!Object.keys(values).length)
    fail('SOURCE_MISMATCH', `This file contains no supported ${format} colors.`, {
      file: file.name,
    });
  const colors = completeCompositor(format, values);
  const root = Object.entries(COMPOSITOR_SPECS[format]).find(
    ([, spec]) => spec[1] === 'desktop' || spec[1] === 'surface',
  )![0];
  return {
    format,
    name: file.name.replace(/\.(?:lua|conf|kdl|themerc|toml)$/i, ''),
    description: '',
    variant: luminance(colors[root].color) > 0.5 ? 'light' : 'dark',
    colors,
    compositorOptions: options,
    diagnostics: [],
    extras,
  };
}
export function putGradient(
  values: Record<string, Value>,
  options: CompositorOptions,
  key: string,
  colors: Color[],
  path: string,
  angle = 180,
  space?: string,
  relativeTo?: 'window' | 'workspace-view',
) {
  if (!colors.length || colors.length > 32 || !Number.isFinite(angle))
    fail('COMPOSITOR_GRADIENT', 'Use between 1 and 32 colors and a finite gradient angle.');
  for (const old of options.gradients[key]?.stops ?? []) if (old !== key) delete values[old];
  const stops = colors.map((color, i) => {
    const stop = i ? `${key}.stop.${i + 1}` : key;
    values[stop] = decorationValue(color, `${path}${i ? `.stop.${i + 1}` : ''}`);
    return stop;
  });
  options.gradients[key] = { stops, angle, space, relativeTo };
}
export const compositorPalette = (
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
) =>
  Object.fromEntries(
    fields.map((field) => [
      field.key,
      changes[field.key] ?? (original ? field.original : field.color),
    ]),
  );
export function decorationPaint(
  key: string,
  colors: Record<string, Color>,
  options?: CompositorOptions,
): string {
  const gradient = options?.gradients[key];
  if (!gradient || gradient.stops.length < 2) return toCss(colors[key] ?? rgba(0, 0, 0, 0));
  const stops = gradient.stops.map(
    (stop, i) => `${toCss(colors[stop])}${gradient.split ? ` ${[0, 50, 50, 100][i]}%` : ''}`,
  );
  return `linear-gradient(${gradient.angle + (gradient.hyprlandAngle ? 90 : 0)}deg${gradient.space ? ` in ${gradient.space}` : ''}, ${stops.join(', ')})`;
}
const TERMINAL_ROLES: Record<Role, string> = {
  desktop: 'primary.background',
  surface: 'primary.background',
  surfaceTint: 'primary.background',
  text: 'primary.foreground',
  muted: 'primary.dim_foreground',
  activeBorder: 'normal.blue',
  inactiveBorder: 'primary.dim_foreground',
  urgent: 'normal.red',
  warning: 'normal.yellow',
  activeBg: 'selection.background',
  activeFg: 'selection.text',
  inactiveBg: 'footer_bar.background',
  inactiveFg: 'footer_bar.foreground',
  accent: 'normal.magenta',
  shadow: 'primary.background',
  inactiveShadow: 'primary.background',
  dim: 'primary.background',
  overlay: 'selection.background',
};
const KDE_ROLES: Partial<Record<Role, string>> = {
  desktop: 'Window.BackgroundNormal',
  surface: 'View.BackgroundNormal',
  surfaceTint: 'Window.BackgroundNormal',
  text: 'View.ForegroundNormal',
  muted: 'Window.ForegroundInactive',
  activeBorder: 'Window.DecorationFocus',
  inactiveBorder: 'Window.ForegroundInactive',
  urgent: 'Window.ForegroundNegative',
  warning: 'Window.ForegroundNeutral',
  activeBg: 'Selection.BackgroundNormal',
  activeFg: 'Selection.ForegroundNormal',
  inactiveBg: 'Header.BackgroundNormal',
  inactiveFg: 'Header.ForegroundInactive',
  accent: 'Window.ForegroundActive',
};
const VIC_ROLES: Partial<Record<Role, string>> = {
  desktop: 'core.background',
  surface: 'core.background',
  surfaceTint: 'core.background',
  text: 'core.foreground',
  muted: 'text.muted',
  activeBorder: 'core.accent',
  inactiveBorder: 'core.border',
  urgent: 'accents.red',
  warning: 'accents.yellow',
  activeBg: 'list.item.selection.background',
  activeFg: 'list.item.selection.foreground',
  inactiveBg: 'core.background',
  inactiveFg: 'text.muted',
  accent: 'core.accent',
};
export function compositorTerminal(source: NativeTheme): Record<string, Value> {
  if (!isCompositor(source.format)) return {};
  const result: Record<string, Value> = Object.create(null);
  for (const [key, [, role]] of Object.entries(COMPOSITOR_SPECS[source.format])) {
    const terminal = TERMINAL_ROLES[role];
    if (
      !['shadow', 'inactiveShadow', 'dim', 'overlay', 'surfaceTint'].includes(role) &&
      !result[terminal]
    )
      result[terminal] = source.colors[key];
  }
  return result;
}
export function compositorTemplate(
  target: CompositorFormat,
  source: NativeTheme,
  terminal: Record<string, Value>,
) {
  if (target === source.format)
    return { colors: source.colors, options: source.compositorOptions! };
  const values: Record<string, Value> = Object.create(null),
    options = compositorOptions();
  const compatibleSway = isSway(target) && isSway(source.format);
  if (compatibleSway) {
    options.sway = source.compositorOptions?.sway;
    for (const [key, value] of Object.entries(source.colors))
      if (/^(?:bar|output)\./.test(key)) values[key] = value;
  }
  for (const [key, [, role]] of Object.entries(COMPOSITOR_SPECS[target])) {
    let sourceKey: string | undefined;
    if (compatibleSway && Object.hasOwn(source.colors, key)) sourceKey = key;
    else if (isCompositor(source.format))
      sourceKey = Object.entries(COMPOSITOR_SPECS[source.format]).find(
        ([, spec]) => spec[1] === role,
      )?.[0];
    else
      sourceKey =
        source.format === 'kde'
          ? KDE_ROLES[role]
          : source.format === 'vicinae'
            ? VIC_ROLES[role]
            : undefined;
    const value = sourceKey
      ? source.colors[sourceKey]
      : ['shadow', 'inactiveShadow', 'dim'].includes(role)
        ? undefined
        : terminal[TERMINAL_ROLES[role]];
    if (value)
      values[key] = {
        ...value,
        color: quantize(
          isSway(target) && key.startsWith('output.')
            ? composite(value.color, rgba(0, 0, 0))
            : role === 'surfaceTint'
              ? {
                  ...value.color,
                  a: value.color.a * parseGtkColor(COMPOSITOR_SPECS[target][key][0], 'gtk4').a,
                }
              : value.color,
        ),
        derived: undefined,
        nativeLiteral: undefined,
        cellReference: undefined,
        gtkExpression: undefined,
      };
    const gradient = sourceKey ? source.compositorOptions?.gradients[sourceKey] : undefined;
    if (gradient && ['hyprland', 'niri'].includes(target) && gradientCapable(target, key)) {
      const stops =
        target === 'niri' ? [gradient.stops[0], gradient.stops.at(-1)!] : gradient.stops;
      options.gradients[key] = {
        ...gradient,
        split: undefined,
        space: target === 'niri' ? (gradient.space ?? 'srgb') : 'oklab',
        angle:
          (((gradient.angle +
            (gradient.hyprlandAngle ? 90 : 0) -
            (target === 'hyprland' ? 90 : 0)) %
            360) +
            360) %
          360,
        hyprlandAngle: target === 'hyprland' ? true : undefined,
        relativeTo: target === 'niri' ? (gradient.relativeTo ?? 'window') : undefined,
        stops: stops.map((stop, i) => {
          const dest = i ? `${key}.stop.${i + 1}` : key;
          values[dest] = { ...source.colors[stop] };
          return dest;
        }),
      };
    }
  }
  return { colors: completeCompositor(target, values), options };
}
export function gradientCapable(format: CompositorFormat, key: string): boolean {
  return format === 'hyprland'
    ? /(?:\.col\.(?!splash)|^decoration\.(?:shadow|glow)\.)/.test(key)
    : format === 'niri' &&
        /\.(?:(?:active|inactive|urgent)-color|insert-hint\.color)$/.test(key) &&
        !key.includes('.shadow.');
}
export function compositorChecks(
  format: CompositorFormat,
  colors: Record<string, Color>,
  options?: CompositorOptions,
): ContrastCheck[] {
  const pairs: string[][] =
    format === 'umbriel'
      ? [
          'text_primary',
          'text_muted',
          'accent_primary',
          'accent_secondary',
          'warning',
          'error',
        ].map((key) => [
          UMBRIEL_LABELS[`colors.${key}` as keyof typeof UMBRIEL_LABELS],
          `colors.${key}`,
          'colors.background',
        ])
      : isSway(format)
        ? [
            ...Object.keys(format === 'scroll' ? SCROLL_CLIENTS : SWAY_CLIENTS).map((state) => [
              `${state.replaceAll('_', ' ')} window title`,
              `client.${state}.text`,
              `client.${state}.background`,
            ]),
            ...(format === 'scroll'
              ? [
                  ['Jump labels', 'jump_labels_color', 'jump_labels_background'],
                  ['Workspace labels', 'workspace_labels_color', 'workspace_labels_background'],
                ]
              : []),
            ...(options?.sway?.bars ?? []).flatMap(({ id, prefix }) => [
              [`${id} status text`, `${prefix}.statusline`, `${prefix}.background`],
              [
                `${id} focused status text`,
                `${prefix}.focused_statusline`,
                `${prefix}.focused_background`,
              ],
              ...[
                'focused_workspace',
                'active_workspace',
                'inactive_workspace',
                'urgent_workspace',
                'binding_mode',
              ].map((state) => [
                `${id} ${state.replaceAll('_', ' ')}`,
                `${prefix}.${state}.text`,
                `${prefix}.${state}.background`,
              ]),
            ]),
          ]
        : format === 'mango'
          ? ['jump_label', 'group_bar'].flatMap((prefix) =>
              ['', 'focus_'].map((state) => [
                `${prefix.replaceAll('_', ' ')} ${state ? 'active' : 'inactive'}`,
                `${prefix}_decorate_${state}fg_color`,
                `${prefix}_decorate_${state}bg_color`,
              ]),
            )
          : format === 'labwc'
            ? [
                ...['active', 'inactive'].map((state) => [
                  `${state} window title`,
                  `window.${state}.label.text.color`,
                  `window.${state}.title.bg.color`,
                ]),
                ['Menu text', 'menu.items.text.color', 'menu.items.bg.color'],
                [
                  'Selected menu text',
                  'menu.items.active.text.color',
                  'menu.items.active.bg.color',
                ],
                ['Menu title', 'menu.title.text.color', 'menu.title.bg.color'],
                ['Window switcher', 'osd.label.text.color', 'osd.bg.color'],
              ]
            : [];
  // Hyprland group titles can sit over arbitrary client surfaces; Niri draws no text.
  return pairs.map(([label, fg, bg]) => {
    const gradient = options?.gradients[bg],
      stops = (gradient?.stops ?? [bg]).map((key) => colors[key]);
    const samples = [...stops];
    // Cairo's title gradients interpolate premultiplied sRGB. Check their interiors
    // as well as the endpoints; opposing saturated endpoints can have a darker middle.
    for (let i = 1; i < stops.length; i++) {
      if (gradient?.split && i === 2) continue;
      const left = stops[i - 1],
        right = stops[i];
      for (let step = 1; step < 32; step++) {
        const t = step / 32,
          a = left.a * (1 - t) + right.a * t;
        const component = (key: 'r' | 'g' | 'b') =>
          a ? (left[key] * left.a * (1 - t) + right[key] * right.a * t) / a : 0;
        samples.push(rgba(component('r'), component('g'), component('b'), a));
      }
    }
    const ratio = samples.some((sample) => sample.a < 1)
      ? null
      : Math.min(...samples.map((background) => contrast(colors[fg], background, background)!));
    return {
      id: `${fg}/${bg}`,
      label,
      foreground: fg,
      background: bg,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      backing: ratio === null ? rgba(0, 0, 0, 0) : colors[bg],
    };
  });
}

export function compositorLabel(key: string): string | undefined {
  if (Object.hasOwn(UMBRIEL_LABELS, key)) return UMBRIEL_LABELS[key as keyof typeof UMBRIEL_LABELS];
  const sway = swayLabel(key);
  if (sway) return sway;
  const format = COMPOSITOR_FORMATS.find((format) =>
    Object.hasOwn(COMPOSITOR_SPECS[format], key.replace(/\.stop\.\d+$/, '')),
  );
  if (!format) return;
  let label = key
    .replace(/^general\.col\./, '')
    .replace(/^misc\./, '')
    .replace(/^decoration\./, '')
    .replace(/^layout\./, '')
    .replace(/^colors\./, '')
    .replace(/^group\.groupbar\./, 'group tab ')
    .replace(/^group\.col\./, 'group ')
    .replace(/^window\./, '')
    .replace(/jump_label_decorate_/, 'jump label ')
    .replace(/group_bar_decorate_/, 'group tab ')
    .replace(/\.col\./, ' ')
    .replace(/(?:^|[._ ])bg(?=[._ ]|$)/g, ' background')
    .replace(/(?:^|[._ ])fg(?=[._ ]|$)/g, ' text')
    .replace(/label\.text/, 'text')
    .replace(/button\.unpressed\.image/, 'buttons')
    .replace(/(?:[._ ]color|color)(?=\.|$)/g, '')
    .replace(/[._-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const names: Record<string, string> = {
    root: 'Desktop background',
    focus: 'Active window border',
    border: 'Inactive window border',
    urgent: 'Urgent window border',
    shadows: 'Window shadow',
    drop: 'Drop overlay',
    split: 'Split border',
    maximizescreen: 'Maximized window border',
    scratchpad: 'Scratchpad border',
    global: 'Global window border',
    overlay: 'Overlay window border',
    background: 'Desktop background',
  };
  return names[label] ?? label.replace(/^./, (c) => c.toUpperCase());
}
