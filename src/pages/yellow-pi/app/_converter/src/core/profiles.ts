import { blenderLabel } from './blender-profile';
import { compositorLabel } from './compositor-profile';
import { qtLabel } from './qt-profile';
import { gtkLabel } from './gtk-profile';
import type { Format, Variant } from './types';
import { BTOP_LABELS, type BtopKey } from './btop-profile';
import { ALACRITTY_LABELS, type AlacrittyKey } from './alacritty-profile';

export const PROFILES: Record<Format, string> = {
  kde: 'kde-kf6.18-v1',
  vicinae: 'vicinae-d3abfbc-v1',
  btop: 'btop-1.4.7-v1',
  blender: 'blender-5.1.1-theme-v1',
  gimp: 'gimp-3.2-default-css-v1',
  inkscape: 'inkscape-1.4.4-gtk3-css-v1',
  heroic: 'heroic-a8b5a87-css-colors-v1',
  prism: 'prism-df96e1c-json-palette-v1',
  bat: 'bat-0.26.1-syntect-5.3-tmtheme-v1',
  fzf: 'fzf-0.74.4-colors-v1',
  fuzzel: 'fuzzel-1.15.0-colors-v1',
  driftwm: 'driftwm-colors-2026-09-v1',
  walker: 'walker-default-palette-2026-09-v1',
  'ytm-player': 'ytm-player-theme-2026-09-v1',
  glow: 'glow-3-glamour-2-style-v2',
  herdr: 'herdr-0.8-theme-custom-v3',
  halloy: 'halloy-2026.8-theme-v2',
  konsole: 'konsole-colorscheme-v2',
  nchat: 'nchat-color-conf-v2',
  'pi-agent': 'pi-agent-theme-2026-09-v2',
  rio: 'rio-colors-2026-09-v2',
  rofi: 'rofi-1.7.9-rasi-colors-v2',
  fastfetch: 'fastfetch-jsonc-2026-09-v1',
  lazygit: 'lazygit-gui-theme-2026-09-v1',
  tmux: 'tmux-style-2026-09-v1',
  yazi: 'yazi-26.9.1-theme-v1',
  codex: 'codex-3abbf9f-syntect-tmtheme-v1',
  'claude-code': 'claude-code-2.1-custom-json-v1',
  'antigravity-ide': 'antigravity-ide-vscode-json-v1',
  vscode: 'vscode-json-textmate-semantic-v1',
  zed: 'zed-d62802d-theme-family-v1',
  neovim: 'neovim-0.12-global-highlights-v1',
  brave: 'brave-chromium-149-theme-v1',
  'brave-origin': 'brave-origin-chromium-149-theme-v1',
  alacritty: 'alacritty-0.17.0-v1',
  cava: 'cava-1.0.0-v1',
  foot: 'foot-1.28.0-v1',
  emacs: 'emacs-30.2-custom-v1',
  gtk3: 'gtk3-3.24-colors-v1',
  gtk4: 'gtk4-4.16-colors-v1',
  qt: 'qt5ct-qt6ct-palette-v1',
  ghostty: 'ghostty-1.2-colors-v1',
  kitty: 'kitty-colors-v1',
  starship: 'starship-palette-styles-v1',
  wezterm: 'wezterm-toml-colors-v1',
  helix: 'helix-079a789-themes-v1',
  hyprland: 'hyprland-1b85c7a-colors-v1',
  labwc: 'labwc-5f16403-colors-v1',
  mango: 'mango-e2b9ca8-colors-v1',
  niri: 'niri-66d04a7-colors-v1',
  sway: 'sway-793a1f0-colors-v1',
  scroll: 'scroll-a774a06-colors-v1',
  umbriel: 'umbriel-5678f16-colors-v1',
};
export const VIC_KEYS = [
  'core.accent',
  'core.accent_foreground',
  'core.background',
  'core.foreground',
  'core.secondary_background',
  'core.border',
  'shortcut.border',
  'main_window.border',
  'main_window.footer.background',
  'settings_window.border',
  'accents.blue',
  'accents.green',
  'accents.magenta',
  'accents.orange',
  'accents.red',
  'accents.yellow',
  'accents.cyan',
  'accents.purple',
  'text.default',
  'text.muted',
  'text.danger',
  'text.success',
  'text.placeholder',
  'text.links.default',
  'text.links.visited',
  'text.selection.background',
  'text.selection.foreground',
  'input.background',
  'input.border',
  'input.border_focus',
  'input.border_error',
  'button.primary.background',
  'button.primary.foreground',
  'button.primary.hover.background',
  'button.primary.hover.foreground',
  'button.primary.focus.outline',
  'list.item.hover.background',
  'list.item.hover.foreground',
  'list.item.hover.secondary_foreground',
  'list.item.selection.background',
  'list.item.selection.foreground',
  'list.item.selection.secondary_background',
  'list.item.selection.secondary_foreground',
  'grid.item.selection.outline',
  'grid.item.hover.outline',
  'grid.item.background',
  'scrollbars.background',
  'scrollbars.secondary_background',
  'tooltip.background',
  'tooltip.foreground',
  'tooltip.border',
  'loading.bar',
  'loading.spinner',
] as const;
export type VicKey = (typeof VIC_KEYS)[number];
export const KDE_GROUPS = [
  'Window',
  'View',
  'Button',
  'Selection',
  'Tooltip',
  'Complementary',
  'Header',
] as const;
export const KDE_ROLES = [
  'BackgroundNormal',
  'BackgroundAlternate',
  'ForegroundNormal',
  'ForegroundInactive',
  'ForegroundActive',
  'ForegroundLink',
  'ForegroundVisited',
  'ForegroundNegative',
  'ForegroundNeutral',
  'ForegroundPositive',
  'DecorationFocus',
  'DecorationHover',
] as const;
export type KdeGroup = (typeof KDE_GROUPS)[number];
export type KdeRole = (typeof KDE_ROLES)[number];
export type KdeKey = `${KdeGroup}.${KdeRole}`;
export const KDE_KEYS = KDE_GROUPS.flatMap((group) =>
  KDE_ROLES.map((role) => `${group}.${role}` as KdeKey),
);

