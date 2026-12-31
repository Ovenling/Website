import { parse, stringify, TomlError } from 'smol-toml';
import { decode } from '../core/input';
import { mix, parseQtColor, qtDarker, qtLighter, rgba, toHex } from '../core/color';
import { VIC_BASES, VIC_KEYS, type VicKey } from '../core/profiles';
import {
  LIMITS,
  fail,
  ThemeError,
  type Color,
  type Diagnostic,
  type InputFile,
  type NativeTheme,
  type Value,
  type Variant,
} from '../core/types';

interface Expression {
  name: string;
  opacity?: number;
  lighter?: number;
  darker?: number;
}
interface Parsed {
  id: string;
  fileId: string;
  filename: string;
  name: string;
  description: string;
  variant: Variant;
  parent: string;
  inherits?: string;
  colors: Map<VicKey, Expression>;
  diagnostics: Diagnostic[];
  extras: string[];
}
const isTable = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date);
const isKey = (key: string): key is VicKey => (VIC_KEYS as readonly string[]).includes(key);

function parseNative(file: InputFile): Parsed {
  let doc: Record<string, unknown>;
  try {
    doc = parse(decode(file), { maxDepth: LIMITS.depth, integersAsBigInt: true });
  } catch (e) {
    if (e instanceof ThemeError) throw e;
    fail('TOML_SYNTAX', e instanceof Error ? e.message : 'This TOML file could not be read.', {
      file: file.name,
      line: e instanceof TomlError ? e.line : undefined,
    });
  }
  if (!isTable(doc.meta))
    fail('SOURCE_MISMATCH', 'A Vicinae theme needs a [meta] table.', { file: file.name });
  const meta = doc.meta;
  for (const key of ['name', 'description', 'variant'])
    if (typeof meta[key] !== 'string')
      fail('METADATA_TYPE', `meta.${key} must be a string.`, {
        nativePath: `meta.${key}`,
        file: file.name,
      });
  if (!['light', 'dark'].includes(meta.variant as string))
    fail('VARIANT', 'meta.variant must be "light" or "dark".');
  if ('inherits' in meta && typeof meta.inherits !== 'string')
    fail('METADATA_TYPE', 'meta.inherits must be a string.');
  if ((meta.name as string).length > 256 || (meta.description as string).length > 4096)
    fail(
      'METADATA_LIMIT',
      'Theme name or description is too long (256 / 4096 characters maximum).',
    );
  const variant = meta.variant as Variant;
  const result: Parsed = {
    id: file.name.replace(/\.[^.]*$/, ''),
    fileId: file.id,
    filename: file.name,
    name: meta.name as string,
    description: meta.description as string,
    variant,
    parent: (meta.inherits as string) ?? `vicinae-${variant}`,
    inherits: meta.inherits as string | undefined,
    colors: new Map(),
    diagnostics: [],
    extras: [],
  };
  let count = 0;
  const visit = (obj: Record<string, unknown>, path: string, depth: number) => {
    if (depth > LIMITS.depth) fail('DEPTH_LIMIT', 'Theme nesting exceeds 32 levels.');
    for (const [key, value] of Object.entries(obj)) {
      if (++count > LIMITS.declarations)
        fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
      const full = path ? `${path}.${key}` : key;
      if (full === 'meta') continue;
      const native = full.startsWith('colors.') ? full.slice(7) : '';
      if (isKey(native)) {
        let expression: Expression;
        if (typeof value === 'string') expression = { name: value };
        else if (isTable(value) && typeof value.name === 'string') {
          expression = { name: value.name };
          for (const modifier of ['opacity', 'lighter', 'darker'] as const) {
            const v = value[modifier];
            if (v === undefined) continue;
            if (modifier === 'opacity') {
              if (
                (typeof v !== 'number' && typeof v !== 'bigint') ||
                !Number.isFinite(Number(v)) ||
                Number(v) < 0 ||
                Number(v) > 1
              )
                fail('MODIFIER_VALUE', 'Opacity must be a finite number between 0 and 1.', {
                  nativePath: full,
                });
            } else if (typeof v !== 'bigint' || v < -10000n || v > 10000n)
              fail('MODIFIER_VALUE', `${modifier} must be an integer between -10000 and 10000.`, {
                nativePath: full,
              });
            expression[modifier] = Number(v);
          }
          for (const k of Object.keys(value))
            if (!['name', 'opacity', 'lighter', 'darker'].includes(k))
              result.extras.push(`${full}.${k}`);
        } else
          fail('COLOR_TYPE', 'Expected a color string or a table containing name.', {
            nativePath: full,
            file: file.name,
          });
        result.colors.set(native, expression);
      } else if (isTable(value)) visit(value, full, depth + 1);
      else result.extras.push(full);
    }
  };
  visit(doc, '', 0);
  for (const key of Object.keys(meta))
    if (!['name', 'description', 'variant', 'inherits'].includes(key))
      result.extras.push(`meta.${key}`);
  if (result.extras.length)
    result.diagnostics.push({
      code: 'UNUSED_FIELDS',
      severity: 'warning',
      message: `${result.extras.length} unrecognized or non-color fields are omitted from native export.`,
      file: file.name,
    });
  return result;
}

