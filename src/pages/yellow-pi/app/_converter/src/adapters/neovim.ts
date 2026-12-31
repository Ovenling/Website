import { decode } from '../core/input';
import { readLuaColors, type LuaData, type LuaTable } from '../core/lua-colors';
import { parseQtColor, luminance, rgba, toHex } from '../core/color';
import { NVIM_GROUPS, neovimTemplate } from '../core/neovim-profile';
import { completeAlacritty } from './alacritty';
import colorNames from '../core/neovim-color-names.json' with { type: 'json' };
import {
  fail,
  LIMITS,
  type InputFile,
  type NativeTheme,
  type Value,
  type NeovimOptions,
} from '../core/types';

const flags = [
  'bold',
  'italic',
  'underline',
  'undercurl',
  'underdouble',
  'underdotted',
  'underdashed',
  'strikethrough',
  'reverse',
  'standout',
  'nocombine',
  'overline',
  'dim',
  'altfont',
  'blink',
  'conceal',
  'fg_indexed',
  'bg_indexed',
];
const isTable = (value: LuaData): value is LuaTable => !!value && typeof value === 'object';
const namedColors: Record<string, number> = Object.fromEntries(
  Object.entries(colorNames).map(([key, value]) => [key.toLowerCase(), value]),
);
export function neovimColor(input: string): Pick<Value, 'color' | 'nativeLiteral'> {
  input = input.trim();
  if (input.toUpperCase() === 'NONE') return { color: rgba(0, 0, 0, 0), nativeLiteral: 'NONE' };
  if (Object.hasOwn(namedColors, input.toLowerCase()))
    input = '#' + namedColors[input.toLowerCase()].toString(16).padStart(6, '0');
  if (!/^#[a-f\d]{6}$/i.test(input))
    fail(
      'NEOVIM_COLOR',
      'Use #RRGGBB, a recognized color name or NONE. Neovim highlights do not support RGBA.',
    );
  const color = parseQtColor(input);
  if (color.a !== 1) fail('NEOVIM_COLOR', 'Use an opaque RGB highlight or NONE.');
  return { color };
}
export function parseNeovim(file: InputFile, files: InputFile[] = [file]): NativeTheme {
  const raw: Record<string, LuaTable> = Object.create(null),
    ansi: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  let name = file.name.replace(/\.(lua|vim)$/i, ''),
    variant: 'light' | 'dark' | undefined;
  let definitions = 0;
  const set = (group: unknown, input: LuaData, update = false) => {
    if (typeof group !== 'string' || !/^[@\w.-]+$/.test(group) || !isTable(input))
      fail('NEOVIM_HIGHLIGHT', 'Use a literal highlight name and attribute table.');
    if (++definitions > LIMITS.declarations) fail('DECLARATION_LIMIT', 'Too many highlights.');
    if (input.default === true && raw[group]) return;
    const values = update || input.update === true ? { ...raw[group], ...input } : { ...input };
    for (const property of ['fg', 'bg', 'sp'])
      if (Object.hasOwn(values, property)) {
        let value = values[property];
        if (value === 'fg' || value === 'bg') {
          value = raw.Normal?.[value];
          if (value === undefined)
            fail('NEOVIM_NORMAL', 'Define Normal before using fg/bg aliases.');
          values[property] = value;
        }
        if (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 0xffffff)
          values[property] = '#' + value.toString(16).padStart(6, '0');
        else if (typeof value !== 'string')
          fail('NEOVIM_COLOR', 'A highlight color could not be resolved from literal data.');
        neovimColor(values[property] as string);
      }
    for (const key of flags)
      if (values[key] !== undefined && typeof values[key] !== 'boolean')
        fail('NEOVIM_STYLE', 'Highlight style flags must be booleans.');
    if (
      values.blend !== undefined &&
      !(
        typeof values.blend === 'number' &&
        Number.isInteger(values.blend) &&
        values.blend >= 0 &&
        values.blend <= 100
      )
    )
      fail('NEOVIM_BLEND', 'blend must be an integer from 0 to 100.');
    for (const key of ['ctermfg', 'ctermbg'])
      if (
        values[key] !== undefined &&
        !(
          typeof values[key] === 'number' &&
          Number.isInteger(values[key]) &&
          values[key] >= 0 &&
          values[key] <= 255
        )
      )
        fail('NEOVIM_CTERM', 'Use a terminal palette index from 0 to 255.');
    if (values.cterm !== undefined) {
      if (
        !isTable(values.cterm) ||
        Object.entries(values.cterm).some(([k, v]) => !flags.includes(k) || typeof v !== 'boolean')
      )
        fail('NEOVIM_CTERM', 'Use a literal cterm attribute table.');
    }
    for (const key of ['link', 'link_global'])
      if (values[key] !== undefined && typeof values[key] !== 'string')
        fail('NEOVIM_LINK', 'Use a highlight group name for links.');
    for (const key of Object.keys(values))
      if (
        ![
          ...flags,
          'fg',
          'bg',
          'sp',
          'ctermfg',
          'ctermbg',
          'cterm',
          'blend',
          'default',
          'force',
          'update',
          'link',
          'link_global',
        ].includes(key)
      )
        extras.push(group + '.' + key);
    raw[group] = values;
  };
  const assign = (path: string, value: LuaData) => {
    if (path === 'vim.o.background' || path === 'vim.opt.background') {
      if (value !== 'light' && value !== 'dark')
        fail('NEOVIM_BACKGROUND', 'background must be light or dark.');
      variant = value;
    } else if (path === 'vim.g.colors_name') {
      if (typeof value !== 'string') fail('NEOVIM_NAME', 'Use a literal colorscheme name.');
      name = value;
    } else if (/^vim.g.terminal_color_(?:[0-9]|1[0-5])$/.test(path)) {
      if (typeof value !== 'string')
        fail('NEOVIM_COLOR', 'Terminal palette entries need literal RGB colors.');
      const v = neovimColor(value);
      if (v.nativeLiteral) fail('NEOVIM_COLOR', 'Terminal palette entries must be opaque.');
      ansi[path.slice(6)] = {
        ...v,
        origin: 'explicit',
        sourcePaths: [file.id + ':' + path],
        rule: 'neovim.terminal',
      };
    } else if (path !== 'vim.o.termguicolors' && path !== 'vim.opt.termguicolors')
      extras.push(path);
  };
  const vimscript = (text: string) => {
    for (const original of text.split(/\r?\n/)) {
      const line = original.trim().replace(/^:/, '');
      if (!line || line.startsWith('"')) continue;
      const clear = /^hi(?:ghlight)?\s+clear(?:\s+([@\w.-]+))?\s*$/.exec(line);
      if (clear) {
        if (clear[1]) raw[clear[1]] = {};
        else for (const key of Object.keys(raw)) delete raw[key];
        continue;
      }
      if (/^syntax\s+(reset|enable|on)$/.test(line) || /^set\s+termguicolors$/.test(line)) continue;
      const bg = /^set\s+(?:background|bg)=(dark|light)$/.exec(line);
      if (bg) {
        variant = bg[1] as 'dark' | 'light';
        continue;
      }
      const variable =
        /^let\s+g:(colors_name|terminal_color_(?:[0-9]|1[0-5]))\s*=\s*(['"])(.*?)\2\s*$/.exec(line);
      if (variable) {
        assign('vim.g.' + variable[1], variable[3]);
        continue;
      }
      const link =
        /^hi(?:ghlight)?!?\s+(?:def(?:ault)?\s+)?link\s+([@\w.-]+)\s+([@\w.-]+)\s*$/.exec(line);
      if (link) {
        if (
          !/^hi(?:ghlight)?!\s/.test(line) &&
          raw[link[1]] &&
          Object.keys(raw[link[1]]).some((k) => !['default', 'link', 'link_global'].includes(k))
        )
          continue;
        set(link[1], { link: link[2], default: /\sdef(?:ault)?\s/.test(line) });
        continue;
      }
      const highlight = /^hi(?:ghlight)?!?\s+(?:def(?:ault)?\s+)?([@\w.-]+)\s+(.+)$/.exec(line);
      if (highlight) {
        const attrs: LuaTable = { default: /\sdef(?:ault)?\s/.test(line) };
        if (highlight[2].toUpperCase() !== 'NONE')
          for (const attr of highlight[2].split(/\s+/)) {
            const pair = /^(\w+)=(.*)$/.exec(attr);
            if (!pair) fail('NEOVIM_VIM', 'Use literal highlight attributes.');
            const [, key, value] = pair;
            if (['guifg', 'guibg', 'guisp'].includes(key)) attrs[key.slice(3)] = value;
            else if (key === 'gui' || key === 'cterm') {
              const style: LuaTable = {};
              if (value.toUpperCase() !== 'NONE')
                for (const flag of value.toLowerCase().split(',')) {
                  if (!flags.includes(flag)) fail('NEOVIM_STYLE', 'Unknown highlight style.');
                  style[flag] = true;
                }
              if (key === 'cterm') attrs.cterm = style;
              else for (const flag of flags) attrs[flag] = style[flag] ?? false;
            } else if (key === 'ctermfg' || key === 'ctermbg') {
              if (!/^\d+$/.test(value)) fail('NEOVIM_CTERM', 'Use numeric cterm indexes.');
              attrs[key] = +value;
            } else if (key === 'blend') attrs.blend = +value;
            else extras.push(highlight[1] + '.' + key);
          }
        set(highlight[1], attrs, highlight[2].toUpperCase() !== 'NONE');
        continue;
      }
      fail(
        'NEOVIM_VIM',
        'Use literal :highlight definitions. Computed Vimscript and commands are not executed.',
      );
    }
  };
  const visiting = new Set<string>();
  const load = (input: InputFile): LuaData => {
    if (visiting.has(input.id))
      fail('INHERITANCE_CYCLE', 'Lua palette modules include each other.');
    if (visiting.size >= LIMITS.inheritance)
      fail('INHERITANCE_DEPTH', 'Too many local palette modules.');
    visiting.add(input.id);
    const output = readLuaColors(
      decode(input),
      () => fail('NEOVIM_LUA', 'Expected Neovim highlights.'),
      (module) => {
        const basename = module.split('.').at(-1) + '.lua',
          matches = files.filter((f) => f.name === basename);
        if (matches.length !== 1)
          fail(
            matches.length ? 'DUPLICATE_PARENT' : 'MISSING_PARENT',
            'Choose the local palette module ' + basename + '.',
          );
        return load(matches[0]);
      },
      {
        functions: {
          'vim.api.nvim_set_hl': (args) => {
            if (args.length !== 3 || args[0] !== 0)
              fail('NEOVIM_NAMESPACE', 'Only global namespace 0 is a colorscheme.');
            set(args[1], args[2]);
            return undefined;
          },
          'vim.cmd': (args) => {
            if (args.length !== 1 || typeof args[0] !== 'string')
              fail('NEOVIM_VIM', 'Use a literal highlight command.');
            vimscript(args[0]);
            return undefined;
          },
        },
        assign,
      },
    );
    visiting.delete(input.id);
    return output;
  };
  if (
    /\.vim$/i.test(file.name) ||
    /^\s*(?:hi(?:ghlight)?!?\s|let\s+g:|set\s+(?:background|bg)=)/m.test(decode(file))
  )
    vimscript(decode(file));
  else load(file);
  if (!definitions && !Object.keys(ansi).length)
    fail(
      'NEOVIM_EMPTY',
      'Open a Neovim colorscheme with literal nvim_set_hl or :highlight definitions.',
    );
  const normal = raw.Normal?.bg;
  if (!variant && typeof normal === 'string' && normal.toUpperCase() !== 'NONE')
    variant = luminance(neovimColor(normal).color) > 0.4 ? 'light' : 'dark';
  variant ??= 'dark';
  const inheritedNormal: Record<string, Value> = {};
  for (const [attribute, role] of [
    ['fg', 'primary.foreground'],
    ['bg', 'primary.background'],
  ]) {
    const value = raw.Normal?.[attribute];
    if (typeof value === 'string' && value.toUpperCase() !== 'NONE')
      inheritedNormal[role] = {
        ...neovimColor(value),
        origin: 'inherited',
        sourcePaths: [file.id + ':Normal.' + attribute],
        rule: 'neovim.related-normal',
      };
  }
  const baseline = completeAlacritty(inheritedNormal, { variant });
  // Missing native groups are represented by related palette roles, not a running editor's defaults.
  const template = neovimTemplate(
    {
      format: 'alacritty',
      name,
      description: '',
      variant,
      colors: baseline,
      diagnostics: [],
      extras: [],
    },
    baseline,
  );
  const colors: Record<string, Value> = { ...template.colors, ...ansi },
    groups: NeovimOptions['groups'] = Object.create(null);
  const resolve = (name: string, seen = new Set<string>()): LuaTable => {
    if (seen.has(name)) fail('NEOVIM_LINK', 'Highlight links form a cycle.');
    seen.add(name);
    const source = raw[name];
    if (!source) {
      if (!Object.hasOwn(NVIM_GROUPS, name))
        fail('NEOVIM_LINK', 'Missing linked highlight ' + name + '.');
      return { fg: toHex(colors[name + '.fg'].color), bg: toHex(colors[name + '.bg'].color) };
    }
    const linked = source.link_global ?? source.link;
    if (typeof linked === 'string') return linked === 'NONE' ? {} : resolve(linked, seen);
    return source;
  };
  for (const group of Object.keys(raw)) {
    const input = resolve(group),
      attrs: NeovimOptions['groups'][string] = {};
    for (const key of [...flags, 'blend', 'ctermfg', 'ctermbg', 'cterm'])
      if (input[key] !== undefined) attrs[key] = input[key] as (typeof attrs)[string];
    groups[group] = attrs;
    for (const property of ['fg', 'bg', 'sp']) {
      const value = input[property];
      if (value === undefined && property === 'sp') continue;
      const literal =
        value === undefined
          ? property === 'bg'
            ? 'NONE'
            : typeof raw.Normal?.fg === 'string'
              ? raw.Normal.fg
              : toHex(colors['Normal.fg'].color)
          : String(value);
      colors[group + '.' + property] = {
        ...neovimColor(literal),
        origin: 'explicit',
        sourcePaths: [file.id + ':' + group + '.' + property],
        rule: 'neovim.highlight',
      };
    }
  }
  return {
    format: 'neovim',
    name,
    description: '',
    variant,
    colors,
    neovimOptions: { groups },
    extras,
    diagnostics: [
      {
        code: 'NEOVIM_STATIC',
        severity: 'warning',
        message:
          'Literal global highlights and local palette data only; Lua/Vimscript is never executed. Links are flattened. Missing groups use illustrative related colors. Runtime plugin logic, namespaces, fonts and editor configuration are not reproduced.',
      },
    ],
  };
}
export function serializeNeovim(
  name: string,
  colors: Record<string, Value>,
  options: NeovimOptions,
  variant: 'light' | 'dark',
): string {
  const groups = new Set(
    Object.keys(colors)
      .filter((k) => !k.startsWith('terminal_color_'))
      .map((k) => k.slice(0, k.lastIndexOf('.'))),
  );
  const lua = (value: unknown): string =>
    typeof value === 'object' && value
      ? '{ ' +
        Object.entries(value)
          .map(([k, v]) => '[' + JSON.stringify(k) + '] = ' + lua(v))
          .join(', ') +
        ' }'
      : JSON.stringify(value);
  const lines = [
    '-- Yellow Pi Neovim colorscheme',
    'vim.cmd("highlight clear")',
    'vim.o.termguicolors = true',
    'vim.o.background = ' + lua(variant),
    'vim.g.colors_name = ' + lua(name),
  ];
  for (const group of [...groups].sort()) {
    const attrs: Record<string, unknown> = { ...options.groups[group] };
    for (const property of ['fg', 'bg', 'sp'])
      if (colors[group + '.' + property]) {
        const value = colors[group + '.' + property];
        attrs[property] = value.nativeLiteral === 'NONE' ? 'NONE' : toHex(value.color);
      }
    lines.push('vim.api.nvim_set_hl(0, ' + lua(group) + ', ' + lua(attrs) + ')');
  }
  for (let i = 0; i < 16; i++)
    if (colors['terminal_color_' + i])
      lines.push(
        'vim.g.terminal_color_' + i + ' = ' + lua(toHex(colors['terminal_color_' + i].color)),
      );
  return lines.join('\n') + '\n';
}