export const VIC_BASES: Record<Variant, Partial<Record<VicKey, string>>> = {
  dark: {
    'core.background': '#0f1014',
    'core.secondary_background': '#15161b',
    'list.item.selection.background': '#272831',
    'grid.item.background': '#1b1c22',
    'core.foreground': '#e7e5e4',
    'core.border': '#373842',
    'core.accent': '#b8944e',
    'core.accent_foreground': '#0f1014',
    'text.links.default': '#c9a76e',
    'accents.red': '#b9543b',
    'accents.orange': '#f0883e',
    'accents.yellow': '#c9a76e',
    'accents.green': '#3a9c61',
    'accents.cyan': '#6a8a7c',
    'accents.blue': '#2f6fed',
    'accents.magenta': '#bc8cff',
    'accents.purple': '#bc8cff',
  },
  light: {
    'core.background': '#faf8f4',
    'core.secondary_background': '#f0ece5',
    'list.item.selection.background': '#cac0aa',
    'grid.item.background': '#e6e1d5',
    'core.foreground': '#1c1917',
    'core.border': '#82807a',
    'core.accent': '#8a6d35',
    'core.accent_foreground': '#faf8f4',
    'text.links.default': '#7a6132',
    'accents.red': '#b9543b',
    'accents.orange': '#c97a30',
    'accents.yellow': '#9a7b3f',
    'accents.green': '#2d7a4d',
    'accents.cyan': '#44635a',
    'accents.blue': '#1f6feb',
    'accents.magenta': '#8b6ebf',
    'accents.purple': '#8b6ebf',
  },
};

const normalText = [
  '#232629',
  '#707d8a',
  '#3daee9',
  '#2980b9',
  '#9b59b6',
  '#da4453',
  '#f67400',
  '#27ae60',
];
const kdeSets: Record<KdeGroup, string[]> = {
  Window: ['#eff0f1', '#e3e5e7', ...normalText],
  View: ['#ffffff', '#f7f7f7', ...normalText],
  Button: ['#fcfcfc', '#a3d4fa', ...normalText],
  Selection: [
    '#3daee9',
    '#a3d4fa',
    '#ffffff',
    '#707d8a',
    '#ffffff',
    '#fdbc4b',
    '#9b59b6',
    '#b03745',
    '#c65c00',
    '#176839',
  ],
  Tooltip: ['#f7f7f7', '#eff0f1', ...normalText],
  Complementary: [
    '#2a2e32',
    '#1b1e20',
    '#fcfcfc',
    '#a1a9b1',
    '#3daee9',
    '#1d99f3',
    '#9b59b6',
    '#da4453',
    '#f67400',
    '#27ae60',
  ],
  Header: ['#dee0e2', '#eff0f1', ...normalText],
};
export const KDE_DEFAULTS = Object.fromEntries(
  KDE_GROUPS.flatMap((group) =>
    [...kdeSets[group], '#3daee9', '#93cee9'].map((color, i) => [
      `${group}.${KDE_ROLES[i]}`,
      color,
    ]),
  ),
) as Record<KdeKey, string>;

