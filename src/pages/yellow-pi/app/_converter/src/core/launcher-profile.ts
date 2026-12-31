import { completeGtk } from '../adapters/gtk';
import { qtTemplate, QT_GROUPS, QT_ROLES, type QtRole } from './qt-profile';
import { gtkKey, type GtkRole } from './gtk-profile';
import { graphicsAsGtk } from './graphics-profile';
import { contrast, mix, quantize, rgba } from './color';
import {
  TEXT_CONTRAST_TARGET,
  type Color,
  type ContrastCheck,
  type Format,
  type NativeTheme,
  type Value,
} from './types';
import defaults from './heroic-defaults.json' with { type: 'json' };

export type LauncherFormat = 'heroic' | 'prism';
export const isLauncher = (format: Format): format is LauncherFormat =>
  format === 'heroic' || format === 'prism';
// Native Heroic variables grouped by their actual visual role, not by hue.
const groups: Partial<Record<GtkRole, string>> = {
  windowBg: 'background body-background current-background background-secondary',
  viewBg: 'background-darker background-darker-80 modal-background search-bar-background',
  windowFg:
    'text-default text-title text-gametitle brand-text-01 brand-text-02 brand-text-03 brand-text-04 brand-text-05',
  viewFg: 'text-log',
  mutedFg:
    'text-secondary navbar-inactive action-icon icon-disabled disabled-button-overlay neutral-05 base-06',
  buttonFg: 'text-tertiary',
  buttonBg:
    'background-lighter input-background icons-background search-bar-border neutral-03 osk-button-background',
  buttonHoverBg: 'neutral-04 text-quartenary',
  sidebarBg: 'navbar-background',
  sidebarFg: 'navbar-active navbar-accent',
  selectedBg: 'navbar-active-background',
  accentBg:
    'accent accent-02 primary primary-button play-button brand-primary alphabet-filter-accent-color button-stroke titlebar-symbol-color',
  accentFg: 'neutral-01',
  link: 'link-highlight text-hover action-icon-hover action-icon-active accent-overlay primary-hover primary-active brand-primary-hover alphabet-filter-accent-hover',
  success:
    'success success-hover status-success status-success-hover success-button anticheat-supported',
  warning:
    'status-warning status-warning-hover tertiary-button tertiary-button-overlay cancel-button cancel-button-overlay text-warning text-pause-cancel',
  error:
    'danger danger-hover status-danger status-danger-hover text-danger anticheat-broken anticheat-denied',
  accent: 'status-info status-info-hover anticheat-planned',
  border: 'divider modal-border neutral-06',
  headerBg: 'titlebar-color',
  cardBg: 'gamecard-title-color',
  cardFg: 'neutral-07 neutral-08',
  popoverBg: 'osk-background',
  entryBorder: 'osk-button-border',
  unfocusedBg: 'controller-hints-background',
  disabledBg: 'disabled-button',
  unfocusedFg:
    'status-default status-default-hover status-denied anticheat-running anticheat-unknown',
  destructiveBg: 'download-button download-button-overlay',
  tooltipBg:
    'secondary secondary-button secondary-button-overlay install-button brand-secondary brand-secondary-hover secondary-hover secondary-active',
};
export const HEROIC_ROLES: Record<string, GtkRole> = Object.fromEntries(
  Object.entries(groups).flatMap(([role, names]) =>
    names!.split(' ').map((name) => [`--${name}`, role as GtkRole]),
  ),
);
// Neutral surfaces and backdrop alpha have distinct mappings.
HEROIC_ROLES['--neutral-02'] = 'windowBg';
HEROIC_ROLES['--modal-backdrop'] = 'windowBg';
HEROIC_ROLES['--eighty-percent-black'] = 'windowBg';
HEROIC_ROLES['--sixty-percent-black'] = 'windowBg';
export const HEROIC_KEYS = [...new Set([...Object.keys(defaults), ...Object.keys(HEROIC_ROLES)])];
export const PRISM_ROLES = [
  'Window',
  'WindowText',
  'Base',
  'AlternateBase',
  'ToolTipBase',
  'ToolTipText',
  'Text',
  'Button',
  'ButtonText',
  'BrightText',
  'Link',
  'Highlight',
  'HighlightedText',
] as const satisfies readonly QtRole[];
export const PRISM_LEVELS = ['Message', 'Launcher', 'Debug', 'Warning', 'Error', 'Fatal'] as const;
export const PRISM_KEYS = [
  ...PRISM_ROLES.map((r) => `colors.${r}`),
  'colors.fadeColor',
  ...PRISM_LEVELS.flatMap((r) => [`logColors.${r}`, `logColors.${r}Highlight`]),
];
const fixed = (v: Value): Value => ({
  color: v.color,
  sourcePaths: v.sourcePaths,
  origin: v.origin,
  rule: v.rule,
});