type Resolver = (key: VicKey) => Value;
function makeResolver(theme: Parsed, parent?: Resolver): Resolver {
  const cache = new Map<VicKey, Value>(),
    stack: VicKey[] = [];
  const resolve: Resolver = (key) => {
    const cached = cache.get(key);
    if (cached) return cached;
    if (stack.includes(key))
      fail(
        'REFERENCE_CYCLE',
        `These colors refer back to each other: ${[...stack.slice(stack.indexOf(key)), key].join(' → ')}.`,
        { nativePath: `colors.${key}`, file: theme.filename },
      );
    if (stack.length >= LIMITS.depth) fail('DEPTH_LIMIT', 'Color references exceed 32 levels.');
    stack.push(key);
    let value: Value;
    const expr = theme.colors.get(key);
    if (expr) {
      let color: Color,
        paths = [`${theme.fileId}:colors.${key}`];
      if (expr.name.startsWith('colors.')) {
        const reference = expr.name.slice(7);
        if (!isKey(reference))
          fail('UNKNOWN_REFERENCE', `Unknown color reference: ${expr.name}.`, {
            nativePath: `colors.${key}`,
          });
        const referenced = resolve(reference);
        paths.push(...referenced.sourcePaths);
        color = { ...referenced.color };
        if (expr.opacity !== undefined) {
          const bg = resolve('core.background');
          paths.push(...bg.sourcePaths);
          const a = expr.opacity;
          color = rgba(
            ...([
              color.r * a + bg.color.r * (1 - a),
              color.g * a + bg.color.g * (1 - a),
              color.b * a + bg.color.b * (1 - a),
            ].map((n) => Math.round(n * 255) / 255) as [number, number, number]),
          );
        }
        if (expr.darker !== undefined) color = qtDarker(color, Math.max(0, expr.darker + 100));
        if (expr.lighter !== undefined) color = qtLighter(color, Math.max(0, expr.lighter + 100));
      } else {
        try {
          color = parseQtColor(expr.name);
        } catch (error) {
          if (error instanceof ThemeError)
            Object.assign(error.diagnostic, { nativePath: `colors.${key}`, file: theme.filename });
          throw error;
        }
        if (expr.opacity !== undefined)
          color = { ...color, a: Math.round(expr.opacity * 65535) / 65535 };
        if (expr.lighter !== undefined) color = qtLighter(color, expr.lighter);
        if (expr.darker !== undefined) color = qtDarker(color, expr.darker);
      }
      value = {
        color,
        origin: 'explicit',
        sourcePaths: [...new Set(paths)],
        rule: expr.name.startsWith('colors.') ? 'vicinae.reference' : 'vicinae.literal',
      };
    } else {
      const paths: string[] = [];
      const get = (k: VicKey) => {
        const v = resolve(k);
        paths.push(...v.sourcePaths);
        return v.color;
      };
      const color = deriveVicinae(key, get, theme.variant);
      if (color)
        value = {
          color,
          origin: 'source-derived',
          sourcePaths: [...new Set(paths)],
          rule: `vicinae.derive.${key}`,
        };
      else if (parent) {
        const inherited = parent(key);
        value = { ...inherited, origin: 'inherited', rule: `vicinae.inherit.${theme.parent}` };
      } else
        fail('UNRESOLVED_COLOR', `No value can be resolved for ${key}.`, {
          nativePath: `colors.${key}`,
        });
    }
    stack.pop();
    cache.set(key, value);
    return value;
  };
  return resolve;
}

