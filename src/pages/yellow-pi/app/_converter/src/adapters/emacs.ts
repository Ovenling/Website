import x11 from '../core/x11-colors.json' with { type: 'json' };
import { ANSI_NAMES, ALACRITTY_DEFAULTS } from '../core/alacritty-profile';
import { EMACS_FACES } from '../core/extended-profiles';
import { composite, luminance, parseQtColor, rgba, toHex } from '../core/color';
import { decode, emacsThemeId } from '../core/input';
import { resolveDerived } from '../core/derived-palette';
import { list, nil, readEmacsTheme, symbol, symbolName, type Lisp } from '../core/emacs-reader';
import {
  fail,
  LIMITS,
  type Color,
  type EmacsOptions,
  type FaceStyle,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

export function emacsColor(input: string): Color {
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{9}|[0-9a-f]{12})$/i.test(input))
    return parseQtColor(input);
  const name = input.toLowerCase().replace(/\s+/g, '');
  if (Object.hasOwn(x11, name)) return parseQtColor(x11[name as keyof typeof x11]);
  throw new Error(
    'Use an X11 color name or #RGB, #RRGGBB, #RRRGGGBBB, or #RRRRGGGGBBBB. Emacs face colors are opaque.',
  );
}
export { emacsThemeId } from '../core/input';

export function completeEmacs(
  mapped: Record<string, Value>,
  variant: Variant,
  faces: string[] = [],
): Record<string, Value> {
  const values: Record<string, Value> = Object.fromEntries(
    Object.entries(mapped).map(([key, v]) => [
      key,
      { ...v, cellReference: undefined, nativeLiteral: undefined },
    ]),
  );
  const literal = (key: string, color: string) => {
    values[key] ??= {
      color: emacsColor(color),
      origin: 'inherited',
      sourcePaths: [],
      rule: `emacs.fallback.${key}`,
    };
  };
  const related = (key: string, other: string) => {
    values[key] ??= {
      ...values[other],
      origin: 'source-derived',
      rule: `emacs.related.${other}`,
      derived: { key: other, kind: 'copy' },
    };
  };
  literal('default.background', variant === 'light' ? '#FFFFFF' : '#181818');
  literal('default.foreground', variant === 'light' ? '#202020' : '#D8D8D8');
  literal('shadow.foreground', variant === 'light' ? '#666666' : '#999999');
  literal('region.background', variant === 'light' ? '#B5D5FF' : '#365880');
  related('region.foreground', 'default.foreground');
  related('cursor.background', 'default.foreground');
  related('cursor.foreground', 'default.background');
  literal('mode-line.background', variant === 'light' ? '#E5E5E5' : '#303030');
  related('mode-line.foreground', 'default.foreground');
  for (const face of ['mode-line-inactive', 'header-line', 'fringe']) {
    related(`${face}.background`, 'mode-line.background');
    related(`${face}.foreground`, 'shadow.foreground');
  }
  const syntax: Record<string, string> = {
    'font-lock-keyword-face': 'blue',
    'font-lock-string-face': 'green',
    'font-lock-function-name-face': 'blue',
    'font-lock-type-face': 'yellow',
    'font-lock-variable-name-face': 'cyan',
    'font-lock-constant-face': 'magenta',
    'font-lock-builtin-face': 'magenta',
    error: 'red',
    warning: 'yellow',
    success: 'green',
    link: 'blue',
    'link-visited': 'magenta',
    'minibuffer-prompt': 'blue',
  };
  for (const [face, color] of Object.entries(syntax))
    literal(
      `${face}.foreground`,
      ALACRITTY_DEFAULTS[`normal.${color as (typeof ANSI_NAMES)[number]}`],
    );
  for (const face of [
    'font-lock-comment-face',
    'font-lock-comment-delimiter-face',
    'font-lock-doc-face',
    'line-number',
  ])
    related(`${face}.foreground`, 'shadow.foreground');
  for (const face of [
    'highlight',
    'hl-line',
    'secondary-selection',
    'match',
    'lazy-highlight',
    'isearch',
  ]) {
    related(`${face}.background`, 'region.background');
    related(`${face}.foreground`, 'region.foreground');
  }
  for (const family of ['normal', 'bright'] as const)
    for (const name of ANSI_NAMES) {
      const face = `ansi-color-${family === 'bright' ? 'bright-' : ''}${name}`;
      literal(`${face}.foreground`, ALACRITTY_DEFAULTS[`${family}.${name}`]);
      related(`${face}.background`, `${face}.foreground`);
    }
  for (const face of new Set([
    ...EMACS_FACES,
    ...faces,
    ...Object.keys(values).map((key) => key.slice(0, key.lastIndexOf('.'))),
  ])) {
    related(`${face}.foreground`, 'default.foreground');
    related(`${face}.background`, 'default.background');
  }
  resolveDerived(values);
  const backing = composite(
    values['default.background'].color,
    parseQtColor(variant === 'light' ? '#FFFFFF' : '#181818'),
  );
  for (const value of Object.values(values)) value.color = composite(value.color, backing);
  return values;
}

