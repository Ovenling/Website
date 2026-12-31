import { completeGtk } from '../adapters/gtk';
import { contrast, mix, rgba } from './color';
import { GTK_CHECKS, gtkKey, gtkLabel, type GtkRole } from './gtk-profile';
import type { Color, ContrastCheck, Format, NativeTheme, Value, Variant } from './types';
import { TEXT_CONTRAST_TARGET } from './types';

export type GraphicsFormat = 'gimp' | 'inkscape';
export const isGraphics = (format: Format): format is GraphicsFormat =>
  format === 'gimp' || format === 'inkscape';

// GIMP 3.2 Default's actual palette names. Canvas/document colors are not UI colors.
export const GIMP_ROLES = {
  'fg-color': 'windowFg',
  'bg-color': 'windowBg',
  'border-color': 'border',
  'dimmed-fg-color': 'mutedFg',
  'disabled-fg-color': 'mutedFg',
  'disabled-button-color': 'mutedFg',
  'hover-color': 'buttonHoverBg',
  'widget-bg-color': 'buttonBg',
  'selected-color': 'selectedBg',
  'extreme-bg-color': 'viewBg',
  'extreme-selected-color': 'selectedBg',
  'strong-border-color': 'border',
  'stronger-border-color': 'entryBorder',
  'edge-border-color': 'headerBorder',
  'scrollbar-slider-color': 'mutedFg',
  'scrollbar-trough-color': 'windowBg',
  'ruler-color': 'headerBg',
} as const satisfies Record<string, GtkRole>;
export const GIMP_KEYS = Object.keys(GIMP_ROLES) as (keyof typeof GIMP_ROLES)[];
const defaults = {
  dark: [
    '#dcdcdc',
    '#3c3c3c',
    '#1a1a1a',
    '#9b9b9b',
    '#919191',
    '#646464',
    '#646464',
    '#2a2a2a',
    '#1e1e1e',
    '#242424',
    '#373737',
    '#282828',
    '#4b4b4b',
    '#1a1a1a',
    '#8c8c8c',
    '#3c3c3c',
    'rgba(35,35,35,0.3)',
  ],
  light: [
    '#000000',
    '#ebebeb',
    '#dcdcdc',
    '#646464',
    '#6e6e6e',
    '#c8c8c8',
    '#fafafa',
    '#dcdcdc',
    '#fafafa',
    '#fafafa',
    '#dcdcdc',
    '#c8c8c8',
    '#b9b9b9',
    '#b9b9b9',
    '#6e6e6e',
    '#fafafa',
    'rgba(220,220,220,0.3)',
  ],
  gray: [
    '#000000',
    '#777777',
    '#646464',
    '#1e1e1e',
    '#3c3c3c',
    '#505050',
    '#bbbbbb',
    '#646464',
    '#898989',
    '#898989',
    '#656565',
    '#505050',
    '#3c3c3c',
    '#3c3c3c',
    '#3c3c3c',
    '#bbbbbb',
    'rgba(100,100,100,0.3)',
  ],
};
import { parseGtkColor } from './gtk-color';
export function gimpDefaults(scheme: keyof typeof defaults): Record<string, Value> {
  return Object.fromEntries(
    GIMP_KEYS.map((key, i) => [
      key,
      {
        color: parseGtkColor(defaults[scheme][i], 'gtk3'),
        origin: 'inherited',
        sourcePaths: [],
        rule: `gimp.default.${scheme}.${key}`,
      },
    ]),
  );
}

export function graphicsAsGtk(source: NativeTheme): NativeTheme {
  if (!isGraphics(source.format)) return source;
  if (source.format === 'inkscape') return { ...source, format: 'gtk3' };
  const mapped: Record<string, Value> = {};
  for (const key of GIMP_KEYS) mapped[gtkKey('gtk3', GIMP_ROLES[key])] ??= source.colors[key];
  for (const role of [
    'viewFg',
    'buttonFg',
    'selectedFg',
    'headerFg',
    'sidebarFg',
    'tooltipFg',
  ] as GtkRole[])
    mapped[gtkKey('gtk3', role)] = source.colors['fg-color'];
  mapped[gtkKey('gtk3', 'selectedBg')] = source.colors['extreme-selected-color'];
  mapped[gtkKey('gtk3', 'sidebarBg')] = source.colors['bg-color'];
  return { ...source, format: 'gtk3', colors: completeGtk(mapped, 'gtk3', source.variant) };
}

export function graphicsFromGtk(
  format: GraphicsFormat,
  palette: Record<string, Value>,
  variant: Variant,
) {
  const gtk = completeGtk(palette, 'gtk3', variant);
  if (format === 'inkscape') return gtk;
  const values = Object.fromEntries(
    GIMP_KEYS.map((key) => [
      key,
      {
        ...gtk[gtkKey('gtk3', GIMP_ROLES[key])],
        gtkExpression: undefined,
      },
    ]),
  );
  // GIMP uses its common foreground on selected surfaces, not selection foreground.
  for (const key of ['selected-color', 'extreme-selected-color', 'hover-color']) {
    values[key] = {
      ...values[key],
      color: mix(values['bg-color'].color, values[key].color, 0.14),
      rule: `${values[key].rule}.gimp-subtle-selection`,
    };
  }
  return values;
}

export const graphicsLabel = (key: string) =>
  gtkLabel(key) ?? key.replace(/-/g, ' ').replace(/^./, (x) => x.toUpperCase());
export function graphicsChecks(
  format: GraphicsFormat,
  colors: Record<string, Color>,
): ContrastCheck[] {
  const root = colors[format === 'gimp' ? 'bg-color' : gtkKey('gtk3', 'windowBg')];
  const pairs =
    format === 'gimp'
      ? [
          ['Interface text', 'fg-color', 'bg-color'],
          ['Dock text', 'fg-color', 'extreme-bg-color'],
          ['Selected layer', 'fg-color', 'extreme-selected-color'],
          ['Selected tool', 'fg-color', 'selected-color'],
          ['Hovered button', 'fg-color', 'hover-color'],
          ['Tool options', 'fg-color', 'widget-bg-color'],
          ['Muted text', 'dimmed-fg-color', 'bg-color'],
        ]
      : GTK_CHECKS.map(([label, fg, bg]) => [label, gtkKey('gtk3', fg), gtkKey('gtk3', bg)]);
  return pairs.map(([label, foreground, background]) => {
    const ratio = contrast(
      colors[foreground],
      colors[background],
      root.a < 1 ? rgba(0, 0, 0, 0) : root,
    );
    return {
      id: `${foreground}/${background}`,
      label,
      foreground,
      background,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      backing: root.a < 1 ? rgba(0, 0, 0, 0) : root,
    };
  });
}