export function deriveVicinae(
  key: VicKey,
  get: (key: VicKey) => Color,
  variant: Variant,
): Color | undefined {
  const alias: Partial<Record<VicKey, VicKey>> = {
    'core.accent': 'accents.blue',
    'text.links.default': 'accents.blue',
    'text.links.visited': 'accents.purple',
    'loading.bar': 'text.muted',
    'loading.spinner': 'core.foreground',
    'list.item.selection.foreground': 'core.foreground',
    'list.item.selection.secondary_foreground': 'list.item.selection.foreground',
    'list.item.selection.secondary_background': 'list.item.selection.background',
    'list.item.hover.secondary_foreground': 'list.item.selection.secondary_foreground',
    'button.primary.foreground': 'core.foreground',
    'button.primary.hover.foreground': 'button.primary.background',
    'button.primary.focus.outline': 'core.accent',
    'scrollbars.secondary_background': 'scrollbars.background',
    'tooltip.background': 'core.background',
    'tooltip.border': 'main_window.border',
    'tooltip.foreground': 'core.foreground',
    'list.item.selection.background': 'core.secondary_background',
    'list.item.hover.foreground': 'core.foreground',
    'grid.item.background': 'core.secondary_background',
    'grid.item.selection.outline': 'core.foreground',
    'grid.item.hover.outline': 'grid.item.selection.outline',
    'text.selection.background': 'core.accent',
    'text.selection.foreground': 'core.accent_foreground',
    'input.background': 'grid.item.background',
    'input.border': 'core.border',
    'input.border_focus': 'core.accent',
    'input.border_error': 'accents.red',
    'text.default': 'core.foreground',
    'text.danger': 'accents.red',
    'text.success': 'accents.green',
    'settings_window.border': 'main_window.border',
    'main_window.footer.background': 'core.secondary_background',
    'shortcut.border': 'core.border',
  };
  if (alias[key]) return get(alias[key]!);
  const alpha = (k: VicKey, a: number) => ({ ...get(k), a: Math.round(a * 65535) / 65535 });
  switch (key) {
    case 'core.accent_foreground':
      return rgba(1, 1, 1);
    case 'text.muted':
      return alpha('text.default', 0.7);
    case 'text.placeholder':
      return alpha('text.default', 0.6);
    case 'scrollbars.background':
      return alpha('core.foreground', 0.25);
    case 'button.primary.background':
      return alpha('list.item.selection.background', 0.7);
    case 'button.primary.hover.background':
      return alpha('button.primary.background', 0.7);
    case 'list.item.hover.background':
      return variant === 'dark'
        ? qtDarker(get('list.item.selection.background'), 110)
        : mix(get('list.item.selection.background'), get('core.background'), 0.25);
    case 'main_window.border':
      return variant === 'dark'
        ? qtLighter(get('core.border'), 110)
        : qtDarker(get('core.border'), 110);
  }
}

function builtIn(variant: Variant): Resolver {
  return makeResolver({
    id: `vicinae-${variant}`,
    fileId: `bundled:vicinae-${variant}`,
    filename: '',
    name: '',
    description: '',
    variant,
    parent: '',
    colors: new Map(
      Object.entries(VIC_BASES[variant]).map(([key, value]) => [key as VicKey, { name: value }]),
    ),
    diagnostics: [],
    extras: [],
  });
}