export function launcherAsDesktop(source: NativeTheme): NativeTheme {
  if (!isLauncher(source.format)) return graphicsAsGtk(source);
  if (source.format === 'heroic') {
    const colors: Record<string, Value> = {};
    for (const [key, role] of Object.entries(HEROIC_ROLES))
      if (source.colors[key]) colors[gtkKey('gtk3', role)] ??= fixed(source.colors[key]);
    for (const [role, key] of [
      ['windowBg', '--body-background'],
      ['windowFg', '--text-default'],
      ['viewFg', '--text-default'],
      ['sidebarFg', '--navbar-active'],
      ['selectedFg', '--navbar-active'],
      ['selectedBg', '--navbar-active-background'],
      ['accentFg', '--text-tertiary'],
    ] as const)
      colors[gtkKey('gtk3', role)] = fixed(source.colors[key]);
    return { ...source, format: 'gtk3', colors: completeGtk(colors, 'gtk3', source.variant) };
  }
  const colors: Record<string, Value> = {};
  // Other QPalette roles are related approximations; Prism's manifest only controls 13.
  for (const group of QT_GROUPS)
    for (const role of QT_ROLES) {
      const native =
        source.colors[`colors.${role}`] ??
        source.colors[
          `colors.${role === 'Accent' ? 'Highlight' : role === 'LinkVisited' ? 'Link' : role === 'PlaceholderText' ? 'Text' : 'Window'}`
        ];
      colors[`${group}.${role}`] = {
        ...fixed(native),
        color:
          group === 'Disabled' && (PRISM_ROLES as readonly string[]).includes(role)
            ? quantize(
                mix(
                  native.color,
                  source.colors['colors.fadeColor'].color,
                  source.prismOptions?.fadeAmount ?? 0.5,
                ),
              )
            : native.color,
      };
    }
  return { ...source, format: 'qt', colors };
}

export function launcherFromPalette(
  format: LauncherFormat,
  source: NativeTheme,
  terminal: Record<string, Value>,
  gtk: Record<string, Value>,
): Record<string, Value> {
  if (source.format === format) return source.colors;
  gtk = completeGtk(gtk, 'gtk3', source.variant);
  if (format === 'heroic') {
    const colors = Object.fromEntries(
      HEROIC_KEYS.map((key) => [key, fixed(gtk[gtkKey('gtk3', HEROIC_ROLES[key] ?? 'windowBg')])]),
    );
    // Heroic uses its tertiary text on bright action buttons. Keep that pair together.
    for (const key of [
      '--play-button',
      '--primary-button',
      '--install-button',
      '--secondary-button',
      '--success-button',
    ])
      colors[key] = fixed(gtk[gtkKey('gtk3', 'accentBg')]);
    colors['--text-tertiary'] = fixed(gtk[gtkKey('gtk3', 'accentFg')]);
    colors['--navbar-active'] = fixed(gtk[gtkKey('gtk3', 'selectedFg')]);
    colors['--text-gametitle'] = fixed(gtk[gtkKey('gtk3', 'viewFg')]);
    colors['--gamecard-title-color'] = fixed(gtk[gtkKey('gtk3', 'viewBg')]);
    for (const key of ['--eighty-percent-black', '--sixty-percent-black', '--modal-backdrop'])
      colors[key] = {
        ...colors[key],
        color: rgba(0, 0, 0, key === '--sixty-percent-black' ? 0.6 : 0.8),
      };
    colors['--controller-hints-background'] = {
      ...colors['--controller-hints-background'],
      color: rgba(0, 0, 0, 0),
    };
    return readableGenerated(format, colors);
  }
  const palette = qtTemplate(launcherAsDesktop(source), terminal);
  const colors: Record<string, Value> = Object.fromEntries(
    PRISM_ROLES.map((role) => [`colors.${role}`, fixed(palette[`Active.${role}`])]),
  );
  colors['colors.fadeColor'] = fixed(palette['Active.Window']);
  for (const level of PRISM_LEVELS) {
    const role: GtkRole =
      level === 'Error' || level === 'Fatal'
        ? 'error'
        : level === 'Warning'
          ? 'warning'
          : level === 'Debug'
            ? 'success'
            : level === 'Launcher'
              ? 'accent'
              : 'viewFg';
    colors[`logColors.${level}`] = fixed(gtk[gtkKey('gtk3', role)]);
    colors[`logColors.${level}Highlight`] = fixed(palette['Active.Base']);
  }
  return readableGenerated(format, colors);
}

