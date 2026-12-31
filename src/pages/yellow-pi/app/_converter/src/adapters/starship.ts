import { starshipSurfaceKey, STARSHIP_BACKDROP } from '../core/starship-profile';
import { stringify } from 'smol-toml';
import { ANSI_NAMES } from '../core/alacritty-profile';
import { luminance, parseQtColor, rgba, toHex } from '../core/color';
import {
  indexedColor,
  resolveTerminal,
  terminalValue,
  fixedTerminal,
} from '../core/terminal-profile';
import { textFile } from '../core/input';
import { isTable, readToml } from './wezterm';
import {
  LIMITS,
  fail,
  type InputFile,
  type NativeTheme,
  type StarshipOptions,
  type StarshipStyle,
  type Value,
} from '../core/types';

const encodeKey = (key: string) => encodeURIComponent(key).replaceAll('.', '%2E');
export const paletteKey = (name: string) => `palette.${encodeKey(name)}`;
export const STARSHIP_TERMINAL: Record<string, string> = {
  'primary.background': paletteKey('yp_background'),
  'primary.foreground': paletteKey('yp_foreground'),
  ...Object.fromEntries(
    ANSI_NAMES.flatMap((name) => [
      [`normal.${name}`, paletteKey(`yp_${name}`)],
      [`bright.${name}`, paletteKey(`yp_bright_${name}`)],
    ]),
  ),
};
const attributes = new Set([
  'bold',
  'italic',
  'underline',
  'dimmed',
  'inverted',
  'blink',
  'hidden',
  'strikethrough',
]);
const gitStatusFormats = new Set([
  'conflicted',
  'ahead',
  'behind',
  'diverged',
  'up_to_date',
  'untracked',
  'stashed',
  'modified',
  'staged',
  'renamed',
  'deleted',
  'typechanged',
]);
const terminalNumber = (input: string): number | undefined => {
  if (/^\d{1,3}$/.test(input) && Number(input) <= 255) return Number(input);
  const name = input.toLowerCase().replace('purple', 'magenta');
  const index = ANSI_NAMES.indexOf(name.replace(/^bright-/, '') as (typeof ANSI_NAMES)[number]);
  return index < 0 ? undefined : index + (name.startsWith('bright-') ? 8 : 0);
};
const nativeAnsiName = (input: string) =>
  input.toLowerCase().replace(/^(bright-)?magenta$/, '$1purple');