export function parseVicinae(
  root: InputFile,
  files: InputFile[],
  replaceParent = false,
): NativeTheme {
  const parsed = new Map<string, Parsed>();
  // Select parents only by native filename ID. Files are never fetched or interpreted as paths.
  const ids = new Map<string, InputFile>();
  for (const file of files) {
    const id = file.name.replace(/\.[^.]*$/, '');
    if (ids.has(id) || ['vicinae-light', 'vicinae-dark'].includes(id))
      fail(
        'DUPLICATE_THEME_ID',
        `The native theme ID “${id}” is duplicated or reserved. Rename the local file before selecting it.`,
        { file: file.name },
      );
    ids.set(id, file);
  }
  const chain: string[] = [];
  const allDiagnostics: Diagnostic[] = [];
  const build = (file: InputFile): Resolver => {
    const native = parsed.get(file.id) ?? parseNative(file);
    parsed.set(file.id, native);
    if (chain.includes(native.id))
      fail(
        'INHERITANCE_CYCLE',
        `Theme inheritance forms a cycle: ${[...chain, native.id].join(' → ')}.`,
      );
    if (chain.length >= LIMITS.inheritance - 1)
      fail(
        'INHERITANCE_LIMIT',
        'Theme inheritance exceeds eight levels including the bundled base.',
      );
    chain.push(native.id);
    let parent: Resolver;
    const parentVariant =
      native.parent === 'vicinae-light'
        ? 'light'
        : native.parent === 'vicinae-dark'
          ? 'dark'
          : undefined;
    if (parentVariant) parent = builtIn(parentVariant);
    else if (ids.has(native.parent)) parent = build(ids.get(native.parent)!);
    else if (replaceParent) {
      parent = builtIn(native.variant);
      allDiagnostics.push({
        code: 'REPLACED_PARENT',
        severity: 'warning',
        message: `Missing parent “${native.parent}” was explicitly replaced with the bundled ${native.variant} base. Inherited colors may change.`,
        file: file.name,
      });
    } else
      fail(
        'MISSING_PARENT',
        `This theme inherits colors from “${native.parent}”. Choose ${native.parent}.toml, or use a bundled base.`,
        { nativePath: 'meta.inherits', file: file.name },
      );
    chain.pop();
    allDiagnostics.push(...native.diagnostics);
    return makeResolver(native, parent);
  };
  const resolver = build(root),
    source = parsed.get(root.id)!;
  const colors: NativeTheme['colors'] = Object.create(null);
  for (const key of VIC_KEYS) colors[key] = resolver(key);
  return {
    format: 'vicinae',
    name: source.name,
    description: source.description,
    variant: source.variant,
    inherits: source.inherits,
    colors,
    diagnostics: allDiagnostics,
    extras: [...parsed.values()].flatMap((p) => p.extras.map((e) => `${p.filename}:${e}`)),
  };
}

export function completeVicinae(
  overlay: Record<string, Color>,
  variant: Variant,
): Record<string, Value> {
  const theme: Parsed = {
    id: 'generated',
    fileId: 'mapped',
    filename: '',
    name: '',
    description: '',
    variant,
    parent: `vicinae-${variant}`,
    colors: new Map(Object.entries(overlay).map(([k, v]) => [k as VicKey, { name: toHex(v) }])),
    diagnostics: [],
    extras: [],
  };
  const resolve = makeResolver(theme, builtIn(variant));
  return Object.fromEntries(VIC_KEYS.map((k) => [k, resolve(k)]));
}
export function serializeVicinae(
  name: string,
  description: string,
  variant: Variant,
  colors: Record<string, Color>,
): string {
  const doc: Record<string, unknown> = {
    meta: { name, description, variant, inherits: `vicinae-${variant}` },
  };
  const root: Record<string, unknown> = Object.create(null);
  doc.colors = root;
  for (const key of VIC_KEYS) {
    const path = key.split('.'),
      last = path.pop()!;
    let parent = root;
    for (const component of path) {
      if (!Object.hasOwn(parent, component)) parent[component] = Object.create(null);
      parent = parent[component] as Record<string, unknown>;
    }
    parent[last] = toHex(colors[key]);
  }
  return `${stringify(doc).trimEnd()}\n`;
}
