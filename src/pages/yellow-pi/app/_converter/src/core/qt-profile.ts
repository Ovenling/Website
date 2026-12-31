import { composite, contrast, mix, parseQtColor, quantize, rgba } from './color';
import { BLENDER_QT } from './blender-roles';
import { gtkKey, isGtk, type GtkRole } from './gtk-profile';
import {
  TEXT_CONTRAST_TARGET,
  type Color,
  type ContrastCheck,
  type Field,
  type NativeTheme,
  type Value,
} from './types';

// QPalette::ColorRole order is part of the qt5ct/qt6ct file format. NoRole
// occupies an unused slot in the file and is deliberately not an editable color.
export const QT_SLOTS = [
  'WindowText',
  'Button',
  'Light',
  'Midlight',
  'Dark',
  'Mid',
  'Text',
  'BrightText',
  'ButtonText',
  'Base',
  'Window',
  'Shadow',
  'Highlight',
  'HighlightedText',
  'Link',
  'LinkVisited',
  'AlternateBase',
  'NoRole',
  'ToolTipBase',
  'ToolTipText',
  'PlaceholderText',
  'Accent',
] as const;
export const QT_ROLES = QT_SLOTS.filter((role) => role !== 'NoRole');
export type QtRole = (typeof QT_ROLES)[number];
export const QT_GROUPS = ['Active', 'Inactive', 'Disabled'] as const;
export type QtGroup = (typeof QT_GROUPS)[number];
export const qtKey = (group: QtGroup, role: QtRole) => `${group}.${role}`;
export const QT_KEYS = QT_GROUPS.flatMap((group) => QT_ROLES.map((role) => qtKey(group, role)));
export const qtGroupKey = (group: QtGroup) => `${group.toLowerCase()}_colors`;

const labels: Record<QtRole, string> = {
  WindowText: 'window text',
  Window: 'window background',
  Button: 'button background',
  ButtonText: 'button text',
  Light: 'light edge',
  Midlight: 'light middle edge',
  Dark: 'dark edge',
  Mid: 'middle edge',
  Shadow: 'shadow',
  Text: 'view text',
  BrightText: 'bright text',
  Base: 'view background',
  AlternateBase: 'alternate row background',
  Highlight: 'selected row background',
  HighlightedText: 'selected row text',
  Link: 'link text',
  LinkVisited: 'visited link text',
  ToolTipBase: 'tooltip background',
  ToolTipText: 'tooltip text',
  PlaceholderText: 'placeholder text',
  Accent: 'accent',
};
export function qtLabel(key: string): string | undefined {
  const [group, role] = key.split('.');
  return QT_GROUPS.includes(group as QtGroup) && Object.hasOwn(labels, role)
    ? `${group} ${labels[role as QtRole]}`
    : undefined;
}
export const QT_KDE: Partial<Record<QtRole, string>> = {
  Window: 'Window.BackgroundNormal',
  WindowText: 'Window.ForegroundNormal',
  Base: 'View.BackgroundNormal',
  Text: 'View.ForegroundNormal',
  AlternateBase: 'View.BackgroundAlternate',
  Button: 'Button.BackgroundNormal',
  ButtonText: 'Button.ForegroundNormal',
  Highlight: 'Selection.BackgroundNormal',
  HighlightedText: 'Selection.ForegroundNormal',
  Link: 'View.ForegroundLink',
  LinkVisited: 'View.ForegroundVisited',
  ToolTipBase: 'Tooltip.BackgroundNormal',
  ToolTipText: 'Tooltip.ForegroundNormal',
  PlaceholderText: 'View.ForegroundInactive',
  Accent: 'View.DecorationFocus',
};
export const QT_VIC: Partial<Record<QtRole, string>> = {
  Window: 'core.background',
  WindowText: 'core.foreground',
  Base: 'input.background',
  Text: 'text.default',
  AlternateBase: 'core.secondary_background',
  Button: 'button.primary.background',
  ButtonText: 'button.primary.foreground',
  Highlight: 'list.item.selection.background',
  HighlightedText: 'list.item.selection.foreground',
  Link: 'text.links.default',
  LinkVisited: 'text.links.visited',
  ToolTipBase: 'tooltip.background',
  ToolTipText: 'tooltip.foreground',
  PlaceholderText: 'text.placeholder',
  Accent: 'core.accent',
  Mid: 'core.border',
};
export const QT_GTK: Partial<Record<QtRole, GtkRole>> = {
  Window: 'windowBg',
  WindowText: 'windowFg',
  Base: 'viewBg',
  Text: 'viewFg',
  AlternateBase: 'cardBg',
  Button: 'buttonBg',
  ButtonText: 'buttonFg',
  Highlight: 'selectedBg',
  HighlightedText: 'selectedFg',
  Link: 'link',
  LinkVisited: 'visitedLink',
  ToolTipBase: 'tooltipBg',
  ToolTipText: 'tooltipFg',
  PlaceholderText: 'mutedFg',
  Accent: 'accentBg',
  Mid: 'border',
};
export const QT_TERMINAL: Partial<Record<QtRole, string>> = {
  Window: 'primary.background',
  WindowText: 'primary.foreground',
  Base: 'primary.background',
  Text: 'primary.foreground',
  Button: 'footer_bar.background',
  ButtonText: 'footer_bar.foreground',
  Highlight: 'selection.background',
  HighlightedText: 'selection.text',
  Link: 'normal.blue',
  LinkVisited: 'normal.magenta',
  PlaceholderText: 'primary.dim_foreground',
  Accent: 'normal.blue',
};
export const qtSourceKey = (role: QtRole) =>
  qtKey(role.startsWith('ToolTip') ? 'Inactive' : 'Active', role);