export function parseEmacs(file: InputFile, requested?: Variant): NativeTheme {
  const data = readEmacsTheme(decode(file));
  const variants = new Set<Variant>();
  for (const specs of data.faces.values())
    for (const spec of specs)
      for (const condition of list(list(spec)[0])) {
        const pair = list(condition);
        if (symbolName(pair[0]) === 'background')
          for (const kind of pair.slice(1)) {
            const name = symbolName(kind);
            if (name === 'dark' || name === 'light') variants.add(name);
          }
      }
  let variant = requested ?? data.background ?? (variants.size === 1 ? [...variants][0] : 'light');
  const matches = (display: Lisp): boolean => {
    if (symbolName(display) === 't') return true;
    if (symbolName(display) === 'default') return true;
    if (!Array.isArray(display)) return false;
    for (const item of display) {
      const condition = list(item),
        key = symbolName(condition[0]),
        values = condition.slice(1).map((value) => symbolName(value) ?? value);
      if (key === 'background' && !values.includes(variant)) return false;
      else if (key === 'class' && !values.includes('color')) return false;
      else if (key === 'min-colors' && !(typeof values[0] === 'number' && values[0] <= 16777216))
        return false;
      else if (
        key === 'type' &&
        !values.some((value) => ['graphic', 'x', 'pgtk', 'ns', 'w32'].includes(String(value)))
      )
        return false;
      else if (!['background', 'class', 'min-colors', 'type', 'supports'].includes(key ?? ''))
        fail('EMACS_DISPLAY', `Unsupported face display condition ${key ?? ''}.`);
    }
    return true;
  };
  const selected = () => {
    const attrs = new Map<string, Map<string, Lisp>>();
    for (const [face, specs] of data.faces) {
      if (!/^[\p{L}\p{N}_+*/<>=!?$%&~^:.-]+$/u.test(face))
        fail('EMACS_FACE', 'Unsupported characters in a face name.');
      const properties = new Map<string, Lisp>();
      for (const spec of specs) {
        const [display, plist] = list(spec);
        if (!display || !matches(display)) continue;
        if (!Array.isArray(plist) || plist.length % 2)
          fail('EMACS_FACE', `Expected attribute/value pairs for ${face}.`);
        for (let i = 0; i < plist.length; i += 2) {
          const key = symbolName(plist[i]);
          if (!key?.startsWith(':')) fail('EMACS_FACE', `Invalid attribute for ${face}.`);
          properties.set(key, plist[i + 1]);
        }
        if (symbolName(display) !== 'default') break;
      }
      attrs.set(face, properties);
    }
    return attrs;
  };
  let attributes = selected();
  if (!requested && !data.background && !variants.size) {
    const bg = attributes.get('default')?.get(':background');
    if (typeof bg === 'string') {
      try {
        variant = luminance(emacsColor(bg)) > 0.4 ? 'light' : 'dark';
        attributes = selected();
      } catch {
        /* Report the actual face/color below. */
      }
    }
  }
  const mapped: Record<string, Value> = Object.create(null),
    styles: Record<string, FaceStyle> = Object.create(null);
  const resolved = new Map<string, Map<string, { value: Lisp; face: string }>>();
  const styleParents: Record<string, [string, Lisp][]> = {
    bold: [[':weight', symbol('bold')]],
    italic: [[':slant', symbol('italic')]],
    'bold-italic': [
      [':weight', symbol('bold')],
      [':slant', symbol('italic')],
    ],
    underline: [[':underline', symbol('t')]],
    'fixed-pitch': [],
    'variable-pitch': [],
  };
  function faceAttrs(
    face: string,
    chain: string[] = [],
  ): Map<string, { value: Lisp; face: string }> {
    if (resolved.has(face)) return resolved.get(face)!;
    if (chain.includes(face) || chain.length >= LIMITS.depth)
      fail('EMACS_INHERITANCE', `Face inheritance contains a cycle at ${face}.`);
    const own =
        attributes.get(face) ??
        (Object.hasOwn(styleParents, face) ? new Map(styleParents[face]) : undefined),
      out = new Map<string, { value: Lisp; face: string }>();
    const inherit = own?.get(':inherit');
    for (const parent of Array.isArray(inherit) ? inherit : inherit ? [inherit] : []) {
      const name = symbolName(parent);
      if (!name || name === 'nil' || name === 'unspecified') continue;
      if (
        !attributes.has(name) &&
        !EMACS_FACES.includes(name) &&
        !Object.hasOwn(styleParents, name)
      )
        fail('EMACS_INHERITANCE', `Face ${face} inherits unknown face ${name}.`);
      for (const [key, value] of faceAttrs(name, [...chain, face]))
        if (!out.has(key)) out.set(key, value);
    }
    for (const [key, value] of own ?? [])
      if (symbolName(value) !== 'unspecified') out.set(key, { value, face });
    resolved.set(face, out);
    return out;
  }
  for (const face of attributes.keys()) {
    const attrs = faceAttrs(face),
      style: FaceStyle = {};
    for (const [key, { value, face: origin }] of attrs) {
      let color: string | undefined;
      if ([':foreground', ':background', ':distant-foreground'].includes(key)) {
        if (typeof value === 'string' && !['unspecified-fg', 'unspecified-bg'].includes(value))
          color = value;
        else if (
          !nil(value) &&
          symbolName(value) !== 'unspecified' &&
          !['unspecified-fg', 'unspecified-bg'].includes(String(value))
        )
          fail('EMACS_COLOR', `Expected a color for ${face} ${key}.`);
      } else if ([':underline', ':overline', ':strike-through', ':box'].includes(key)) {
        if (typeof value === 'string') color = value;
        else if (Array.isArray(value)) {
          const i = value.findIndex((x) => symbolName(x) === ':color');
          if (i >= 0) {
            if (typeof value[i + 1] !== 'string')
              fail('EMACS_COLOR', `Expected a decoration color for ${face}.`);
            color = value[i + 1] as string;
          }
        }
        const name =
          key === ':strike-through'
            ? 'strikeThrough'
            : (key.slice(1) as 'underline' | 'overline' | 'box');
        style[name] = !nil(value);
      } else if (key === ':weight' || key === ':slant') {
        const name = symbolName(value);
        if (name) style[key.slice(1) as 'weight' | 'slant'] = name;
      } else if (key === ':extend') style.extend = !nil(value);
      if (color !== undefined) {
        try {
          mapped[`${face}.${key.slice(1)}`] = {
            color: emacsColor(color),
            origin: origin === face ? 'explicit' : 'inherited',
            sourcePaths: [`${file.id}:${origin}.${key.slice(1)}`],
            rule: origin === face ? 'emacs.explicit' : `emacs.inherit.${origin}`,
            derived:
              origin === face ? undefined : { key: `${origin}.${key.slice(1)}`, kind: 'copy' },
          };
        } catch (error) {
          fail('COLOR_VALUE', (error as Error).message, {
            file: file.name,
            nativePath: `${face}.${key.slice(1)}`,
          });
        }
      }
    }
    styles[face] = style;
  }
  if (data.ansi)
    data.ansi.forEach((value, i) => {
      if (typeof value !== 'string') fail('EMACS_COLOR', 'ANSI color entries must be strings.');
      try {
        const color = emacsColor(value);
        for (const attr of ['foreground', 'background'])
          mapped[`ansi-color-${ANSI_NAMES[i]}.${attr}`] = {
            color,
            origin: 'explicit',
            sourcePaths: [`${file.id}:ansi-color-names-vector[${i}]`],
            rule: 'emacs.ansi-vector',
          };
      } catch (error) {
        fail('COLOR_VALUE', (error as Error).message, { file: file.name });
      }
    });
  const colors = completeEmacs(mapped, variant, [...attributes.keys()]);
  for (const face of attributes.keys())
    if (!nil(faceAttrs(face).get(':inverse-video')?.value)) {
      const fg = colors[`${face}.foreground`],
        bg = colors[`${face}.background`];
      colors[`${face}.foreground`] = bg;
      colors[`${face}.background`] = fg;
    }
  return {
    format: 'emacs',
    name: data.name,
    description: data.description,
    variant,
    colors,
    diagnostics: [],
    extras: [],
    emacsOptions: { styles },
    availableVariants: variants.size > 1 ? ['dark', 'light'] : undefined,
  };
}

