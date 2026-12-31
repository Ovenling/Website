import { readLuaColors, type LuaData } from '../core/lua-colors';
import {
  COMPOSITOR_SPECS,
  compositorColor,
  compositorOptions,
  decorationValue,
  finishCompositor,
  gradientCapable,
  putGradient,
  rgbaHex,
} from '../core/compositor-profile';
import { LIMITS, fail, type CompositorOptions, type InputFile, type Value } from '../core/types';
import { localThemeFiles } from './compositor-input';

export function parseHyprland(file: InputFile, files: InputFile[] = [file], replaceParent = false) {
  const colors: Record<string, Value> = Object.create(null),
    options = compositorOptions(),
    extras: string[] = [];
  const local = localThemeFiles(files, replaceParent),
    variables: Record<string, string> = Object.create(null);
  let inherits: string | undefined;
  function put(key: string, value: LuaData, input: InputFile) {
    local.count();
    if (!Object.hasOwn(COMPOSITOR_SPECS.hyprland, key)) {
      extras.push(key);
      return;
    }
    const path = `${input.id}:${key}`;
    if (value && typeof value === 'object' && gradientCapable('hyprland', key)) {
      const list = value.colors;
      if (
        !list ||
        typeof list !== 'object' ||
        Object.keys(list).some((key, i) => key !== String(i + 1)) ||
        Object.keys(value).some((key) => !['colors', 'angle'].includes(key)) ||
        (value.angle !== undefined && typeof value.angle !== 'number')
      )
        fail('HYPRLAND_GRADIENT', 'Use a literal colors array and optional numeric angle.', {
          nativePath: key,
        });
      const stops = Object.values(list).map((color) =>
        typeof color === 'string' || typeof color === 'number'
          ? compositorColor(color, 'hyprland')
          : fail('HYPRLAND_COLOR', 'Gradient colors must be literal values.', { nativePath: key }),
      );
      if (stops.length > 10)
        fail('HYPRLAND_GRADIENT', 'This profile supports up to ten Hyprland gradient stops.');
      putGradient(
        colors,
        options,
        key,
        stops,
        path,
        typeof value.angle === 'number' ? value.angle : 0,
      );
    } else {
      if (typeof value !== 'string' && typeof value !== 'number')
        fail(
          'HYPRLAND_COLOR',
          `Cannot resolve ${key}. Use literal colors or a local palette table.`,
          { nativePath: key, file: input.name },
        );
      for (const stop of options.gradients[key]?.stops ?? []) if (stop !== key) delete colors[stop];
      delete options.gradients[key];
      colors[key] = decorationValue(compositorColor(value, 'hyprland'), path);
    }
  }
  function table(value: LuaData, input: InputFile, prefix = '', depth = 0) {
    if (depth > LIMITS.depth) fail('HYPRLAND_DEPTH', 'Hyprland configuration exceeds 32 levels.');
    if (!value || typeof value !== 'object')
      fail('HYPRLAND_LUA', 'Use a literal hl.config table or a local palette table.');
    for (const [part, entry] of Object.entries(value)) {
      const key = (prefix ? `${prefix}.${part}` : part).replaceAll(':', '.');
      if (Object.hasOwn(COMPOSITOR_SPECS.hyprland, key)) put(key, entry, input);
      else if (Object.keys(COMPOSITOR_SPECS.hyprland).some((known) => known.startsWith(key + '.')))
        table(entry, input, key, depth + 1);
      else extras.push(key);
    }
  }
  function read(input: InputFile): LuaData {
    let returned: LuaData;
    local.read(input, (text) => {
      if (
        /\bhl\s*\.\s*config\b|^\s*(?:local\s+\w+\s*=|return\s+\{)/m.test(text) ||
        /\.lua$/i.test(input.name)
      ) {
        returned = readLuaColors(
          text,
          (value) => table(value, input),
          (name) => {
            const path = name.endsWith('.lua') ? name : name.replaceAll('.', '/') + '.lua';
            inherits ??= path;
            const parent = local.include(path);
            return parent ? read(parent) : undefined;
          },
        );
        return;
      }
      const groups: string[] = [];
      for (const [i, raw] of text.split('\n').entries()) {
        const line = raw.replace(/#.*$/, '').trim();
        if (!line) continue;
        local.count();
        if (line === '}') {
          if (!groups.length)
            fail('HYPRLAND_SYNTAX', 'Unexpected closing group.', { file: input.name, line: i + 1 });
          groups.pop();
          continue;
        }
        const group = /^([\w.:]+)\s*\{$/.exec(line);
        if (group) {
          groups.push(group[1]);
          if (groups.length > LIMITS.depth)
            fail('HYPRLAND_DEPTH', 'Configuration groups exceed 32 levels.');
          continue;
        }
        const assignment = /^(\$?[\w.:-]+)\s*=\s*(.*?)\s*$/.exec(line);
        if (!assignment)
          fail('HYPRLAND_SYNTAX', 'Expected a Hyprland setting or group.', {
            file: input.name,
            line: i + 1,
          });
        const [, part, rawValue] = assignment;
        const key = [...groups, part].join('.').replaceAll(':', '.');
        if (part.startsWith('$')) {
          variables[part.slice(1)] = rawValue;
          continue;
        }
        if (part !== 'source' && !Object.hasOwn(COMPOSITOR_SPECS.hyprland, key)) {
          extras.push(key);
          continue;
        }
        let value = rawValue;
        for (let depth = 0; /\$[\w]+/.test(value); depth++) {
          if (depth >= LIMITS.inheritance)
            fail(
              'HYPRLAND_VARIABLE',
              'Color variable references exceed eight levels or contain a cycle.',
            );
          value = value.replace(
            /\$([\w]+)/g,
            (_, name: string) =>
              variables[name] ??
              fail(
                'HYPRLAND_VARIABLE',
                `Cannot resolve $${name}. Add its color file or use literal colors.`,
              ),
          );
        }
        if (part === 'source') {
          inherits ??= value;
          const parent = local.include(value);
          if (parent) read(parent);
          continue;
        }
        if (gradientCapable('hyprland', key)) {
          const items = value.match(/(?:rgba?\([^)]*\)|\S+)/g) ?? [];
          const angle = /^([-+]?(?:\d+(?:\.\d*)?|\.\d+))deg$/i.exec(items.at(-1) ?? '');
          if (angle) items.pop();
          if (items.length > 1 || angle) {
            putGradient(
              colors,
              options,
              key,
              items.map((item) => compositorColor(item, 'hyprland')),
              `${input.id}:${key}`,
              angle ? +angle[1] : 0,
            );
            continue;
          }
        }
        put(key, value, input);
      }
      if (groups.length)
        fail('HYPRLAND_SYNTAX', 'Unclosed Hyprland configuration group.', { file: input.name });
    });
    return returned;
  }
  read(file);
  for (const gradient of Object.values(options.gradients)) {
    if (gradient.stops.length > 10)
      fail('HYPRLAND_GRADIENT', 'This profile supports up to ten Hyprland gradient stops.');
    gradient.space = 'oklab';
    gradient.hyprlandAngle = true;
  }
  const theme = finishCompositor('hyprland', file, colors, options, extras);
  for (const [key, from] of [
    ['decoration.shadow.color_inactive', 'decoration.shadow.color'],
    ['decoration.glow.color_inactive', 'decoration.glow.color'],
    ['group.groupbar.text_color_inactive', 'group.groupbar.text_color'],
    ['group.groupbar.text_color_locked_active', 'group.groupbar.text_color'],
    ['group.groupbar.text_color_locked_inactive', 'group.groupbar.text_color_inactive'],
  ])
    if (!colors[key]) {
      theme.colors[key] = {
        ...theme.colors[from],
        origin: 'inherited',
        rule: `hyprland.related.${from}`,
      };
      const gradient = options.gradients[from];
      if (gradient) {
        options.gradients[key] = {
          ...gradient,
          stops: gradient.stops.map((stop, i) => {
            const target = i ? `${key}.stop.${i + 1}` : key;
            theme.colors[target] = { ...theme.colors[stop], origin: 'inherited' };
            return target;
          }),
        };
      }
    }
  return { ...theme, inherits };
}
export function serializeHyprland(
  name: string,
  values: Record<string, Value>,
  options: CompositorOptions,
): string {
  const tree: Record<string, unknown> = Object.create(null),
    stops = new Set(
      Object.values(options.gradients).flatMap((gradient) => gradient.stops.slice(1)),
    );
  for (const [key, value] of Object.entries(values)) {
    if (stops.has(key)) continue;
    const parts = key.split('.');
    let parent = tree;
    for (const part of parts.slice(0, -1)) {
      parent[part] ??= Object.create(null);
      parent = parent[part] as Record<string, unknown>;
    }
    const gradient = options.gradients[key];
    parent[parts.at(-1)!] = gradient
      ? { colors: gradient.stops.map((stop) => rgbaHex(values[stop].color)), angle: gradient.angle }
      : rgbaHex(value.color);
  }
  const lua = (value: unknown, depth = 0): string => {
    if (typeof value === 'string') return JSON.stringify(value);
    if (typeof value === 'number') return String(value);
    if (Array.isArray(value)) return `{ ${value.map((v) => lua(v)).join(', ')} }`;
    const indent = '    '.repeat(depth + 1);
    return `{\n${Object.entries(value as Record<string, unknown>)
      .map(([key, v]) => `${indent}${key} = ${lua(v, depth + 1)},`)
      .join('\n')}\n${'    '.repeat(depth)}}`;
  };
  return `-- ${name.replace(/[\r\n]+/g, ' ')} — Hyprland colors (0.55+)\nhl.config(${lua(tree)})\n`;
}