export type SharedRole =
  | `surface.${Lowercase<KdeGroup>}.${KdeRole}`
  | `vicinae.${VicKey}`
  | `btop.${BtopKey}`;
export const kdeSharedRole = (key: KdeKey): SharedRole => {
  const [group, role] = key.split('.') as [KdeGroup, KdeRole];
  return `surface.${group.toLowerCase() as Lowercase<KdeGroup>}.${role}`;
};
// This is the complete cross-format overlay inventory. Remaining Vicinae fields
// resolve through the pinned native rules; remaining KDE fields use related surfaces.
export const VIC_FROM_KDE: Partial<Record<VicKey, KdeKey>> = {
  'core.background': 'Window.BackgroundNormal',
  'core.foreground': 'Window.ForegroundNormal',
  'core.secondary_background': 'View.BackgroundAlternate',
  'core.accent': 'View.DecorationFocus',
  'input.background': 'View.BackgroundNormal',
  'grid.item.background': 'View.BackgroundNormal',
  'input.border_focus': 'View.DecorationFocus',
  'text.default': 'View.ForegroundNormal',
  'text.muted': 'View.ForegroundInactive',
  'text.placeholder': 'View.ForegroundInactive',
  'text.links.default': 'View.ForegroundLink',
  'text.links.visited': 'View.ForegroundVisited',
  'text.danger': 'View.ForegroundNegative',
  'text.success': 'View.ForegroundPositive',
  'list.item.selection.background': 'Window.ForegroundActive',
  'list.item.selection.foreground': 'Selection.ForegroundNormal',
  'list.item.selection.secondary_foreground': 'Selection.ForegroundInactive',
  'text.selection.background': 'Selection.BackgroundNormal',
  'text.selection.foreground': 'Selection.ForegroundNormal',
  'button.primary.background': 'Button.BackgroundNormal',
  'button.primary.foreground': 'Button.ForegroundNormal',
  'tooltip.background': 'Tooltip.BackgroundNormal',
  'tooltip.foreground': 'Tooltip.ForegroundNormal',
  'main_window.footer.background': 'Header.BackgroundNormal',
};
export const vicSharedRole = (key: VicKey): SharedRole =>
  VIC_FROM_KDE[key] ? kdeSharedRole(VIC_FROM_KDE[key]!) : `vicinae.${key}`;

const labels: Record<string, string> = {
  'core.background': 'Main background',
  'core.foreground': 'Main text',
  'core.secondary_background': 'Secondary background',
  'core.accent': 'Accent',
  'core.accent_foreground': 'Accent text',
  'core.border': 'Surface border',
  'text.default': 'Primary text',
  'text.muted': 'Muted text',
  'text.placeholder': 'Placeholder text',
  'text.danger': 'Error text',
  'text.success': 'Success text',
  'text.links.default': 'Link text',
  'text.links.visited': 'Visited link text',
  'list.item.selection.background': 'Selected row background',
  'list.item.selection.foreground': 'Selected row text',
  'list.item.selection.secondary_foreground': 'Selected row secondary text',
  'list.item.selection.secondary_background': 'Secondary selection background',
  'input.background': 'Search field background',
  'input.border_focus': 'Search focus border',
  'main_window.footer.background': 'Footer background',
};
export function labelFor(key: string): string {
  if (blenderLabel(key)) return blenderLabel(key)!;
  if (qtLabel(key)) return qtLabel(key)!;
  if (compositorLabel(key)) return compositorLabel(key)!;
  if (gtkLabel(key)) return gtkLabel(key)!;
  if (ALACRITTY_LABELS[key as AlacrittyKey]) return ALACRITTY_LABELS[key as AlacrittyKey]!;
  if (BTOP_LABELS[key as BtopKey]) return BTOP_LABELS[key as BtopKey]!;
  if (labels[key]) return labels[key];
  return key
    .replace(/^palette\.yp_/, 'Palette ')
    .replace(/BackgroundNormal/g, 'background')
    .replace(/BackgroundAlternate/g, 'alternate background')
    .replace(/ForegroundNormal/g, 'text')
    .replace(/ForegroundInactive/g, 'muted text')
    .replace(/Foreground/g, '')
    .replace(/Decoration/g, '')
    .replace(/button\.primary/g, 'Primary button')
    .replace(/list\.item\.hover/g, 'Hovered row')
    .replace(/grid\.item/g, 'Grid item')
    .replace(/[._]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase());
}
export function categoryFor(key: string): string {
  return key.includes('.') ? key.split('.')[0].replace(/_/g, ' ') : 'Colors';
}
