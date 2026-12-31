import { composite, contrast, luminance, mix, parseQtColor, quantize, rgba } from './color';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type BraveOptions,
  type Color,
  type ContrastCheck,
  type Format,
  type NativeTheme,
  type Value,
} from './types';

export const isBrave = (format: Format): format is 'brave' | 'brave-origin' =>
  format === 'brave' || format === 'brave-origin';
export const BRAVE_COLORS = [
  'background_tab',
  'background_tab_inactive',
  'background_tab_incognito',
  'background_tab_incognito_inactive',
  'bookmark_text',
  'button_background',
  'frame',
  'frame_inactive',
  'frame_incognito',
  'frame_incognito_inactive',
  'ntp_background',
  'ntp_header',
  'ntp_link',
  'ntp_text',
  'omnibox_background',
  'omnibox_text',
  'tab_background_text',
  'tab_background_text_inactive',
  'tab_background_text_incognito',
  'tab_background_text_incognito_inactive',
  'tab_text',
  'toolbar',
  'toolbar_button_icon',
  'toolbar_text',
] as const;
export const BRAVE_TINTS = [
  'background_tab',
  'buttons',
  'frame',
  'frame_inactive',
  'frame_incognito',
  'frame_incognito_inactive',
] as const;
export const braveKey = (key: string) => `theme.colors.${key}`;
export function braveLabel(key: string): string {
  const name = key.replace(/^theme\.colors\./, '');
  const labels: Record<string, string> = {
    frame: 'Window frame',
    frame_inactive: 'Inactive window frame',
    frame_incognito: 'Private window frame',
    frame_incognito_inactive: 'Inactive private window frame',
    background_tab: 'Inactive tab background',
    background_tab_inactive: 'Inactive window tab background',
    background_tab_incognito: 'Private inactive tab background',
    background_tab_incognito_inactive: 'Inactive private window tab background',
    tab_background_text: 'Inactive tab text',
    tab_background_text_inactive: 'Inactive window tab text',
    tab_background_text_incognito: 'Private inactive tab text',
    tab_background_text_incognito_inactive: 'Inactive private window tab text',
    tab_text: 'Active tab text',
    toolbar: 'Toolbar and active tab background',
    toolbar_text: 'Toolbar text',
    toolbar_button_icon: 'Toolbar icons',
    bookmark_text: 'Bookmark text',
    button_background: 'Button background',
    omnibox_background: 'Address bar background',
    omnibox_text: 'Address bar text',
    ntp_background: 'New tab background',
    ntp_text: 'New tab text',
    ntp_link: 'New tab links',
    ntp_header: 'New tab divider',
  };
  return labels[name] ?? name.replaceAll('_', ' ');
}
export function braveColor(input: unknown): Color {
  if (
    !Array.isArray(input) ||
    ![3, 4].includes(input.length) ||
    input.slice(0, 3).some((v) => !Number.isInteger(v) || v < 0 || v > 255) ||
    (input.length === 4 &&
      (typeof input[3] !== 'number' || !Number.isFinite(input[3]) || input[3] < 0 || input[3] > 1))
  )
    fail(
      'BRAVE_COLOR',
      'Use an RGB array [0–255, 0–255, 0–255], optionally followed by opacity from 0 to 1.',
    );
  return quantize(rgba(input[0] / 255, input[1] / 255, input[2] / 255, input[3] ?? 1));
}
export const braveColorEdit = (input: string): Color =>
  input.trim().startsWith('[') ? braveColor(JSON.parse(input)) : parseQtColor(input);
export function braveArray(color: Color): number[] {
  const c = quantize(color);
  const rgb = [c.r, c.g, c.b].map((v) => Math.round(v * 255));
  // Enough decimal digits to round back to the same native eight-bit alpha.
  return c.a === 1 ? rgb : [...rgb, Number(c.a.toFixed(6))];
}

