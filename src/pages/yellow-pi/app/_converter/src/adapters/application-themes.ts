import { parse } from 'smol-toml';
import {
  APPLICATION_KEYS,
  applicationColor,
  applicationColorText,
  applicationVariant,
  completeApplication,
  type ApplicationFormat,
} from '../core/application-profile';
import { decode } from '../core/input';
import { readIni } from '../core/ini';
import { rgba } from '../core/color';
import { readGtkCss } from '../core/gtk-css';
import { gtkExpression, resolveGtk, type GtkExpression } from '../core/gtk-color';
import { jsonObject, readJson } from '../core/json-reader';
import {
  LIMITS,
  ThemeError,
  fail,
  type Diagnostic,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

const own = (object: Record<string, unknown>, key: string) =>
  Object.hasOwn(object, key) ? object[key] : undefined;
const at = (document: unknown, path: string[]): unknown => {
  let value = document;
  for (const part of path) {
    if (!jsonObject(value)) return undefined;
    value = own(value, part);
  }
  return value;
};
const quoted = (value: string) => JSON.stringify(value);

function add(
  mapped: Record<string, Value>,
  diagnostics: Diagnostic[],
  format: ApplicationFormat,
  file: InputFile,
  key: string,
  input: string | number,
  line?: number,
) {
  if (mapped[key])
    diagnostics.push({
      code: 'DUPLICATE_KEY',
      severity: 'warning',
      message: 'Repeated color: the last value is used.',
      file: file.name,
      nativePath: key,
      line,
    });
  try {
    mapped[key] = {
      color: applicationColor(input, format, key),
      origin: 'explicit',
      sourcePaths: [`${file.id}:${key}`],
      rule: `${format}.explicit`,
    };
  } catch (error) {
    if (error instanceof ThemeError)
      Object.assign(error.diagnostic, { file: file.name, nativePath: key, line });
    throw error;
  }
}

function parseJsonTheme(format: 'glow' | 'pi-agent', file: InputFile) {
  const document = readJson(decode(file), file.name);
  if (!jsonObject(document)) fail('SOURCE_MISMATCH', `A ${format} theme must be a JSON object.`);
  const mapped: Record<string, Value> = Object.create(null),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  const options: NonNullable<NativeTheme['applicationOptions']> = {};
  if (format === 'glow') {
    options.glow = {};
    for (const section of new Set(APPLICATION_KEYS.glow.map((key) => key.split('.')[0]))) {
      const style = own(document, section);
      if (jsonObject(style)) options.glow[section] = style;
    }
    for (const key of APPLICATION_KEYS.glow) {
      const input = at(document, key.split('.'));
      if (typeof input === 'string' || typeof input === 'number')
        add(mapped, diagnostics, format, file, key, input);
    }
  } else {
    const colors = own(document, 'colors'),
      vars = own(document, 'vars');
    if (!jsonObject(colors)) fail('SOURCE_MISMATCH', 'A Pi theme needs a colors object.');
    const resolving = new Set<string>();
    const resolve = (input: unknown): string | number | undefined => {
      if (typeof input === 'number') return input;
      if (typeof input !== 'string') return undefined;
      if (/^#[\da-f]{6}$/i.test(input)) return input;
      if (input === '') return '';
      if (resolving.size >= LIMITS.depth)
        fail('COLOR_REFERENCE', 'Pi color reference chain is too deep.');
      if (!jsonObject(vars) || !Object.hasOwn(vars, input) || resolving.has(input))
        fail('COLOR_REFERENCE', 'Pi color references contain a cycle or missing value.', {
          nativePath: input,
        });
      resolving.add(input);
      const result = resolve(vars[input]);
      resolving.delete(input);
      return result;
    };
    for (const key of APPLICATION_KEYS['pi-agent']) {
      const input = key.startsWith('export.') ? at(document, key.split('.')) : own(colors, key);
      const resolved = resolve(input);
      if (resolved === '') {
        mapped[key] = {
          ...completeApplication(format, {})[key],
          origin: 'explicit',
          nativeLiteral: 'default',
          sourcePaths: [`${file.id}:${key}`],
          rule: 'pi-agent.terminal-default',
        };
      } else if (resolved !== undefined) add(mapped, diagnostics, format, file, key, resolved);
      else if (input !== undefined && input !== '') extras.push(key);
    }
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', `This file contains no supported ${format} colors.`, {
      file: file.name,
    });
  return {
    ...finish(format, file, mapped, diagnostics, extras, document.name),
    applicationOptions: options,
  };
}

function parseTomlTheme(
  format: 'herdr' | 'halloy' | 'rio' | 'driftwm' | 'ytm-player',
  file: InputFile,
) {
  let document: unknown;
  try {
    document = parse(decode(file), { maxDepth: LIMITS.depth, integersAsBigInt: true });
  } catch (error) {
    fail('THEME_TOML', `Invalid TOML: ${(error as Error).message}`, { file: file.name });
  }
  const mapped: Record<string, Value> = Object.create(null),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  const halloyStyles: Record<string, string> = {};
  for (const key of APPLICATION_KEYS[format]) {
    const path =
      format === 'herdr'
        ? ['theme', 'custom', key]
        : format === 'rio' || (format === 'ytm-player' && at(document, ['colors']) !== undefined)
          ? ['colors', key]
          : key.split('.');
    let input = at(document, path);
    if (
      (format === 'driftwm' || format === 'ytm-player') &&
      input !== undefined &&
      typeof input !== 'string'
    )
      fail('APPLICATION_COLOR', 'Native color fields must be strings.', {
        file: file.name,
        nativePath: path.join('.'),
      });
    if (format === 'halloy' && jsonObject(input)) {
      if (
        typeof input.font_style === 'string' &&
        ['normal', 'italic', 'bold', 'italic-bold'].includes(input.font_style)
      )
        halloyStyles[key] = input.font_style;
      input = input.color;
    }
    if (format === 'herdr' && ['reset', 'default', 'none', 'transparent'].includes(String(input))) {
      mapped[key] = {
        ...completeApplication(format, {})[key],
        origin: 'explicit',
        nativeLiteral: 'reset',
        sourcePaths: [`${file.id}:${key}`],
        rule: 'herdr.terminal-default',
      };
      continue;
    }
    if (typeof input === 'string') add(mapped, diagnostics, format, file, key, input);
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', `This file contains no supported ${format} colors.`, {
      file: file.name,
    });
  const theme = finish(format, file, mapped, diagnostics, extras);
  if (format === 'driftwm' || format === 'ytm-player') {
    const walk = (node: unknown, prefix = '') => {
      if (!jsonObject(node)) return;
      for (const [key, value] of Object.entries(node)) {
        const path = prefix ? `${prefix}.${key}` : key;
        if (jsonObject(value)) walk(value, path);
        else if (
          !APPLICATION_KEYS[format].includes(
            format === 'ytm-player' ? path.replace(/^colors\./, '') : path,
          )
        )
          extras.push(path);
      }
    };
    walk(document);
    diagnostics.push({
      code: 'COLOR_FRAGMENT',
      severity: 'info',
      message:
        format === 'driftwm'
          ? 'Global decoration and output-outline colors only. Merge these fields into existing sections; window rules, output overrides, wallpaper, commands and geometry are not copied.'
          : 'Missing colors use an illustrative ytm-dark palette. The active Textual theme can supply different defaults. Export makes the displayed 21 color overrides explicit.',
    });
  }
  if (format === 'halloy') theme.applicationOptions = { halloyStyles };
  return theme;
}

