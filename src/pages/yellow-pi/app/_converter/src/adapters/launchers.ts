import { decode } from '../core/input';
import { readJson, jsonObject } from '../core/json-reader';
import { readGtkCss } from '../core/gtk-css';
import { gtkExpression, resolveGtk, gtkColorText } from '../core/gtk-color';
import { qtPaletteColor } from './qt';
import { luminance, rgba, toHex } from '../core/color';
import {
  HEROIC_KEYS,
  PRISM_KEYS,
  PRISM_ROLES,
  type LauncherFormat,
} from '../core/launcher-profile';
import { fail, type InputFile, type NativeTheme, type Value } from '../core/types';
import heroicDefaults from '../core/heroic-defaults.json' with { type: 'json' };
import heroicRootKeys from '../core/heroic-root-keys.json' with { type: 'json' };
import cssNames from '../core/qt-color-names.json' with { type: 'json' };

// Web CSS color syntax is narrower than GTK's expression language.
export function heroicExpression(input: string) {
  const words =
    input
      .replace(/--[\w-]+/g, '')
      .replace(/#[\da-f]+/gi, '')
      .match(/\b[a-z][a-z\d-]*\b/gi) ?? [];
  for (const word of words)
    if (
      !Object.hasOwn(cssNames, word.toLowerCase()) &&
      ![
        'var',
        'rgb',
        'rgba',
        'hsl',
        'hsla',
        'color-mix',
        'in',
        'srgb',
        'transparent',
        'rebeccapurple',
      ].includes(word.toLowerCase())
    )
      fail('HEROIC_COLOR', 'Use a supported web CSS color, not an X11 or GTK-only name.');
  if (/@|\b(?:shade|alpha|mix|lighter|darker)\s*\(/i.test(input))
    fail('HEROIC_COLOR', 'Use web CSS colors or var() references, not GTK expressions.');
  if (/#[\da-f]{9}(?:[^\da-f]|$)/i.test(input) || /#[\da-f]{12}(?:[^\da-f]|$)/i.test(input))
    fail('HEROIC_COLOR', 'Web CSS hex colors have 3, 4, 6 or 8 digits.');
  return gtkExpression(input, 'gtk4');
}
export function launcherColor(format: LauncherFormat, input: string) {
  if (format === 'prism') return qtPaletteColor(input);
  const expr = heroicExpression(input);
  return resolveGtk({
    value: {
      color: rgba(0, 0, 0),
      gtkExpression: expr,
      origin: 'explicit',
      sourcePaths: [],
      rule: 'heroic.edit',
    },
  }).value;
}
export const launcherColorText = (format: LauncherFormat, color: import('../core/types').Color) =>
  format === 'prism' ? toHex(color) : gtkColorText(color);

function parseHeroic(file: InputFile): NativeTheme {
  const text = decode(file);
  const themeClass = file.name.replace(/\.css$/i, '').replace(/[\s.]/g, '_');
  const specificity = (selector: string): number | undefined => {
    const values = selector
      .split(',')
      .map((s) => s.trim())
      .map((s) => {
        if (s === ':root' || s === 'html') return s === ':root' ? 10 : 1;
        if (s === '*') return 0;
        if (s === 'body') return 100;
        if (s === `body.${themeClass}` || s === `.${themeClass}`) return 110;
        return undefined;
      })
      .filter((s) => s !== undefined);
    return values.length ? Math.max(...values) : undefined;
  };
  const { declarations, variants } = readGtkCss(text, 'gtk4', 'dark', undefined, {
    specificity,
    ignoreScoped: true,
  });
  if (variants)
    fail(
      'HEROIC_VARIANT',
      'Choose a Heroic theme with a single appearance. Yellow π can’t switch palettes based on CSS conditions.',
    );
  const roots = new Map<string, (typeof declarations)[number]>();
  const raw = new Map<string, (typeof declarations)[number]>();
  for (const item of declarations) {
    if (item.specificity < 100) {
      const previous = roots.get(item.key);
      if (
        !previous ||
        Number(item.important) > Number(previous.important) ||
        (item.important === previous.important && item.specificity >= previous.specificity)
      )
        roots.set(item.key, item);
    }
    const old = raw.get(item.key);
    // Body values override inherited root values, even root !important declarations.
    const layer = Math.floor(item.specificity / 100),
      oldLayer = Math.floor((old?.specificity ?? 0) / 100);
    if (
      !old ||
      layer > oldLayer ||
      (layer === oldLayer &&
        (Number(item.important) > Number(old.important) ||
          (item.important === old.important && item.specificity >= old.specificity)))
    )
      raw.set(item.key, item);
  }
  const mapped: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  for (const [key, item] of raw) {
    if (key.startsWith('--gradient-')) {
      extras.push(key);
      continue;
    }
    try {
      mapped[key] = {
        color: rgba(0, 0, 0),
        gtkExpression: heroicExpression(item.expression),
        origin: 'explicit',
        sourcePaths: [`${file.id}:${key}`],
        rule: 'heroic.explicit',
      };
    } catch (error) {
      if (HEROIC_KEYS.includes(key)) throw error;
      extras.push(key);
    }
  }
  if (!HEROIC_KEYS.some((key) => mapped[key]))
    fail(
      'HEROIC_PALETTE',
      'Open a Heroic CSS palette with variables such as --body-background and --text-default. Theme-class selectors must match the uploaded filename.',
    );
  const colors: Record<string, Value> = Object.fromEntries(
    Object.entries(heroicDefaults).map(([key, value]) => [
      key,
      {
        color: rgba(0, 0, 0),
        gtkExpression: heroicExpression(value),
        origin: 'inherited',
        sourcePaths: [],
        rule: 'heroic.midnight-baseline',
      },
    ]),
  );
  // Compatibility variables absent from the current default theme inherit a related native role.
  for (const key of HEROIC_KEYS)
    colors[key] ??= {
      color: rgba(0, 0, 0),
      gtkExpression: heroicExpression(
        `var(${/text|navbar-active/.test(key) ? '--text-default' : /button|download/.test(key) ? '--primary-button' : '--background'})`,
      ),
      origin: 'inherited',
      sourcePaths: [],
      rule: 'heroic.illustrative-compatibility',
    };
  // CSS resolves root custom properties before they are inherited by body.
  const rootColors = Object.fromEntries(heroicRootKeys.map((key) => [key, colors[key]]));
  for (const [key, item] of roots) {
    if (key.startsWith('--gradient-')) continue;
    try {
      rootColors[key] = {
        color: rgba(0, 0, 0),
        gtkExpression: heroicExpression(item.expression),
        origin: 'explicit',
        sourcePaths: [`${file.id}:${key}`],
        rule: 'heroic.root',
      };
    } catch (error) {
      if (HEROIC_KEYS.includes(key)) throw error;
    }
  }
  Object.assign(colors, flattenHeroic(rootColors));
  for (const [key, value] of Object.entries(mapped))
    if (raw.get(key)!.specificity >= 100) colors[key] = value;
  const flattened = flattenHeroic(colors);
  return {
    format: 'heroic',
    name: file.name.replace(/\.css$/i, ''),
    description: '',
    variant: luminance(flattened['--body-background'].color) > 0.4 ? 'light' : 'dark',
    colors: flattened,
    extras,
    diagnostics: [
      {
        code: 'HEROIC_PALETTE_ONLY',
        severity: 'warning',
        message:
          'Heroic color variables only. References are flattened; widget CSS, conditional/nested scopes, gradients and assets are not copied or executed. Missing variables use the pinned Midnight Mirage baseline or illustrative compatibility fallbacks; installed versions and themes may differ.',
      },
    ],
  };
}

function flattenHeroic(colors: Record<string, Value>): Record<string, Value> {
  const resolved = resolveGtk(colors);
  const dependencies = (key: string, seen = new Set<string>()): string[] => {
    if (seen.has(key) || !colors[key]) return [];
    seen.add(key);
    const paths = [...colors[key].sourcePaths];
    const visit = (expr: import('../core/gtk-color').GtkExpression) => {
      if (expr.kind === 'ref') {
        paths.push(...dependencies(expr.key, seen));
        if (expr.fallback && !colors[expr.key]) visit(expr.fallback);
      } else if (expr.kind === 'mix') {
        visit(expr.left);
        visit(expr.right);
      } else if (expr.kind === 'alpha' || expr.kind === 'shade') visit(expr.color);
    };
    if (colors[key].gtkExpression) visit(colors[key].gtkExpression!);
    return [...new Set(paths)];
  };
  return Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      { ...value, color: resolved[key], sourcePaths: dependencies(key), gtkExpression: undefined },
    ]),
  );
}