export function starshipColor(input: string) {
  if (/^#[\da-f]{6}$/i.test(input)) return parseQtColor(input);
  const index = terminalNumber(input);
  if (index !== undefined) return indexedColor(index);
  fail('STARSHIP_COLOR', 'Use #RRGGBB, a standard ANSI color name, or an index from 0 to 255.');
}
function define(table: Record<string, unknown>, key: string, value: unknown) {
  Object.defineProperty(table, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}
export function parseStarship(file: InputFile): NativeTheme {
  const document = readToml(file),
    colors: Record<string, Value> = Object.create(null),
    styles: StarshipStyle[] = [];
  if (document.palette !== undefined && typeof document.palette !== 'string')
    fail('STARSHIP_PALETTE', 'The selected palette must be a name.');
  const palettes = isTable(document.palettes) ? document.palettes : Object.create(null);
  const palette = typeof document.palette === 'string' ? document.palette : '';
  if (palette && (!Object.hasOwn(palettes, palette) || !isTable(palettes[palette])))
    fail('STARSHIP_PALETTE', `The selected palette “${palette}” is missing.`);
  const selected =
    Object.hasOwn(palettes, palette) && isTable(palettes[palette])
      ? palettes[palette]
      : Object.create(null);
  let declarations = 0;
  for (const [name, literal] of Object.entries(selected)) {
    if (++declarations > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'Too many palette entries.');
    if (typeof literal !== 'string')
      fail('STARSHIP_PALETTE', 'Palette colors must be strings.', {
        nativePath: `palettes.${palette}.${name}`,
      });
    colors[paletteKey(name)] = {
      ...terminalValue(starshipColor(literal), 'starship.palette', [
        `${file.id}:palettes.${palette}.${name}`,
      ]),
      nativeLiteral: /^#[\da-f]{6}$/i.test(literal) ? undefined : nativeAnsiName(literal),
    };
  }
  function colorValue(literal: string, path: string): Value {
    literal = literal.toLowerCase();
    if (['none', 'prev_fg', 'prev_bg'].includes(literal))
      return {
        ...terminalValue(rgba(0, 0, 0, 0), 'starship.context-dependent', [`${file.id}:${path}`]),
        nativeLiteral: literal,
      };
    const key = paletteKey(literal);
    if (Object.hasOwn(selected, literal))
      return {
        ...colors[key],
        derived: { key, kind: 'copy' },
        nativeLiteral: literal,
        sourcePaths: [`${file.id}:${path}`, ...colors[key].sourcePaths],
      };
    return {
      ...terminalValue(starshipColor(literal), 'starship.style', [`${file.id}:${path}`]),
      nativeLiteral: /^#[\da-f]{6}$/i.test(literal) ? undefined : nativeAnsiName(literal),
    };
  }
  function style(
    input: string,
    path: (string | number)[],
    start: number,
    end: number,
    ordinal: number,
  ) {
    const words = input.trim().split(/\s+/).filter(Boolean);
    // Starship expands these at runtime. Keep variable-only styles intact.
    if (words.some((word) => word.includes('$'))) {
      if (words.length === 1 && /^\$[\w.]+$/.test(words[0])) return;
      fail(
        'STARSHIP_DYNAMIC_STYLE',
        'A style mixes runtime variables with colors. Use a named palette color in that style to edit it.',
      );
    }
    if (words.some((word) => ['none', 'fg:none'].includes(word.toLowerCase()))) return;
    const key =
      path.map((part) => encodeKey(String(part))).join('.') +
      (ordinal >= 0 ? `.inline${ordinal}` : '');
    let fg = 'none',
      bg = 'none';
    const flags: string[] = [];
    for (const word of words) {
      const lower = word.toLowerCase();
      // Some upstream presets use "regular" for undecorated text, and
      // "magenta" for ANSI purple. Emit Starship's documented spellings.
      if (lower === 'regular') continue;
      if (attributes.has(lower)) {
        flags.push(lower);
        continue;
      }
      if (lower.startsWith('bg:')) bg = word.slice(3);
      else fg = lower.startsWith('fg:') ? word.slice(3) : word;
      colorValue(lower.startsWith('bg:') ? bg : fg, path.join('.'));
    }
    const inverted = flags.includes('inverted');
    const entry = {
      key,
      path,
      start,
      end,
      attributes: flags.filter((flag) => flag !== 'inverted'),
      inverted,
    };
    if (styles.length >= LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This prompt has more than 10,000 styles.');
    styles.push(entry);
    colors[key + '.foreground'] = colorValue(inverted ? bg : fg, path.join('.'));
    colors[key + '.background'] = colorValue(inverted ? fg : bg, path.join('.'));
  }
  function walk(node: unknown, path: (string | number)[] = [], depth = 0) {
    if (depth > LIMITS.depth) fail('STARSHIP_DEPTH', 'Prompt configuration exceeds 32 levels.');
    if (Array.isArray(node)) {
      node.forEach((item, i) => walk(item, [...path, i], depth + 1));
      return;
    }
    if (isTable(node)) {
      for (const [key, value] of Object.entries(node)) {
        if (++declarations > LIMITS.declarations)
          fail('DECLARATION_LIMIT', 'This configuration has more than 10,000 declarations.');
        if (path.length === 0 && key === 'palettes') continue;
        walk(value, [...path, key], depth + 1);
      }
      return;
    }
    if (typeof node !== 'string') return;
    const key = String(path.at(-1));
    if (key === 'style' || key.endsWith('_style') || key.startsWith('style_'))
      style(node, path, 0, node.length, -1);
    else if (
      key === 'format' ||
      key.endsWith('_format') ||
      key === 'symbol' ||
      key.endsWith('_symbol') ||
      key.endsWith('_msg') ||
      (path.length === 1 && key === 'continuation_prompt') ||
      (path[0] === 'git_status' && path.length === 2 && gitStatusFormats.has(key)) ||
      (path[0] === 'profiles' && path.length === 2)
    ) {
      let ordinal = 0;
      for (const match of node.matchAll(/\]\(([^()]*)\)/g)) {
        const start = match.index! + 2;
        style(match[1], path, start, start + match[1].length, ordinal++);
      }
    }
  }
  walk(document);
  if (!styles.length && !Object.keys(selected).length)
    fail(
      'STARSHIP_NO_COLORS',
      'This Starship configuration has no explicit colors to convert. Symbol and layout presets use Starship’s default styles; open a configuration with a palette or color styles.',
      { file: file.name },
    );
  resolveTerminal(colors);
  const backgroundKey = starshipSurfaceKey(Object.keys(colors));
  const background = backgroundKey ? colors[backgroundKey].color : parseQtColor(STARSHIP_BACKDROP);
  return {
    format: 'starship',
    name: file.name.replace(/\.toml$/i, ''),
    description: '',
    variant: luminance(background) > 0.5 ? 'light' : 'dark',
    colors,
    diagnostics: [],
    extras: [],
    starshipOptions: { document, palette, styles },
  };
}

export function starshipTemplate(terminal: Record<string, Value>): NativeTheme {
  const palette: Record<string, string> = Object.create(null);
  for (const [role, key] of Object.entries(STARSHIP_TERMINAL))
    palette[decodeURIComponent(key.slice(8))] = toHex(
      fixedTerminal(terminal[role], { ...terminal['primary.background'].color, a: 1 }).color,
    );
  const doc = {
    palette: 'yellow_pi',
    format: '$directory$git_branch$git_status$character',
    palettes: { yellow_pi: palette },
    directory: { style: 'bold fg:yp_blue bg:yp_background' },
    git_branch: { style: 'fg:yp_magenta bg:yp_background' },
    git_status: { style: 'fg:yp_yellow bg:yp_background' },
    character: {
      success_symbol: '[❯](bold fg:yp_green bg:yp_background)',
      error_symbol: '[❯](bold fg:yp_red bg:yp_background)',
    },
    cmd_duration: { style: 'fg:yp_yellow bg:yp_background' },
    python: { style: 'fg:yp_yellow bg:yp_background' },
    rust: { style: 'fg:yp_red bg:yp_background' },
    nodejs: { style: 'fg:yp_green bg:yp_background' },
  };
  const theme = parseStarship(textFile('Starship.toml', stringify(doc)));
  for (const [role, key] of Object.entries(STARSHIP_TERMINAL))
    theme.colors[key] = {
      ...fixedTerminal(terminal[role], { ...terminal['primary.background'].color, a: 1 }),
    };
  for (const value of Object.values(theme.colors))
    if (value.derived) {
      value.sourcePaths = theme.colors[value.derived.key].sourcePaths;
      value.origin = 'source-derived';
    }
  resolveTerminal(theme.colors);
  return theme;
}
export function serializeStarship(
  name: string,
  values: Record<string, Value>,
  options: StarshipOptions,
): string {
  const doc = structuredClone(options.document);
  const palettes = doc.palettes as Record<string, Record<string, unknown>>,
    palette = palettes?.[options.palette];
  for (const [key, value] of Object.entries(values))
    if (key.startsWith('palette.'))
      define(
        palette,
        decodeURIComponent(key.slice(8)),
        value.nativeLiteral ?? toHex({ ...value.color, a: 1 }),
      );
  // Replace right-to-left so edits never invalidate offsets in an earlier style.
  for (const style of [...options.styles].sort((a, b) => b.start - a.start)) {
    let parent: unknown = doc;
    for (const key of style.path.slice(0, -1))
      parent = (parent as Record<string | number, unknown>)[key];
    const key = style.path.at(-1)!,
      record = parent as Record<string | number, unknown>,
      source = record[key] as string;
    const literal = (part: string) => {
      const value = values[style.key + '.' + part];
      return value.nativeLiteral ?? toHex(value.color);
    };
    const fg = literal(style.inverted ? 'background' : 'foreground'),
      bg = literal(style.inverted ? 'foreground' : 'background');
    const words = [
      ...style.attributes,
      ...(style.inverted ? ['inverted'] : []),
      ...(fg === 'none' ? [] : [`fg:${fg}`]),
      ...(bg === 'none' ? [] : [`bg:${bg}`]),
    ];
    record[key] = source.slice(0, style.start) + words.join(' ') + source.slice(style.end);
  }
  return `# ${name.replace(/[\r\n]+/g, ' ')} — Starship colors\n` + stringify(doc);
}