function parseWalker(file: InputFile): NativeTheme {
  const { declarations, variants } = readGtkCss(decode(file), 'gtk4', 'dark');
  if (variants)
    fail(
      'WALKER_VARIANT',
      'Open a single Walker palette; conditional light/dark styles are outside this profile.',
    );
  const values: Record<string, Value> = Object.create(null);
  const diagnostics: Diagnostic[] = [];
  const cascade = new Map<string, (typeof declarations)[number]>();
  for (const item of declarations) {
    if (values[item.key])
      diagnostics.push({
        code: 'DUPLICATE_KEY',
        severity: 'warning',
        message: 'Repeated palette color: CSS precedence determines the effective definition.',
        nativePath: item.key,
        line: item.line,
      });
    const previous = cascade.get(item.key);
    if (
      previous &&
      (Number(previous.important) > Number(item.important) ||
        (previous.important === item.important && previous.specificity > item.specificity))
    )
      continue;
    cascade.set(item.key, item);
    values[item.key] = {
      color: rgba(0, 0, 0),
      gtkExpression: gtkExpression(item.expression, 'gtk4'),
      origin: 'explicit',
      sourcePaths: [`${file.id}:${item.key}`],
      rule: 'walker.explicit',
    };
  }
  if (!APPLICATION_KEYS.walker.some((key) => values[`@${key}`]))
    fail(
      'SOURCE_MISMATCH',
      'Walker support requires its default theme named palette (for example @define-color window_bg_color).',
      { file: file.name },
    );
  // Resolve locally supplied helper colors, then flatten to native literal colors.
  for (const [key, fallback] of Object.entries(completeApplication('walker', {})))
    values[`@${key}`] ??= fallback;
  const resolved = resolveGtk(values);
  const used = new Set<string>();
  const sourcePaths = (key: string) => {
    const seen = new Set<string>(),
      paths = new Set<string>();
    const visit = (key: string) => {
      if (seen.has(key) || !Object.hasOwn(values, key)) return;
      seen.add(key);
      used.add(key);
      for (const path of values[key].sourcePaths) paths.add(path);
      const expression = values[key].gtkExpression;
      if (expression) walk(expression);
    };
    const walk = (expression: GtkExpression) => {
      if (expression.kind === 'ref') {
        if (Object.hasOwn(values, expression.key)) visit(expression.key);
        else if (expression.fallback) walk(expression.fallback);
      } else if (expression.kind === 'alpha' || expression.kind === 'shade') walk(expression.color);
      else if (expression.kind === 'mix') {
        walk(expression.left);
        walk(expression.right);
      }
    };
    visit(key);
    return [...paths];
  };
  const mapped = Object.fromEntries(
    APPLICATION_KEYS.walker
      .filter((key) => values[`@${key}`])
      .map((key) => [
        key,
        {
          ...values[`@${key}`],
          color: resolved[`@${key}`],
          sourcePaths: sourcePaths(`@${key}`),
          gtkExpression: undefined,
        },
      ]),
  );
  diagnostics.push({
    code: 'WALKER_PALETTE_ONLY',
    severity: 'warning',
    message:
      'Only Walker default-theme named colors are converted. Custom widget CSS and XML layouts are not preserved; the preview and export use a bundled layout.',
  });
  return finish(
    'walker',
    file,
    mapped,
    diagnostics,
    Object.keys(values).filter((key) => !used.has(key)),
  );
}

