import { composite, contrast, luminance, parseQtColor, rgba, toHex } from './color';
import { indexedColor } from './terminal-profile';
import {
  TEXT_CONTRAST_TARGET,
  LIMITS,
  fail,
  type Color,
  type ContrastCheck,
  type Field,
  type Format,
  type InputFile,
  type NativeTheme,
  type TuiOptions,
  type TuiStyle,
  type Value,
} from './types';

export const TUI_FORMATS = ['fzf', 'fastfetch', 'lazygit', 'tmux', 'yazi'] as const;
export type TuiFormat = (typeof TUI_FORMATS)[number];
export const isTui = (format: Format): format is TuiFormat =>
  (TUI_FORMATS as readonly string[]).includes(format);
const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
export const pathKey = (path: string[]) =>
  path.map((p) => encodeURIComponent(p).replaceAll('.', '%2E')).join('.');
export function tuiColor(input: string, format: TuiFormat): Pick<Value, 'color' | 'nativeLiteral'> {
  const text = input.trim().toLowerCase();
  if (/^#[\da-f]{6}$/i.test(text)) return { color: parseQtColor(text) };
  if (format === 'fastfetch' && /^#[\da-f]{3}$/.test(text))
    return { color: parseQtColor('#' + [...text.slice(1)].map((c) => c + c).join('')) };
  if (
    (format === 'fzf' && text === '-1') ||
    (format === 'yazi' && text === 'reset') ||
    (['tmux', 'lazygit', 'fastfetch'].includes(format) && text === 'default') ||
    (format === 'tmux' && text === 'terminal')
  )
    return { color: rgba(0, 0, 0, 0), nativeLiteral: text };
  let index: number | undefined;
  if (format === 'fzf' && /^\d{1,3}$/.test(text)) index = Number(text);
  if (format === 'tmux' && /^colou?r\d{1,3}$/.test(text))
    index = Number(text.replace(/^colou?r/, ''));
  if (format === 'fastfetch' && /^@\d{1,3}$/.test(text)) index = Number(text.slice(1));
  if (format === 'yazi') {
    if (text === 'gray') index = 7;
    else if (text === 'darkgray') index = 8;
    else if (text === 'white') index = 15;
    else {
      const i = names.indexOf(text.replace(/^light/, ''));
      if (i >= 0 && !['lightblack', 'lightwhite'].includes(text))
        index = i + (text.startsWith('light') ? 8 : 0);
    }
  } else {
    const prefix = format === 'fzf' ? /^bright-/ : format === 'tmux' ? /^bright/ : /^bright_/;
    const i = names.indexOf(text.replace(prefix, ''));
    if (i >= 0 && (format !== 'lazygit' || names.includes(text)))
      index = i + (prefix.test(text) ? 8 : 0);
    if (format === 'fzf' && ['gray', 'grey'].includes(text)) index = 8;
  }
  if (index !== undefined && index >= 0 && index <= 255)
    return {
      color: indexedColor(index),
      nativeLiteral: format === 'fastfetch' ? '@' + index : text,
    };
  return fail(
    'TUI_COLOR',
    `Invalid ${format} color “${input}”. Use #RRGGBB or a supported terminal color.`,
  );
}
export const tuiColorText = (value: Pick<Value, 'color' | 'nativeLiteral'>) =>
  value.nativeLiteral ?? toHex({ ...value.color, a: 1 });
export function putPath(doc: Record<string, unknown>, path: string[], value: unknown) {
  let node: any = doc;
  for (let i = 0; i < path.length - 1; i++) {
    if (!Object.hasOwn(node, path[i]))
      Object.defineProperty(node, path[i], {
        value: Object.create(null),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    node = node[path[i]];
  }
  Object.defineProperty(node, path.at(-1)!, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}
export function boundedDocument(value: unknown, depth = 0, count = { n: 0 }): void {
  if (depth > LIMITS.depth || ++count.n > LIMITS.declarations)
    fail('TUI_LIMIT', 'This theme is too large or deeply nested.');
  if (value && typeof value === 'object')
    for (const entry of Object.values(value)) boundedDocument(entry, depth + 1, count);
}
export function tuiBuilder(
  format: TuiFormat,
  file: InputFile,
  document: Record<string, unknown> = {},
) {
  const colors: Record<string, Value> = Object.create(null);
  let declarations = 0;
  const options: TuiOptions = { document, styles: Object.create(null) };
  const add = (
    path: string[],
    values: Partial<Record<'fg' | 'bg' | 'us', string>>,
    attrs: string[] = [],
  ) => {
    if (++declarations > LIMITS.declarations || path.length > LIMITS.depth)
      fail('TUI_LIMIT', 'This theme has too many color declarations.');
    const id = pathKey(path),
      style: TuiStyle = { path, attrs };
    const previous = options.styles[id];
    for (const channel of ['fg', 'bg', 'us'] as const)
      if (previous?.[channel]) delete colors[previous[channel]!];
    for (const component of ['fg', 'bg', 'us'] as const)
      if (values[component] !== undefined) {
        const key = `${id}.${component}`;
        style[component] = key;
        colors[key] = {
          ...tuiColor(values[component]!, format),
          origin: 'explicit',
          sourcePaths: [`${file.id}:${path.join('.')}${format === 'yazi' ? '.' + component : ''}`],
          rule: `${format}.explicit`,
        };
      }
    options.styles[id] = style;
  };
  const finish = (): NativeTheme => {
    if (!Object.keys(colors).length)
      fail('TUI_EMPTY', `This ${format} file has no supported color settings.`);
    const bg = ['bg.bg', 'window-style.bg', 'app.overall.bg']
      .map((k) => colors[k])
      .find((v) => v?.color.a === 1 && !v.nativeLiteral);
    const fg = [
      'fg.fg',
      'display.color.output.fg',
      'gui.theme.defaultFgColor.fg',
      'window-style.fg',
      'app.overall.fg',
    ]
      .map((k) => colors[k])
      .find((v) => v?.color.a === 1 && !v.nativeLiteral);
    return {
      format,
      name: file.name.replace(/\.(?:toml|ya?ml|jsonc?|conf)$/i, ''),
      description: '',
      variant: options.base
        ? options.base === 'light'
          ? 'light'
          : 'dark'
        : bg
          ? luminance(bg.color) > 0.4
            ? 'light'
            : 'dark'
          : fg && luminance(fg.color) < 0.4
            ? 'light'
            : 'dark',
      colors,
      tuiOptions: options,
      diagnostics: [],
      extras: [],
    };
  };
  return { colors, options, add, finish };
}
export function tuiLabel(key: string) {
  const fzf: Record<string, string> = {
    'fg.fg': 'Text',
    'bg.bg': 'Background',
    'hl.fg': 'Matched text',
    'current-fg.fg': 'Current row text',
    'current-bg.bg': 'Current row background',
    'current-hl.fg': 'Current matched text',
    'selected-fg.fg': 'Selected text',
    'selected-bg.bg': 'Selected background',
    'query.fg': 'Query text',
    'info.fg': 'Match count',
    'border.fg': 'Border',
    'header.fg': 'Header text',
  };
  if (fzf[key]) return fzf[key];
  return key
    .replace(/^gui\.theme\./, '')
    .replace(/^display\.color\./, '')
    .replace(/^logo\.color\./, 'Logo color ')
    .replace(/^mgr\./, '')
    .replace(/Color\.(fg|bg)$/, ' .$1')
    .split('.')
    .map(decodeURIComponent)
    .join(' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replaceAll('_', ' ')
    .replaceAll('-', ' ')
    .replace(/\bfg$/, 'foreground')
    .replace(/\bbg$/, 'background')
    .replace(/\bus$/, 'underline color')
    .replace(/^./, (c) => c.toUpperCase());
}
export type StyleDefinition = { fg?: string; bg?: string; attrs?: string[] };
export function tuiTemplate(
  format: TuiFormat,
  source: NativeTheme,
  terminal: Record<string, Value>,
  definitions: Record<string, StyleDefinition>,
  document: Record<string, unknown> = {},
): NativeTheme {
  const colors: Record<string, Value> = {},
    styles: Record<string, TuiStyle> = {};
  const backdrop = source.variant === 'light' ? rgba(1, 1, 1) : rgba(0, 0, 0);
  for (const [id, def] of Object.entries(definitions)) {
    const style: TuiStyle = { path: id.split('.'), attrs: def.attrs ?? [] };
    for (const channel of ['fg', 'bg'] as const)
      if (def[channel]) {
        const key = `${id}.${channel}`,
          value = terminal[def[channel]!];
        style[channel] = key;
        colors[key] = {
          color: composite(value.color, composite(terminal['primary.background'].color, backdrop)),
          origin: value.origin,
          sourcePaths: value.sourcePaths,
          rule: `${format}.from.${def[channel]}`,
        };
      }
    styles[id] = style;
  }
  return {
    format,
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    tuiOptions: { document, styles, ...(format === 'fzf' ? { base: source.variant } : {}) },
    diagnostics: [],
    extras: [],
  };
}
export function tuiTerminal(source: NativeTheme): Record<string, Value> {
  const preferred: Record<string, string[]> = {
    'primary.foreground': [
      'fg.fg',
      'display.color.output.fg',
      'gui.theme.defaultFgColor.fg',
      'window-style.fg',
      'app.overall.fg',
    ],
    'primary.background': ['bg.bg', 'window-style.bg', 'app.overall.bg'],
    'selection.background': [
      'current-bg.bg',
      'gui.theme.selectedLineBgColor.bg',
      'mode-style.bg',
      'indicator.current.bg',
    ],
    'selection.text': ['current-fg.fg', 'mode-style.fg', 'indicator.current.fg'],
    'normal.blue': [
      'hl.fg',
      'display.color.keys.fg',
      'gui.theme.optionsTextColor.fg',
      'pane-active-border-style.fg',
      'mgr.cwd.fg',
    ],
    'normal.red': ['gui.theme.unstagedChangesColor.fg', 'notify.title_error.fg'],
    'normal.green': ['gui.theme.activeBorderColor.fg', 'notify.title_info.fg'],
    'primary.dim_foreground': [
      'info.fg',
      'gui.theme.inactiveBorderColor.fg',
      'pane-border-style.fg',
      'mgr.border_style.fg',
    ],
    'footer_bar.foreground': ['status-style.fg', 'status.overall.fg'],
    'footer_bar.background': ['status-style.bg', 'status.overall.bg'],
  };
  const result: Record<string, Value> = {};
  for (const [role, keys] of Object.entries(preferred))
    for (const key of keys)
      if (source.colors[key]?.color.a === 1) {
        result[role] = { ...source.colors[key], nativeLiteral: undefined };
        break;
      }
  return result;
}
export function tuiChecks(
  format: TuiFormat,
  colors: Record<string, Color>,
  fields: Field[],
  options?: TuiOptions,
): ContrastCheck[] {
  const checks: ContrastCheck[] = [];
  const pairs: [string, string, string][] = [];
  for (const [id, style] of Object.entries(options?.styles ?? {})) {
    if (style.fg && style.bg && !id.startsWith('mgr.marker_')) pairs.push([id, style.fg, style.bg]);
  }
  if (format === 'fzf')
    for (const [fg, bg] of [
      ['fg', 'bg'],
      ['list-fg', 'list-bg'],
      ['preview-fg', 'preview-bg'],
      ['current-fg', 'current-bg'],
      ['selected-fg', 'selected-bg'],
      ['hl', 'list-bg'],
      ['current-hl', 'current-bg'],
      ['query', 'input-bg'],
      ['header', 'header-bg'],
      ['footer', 'footer-bg'],
    ])
      pairs.push([fg, `${fg}.fg`, `${bg}.bg`]);
  if (format === 'lazygit')
    for (const [fg, bg] of [
      ['defaultFgColor', 'selectedLineBgColor'],
      ['defaultFgColor', 'inactiveViewSelectedLineBgColor'],
      ['unstagedChangesColor', 'selectedLineBgColor'],
      ['cherryPickedCommitFgColor', 'cherryPickedCommitBgColor'],
      ['markedBaseCommitFgColor', 'markedBaseCommitBgColor'],
    ])
      pairs.push([bg, `gui.theme.${fg}.fg`, `gui.theme.${bg}.bg`]);
  if (format === 'yazi')
    for (const [id, style] of Object.entries(options?.styles ?? {})) {
      if (
        !style.fg ||
        style.bg ||
        id.includes('border') ||
        id.includes('marker_') ||
        id.includes('icon.')
      )
        continue;
      const background = id.startsWith('status.') ? 'status.overall.bg' : 'app.overall.bg';
      pairs.push([id, style.fg, background]);
    }
  for (const [id, foreground, background] of pairs) {
    if (!colors[foreground] || !colors[background]) continue;
    const fg = fields.find((f) => f.key === foreground),
      bg = fields.find((f) => f.key === background);
    const ratio =
      fg?.nativeLiteral ||
      bg?.nativeLiteral ||
      colors[foreground].a === 0 ||
      colors[background].a === 0
        ? null
        : contrast(colors[foreground], colors[background], colors[background]);
    checks.push({
      id: `tui-${id}-${foreground}`,
      label: tuiLabel(id),
      foreground,
      background,
      backing: colors[background],
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    });
  }
  return checks;
}
