import type { GtkExpression } from './gtk-color';
export const FORMATS = [
  'kde',
  'vicinae',
  'btop',
  'blender',
  'gimp',
  'inkscape',
  'heroic',
  'prism',
  'bat',
  'claude-code',
  'codex',
  'fzf',
  'fuzzel',
  'driftwm',
  'walker',
  'ytm-player',
  'glow',
  'herdr',
  'halloy',
  'konsole',
  'nchat',
  'pi-agent',
  'rio',
  'rofi',
  'fastfetch',
  'lazygit',
  'tmux',
  'yazi',
  'brave',
  'brave-origin',
  'antigravity-ide',
  'vscode',
  'zed',
  'neovim',
  'alacritty',
  'cava',
  'emacs',
  'foot',
  'gtk3',
  'gtk4',
  'qt',
  'ghostty',
  'kitty',
  'starship',
  'wezterm',
  'helix',
  'hyprland',
  'labwc',
  'mango',
  'niri',
  'sway',
  'scroll',
  'umbriel',
] as const;
export const TEXT_CONTRAST_TARGET = 3.5;
export type Format = (typeof FORMATS)[number];
export const FORMAT_LABELS: Record<Format, string> = {
  kde: 'KDE color scheme',
  vicinae: 'Vicinae theme',
  btop: 'btop theme',
  blender: 'Blender theme',
  gimp: 'GIMP theme',
  inkscape: 'Inkscape theme',
  heroic: 'Heroic theme',
  prism: 'Prism Launcher theme',
  bat: 'bat theme',
  'claude-code': 'Claude Code theme',
  fzf: 'fzf theme',
  fuzzel: 'Fuzzel theme',
  driftwm: 'DriftWM colors',
  walker: 'Walker theme',
  'ytm-player': 'ytm-player theme',
  glow: 'Charm Glow style',
  herdr: 'Herdr theme',
  halloy: 'Halloy theme',
  konsole: 'Konsole color scheme',
  nchat: 'nchat theme',
  'pi-agent': 'Pi agent theme',
  rio: 'Rio terminal theme',
  rofi: 'Rofi theme',
  fastfetch: 'Fastfetch theme',
  lazygit: 'lazygit theme',
  tmux: 'tmux theme',
  yazi: 'Yazi theme',
  codex: 'Codex theme',
  brave: 'Brave theme',
  'brave-origin': 'Brave Origin theme',
  'antigravity-ide': 'Antigravity IDE theme',
  vscode: 'VS Code theme',
  zed: 'Zed theme',
  neovim: 'Neovim theme',
  alacritty: 'Alacritty theme',
  cava: 'Cava colors',
  emacs: 'Emacs theme',
  foot: 'Foot colors',
  gtk3: 'GTK 3 colors',
  gtk4: 'GTK 4 colors',
  qt: 'Qt 5 / Qt 6 colors',
  ghostty: 'Ghostty theme',
  kitty: 'Kitty theme',
  starship: 'Starship colors',
  wezterm: 'WezTerm color scheme',
  helix: 'Helix theme',
  hyprland: 'Hyprland colors',
  labwc: 'Labwc theme',
  mango: 'Mango colors',
  niri: 'Niri colors',
  sway: 'Sway colors',
  scroll: 'Scroll colors',
  umbriel: 'Umbriel colors',
};
export const FORMAT_NAMES: Record<Format, string> = {
  kde: 'KDE',
  vicinae: 'Vicinae',
  btop: 'btop',
  blender: 'Blender',
  gimp: 'GIMP',
  inkscape: 'Inkscape',
  heroic: 'Heroic',
  prism: 'Prism Launcher',
  bat: 'bat',
  'claude-code': 'Claude Code',
  fzf: 'fzf',
  fuzzel: 'Fuzzel',
  driftwm: 'DriftWM',
  walker: 'Walker',
  'ytm-player': 'ytm-player',
  glow: 'Charm Glow',
  herdr: 'Herdr',
  halloy: 'Halloy',
  konsole: 'Konsole',
  nchat: 'nchat',
  'pi-agent': 'Pi agent',
  rio: 'Rio Terminal',
  rofi: 'Rofi',
  fastfetch: 'Fastfetch',
  lazygit: 'lazygit',
  tmux: 'tmux',
  yazi: 'Yazi',
  codex: 'Codex',
  brave: 'Brave',
  'brave-origin': 'Brave Origin',
  'antigravity-ide': 'Antigravity IDE',
  vscode: 'VS Code',
  zed: 'Zed',
  neovim: 'Neovim',
  alacritty: 'Alacritty',
  cava: 'Cava',
  emacs: 'Emacs',
  foot: 'Foot',
  gtk3: 'GTK 3',
  gtk4: 'GTK 4',
  qt: 'Qt',
  ghostty: 'Ghostty',
  kitty: 'Kitty',
  starship: 'Starship',
  wezterm: 'WezTerm',
  helix: 'Helix',
  hyprland: 'Hyprland',
  labwc: 'Labwc',
  mango: 'Mango',
  niri: 'Niri',
  sway: 'Sway',
  scroll: 'Scroll',
  umbriel: 'Umbriel',
};
export const FORMAT_EXTENSIONS: Record<Format, string> = {
  kde: 'colors',
  vicinae: 'toml',
  btop: 'theme',
  blender: 'xml',
  gimp: 'css',
  inkscape: 'css',
  heroic: 'css',
  prism: 'json',
  bat: 'tmTheme',
  'claude-code': 'json',
  fzf: 'conf',
  fuzzel: 'ini',
  driftwm: 'toml',
  walker: 'css',
  'ytm-player': 'toml',
  glow: 'json',
  herdr: 'toml',
  halloy: 'toml',
  konsole: 'colorscheme',
  nchat: 'conf',
  'pi-agent': 'json',
  rio: 'toml',
  rofi: 'rasi',
  fastfetch: 'jsonc',
  lazygit: 'yml',
  tmux: 'conf',
  yazi: 'toml',
  codex: 'tmTheme',
  brave: 'json',
  'brave-origin': 'json',
  'antigravity-ide': 'json',
  vscode: 'json',
  zed: 'json',
  neovim: 'lua',
  alacritty: 'toml',
  cava: 'conf',
  emacs: 'el',
  foot: 'ini',
  gtk3: 'css',
  gtk4: 'css',
  qt: 'conf',
  ghostty: 'conf',
  kitty: 'conf',
  starship: 'toml',
  wezterm: 'toml',
  helix: 'toml',
  hyprland: 'lua',
  labwc: 'themerc',
  mango: 'conf',
  niri: 'kdl',
  sway: 'conf',
  scroll: 'conf',
  umbriel: 'toml',
};
export type Overrides = Record<Format, Record<string, string>>;
export const emptyOverrides = (): Overrides =>
  Object.fromEntries(FORMATS.map((format) => [format, {}])) as Overrides;