function parseKonsole(file: InputFile) {
  const mapped: Record<string, Value> = Object.create(null),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  let name: string | undefined, opacity: number | undefined;
  for (const { section, key, value, line } of readIni(file)) {
    if (key === 'Color' && APPLICATION_KEYS.konsole.includes(section))
      add(mapped, diagnostics, 'konsole', file, section, value, line);
    else if (section === 'General' && key === 'Description') name = value;
    else if (section === 'General' && key === 'Opacity') opacity = Number(value);
    else extras.push(`${section}.${key}`);
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', 'A Konsole scheme needs supported Color sections.', {
      file: file.name,
    });
  if (opacity !== undefined) {
    if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1)
      fail('KONSOLE_OPACITY', 'Konsole opacity must be between 0 and 1.');
    const background = mapped.Background;
    if (background) background.color = { ...background.color, a: opacity };
  }
  return finish('konsole', file, mapped, diagnostics, extras, name);
}

function parseNchat(file: InputFile) {
  const mapped: Record<string, Value> = Object.create(null),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [];
  const attributes: Record<string, string> = {};
  for (const [index, raw] of decode(file).split('\n').entries()) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const match = /^([a-z_]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (!match) fail('NCHAT_SYNTAX', 'Expected key=value.', { file: file.name, line: index + 1 });
    const [, key, input] = match;
    if (
      /^(?:top|help|entry|status|list|listborder|history_text|history_name|dialog)_attr(?:_selected)?$/.test(
        key,
      )
    ) {
      if (!['', 'normal', 'reverse', 'bold', 'italic', 'underline'].includes(input))
        fail('NCHAT_ATTRIBUTE', 'Unsupported nchat attribute.');
      attributes[key] = input;
      continue;
    }
    if (!APPLICATION_KEYS.nchat.includes(key)) {
      extras.push(key);
      continue;
    }
    if (!input || input === '-1') {
      mapped[key] = {
        ...completeApplication('nchat', {})[key],
        origin: 'explicit',
        nativeLiteral: 'default',
        sourcePaths: [`${file.id}:${key}`],
        rule: 'nchat.terminal-default',
      };
      continue;
    }
    if (input === 'usercolor') {
      extras.push(key);
      continue;
    }
    add(mapped, diagnostics, 'nchat', file, key, input, index + 1);
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', 'An nchat theme needs supported colors in color.conf.', {
      file: file.name,
    });
  return {
    ...finish('nchat', file, mapped, diagnostics, extras),
    applicationOptions: { attributes },
  };
}

