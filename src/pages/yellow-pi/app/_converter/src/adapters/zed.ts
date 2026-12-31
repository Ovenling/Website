import { decode } from '../core/input';
import { jsonObject, readJson } from '../core/json-reader';
import {
  ZED_COLOR_KEYS,
  ZED_SYNTAX,
  zedColor,
  zedColorText,
  zedFallback,
  zedPath,
} from '../core/zed-profile';
import { fail, type InputFile, type NativeTheme, type Value, type ZedOptions } from '../core/types';

export function parseZed(file: InputFile, selectedName?: string): NativeTheme {
  const doc = readJson(decode(file), file.name);
  if (
    !jsonObject(doc) ||
    typeof doc.name !== 'string' ||
    typeof doc.author !== 'string' ||
    !Array.isArray(doc.themes) ||
    !doc.themes.length
  )
    fail('ZED_FAMILY', 'Open a Zed theme family containing name, author and themes.');
  const extras: string[] = [];
  const names = new Set<string>();
  const themes: ZedOptions['themes'] = doc.themes.map((entry, index) => {
    if (
      !jsonObject(entry) ||
      typeof entry.name !== 'string' ||
      !entry.name.trim() ||
      !['light', 'dark'].includes(String(entry.appearance)) ||
      !jsonObject(entry.style)
    )
      fail('ZED_THEME', 'Each Zed theme needs a name, light/dark appearance and style.');
    if (names.has(entry.name)) fail('ZED_NAME', 'Theme names in a family must be unique.');
    names.add(entry.name);
    const style: Record<string, unknown> = Object.create(null);
    const color = (raw: unknown): string | null => {
      if (raw === null) return null;
      if (typeof raw !== 'string')
        fail('ZED_COLOR', 'Zed colors must be hexadecimal strings or null.');
      zedColor(raw);
      return raw;
    };
    for (const [key, raw] of Object.entries(entry.style)) {
      if (key === 'background.appearance') {
        if (raw !== null && !['opaque', 'transparent', 'blurred'].includes(String(raw)))
          fail('ZED_APPEARANCE', 'Unknown background appearance.');
        style[key] = raw;
      } else if (key === 'syntax') {
        if (!jsonObject(raw)) fail('ZED_SYNTAX', 'syntax must be an object.');
        const syntax: Record<string, unknown> = Object.create(null);
        for (const [name, rule] of Object.entries(raw)) {
          if (!jsonObject(rule)) fail('ZED_SYNTAX', 'Each syntax rule must be an object.');
          const out: Record<string, unknown> = Object.create(null);
          for (const [property, value] of Object.entries(rule)) {
            if (property === 'color' || property === 'background_color')
              out[property] = color(value);
            else if (property === 'font_style') {
              if (value !== null && !['normal', 'italic', 'oblique'].includes(String(value)))
                fail('ZED_FONT', 'Unknown syntax font style.');
              out[property] = value;
            } else if (property === 'font_weight') {
              if (
                value !== null &&
                !(
                  typeof value === 'number' &&
                  [100, 200, 300, 400, 500, 600, 700, 800, 900].includes(value)
                )
              )
                fail('ZED_FONT', 'font_weight must be 100–900 in steps of 100.');
              out[property] = value;
            } else extras.push('themes.' + index + '.syntax.' + name + '.' + property);
          }
          syntax[name] = out;
        }
        style.syntax = syntax;
      } else if (key === 'players') {
        if (!Array.isArray(raw)) fail('ZED_PLAYERS', 'players must be an array.');
        style.players = raw.map((player) => {
          if (!jsonObject(player)) fail('ZED_PLAYERS', 'Each player must be an object.');
          return Object.fromEntries(
            ['cursor', 'background', 'selection']
              .filter((p) => Object.hasOwn(player, p))
              .map((p) => [p, color(player[p])]),
          );
        });
      } else if (key === 'accents') {
        if (!Array.isArray(raw)) fail('ZED_ACCENTS', 'accents must be an array.');
        style.accents = raw.map(color);
      } else if (ZED_COLOR_KEYS.includes(key)) {
        style[key] = color(raw);
      } else extras.push('themes.' + index + '.style.' + key);
    }
    return { name: entry.name, appearance: entry.appearance as 'light' | 'dark', style };
  });
  const selected =
    selectedName === undefined ? 0 : themes.findIndex((t) => t.name === selectedName);
  if (selected < 0) fail('ZED_SELECTION', 'Choose a theme from this family.');
  const theme = themes[selected],
    colors: Record<string, Value> = Object.create(null),
    paths: ZedOptions['paths'] = Object.create(null);
  const put = (key: string, raw: unknown, path: (string | number)[]) => {
    if (raw === null || raw === undefined) return;
    colors[key] = {
      color: zedColor(raw as string),
      origin: 'explicit',
      sourcePaths: [file.id + ':themes.' + selected + '.style.' + path.join('.')],
      rule: 'zed.explicit',
    };
    paths[key] = path;
  };
  for (const [key, raw] of Object.entries(theme.style)) {
    if (key === 'syntax')
      for (const [name, rule] of Object.entries(raw as Record<string, Record<string, unknown>>))
        for (const property of ['color', 'background_color'])
          put('syntax.' + name + '.' + property, rule[property], ['syntax', name, property]);
    else if (key === 'players')
      (raw as Record<string, unknown>[]).forEach((player, i) => {
        for (const property of ['cursor', 'background', 'selection'])
          put('players.' + i + '.' + property, player[property], ['players', i, property]);
      });
    else if (key === 'accents')
      (raw as unknown[]).forEach((value, i) => put('accents.' + i, value, ['accents', i]));
    else if (key !== 'background.appearance') put(key, raw, [key]);
  }
  const defaults = [
    ...ZED_COLOR_KEYS,
    ...ZED_SYNTAX.map((k) => 'syntax.' + k + '.color'),
    'players.0.cursor',
    'players.0.background',
    'players.0.selection',
  ];
  for (const key of defaults)
    if (!colors[key]) {
      colors[key] = {
        color: zedFallback(key, theme.appearance === 'light'),
        origin: 'inherited',
        sourcePaths: [],
        rule: 'zed.illustrative-fallback',
      };
      paths[key] = zedPath(key);
    }
  return {
    format: 'zed',
    name: theme.name,
    description: '',
    variant: theme.appearance,
    colors,
    extras,
    availableThemes: themes.map((t) => t.name),
    zedOptions: { familyName: doc.name, author: doc.author, selected, themes, paths },
    diagnostics: [
      {
        code: 'ZED_FALLBACKS',
        severity: 'warning',
        message:
          'Zed theme-family colors and syntax styles. Missing colors use illustrative palette fallbacks rather than version-specific native defaults. The selected member is edited; other family members are preserved. Fonts, icons and unsupported settings are not exported.',
      },
    ],
  };
}
export function serializeZed(
  name: string,
  colors: Record<string, Value>,
  options: ZedOptions,
): string {
  const themes = structuredClone(options.themes),
    theme = themes[options.selected];
  if (themes.some((t, i) => i !== options.selected && t.name === name))
    fail('ZED_NAME', 'Choose a name different from the other family members.');
  theme.name = name;
  for (const [key, value] of Object.entries(colors)) {
    const path = options.paths[key] ?? zedPath(key);
    // Construct new own-property containers, never follow an inherited property.
    let parent: Record<string | number, unknown> = theme.style;
    path.forEach((part, i) => {
      if (i === path.length - 1) parent[part] = zedColorText(value.color);
      else {
        let child = Object.hasOwn(parent, part) ? parent[part] : undefined;
        if (!child || typeof child !== 'object') {
          child = typeof path[i + 1] === 'number' ? [] : Object.create(null);
          Object.defineProperty(parent, part, {
            value: child,
            enumerable: true,
            writable: true,
            configurable: true,
          });
        }
        parent = child as Record<string | number, unknown>;
      }
    });
  }
  return (
    JSON.stringify(
      {
        $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
        name: options.familyName,
        author: options.author,
        themes,
      },
      null,
      2,
    ) + '\n'
  );
}