// Chromium uses relative saturation/lightness shifts, with .5 meaning unchanged.
function tint(color: Color, shift: number[]): Color {
  const { r, g, b } = color,
    max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    delta = max - min;
  let l = (max + min) / 2,
    s = delta ? delta / (1 - Math.abs(2 * l - 1)) : 0;
  let h = !delta
    ? 0
    : max === r
      ? (((g - b) / delta + 6) % 6) / 6
      : max === g
        ? ((b - r) / delta + 2) / 6
        : ((r - g) / delta + 4) / 6;
  if (shift[0] >= 0) h = shift[0];
  const change = (value: number, amount: number) =>
    amount < 0
      ? value
      : amount <= 0.5
        ? value * amount * 2
        : value + (1 - value) * (amount - 0.5) * 2;
  s = change(s, shift[1]);
  l = change(l, shift[2]);
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h * 12) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return quantize(rgba(channel(0), channel(8), channel(4), color.a));
}
export function completeBrave(
  explicit: Record<string, Value>,
  options: BraveOptions,
): Record<string, Value> {
  const colors = { ...explicit };
  const add = (name: string, fallback: Color | string, from?: string) => {
    const key = braveKey(name);
    colors[key] ??= {
      color: typeof fallback === 'string' ? parseQtColor(fallback) : fallback,
      origin: 'inherited',
      sourcePaths: from ? (colors[braveKey(from)]?.sourcePaths ?? []) : [],
      rule: `brave.fallback.${from ?? name}`,
    };
  };
  const get = (name: string) => colors[braveKey(name)].color;
  const frameBase = explicit[braveKey('frame')]?.color ?? parseQtColor('#DEE1E6');
  add('frame', tint(frameBase, options.tints.frame ?? [-1, -1, -1]));
  add('frame_inactive', tint(frameBase, options.tints.frame_inactive ?? [-1, -1, 0.642]), 'frame');
  add(
    'frame_incognito',
    tint(frameBase, options.tints.frame_incognito ?? [-1, 0.7, 0.075]),
    'frame',
  );
  add(
    'frame_incognito_inactive',
    tint(frameBase, options.tints.frame_incognito_inactive ?? [0.57, 0.65, 0.1405]),
    'frame',
  );
  add('toolbar', '#FFFFFF');
  const toolbar = composite(get('toolbar'), rgba(1, 1, 1));
  add(
    'toolbar_text',
    (contrast(parseQtColor('#3C4043'), toolbar, toolbar) ?? 0) >= 4.5
      ? '#3C4043'
      : luminance(toolbar) < 0.4
        ? '#FFFFFF'
        : '#000000',
    'toolbar',
  );
  add('tab_text', get('toolbar_text'), 'toolbar_text');
  add('bookmark_text', get('toolbar_text'), 'toolbar_text');
  add('toolbar_button_icon', tint(parseQtColor('#5F6368'), options.tints.buttons ?? [-1, -1, -1]));
  add('button_background', rgba(0, 0, 0, 0));
  add('omnibox_background', '#F1F3F4');
  add('omnibox_text', '#202124');
  for (const suffix of ['', '_inactive', '_incognito', '_incognito_inactive']) {
    add(`background_tab${suffix}`, get(`frame${suffix}`), `frame${suffix}`);
    add(`tab_background_text${suffix}`, suffix.includes('incognito') ? '#BDC1C6' : '#3C4043');
  }
  add('ntp_background', '#FFFFFF');
  add(
    'ntp_text',
    luminance(composite(get('ntp_background'), rgba(1, 1, 1))) < 0.179 ? '#FFFFFF' : '#000000',
    'ntp_background',
  );
  add('ntp_link', '#063774');
  add('ntp_header', '#969696');
  return Object.fromEntries(BRAVE_COLORS.map((key) => [braveKey(key), colors[braveKey(key)]]));
}
export const BRAVE_TERMINAL: Record<string, string> = {
  'primary.background': 'ntp_background',
  'primary.foreground': 'ntp_text',
  'primary.dim_foreground': 'tab_background_text',
  'selection.background': 'toolbar',
  'selection.text': 'tab_text',
  'footer_bar.background': 'frame',
  'footer_bar.foreground': 'tab_background_text',
  'normal.blue': 'ntp_link',
  'cursor.cursor': 'toolbar_button_icon',
};
export function braveTerminal(source: NativeTheme): Record<string, Value> {
  return Object.fromEntries(
    Object.entries(BRAVE_TERMINAL).map(([dest, key]) => [dest, source.colors[braveKey(key)]]),
  );
}
export function braveTemplate(
  source: NativeTheme,
  terminal: Record<string, Value>,
  format: 'brave' | 'brave-origin',
): NativeTheme {
  if (isBrave(source.format)) return { ...source, format };
  const colors: Record<string, Value> = {};
  const background = terminal['primary.background'];
  // A browser's active tab joins its toolbar. Give the surrounding tab strip
  // a separate surface, including when the source only defines one background.
  const surface = {
    ...background,
    color: quantize(
      mix(
        background.color,
        luminance(background.color) < 0.4 ? rgba(1, 1, 1) : rgba(0, 0, 0),
        0.12,
      ),
    ),
    rule: 'brave.tab-strip.shade',
  };
  for (const key of BRAVE_COLORS) {
    const role =
      key.startsWith('frame') || key.startsWith('background_tab')
        ? 'primary.background'
        : key.startsWith('tab_background_text')
          ? 'primary.dim_foreground'
          : ['toolbar', 'omnibox_background', 'ntp_background'].includes(key)
            ? 'primary.background'
            : key === 'ntp_link'
              ? 'normal.blue'
              : key === 'ntp_header'
                ? 'primary.dim_foreground'
                : 'primary.foreground';
    const isTabStrip = key.startsWith('frame') || key.startsWith('background_tab');
    const value = isTabStrip ? surface : terminal[role];
    colors[braveKey(key)] = {
      ...value,
      nativeLiteral: undefined,
      cellReference: undefined,
      derived: undefined,
      gtkExpression: undefined,
      rule: isTabStrip ? surface.rule : `brave.from.${role}`,
    };
  }
  colors[braveKey('button_background')] = {
    color: rgba(0, 0, 0, 0),
    origin: 'inherited',
    sourcePaths: [],
    rule: 'brave.transparent-button',
  };
  return {
    format,
    name: source.name,
    description: source.description,
    variant: source.variant,
    colors,
    braveOptions: { version: '1.0.0', tints: {}, properties: {} },
    diagnostics: [],
    extras: [],
  };
}
export function braveChecks(colors: Record<string, Color>): ContrastCheck[] {
  return [
    ['Active tab', 'tab_text', 'toolbar', 'frame'],
    ['Inactive tab', 'tab_background_text', 'background_tab', 'frame'],
    [
      'Inactive window tab',
      'tab_background_text_inactive',
      'background_tab_inactive',
      'frame_inactive',
    ],
    ['Toolbar text', 'toolbar_text', 'toolbar', 'frame'],
    ['Bookmarks', 'bookmark_text', 'toolbar', 'frame'],
    ['Address bar', 'omnibox_text', 'omnibox_background', 'toolbar'],
    ['New tab text', 'ntp_text', 'ntp_background', 'ntp_background'],
    ['New tab links', 'ntp_link', 'ntp_background', 'ntp_background'],
  ].map(([label, fg, bg, back]) => {
    const foreground = braveKey(fg),
      background = braveKey(bg),
      backing =
        back === 'ntp_background'
          ? rgba(1, 1, 1)
          : composite(colors[braveKey(back)], rgba(1, 1, 1));
    const ratio = contrast(colors[foreground], colors[background], backing);
    return {
      id: `brave-${fg}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