export type Variant = 'light' | 'dark';
export interface Color {
  r: number;
  g: number;
  b: number;
  a: number;
  space: 'srgb';
}
export type Origin = 'explicit' | 'inherited' | 'source-derived';
export type CellReference = 'CellForeground' | 'CellBackground';
export interface BlenderOptions {
  settings: Record<string, string | number | boolean>;
}
export interface BatRule {
  name?: string;
  scope: string;
  foreground?: boolean;
  background?: boolean;
  fontStyle?: string;
}
export interface BatOptions {
  rules: BatRule[];
  metadata: Record<string, string>;
  settings: Record<string, string>;
}
export interface TuiStyle {
  path: string[];
  fg?: string;
  bg?: string;
  us?: string;
  attrs: string[];
}
export interface TuiOptions {
  document: Record<string, unknown>;
  styles: Record<string, TuiStyle>;
  base?: string;
}
export interface ClaudeCodeOptions {
  base: 'dark' | 'light' | 'dark-daltonized' | 'light-daltonized' | 'dark-ansi' | 'light-ansi';
}
export interface BraveOptions {
  version: string;
  tints: Record<string, [number, number, number]>;
  properties: Record<string, string | number>;
}
export interface EditorTokenRule {
  name?: string;
  scope?: string | string[];
  foreground?: boolean;
  background?: boolean;
  fontStyle?: string;
}
export interface EditorSemanticRule {
  selector: string;
  shorthand: boolean;
  foreground?: boolean;
  fontStyle?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
}
export interface EditorOptions {
  type: 'light' | 'dark' | 'hcLight' | 'hcDark';
  rules: EditorTokenRule[];
  semantic: EditorSemanticRule[];
  semanticHighlighting?: boolean;
}
export interface AlacrittyOptions {
  transparent_background_colors?: boolean;
  draw_bold_text_with_bright_colors?: boolean;
}
export interface CavaOptions {
  gradient: boolean;
  horizontalGradient: boolean;
  blendDirection: 'up' | 'down' | 'left' | 'right';
}
export interface FootOptions {
  alphaMode?: 'default' | 'matching' | 'all';
  dimBlend?: 'black' | 'white';
  dimAmount?: number;
  blur?: boolean;
}
export interface FaceStyle {
  weight?: string;
  slant?: string;
  underline?: boolean;
  overline?: boolean;
  strikeThrough?: boolean;
  extend?: boolean;
  box?: boolean;
}
export interface EmacsOptions {
  styles: Record<string, FaceStyle>;
}
export interface TerminalOptions {
  settings: Record<string, string | number | boolean>;
}
export interface StarshipStyle {
  key: string;
  path: (string | number)[];
  /** An inline style inside a format string, or the entire style setting. */
  start: number;
  end: number;
  attributes: string[];
  inverted: boolean;
}
export interface StarshipOptions {
  document: Record<string, unknown>;
  palette: string;
  styles: StarshipStyle[];
}
export interface HelixStyle {
  foreground?: boolean;
  background?: boolean;
  underline?: boolean;
  modifiers: string[];
  underlineStyle?: string;
}
export interface HelixOptions {
  styles: Record<string, HelixStyle>;
  rainbowLength?: number;
}
export interface DecorationGradient {
  stops: string[];
  angle: number;
  hyprlandAngle?: boolean;
  space?: string;
  relativeTo?: 'window' | 'workspace-view';
  split?: boolean;
}
export interface CompositorOptions {
  gradients: Record<string, DecorationGradient>;
  outlines?: Record<string, string[]>;
  /** Keep explicitly supplied bar/output palettes separate when exporting Sway or Scroll. */
  sway?: {
    bars: { id: string; prefix: string }[];
    outputs: { name: string; key: string }[];
  };
  /** Only color-related texture modes; never commands, layout, or application rules. */
  textures: Record<string, 'Solid' | 'Gradient Vertical' | 'Gradient SplitVertical'>;
}
export interface Value {
  gtkExpression?: GtkExpression;
  color: Color;
  origin: Origin;
  sourcePaths: string[];
  rule: string;
  /** Alacritty colors which follow each terminal cell, rather than a fixed RGB. */
  cellReference?: CellReference;
  /** Native Cava terminal defaults and named ANSI slots are not fixed RGB colors. */
  nativeLiteral?: string;
  /** Missing Foot colors follow another field until explicitly adjusted. */
  derived?: { key: string; kind: 'copy' | 'dim'; amount?: number; light?: boolean };
}
export interface Diagnostic {
  code: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  nativePath?: string;
  line?: number;
  file?: string;
  relatedRoles?: string[];
}
export class ThemeError extends Error {
  constructor(public diagnostic: Diagnostic) {
    super(diagnostic.message);
  }
}
export function fail(code: string, message: string, context: Partial<Diagnostic> = {}): never {
  throw new ThemeError({ code, severity: 'error', message, ...context });
}
export interface InputFile {
  id: string;
  name: string;
  bytes: Uint8Array;
}
export interface NeovimOptions {
  groups: Record<string, Record<string, string | number | boolean | Record<string, boolean>>>;
}
export interface ZedOptions {
  familyName: string;
  author: string;
  selected: number;
  themes: { name: string; appearance: Variant; style: Record<string, unknown> }[];
  paths: Record<string, (string | number)[]>;
}
export interface NativeTheme {
  neovimOptions?: NeovimOptions;
  zedOptions?: ZedOptions;
  availableThemes?: string[];
  prismOptions?: { widgets: string; fadeAmount: number };
  format: Format;
  name: string;
  description: string;
  variant: Variant;
  /** Parent explicitly named in the source; excludes the implicit bundled fallback. */
  inherits?: string;
  colors: Record<string, Value>;
  diagnostics: Diagnostic[];
  extras: string[];
  applicationOptions?: {
    attributes?: Record<string, string>;
    halloyStyles?: Record<string, string>;
    glow?: Record<string, unknown>;
  };
  alacrittyOptions?: AlacrittyOptions;
  blenderOptions?: BlenderOptions;
  batOptions?: BatOptions;
  claudeCodeOptions?: ClaudeCodeOptions;
  tuiOptions?: TuiOptions;
  braveOptions?: BraveOptions;
  editorOptions?: EditorOptions;
  cavaOptions?: CavaOptions;
  footOptions?: FootOptions;
  emacsOptions?: EmacsOptions;
  terminalOptions?: TerminalOptions;
  starshipOptions?: StarshipOptions;
  helixOptions?: HelixOptions;
  compositorOptions?: CompositorOptions;
  availableVariants?: Variant[];
}
export interface Field extends Value {
  key: string;
  label: string;
  category: string;
  treatment: 'mapped' | 'generated' | 'adjusted';
  original: Color;
  originalCellReference?: CellReference;
  originalNativeLiteral?: string;
  originalGtkExpression?: GtkExpression;
  originalDerived?: Value['derived'];
}
export interface ContrastCheck {
  id: string;
  label: string;
  foreground: string;
  background: string;
  ratio: number | null;
  passes: boolean | null;
  backing: Color;
}
export interface Conversion {
  neovimOptions?: NeovimOptions;
  zedOptions?: ZedOptions;
  prismOptions?: { widgets: string; fadeAmount: number };
  source: NativeTheme;
  target: Format;
  profile: string;
  name: string;
  variant: Variant;
  fields: Field[];
  diagnostics: Diagnostic[];
  unused: string[];
  checks: ContrastCheck[];
  text: string;
  filename: string;
  blenderOptions?: BlenderOptions;
  batOptions?: BatOptions;
  claudeCodeOptions?: ClaudeCodeOptions;
  tuiOptions?: TuiOptions;
  braveOptions?: BraveOptions;
  editorOptions?: EditorOptions;
  cavaOptions?: CavaOptions;
  footOptions?: FootOptions;
  emacsOptions?: EmacsOptions;
  terminalOptions?: TerminalOptions;
  starshipOptions?: StarshipOptions;
  helixOptions?: HelixOptions;
  compositorOptions?: CompositorOptions;
}
export interface Options {
  sourceTheme?: string;
  source: Format | 'auto';
  target: Format;
  name?: string;
  overrides: Record<string, string>;
  selection: 'row' | 'text';
  replaceParent: boolean;
  sourceVariant?: Variant;
}
export interface Job {
  files: InputFile[];
  rootId: string;
  options: Options;
}
export const LIMITS = {
  file: 1024 * 1024,
  total: 8 * 1024 * 1024,
  files: 8,
  declarations: 10_000,
  depth: 32,
  inheritance: 8,
} as const;
