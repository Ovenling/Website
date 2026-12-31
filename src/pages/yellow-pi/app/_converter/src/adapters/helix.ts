import { stringify } from 'smol-toml';
import defaultTheme from '../data/helix/default.toml?raw';
import base16Theme from '../data/helix/base16_default.toml?raw';
import { ANSI_NAMES } from '../core/alacritty-profile';
import { luminance, mix, quantize, rgba, toHex } from '../core/color';
import { textFile } from '../core/input';
import { fixedTerminal, terminalValue } from '../core/terminal-profile';
import {
  HELIX_BACKGROUND,
  HELIX_FOREGROUND,
  helixColor,
  helixPaletteKey,
  resolveHelix,
} from '../core/helix-profile';
import {
  LIMITS,
  fail,
  type HelixOptions,
  type HelixStyle,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';
import { isTable, readToml } from './wezterm';

const modifiers = new Set([
  'bold',
  'dim',
  'italic',
  'underlined',
  'slow_blink',
  'rapid_blink',
  'reversed',
  'hidden',
  'crossed_out',
]);
const underlineStyles = new Set(['line', 'curl', 'dotted', 'dashed', 'double_line']);
const builtins: Record<string, string> = { default: defaultTheme, base16_default: base16Theme };
export const isHelixBuiltin = (name: string) => Object.hasOwn(builtins, name);
const stem = (name: string) => name.replace(/\.toml$/i, '');
const paletteField = (key: string) => /^palette\.[^.]+$/.test(key);

interface Document {
  entries: Record<string, unknown>;
  palette: Record<string, unknown>;
  paths: Record<string, string>;
  palettePaths: Record<string, string>;
}

export function parseHelix(
  file: InputFile,
  files: InputFile[] = [file],
  replaceParent = false,
): NativeTheme {
  const active = new Set<string>();
  let inherits: string | undefined;
  function load(input: InputFile, depth = 0): Document {
    if (depth >= LIMITS.inheritance)
      fail('INHERITANCE_DEPTH', 'Helix inheritance is limited to eight themes.');
    if (active.has(input.id))
      fail('INHERITANCE_CYCLE', 'The Helix themes inherit from each other in a cycle.');
    active.add(input.id);
    const raw = readToml(input);
    let doc: Document = {
      entries: Object.create(null),
      palette: Object.create(null),
      paths: Object.create(null),
      palettePaths: Object.create(null),
    };
    if (raw.inherits !== undefined) {
      if (
        typeof raw.inherits !== 'string' ||
        !raw.inherits.trim() ||
        /[\/\\\u0000-\u001f]/.test(raw.inherits) ||
        ['.', '..'].includes(raw.inherits)
      )
        fail('HELIX_PARENT', 'Use a Helix theme name in inherits, without a directory path.', {
          file: input.name,
          nativePath: 'inherits',
        });
      const name = raw.inherits;
      if (depth === 0) inherits = name;
      if (isHelixBuiltin(name)) {
        doc = load(textFile(name + '.toml', builtins[name], 'helix-builtin:' + name), depth + 1);
      } else {
        const candidates = files.filter((candidate) => stem(candidate.name) === name);
        if (candidates.length > 1)
          fail('AMBIGUOUS_PARENT', `More than one uploaded theme is named ${name}.toml.`);
        if (candidates.length) doc = load(candidates[0], depth + 1);
        else if (replaceParent)
          doc = load(textFile('default.toml', defaultTheme, 'helix-builtin:default'), depth + 1);
        else
          fail(
            'MISSING_PARENT',
            `This theme inherits from “${name}”. Choose ${name}.toml to include its colors.`,
            { file: input.name, nativePath: 'inherits' },
          );
      }
    }
    if (raw.palette !== undefined && !isTable(raw.palette))
      fail('HELIX_PALETTE', 'Helix palette must be a table of named colors.', { file: input.name });
    for (const [key, value] of Object.entries(isTable(raw.palette) ? raw.palette : {})) {
      if (!key) fail('HELIX_PALETTE', 'A palette color needs a name.');
      doc.palette[key] = value;
      doc.palettePaths[key] = input.id + ':palette.' + key;
    }
    // Helix replaces whole scope styles, while merging individual palette colors.
    for (const [key, value] of Object.entries(raw)) {
      if (key === 'palette' || key === 'inherits') continue;
      doc.entries[key] = value;
      doc.paths[key] = input.id + ':' + key;
    }
    active.delete(input.id);
    return doc;
  }
  const doc = load(file);
  const colors: Record<string, Value> = Object.create(null);
  const options: HelixOptions = { styles: Object.create(null) };
  let declarations = 0;
  const count = () => {
    if (++declarations > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This Helix theme has more than 10,000 colors or styles.');
  };
  function value(literal: unknown, path: string, palette = false): Value {
    if (typeof literal !== 'string')
      fail('HELIX_COLOR', 'Helix colors must be strings.', { nativePath: path });
    const key = helixPaletteKey(literal);
    const reference = !palette && Object.hasOwn(doc.palette, literal);
    const parsed = reference
      ? { color: colors[key].color, nativeLiteral: literal }
      : helixColor(literal, palette);
    return {
      ...terminalValue(parsed.color, palette ? 'helix.palette' : 'helix.style', [
        path,
        ...(reference ? colors[key].sourcePaths : []),
      ]),
      ...parsed,
      origin: path.startsWith(file.id + ':') ? 'explicit' : 'inherited',
      derived: reference ? { key, kind: 'copy' } : undefined,
    };
  }
  for (const [name, literal] of Object.entries(doc.palette)) {
    count();
    colors[helixPaletteKey(name)] = value(literal, doc.palettePaths[name], true);
  }
  function style(scope: string, raw: unknown, path: string) {
    count();
    if (!scope || /[\u0000-\u001f]/.test(scope))
      fail('HELIX_SCOPE', 'Use a nonempty Helix scope name.');
    const input = typeof raw === 'string' ? { fg: raw } : raw;
    if (!isTable(input))
      fail('HELIX_STYLE', 'A Helix scope must contain a color or a style table.', {
        nativePath: path,
      });
    if (Object.keys(input).some((key) => !['fg', 'bg', 'underline', 'modifiers'].includes(key)))
      fail(
        'HELIX_STYLE',
        'Use fg, bg, modifiers, or underline in a Helix style. Quote dotted scope names, for example "ui.background".',
        { nativePath: path },
      );
    const metadata: HelixStyle = { modifiers: [] };
    for (const [attribute, property] of [
      ['fg', 'foreground'],
      ['bg', 'background'],
    ] as const) {
      if (input[attribute] !== undefined) {
        colors[scope + '.' + property] = value(input[attribute], path + '.' + attribute);
        metadata[property] = true;
      }
    }
    if (input.modifiers !== undefined) {
      if (
        !Array.isArray(input.modifiers) ||
        input.modifiers.some((flag) => typeof flag !== 'string' || !modifiers.has(flag))
      )
        fail('HELIX_MODIFIER', 'This style contains an unsupported Helix modifier.', {
          nativePath: path,
        });
      metadata.modifiers = [...new Set(input.modifiers as string[])].filter(
        (flag) => flag !== 'underlined',
      );
      if (input.modifiers.includes('underlined')) metadata.underlineStyle = 'line';
    }
    if (input.underline !== undefined) {
      if (
        !isTable(input.underline) ||
        Object.keys(input.underline).some((key) => !['color', 'style'].includes(key))
      )
        fail('HELIX_UNDERLINE', 'Helix underline accepts color and style.', { nativePath: path });
      if (input.underline.color !== undefined) {
        colors[scope + '.underline'] = value(input.underline.color, path + '.underline.color');
        metadata.underline = true;
      }
      if (input.underline.style !== undefined) {
        if (
          typeof input.underline.style !== 'string' ||
          !underlineStyles.has(input.underline.style)
        )
          fail(
            'HELIX_UNDERLINE',
            'Use line, curl, dotted, dashed, or double_line for the underline style.',
            { nativePath: path },
          );
        metadata.underlineStyle = input.underline.style;
      }
    }
    options.styles[scope] = metadata;
  }
  for (const [scope, raw] of Object.entries(doc.entries)) {
    if (scope === 'rainbow') {
      if (!Array.isArray(raw)) fail('HELIX_RAINBOW', 'Helix rainbow must be an array of styles.');
      options.rainbowLength = raw.length;
      raw.forEach((entry, index) =>
        style('rainbow.' + index, entry, doc.paths[scope] + '.' + index),
      );
    } else {
      if (/^rainbow\.\d+$/.test(scope))
        fail('HELIX_SCOPE', 'Use the rainbow array for indexed rainbow styles.');
      style(scope, raw, doc.paths[scope]);
    }
  }
  if (!declarations) fail('HELIX_EMPTY', 'This file has no Helix colors or styles.');
  // These effective roots make the implicit terminal defaults editable without
  // inventing declarations in an unchanged native export.
  for (const [key, property] of [
    [HELIX_FOREGROUND, 'foreground'],
    [HELIX_BACKGROUND, 'background'],
  ] as const) {
    if (colors[key]) continue;
    const parent = 'ui.' + property;
    colors[key] =
      colors[parent] && !Object.hasOwn(options.styles, key.slice(0, key.lastIndexOf('.')))
        ? {
            ...colors[parent],
            derived: { key: parent, kind: 'copy' },
            nativeLiteral: undefined,
            rule: 'helix.scope-fallback',
          }
        : {
            ...terminalValue(rgba(0, 0, 0, 0), 'helix.terminal-default'),
            nativeLiteral: 'default',
          };
  }
  resolveHelix(colors);
  return {
    format: 'helix',
    name: stem(file.name),
    description: '',
    variant:
      colors[HELIX_BACKGROUND].color.a && luminance(colors[HELIX_BACKGROUND].color) > 0.5
        ? 'light'
        : 'dark',
    inherits,
    colors,
    helixOptions: options,
    diagnostics: [],
    extras: [],
  };
}

export function serializeHelix(
  name: string,
  values: Record<string, Value>,
  options: HelixOptions,
): string {
  const document: Record<string, unknown> = Object.create(null);
  const literal = (key: string) => values[key].nativeLiteral ?? toHex(values[key].color);
  const styles = { ...options.styles };
  for (const [key, property] of [
    [HELIX_FOREGROUND, 'foreground'],
    [HELIX_BACKGROUND, 'background'],
  ] as const) {
    if (values[key]?.rule !== 'user.override') continue;
    const scope = key.slice(0, key.lastIndexOf('.'));
    styles[scope] = {
      ...styles[scope],
      modifiers: styles[scope]?.modifiers ?? [],
      [property]: true,
    };
  }
  function serializeStyle(scope: string, style: HelixStyle) {
    const output: Record<string, unknown> = {};
    if (style.foreground) output.fg = literal(scope + '.foreground');
    if (style.background) output.bg = literal(scope + '.background');
    if (style.modifiers.length) output.modifiers = style.modifiers;
    if (style.underline || style.underlineStyle)
      output.underline = {
        ...(style.underline ? { color: literal(scope + '.underline') } : {}),
        ...(style.underlineStyle ? { style: style.underlineStyle } : {}),
      };
    return output;
  }
  for (const [scope, style] of Object.entries(styles)) {
    if (/^rainbow\.\d+$/.test(scope) && options.rainbowLength !== undefined) continue;
    document[scope] = serializeStyle(scope, style);
  }
  if (options.rainbowLength !== undefined)
    document.rainbow = Array.from({ length: options.rainbowLength }, (_, i) =>
      serializeStyle('rainbow.' + i, styles['rainbow.' + i]),
    );
  const palette = Object.create(null);
  for (const key of Object.keys(values).filter(paletteField))
    palette[decodeURIComponent(key.slice(8))] = literal(key);
  if (Object.keys(palette).length) document.palette = palette;
  return (
    `# ${name.replace(/[\r\n]/g, ' ')} — Helix theme\n# Converted with Yellow π\n\n` +
    stringify(document) +
    '\n'
  );
}

export function helixTemplate(terminal: Record<string, Value>): NativeTheme {
  const palette: Record<string, Value> = Object.create(null);
  for (const [name, key] of Object.entries({
    background: 'primary.background',
    foreground: 'primary.foreground',
    muted: 'primary.dim_foreground',
    surface: 'footer_bar.background',
    surface_text: 'footer_bar.foreground',
    selection: 'selection.background',
    selection_text: 'selection.text',
    cursor: 'cursor.cursor',
    cursor_text: 'cursor.text',
    ...Object.fromEntries(
      ANSI_NAMES.flatMap((name) => [
        [name, 'normal.' + name],
        ['bright_' + name, 'bright.' + name],
      ]),
    ),
  })) {
    palette[name] = fixedTerminal(
      terminal[key],
      terminal['primary.background'].color.a
        ? terminal['primary.background'].color
        : rgba(0.12, 0.12, 0.16),
    );
  }
  palette.subtle = terminalValue(
    quantize(mix(palette.background.color, palette.foreground.color, 0.08)),
    'helix.related-surface',
    palette.background.sourcePaths,
  );
  const document: Record<string, unknown> = {
    'ui.background': { bg: 'background' },
    'ui.text': 'foreground',
    'ui.text.inactive': 'muted',
    'ui.text.focus': { fg: 'selection_text', bg: 'selection' },
    'ui.cursor': { fg: 'cursor_text', bg: 'cursor' },
    'ui.cursor.match': { modifiers: ['underlined'] },
    'ui.selection': { fg: 'selection_text', bg: 'selection' },
    'ui.linenr': 'muted',
    'ui.linenr.selected': { fg: 'foreground', modifiers: ['bold'] },
    'ui.statusline': { fg: 'surface_text', bg: 'surface' },
    'ui.statusline.inactive': { fg: 'muted', bg: 'subtle' },
    'ui.statusline.insert': { fg: 'background', bg: 'green', modifiers: ['bold'] },
    'ui.statusline.select': { fg: 'background', bg: 'blue', modifiers: ['bold'] },
    'ui.bufferline': { fg: 'muted', bg: 'subtle' },
    'ui.bufferline.active': { fg: 'foreground', bg: 'background' },
    'ui.popup': { fg: 'foreground', bg: 'subtle' },
    'ui.help': { fg: 'foreground', bg: 'subtle' },
    'ui.menu': { fg: 'foreground', bg: 'subtle' },
    'ui.menu.selected': { fg: 'selection_text', bg: 'selection' },
    'ui.menu.scroll': { fg: 'muted', bg: 'subtle' },
    'ui.window': 'muted',
    'ui.highlight': { bg: 'subtle' },
    'ui.virtual': 'muted',
    'ui.virtual.jump-label': { fg: 'red', modifiers: ['bold'] },
    comment: { fg: 'muted', modifiers: ['italic'] },
    keyword: 'blue',
    operator: 'foreground',
    string: 'green',
    function: 'blue',
    type: 'cyan',
    constructor: 'cyan',
    variable: 'foreground',
    constant: 'magenta',
    'constant.numeric': 'magenta',
    'constant.character.escape': 'cyan',
    attribute: 'yellow',
    namespace: 'cyan',
    label: 'magenta',
    special: 'yellow',
    punctuation: 'foreground',
    'markup.heading': { fg: 'blue', modifiers: ['bold'] },
    'markup.list': 'yellow',
    'markup.bold': { modifiers: ['bold'] },
    'markup.italic': { modifiers: ['italic'] },
    'markup.link.url': { fg: 'cyan', modifiers: ['underlined'] },
    'markup.link.text': 'blue',
    'markup.quote': 'muted',
    'markup.raw': 'green',
    'diff.plus': 'green',
    'diff.minus': 'red',
    'diff.delta': 'yellow',
    error: 'red',
    warning: 'yellow',
    info: 'blue',
    hint: 'muted',
    debug: 'muted',
  };
  for (const [scope, color] of Object.entries({
    error: 'red',
    warning: 'yellow',
    info: 'blue',
    hint: 'muted',
  }))
    document['diagnostic.' + scope] = { underline: { color, style: 'curl' } };
  document.palette = Object.fromEntries(
    Object.entries(palette).map(([name, value]) => [name, toHex(value.color)]),
  );
  const theme = parseHelix(textFile('converted.toml', stringify(document)));
  for (const [name, value] of Object.entries(palette)) theme.colors[helixPaletteKey(name)] = value;
  for (const value of Object.values(theme.colors)) {
    if (!value.derived) continue;
    const source = theme.colors[value.derived.key];
    value.sourcePaths = source.sourcePaths;
    value.origin = source.origin;
    value.rule = 'helix.semantic-palette';
  }
  resolveHelix(theme.colors);
  return theme;
}