function stripRasiComments(text: string) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}
function parseRofi(file: InputFile) {
  const text = stripRasiComments(decode(file));
  if (/(?:^|[;}\n])\s*@(?:import|theme)\b/m.test(text))
    fail('EXTERNAL_THEME', 'Open the referenced Rofi theme itself; imports are not loaded.', {
      file: file.name,
    });
  const mapped: Record<string, Value> = Object.create(null),
    diagnostics: Diagnostic[] = [],
    extras: string[] = [],
    variables: Record<string, string> = Object.create(null);
  let declarations = 0;
  const blocks = [...text.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap((block) =>
    block[1].split(',').map((selector) => [
      '',
      selector
        .trim()
        .replace(/^#/, '')
        .replace(/[.\s]+/g, '.'),
      block[2],
    ]),
  );
  for (const block of blocks) {
    const selector = block[1].trim();
    for (const declaration of block[2].split(';')) {
      if (!declaration.trim()) continue;
      if (++declarations > LIMITS.declarations)
        fail('DECLARATION_LIMIT', 'This Rofi theme has more than 10,000 declarations.');
      const match = /^\s*([\w-]+)\s*:\s*(.*?)\s*$/.exec(declaration);
      if (!match) fail('ROFI_SYNTAX', 'Expected property: value; in a Rofi block.');
      const [, property, input] = match;
      if (selector === '*') variables[property] = input;
    }
  }
  const resolve = (input: string, seen = new Set<string>()): string => {
    if (!input.startsWith('@')) return input;
    if (seen.size >= LIMITS.depth)
      fail('COLOR_REFERENCE', 'Rofi color reference chain is too deep.');
    const name = input.slice(1);
    if (!variables[name] || seen.has(name))
      fail('COLOR_REFERENCE', 'Rofi color references contain a cycle or missing value.');
    seen.add(name);
    return resolve(variables[name], seen);
  };
  for (const block of blocks) {
    const selector = block[1].trim();
    for (const declaration of block[2].split(';')) {
      const match = /^\s*([\w-]+)\s*:\s*(.*?)\s*$/.exec(declaration);
      if (!match) continue;
      const [, property, input] = match;
      const globalProperty =
        selector === '*'
          ? (
              { 'background-color': 'background', 'text-color': 'foreground' } as Record<
                string,
                string
              >
            )[property]
          : undefined;
      const key = `${selector}.${globalProperty ?? property}`;
      if (APPLICATION_KEYS.rofi.includes(key))
        add(mapped, diagnostics, 'rofi', file, key, resolve(input));
      else extras.push(key);
    }
  }
  if (!Object.keys(mapped).length)
    fail('SOURCE_MISMATCH', 'This file contains no supported Rofi color properties.', {
      file: file.name,
    });
  return finish('rofi', file, mapped, diagnostics, extras);
}

function finish(
  format: ApplicationFormat,
  file: InputFile,
  mapped: Record<string, Value>,
  diagnostics: Diagnostic[],
  extras: string[],
  nativeName?: unknown,
): NativeTheme {
  const colors = completeApplication(format, mapped);
  return {
    format,
    name:
      typeof nativeName === 'string' && nativeName.trim()
        ? nativeName
        : file.name.replace(/\.(?:json|toml|conf|colorscheme|rasi|css)$/i, ''),
    description: '',
    variant: applicationVariant(format, colors),
    colors,
    diagnostics,
    extras,
  };
}

export function parseApplication(format: ApplicationFormat, file: InputFile): NativeTheme {
  if (format === 'glow' || format === 'pi-agent') return parseJsonTheme(format, file);
  if (
    format === 'herdr' ||
    format === 'halloy' ||
    format === 'rio' ||
    format === 'driftwm' ||
    format === 'ytm-player'
  )
    return parseTomlTheme(format, file);
  if (format === 'walker') return parseWalker(file);
  if (format === 'konsole') return parseKonsole(file);
  if (format === 'nchat') return parseNchat(file);
  return parseRofi(file);
}

function objectFromPaths(values: Record<string, Value>) {
  const root: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    let node = root;
    const path = key.split('.');
    for (const part of path.slice(0, -1)) {
      if (!jsonObject(node[part])) node[part] = {};
      node = node[part] as Record<string, unknown>;
    }
    node[path.at(-1)!] = applicationColorText('glow', value.color);
  }
  return root;
}