export function serializeEmacs(
  name: string,
  values: Record<string, Value>,
  variant: Variant,
  options: EmacsOptions = { styles: {} },
): string {
  const id = emacsThemeId(name),
    groups = new Map<string, string[]>();
  for (const [key, value] of Object.entries(values)) {
    const dot = key.lastIndexOf('.'),
      face = key.slice(0, dot),
      attr = key.slice(dot + 1),
      color = JSON.stringify(toHex(value.color));
    const attrs = groups.get(face) ?? [];
    attrs.push(
      ['underline', 'overline', 'strike-through', 'box'].includes(attr)
        ? `:${attr} (:color ${color})`
        : `:${attr} ${color}`,
    );
    groups.set(face, attrs);
  }
  const lines = [
    `;;; ${id}-theme.el --- ${name.replace(/[\r\n]+/g, ' ')} -*- lexical-binding: t; -*-`,
    '',
    `(deftheme ${id} ${JSON.stringify(name)} :background-mode '${variant} :kind 'color-scheme)`,
    '',
    `(custom-theme-set-faces '${id}`,
  ];
  for (const [face, attrs] of groups) {
    const style = options.styles[face];
    if (style)
      for (const [key, value] of Object.entries(style)) {
        const attr = key === 'strikeThrough' ? 'strike-through' : key;
        if (value === undefined || values[`${face}.${attr}`]) continue;
        if (typeof value === 'boolean') attrs.push(`:${attr} ${value ? 't' : 'nil'}`);
        else if (/^[a-z-]+$/.test(value)) attrs.push(`:${attr} ${value}`);
      }
    lines.push(` '(${face} ((t (${attrs.join(' ')}))))`);
  }
  lines.push(')', '', `(provide-theme '${id})`, '');
  return lines.join('\n');
}