const prismDefaults: Record<(typeof PRISM_ROLES)[number], string> = {
  Window: '#313131',
  WindowText: '#ffffff',
  Base: '#222222',
  AlternateBase: '#2a2a2a',
  ToolTipBase: '#ffffff',
  ToolTipText: '#ffffff',
  Text: '#ffffff',
  Button: '#303030',
  ButtonText: '#ffffff',
  BrightText: '#ff0000',
  Link: '#2fa3c6',
  Highlight: '#96db59',
  HighlightedText: '#000000',
};
function parsePrism(file: InputFile): NativeTheme {
  const doc = readJson(decode(file), file.name, false);
  if (
    !jsonObject(doc) ||
    typeof doc.name !== 'string' ||
    !doc.name.trim() ||
    typeof doc.widgets !== 'string' ||
    !doc.widgets.trim() ||
    !jsonObject(doc.colors)
  )
    fail(
      'PRISM_THEME',
      'A Prism theme.json needs name, widgets and colors. QSS-only themes are not supported.',
    );
  if (doc.logColors !== undefined && !jsonObject(doc.logColors))
    fail('PRISM_LOGS', 'logColors must be an object.');
  const amount = doc.colors.fadeAmount === undefined ? 0.5 : doc.colors.fadeAmount;
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0 || amount > 1)
    fail('PRISM_FADE', 'fadeAmount must be a number between 0 and 1.');
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  for (const group of ['colors', 'logColors'])
    for (const [role, input] of Object.entries((doc[group] ?? {}) as Record<string, unknown>)) {
      const key = `${group}.${role}`;
      if (key === 'colors.fadeAmount') continue;
      if (!PRISM_KEYS.includes(key)) {
        extras.push(key);
        continue;
      }
      if (typeof input !== 'string' || !input.trim())
        fail('PRISM_COLOR', `Provide a Qt color for ${key}.`);
      colors[key] = {
        color: qtPaletteColor(input),
        origin: 'explicit',
        sourcePaths: [`${file.id}:${key}`],
        rule: 'prism.explicit',
      };
    }
  if (!Object.keys(colors).length)
    fail('PRISM_EMPTY', 'Provide at least one supported Prism palette or log color.');
  for (const [role, input] of Object.entries(prismDefaults))
    colors[`colors.${role}`] ??= {
      color: qtPaletteColor(input),
      origin: 'inherited',
      sourcePaths: [],
      rule: 'prism.dark-base',
    };
  colors['colors.fadeColor'] ??= {
    color: rgba(0, 0, 0),
    origin: 'inherited',
    sourcePaths: [],
    rule: 'prism.unspecified-fade-black',
  };
  for (const key of Object.keys(doc))
    if (!['name', 'widgets', 'colors', 'logColors'].includes(key)) extras.push(key);
  return {
    format: 'prism',
    name: doc.name,
    description: '',
    colors,
    variant: luminance(colors['colors.Window'].color) > 0.4 ? 'light' : 'dark',
    extras,
    prismOptions: { widgets: doc.widgets, fadeAmount: amount },
    diagnostics: [
      {
        code: 'PRISM_PALETTE_ONLY',
        severity: 'warning',
        message:
          'Prism JSON palette and explicit log colors only. QSS, resources and icons are not copied. Missing palette roles inherit the pinned Dark base; missing fadeColor is represented by black. Unspecified log colors remain native defaults and are illustrative in the preview. The widgets style and fadeAmount are preserved.',
      },
    ],
  };
}
export const parseLauncher = (format: LauncherFormat, file: InputFile) =>
  format === 'heroic' ? parseHeroic(file) : parsePrism(file);