export function serializeApplication(
  format: ApplicationFormat,
  name: string,
  values: Record<string, Value>,
  options?: NativeTheme['applicationOptions'],
): string {
  const color = (key: string) =>
    values[key].nativeLiteral === 'default'
      ? ''
      : values[key].nativeLiteral === 'reset'
        ? 'reset'
        : applicationColorText(format, values[key].color);
  if (format === 'driftwm')
    return [
      '# Yellow Pi DriftWM color fragment — merge into existing sections.',
      '[decorations]',
      ...APPLICATION_KEYS.driftwm
        .filter((key) => key.startsWith('decorations.'))
        .map((key) => `${key.slice(12)} = ${quoted(color(key))}`),
      '',
      '[output.outline]',
      `color = ${quoted(color('output.outline.color'))}`,
      '',
    ].join('\n');
  if (format === 'ytm-player')
    return [
      '# Yellow Pi ytm-player theme.toml — color overrides only.',
      '[colors]',
      ...APPLICATION_KEYS['ytm-player'].map((key) => `${key} = ${quoted(color(key))}`),
      '',
    ].join('\n');
  if (format === 'walker')
    return [
      '/* Yellow Pi Walker palette; default-layout theme */',
      ...APPLICATION_KEYS.walker.map((key) => `@define-color ${key} ${color(key)};`),
      '',
      // Small original stylesheet using upstream widget classes; no imported CSS is replayed.
      '.box-wrapper { background: @window_bg_color; color: @theme_fg_color; padding: 24px; border-radius: 0; border: 1px solid @accent_bg_color; }',
      '.input { background: mix(@window_bg_color, @theme_fg_color, 0.04); color: @theme_fg_color; caret-color: @theme_fg_color; padding: 14px 12px; border-radius: 0; }',
      '.input placeholder { opacity: 0.5; }',
      '.input selection { background: alpha(@accent_bg_color, 0.25); }',
      '.list, .placeholder, .preview-box, .elephant-hint, .keybinds { color: @theme_fg_color; }',
      '.item-box { padding: 12px; border-radius: 0; }',
      'child:selected .item-box, row:selected .item-box { background: mix(@window_bg_color, @theme_fg_color, 0.04); }',
      '.item-quick-activation { background: transparent; }',
      '.item-subtext { opacity: 0.5; }',
      '.preview { color: @theme_fg_color; border: 1px solid alpha(@accent_bg_color, 0.25); border-radius: 10px; }',
      '.keybinds { border-top: 1px solid @accent_bg_color; padding-top: 10px; }',
      '.keybind-label { border: 1px solid @theme_fg_color; padding: 2px 4px; border-radius: 4px; }',
      '.error { background: @error_bg_color; color: @error_fg_color; padding: 10px; }',
      '',
    ].join('\n');
  if (format === 'glow') {
    const styles = options?.glow ?? {
      document: { margin: 2 },
      heading: { bold: true },
      h1: { prefix: ' ', suffix: ' ', bold: true },
      h2: { prefix: '## ', bold: true },
      h3: { prefix: '### ', bold: true },
      strong: { bold: true },
      emph: { italic: true },
      strikethrough: { crossed_out: true },
      link: { underline: true },
      link_text: { bold: true },
      item: { block_prefix: '• ' },
      task: { ticked: '[✓] ', unticked: '[ ] ' },
      block_quote: { indent: 1, indent_token: '│ ' },
      hr: { format: '\n────────────\n' },
    };
    const colors = objectFromPaths(values);
    return (
      JSON.stringify(
        Object.fromEntries(
          Object.entries(colors).map(([key, value]) => [
            key,
            {
              ...(jsonObject(styles[key]) ? styles[key] : {}),
              ...(value as Record<string, unknown>),
            },
          ]),
        ),
        null,
        2,
      ) + '\n'
    );
  }
  if (format === 'pi-agent') {
    const colors = Object.fromEntries(
      APPLICATION_KEYS['pi-agent']
        .filter((key) => !key.startsWith('export.'))
        .map((key) => [key, color(key)]),
    );
    const exported = Object.fromEntries(
      APPLICATION_KEYS['pi-agent']
        .filter((key) => key.startsWith('export.'))
        .map((key) => [key.slice(7), color(key)]),
    );
    return (
      JSON.stringify(
        {
          $schema:
            'https://raw.githubusercontent.com/badlogic/pi-mono/main/packages/coding-agent/src/modes/interactive/theme/theme-schema.json',
          name: name.replaceAll('/', '-'),
          colors,
          export: exported,
        },
        null,
        2,
      ) + '\n'
    );
  }
  if (format === 'herdr')
    return [
      `# ${name.replace(/[\r\n]+/g, ' ')}`,
      '[theme]',
      'name = "terminal"',
      '',
      '[theme.custom]',
      ...APPLICATION_KEYS.herdr.map((key) => `${key} = ${quoted(color(key))}`),
      '',
    ].join('\n');
  if (format === 'halloy') {
    const lines = [`# ${name.replace(/[\r\n]+/g, ' ')}`];
    let section = '';
    for (const key of APPLICATION_KEYS.halloy) {
      const dot = key.lastIndexOf('.'),
        next = key.slice(0, dot);
      if (next !== section) {
        section = next;
        lines.push('', `[${section}]`);
      }
      const style = options?.halloyStyles?.[key];
      lines.push(
        `${key.slice(dot + 1)} = ${style ? `{ color = ${quoted(color(key))}, font_style = ${quoted(style)} }` : quoted(color(key))}`,
      );
    }
    return lines.join('\n') + '\n';
  }
  if (format === 'rio')
    return [
      `# ${name.replace(/[\r\n]+/g, ' ')} — Rio colors`,
      '[colors]',
      ...APPLICATION_KEYS.rio.map((key) => `${key} = ${quoted(color(key))}`),
      '',
    ].join('\n');
  if (format === 'konsole') {
    const lines: string[] = [];
    for (const key of APPLICATION_KEYS.konsole) lines.push(`[${key}]`, `Color=${color(key)}`, '');
    lines.push(
      '[General]',
      `Description=${name.replace(/[\r\n]+/g, ' ')}`,
      `Opacity=${values.Background.color.a}`,
      'Wallpaper=',
      '',
    );
    return lines.join('\n');
  }
  if (format === 'nchat')
    return [
      `# ${name.replace(/[\r\n]+/g, ' ')} — nchat color.conf`,
      ...APPLICATION_KEYS.nchat.map((key) => `${key}=${color(key)}`),
      ...Object.entries(options?.attributes ?? {}).map(([key, value]) => `${key}=${value}`),
      '',
    ].join('\n');
  const variables = [
    ['background', '*.background'],
    ['background-alt', '*.background-alt'],
    ['foreground', '*.foreground'],
    ['selected-normal-background', '*.selected-normal-background'],
    ['selected-normal-foreground', '*.selected-normal-foreground'],
    ['urgent', '*.urgent'],
    ['active', '*.active'],
  ] as const;
  const lines = [
    `/* ${name.replace(/\*\//g, '* /').replace(/[\r\n]+/g, ' ')} */`,
    '* {',
    ...variables.map(([variable, key]) => `    ${variable}: ${color(key)};`),
    '}',
    '',
  ];
  for (const key of APPLICATION_KEYS.rofi.filter((key) => !key.startsWith('*.'))) {
    const dot = key.lastIndexOf('.');
    lines.push(`${key.slice(0, dot)} {`, `    ${key.slice(dot + 1)}: ${color(key)};`, '}', '');
  }
  return lines.join('\n');
}