const fixed = (value: Value): Value => ({
  color: value.color,
  origin: value.origin,
  sourcePaths: value.sourcePaths,
  rule: value.rule,
});

/** The generated bevels and disabled shades are Yellow Pi mappings, not host-style defaults. */
export function qtTemplate(
  source: NativeTheme,
  terminal: Record<string, Value>,
): Record<string, Value> {
  if (source.format === 'qt') return source.colors;
  const values: Record<string, Value> = Object.create(null);
  const native =
    source.format === 'blender'
      ? BLENDER_QT
      : source.format === 'kde'
        ? QT_KDE
        : source.format === 'vicinae'
          ? QT_VIC
          : undefined;
  const put = (key: string, value?: Value) => {
    if (value) values[key] = fixed(value);
  };
  for (const role of QT_ROLES) {
    const from = native?.[role];
    const gtkRole = QT_GTK[role];
    const value = from
      ? source.colors[from]
      : isGtk(source.format) && gtkRole
        ? source.colors[gtkKey(source.format, gtkRole)]
        : undefined;
    // Terminal footer bars often invert foreground/background. Ordinary Qt
    // buttons belong to the window surface rather than that status highlight.
    const fallback =
      role === 'Button'
        ? 'primary.background'
        : role === 'ButtonText'
          ? 'primary.foreground'
          : QT_TERMINAL[role];
    put(qtKey('Active', role), value ?? (fallback ? terminal[fallback] : undefined));
  }
  const related = (key: string, from: string, color = values[from].color) => {
    if (!values[key])
      values[key] = {
        ...fixed(values[from]),
        color: quantize(color),
        origin: 'inherited',
        rule: `qt.related.${from}`,
      };
  };
  related(
    'Active.AlternateBase',
    'Active.Base',
    mix(values['Active.Base'].color, values['Active.Text'].color, 0.06),
  );
  related('Active.ToolTipBase', 'Active.Window');
  related('Active.ToolTipText', 'Active.WindowText');
  related('Active.BrightText', 'Active.Text', rgba(1, 1, 1));
  for (const [role, color, amount] of [
    ['Light', '#FFFFFF', 0.38],
    ['Midlight', '#FFFFFF', 0.18],
    ['Dark', '#000000', 0.35],
    ['Mid', '#000000', 0.2],
    ['Shadow', '#000000', 0.7],
  ] as const)
    related(
      `Active.${role}`,
      'Active.Button',
      mix(values['Active.Button'].color, parseQtColor(color), amount),
    );
  for (const group of ['Inactive', 'Disabled'] as const) {
    for (const role of QT_ROLES) related(qtKey(group, role), qtKey('Active', role));
  }
  if (isGtk(source.format)) {
    for (const [key, role] of [
      ['Inactive.Window', 'unfocusedBg'],
      ['Inactive.WindowText', 'unfocusedFg'],
      ['Disabled.Window', 'disabledBg'],
      ['Disabled.Button', 'disabledBg'],
      ['Disabled.Base', 'disabledBg'],
    ] as const)
      put(key, source.colors[gtkKey(source.format, role)]);
  }
  for (const [role, background, kdeGroup] of [
    ['WindowText', 'Window', 'Window'],
    ['Text', 'Base', 'View'],
    ['ButtonText', 'Button', 'Button'],
    ['HighlightedText', 'Highlight', 'Selection'],
  ] as const) {
    const value =
      source.format === 'kde'
        ? source.colors[`${kdeGroup}.ForegroundInactive`]
        : isGtk(source.format)
          ? source.colors[gtkKey(source.format, 'mutedFg')]
          : undefined;
    const key = qtKey('Disabled', role),
      original = values[qtKey('Active', role)];
    values[key] = value
      ? fixed(value)
      : {
          ...fixed(original),
          color: quantize(mix(original.color, values[qtKey('Disabled', background)].color, 0.55)),
          origin: 'inherited',
          rule: `qt.disabled.${role}`,
        };
  }
  return Object.fromEntries(QT_KEYS.map((key) => [key, values[key]]));
}

export function qtPalette(
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
): Record<string, Color> {
  return Object.fromEntries(
    fields.map((field) => [
      field.key,
      original ? field.original : (changes[field.key] ?? field.color),
    ]),
  );
}

export function qtChecks(colors: Record<string, Color>): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  // Disabled widgets are intentionally subdued. Tooltips always use Inactive.
  for (const group of ['Active', 'Inactive'] as const) {
    const window = colors[qtKey(group, 'Window')];
    const backing = window.a < 1 ? rgba(0, 0, 0, 0) : window;
    for (const [label, fg, bg] of [
      ['window text', 'WindowText', 'Window'],
      ['view text', 'Text', 'Base'],
      ['alternate row text', 'Text', 'AlternateBase'],
      ['button text', 'ButtonText', 'Button'],
      ['selected row text', 'HighlightedText', 'Highlight'],
      ['placeholder text', 'PlaceholderText', 'Base'],
      ['link text', 'Link', 'Base'],
      ['visited link text', 'LinkVisited', 'Base'],
      ...(group === 'Inactive' ? [['tooltip text', 'ToolTipText', 'ToolTipBase']] : []),
    ]) {
      const foreground = `${group}.${fg}`,
        background = `${group}.${bg}`;
      const ratio = contrast(colors[foreground], colors[background], composite(window, backing));
      checks.push({
        id: `qt-${foreground}-${background}`,
        label: `${group} ${label}`,
        foreground,
        background,
        backing,
        ratio,
        passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
      });
    }
  }
  return checks;
}