function readableGenerated(format: LauncherFormat, values: Record<string, Value>) {
  const colors = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.color]),
  );
  for (const check of launcherChecks(format, colors)) {
    if (check.passes !== false || colors[check.background].a < 1) continue;
    const original = colors[check.foreground],
      background = colors[check.background];
    const black = rgba(0, 0, 0),
      white = rgba(1, 1, 1);
    const toward =
      (contrast(black, background, background) ?? 0) >
      (contrast(white, background, background) ?? 0)
        ? black
        : white;
    for (let step = 1; step <= 100; step++) {
      const candidate = quantize(mix(original, toward, step / 100));
      if ((contrast(candidate, background, background) ?? 0) >= TEXT_CONTRAST_TARGET + 0.05) {
        values[check.foreground] = {
          ...values[check.foreground],
          color: candidate,
          rule: values[check.foreground].rule + '.launcher-readable',
        };
        colors[check.foreground] = candidate;
        break;
      }
    }
  }
  return values;
}

export const launcherLabel = (key: string) => key.replace(/^--/, '').replace(/[-.]/g, ' ');
export function launcherChecks(
  format: LauncherFormat,
  colors: Record<string, Color>,
): ContrastCheck[] {
  const pairs =
    format === 'heroic'
      ? [
          ['Library text', '--text-default', '--body-background'],
          ['Secondary text', '--text-secondary', '--body-background'],
          ['Sidebar', '--navbar-inactive', '--navbar-background'],
          ['Selected navigation', '--navbar-active', '--navbar-active-background'],
          ['Game title', '--text-secondary', '--gamecard-title-color'],
          ['Add game', '--text-tertiary', '--accent'],
          ['Play button', '--text-tertiary', '--play-button'],
          ['Install button', '--text-tertiary', '--install-button'],
          ['Search', '--text-secondary', '--input-background'],
          ['Library status', '--success', '--body-background'],
        ]
      : [
          ['Window text', 'colors.WindowText', 'colors.Window'],
          ['Instance text', 'colors.Text', 'colors.Base'],
          ['Selected instance', 'colors.HighlightedText', 'colors.Highlight'],
          ['Button', 'colors.ButtonText', 'colors.Button'],
          ['Tooltip', 'colors.ToolTipText', 'colors.ToolTipBase'],
          ['Link', 'colors.Link', 'colors.Base'],
          ...PRISM_LEVELS.filter(
            (r) => colors[`logColors.${r}`] && colors[`logColors.${r}Highlight`],
          ).map((r) => [`${r} log`, `logColors.${r}`, `logColors.${r}Highlight`]),
        ];
  const root = colors[format === 'heroic' ? '--body-background' : 'colors.Window'];
  const backing = root.a < 1 ? rgba(0, 0, 0, 0) : root;
  return pairs.map(([label, foreground, background]) => {
    const ratio = contrast(colors[foreground], colors[background], backing);
    return {
      id: `${foreground}/${background}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