export function serializeLauncher(
  format: LauncherFormat,
  name: string,
  colors: Record<string, Value>,
  options?: NativeTheme['prismOptions'],
): string {
  if (format === 'heroic') {
    // Explicit body overrides work independently of the downloaded file's class-safe name.
    return `/* Yellow Pi Heroic color theme */\nbody {\n${Object.entries(colors)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => {
        if (!/^--[\w-]+$/.test(key)) fail('HEROIC_NAME', 'Invalid custom property.');
        return `  ${key}: ${gtkColorText(value.color)} !important;`;
      })
      .join(
        '\n',
      )}\n  --gradient-body-background: var(--body-background) !important;\n  --gradient-gamecard: var(--gamecard-title-color) !important;\n}\n`;
  }
  const groups = (group: string) =>
    Object.fromEntries(
      Object.entries(colors)
        .filter(([key]) => key.startsWith(`${group}.`))
        .map(([key, value]) => [key.slice(group.length + 1), toHex(value.color)]),
    );
  const logs = groups('logColors');
  return (
    JSON.stringify(
      {
        name,
        widgets: options?.widgets ?? 'Fusion',
        colors: { ...groups('colors'), fadeAmount: options?.fadeAmount ?? 0.5 },
        ...(Object.keys(logs).length ? { logColors: logs } : {}),
      },
      null,
      2,
    ) + '\n'
  );
}
