import {
  compositorColor,
  compositorOptions,
  decorationValue,
  finishCompositor,
  rgbaHex,
} from '../core/compositor-profile';
import {
  SWAY_CLIENTS,
  SCROLL_CLIENTS,
  SWAY_PARTS,
  SCROLL_SINGLE_COLORS,
  SWAY_BAR_COLORS,
  BAR_PARTS,
  swayBarDefaults,
} from '../core/sway-profile';
import { LIMITS, fail, type CompositorOptions, type InputFile, type Value } from '../core/types';
import { localThemeFiles } from './compositor-input';

type Node = { args: string[]; children?: Node[]; line: number };
type Bar = { id: string; colors: Record<string, Value> };
type Context = { bar?: Bar; colors?: boolean; output?: string };

/** Read literal config statements. Commands in bindings, criteria, and exec are never visited. */
function statements(text: string, count: () => void): Node[] {
  const root: Node[] = [],
    stack = [root];
  let args: string[] = [],
    word = '',
    quote = '',
    escaped = false,
    line = 1,
    start = 1;
  let quoted = false;
  const pushWord = () => {
    if (word || quoted) args.push(word);
    word = '';
    quoted = false;
  };
  const pushNode = (block = false) => {
    pushWord();
    if (!args.length) {
      if (block) fail('SWAY_SYNTAX', 'Expected a setting before an opening brace.', { line });
      return;
    }
    count();
    const node: Node = { args, line: start };
    stack.at(-1)!.push(node);
    args = [];
    if (block) {
      if (stack.length >= LIMITS.depth)
        fail('NESTING_LIMIT', 'Configuration nesting exceeds 32 levels.');
      node.children = [];
      stack.push(node.children);
    }
  };
  // Logical line continuations are consumed before statement/quote handling, as in Sway.
  text = text.replace(/\\\n[\t ]*/g, ' ');
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? '\n';
    if (!args.length && !word && !quoted) start = line;
    if (escaped) {
      word += c;
      escaped = false;
      continue;
    }
    if (quote) {
      if (c === '\\' && quote === '"') escaped = true;
      else if (c === quote) quote = '';
      else if (c === '\n') fail('SWAY_SYNTAX', 'Unclosed quote in configuration.', { line: start });
      else word += c;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      quoted = true;
      continue;
    }
    if (c === '\\') {
      escaped = true;
      continue;
    }
    if (
      c === '#' &&
      !word &&
      !/^#[\da-f]{6}(?:[\da-f]{2})?(?=\s|[;}\u0000]|$)/i.test(text.slice(i))
    ) {
      while (i < text.length && text[i] !== '\n') i++;
      pushNode();
      line++;
      continue;
    }
    if (/\s/.test(c)) {
      pushWord();
      // These commands own the rest of the line, including shell punctuation and variables.
      // Ignoring their payload prevents a shell fragment from becoming a theme declaration.
      if (
        args.length === 1 &&
        /^(?:exec(?:_always)?|bind(?:sym|code|switch|gesture)|for_window|assign|set_from_resource)$/i.test(
          args[0],
        )
      ) {
        while (i < text.length && text[i] !== '\n') i++;
        pushNode();
        line++;
        continue;
      }
      if (c === '\n') {
        pushNode();
        line++;
      }
    } else if (c === '{') pushNode(true);
    else if (c === '}') {
      pushNode();
      if (stack.length === 1) fail('SWAY_SYNTAX', 'Unexpected closing brace.', { line });
      stack.pop();
    } else if (c === ';') pushNode();
    else word += c;
  }
  if (quote || escaped) fail('SWAY_SYNTAX', 'Incomplete quoted or escaped value.', { line: start });
  if (stack.length !== 1) fail('SWAY_SYNTAX', 'Unclosed configuration block.', { line });
  return root;
}

export function swayColor(input: string, key: string) {
  const color = compositorColor(input, 'sway');
  if (/^output\./.test(key) && color.a !== 1)
    fail('SWAY_BACKGROUND', 'Sway and Scroll desktop colors use opaque #RRGGBB.');
  return color;
}

export function parseSway(
  file: InputFile,
  format: 'sway' | 'scroll' = 'sway',
  files: InputFile[] = [file],
  replaceParent = false,
) {
  const local = localThemeFiles(files, replaceParent),
    options = compositorOptions();
  const values: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  const variables = new Map<string, string>(),
    bars: Bar[] = [];
  const outputs = new Map<string, Value>();
  const clients: Record<string, string[]> = format === 'scroll' ? SCROLL_CLIENTS : SWAY_CLIENTS;
  let inherits: string | undefined;
  function substitute(input: string, replacement: (name: string) => string) {
    let length = input.length;
    return input.replace(/\$[\w-]+/g, (name) => {
      const value = replacement(name);
      length += value.length - name.length;
      if (length > LIMITS.file) fail('FILE_LIMIT', 'Expanded variables exceed 1 MiB.');
      return value;
    });
  }
  function expand(input: string, chain = new Set<string>()): string {
    const result = substitute(input, (name) => {
      if (chain.has(name)) fail('SWAY_VARIABLE', 'Color variables contain a cycle.');
      if (chain.size >= LIMITS.depth) fail('SWAY_VARIABLE', 'Color variables exceed 32 levels.');
      const value = variables.get(name);
      if (value === undefined)
        fail('SWAY_VARIABLE', `Define ${name} in a supplied file, or use a literal color.`);
      return expand(value, new Set([...chain, name]));
    });
    if (result.length > LIMITS.file) fail('FILE_LIMIT', 'Expanded variables exceed 1 MiB.');
    return result;
  }
  const identity = (value: string, kind: string) => {
    if (!value || value.length > 256 || /[\u0000-\u001f\u007f$`\\]/.test(value))
      fail('SWAY_IDENTIFIER', `Use a literal ${kind} name without shell expressions.`);
    return value;
  };
  function read(input: InputFile, context: Context = {}) {
    local.read(input, (text) => {
      function visit(nodes: Node[], ctx: Context) {
        for (const node of nodes) {
          const [rawKey, ...raw] = node.args,
            key = rawKey.toLowerCase();
          const set = (
            dest: Record<string, Value>,
            path: string,
            literal: string,
            sourcePath = path,
          ) => {
            dest[path] = decorationValue(swayColor(literal, path), `${input.id}:${sourcePath}`);
          };
          const args = () => raw.flatMap((arg) => expand(arg).trim().split(/\s+/));
          if (key === 'include') {
            if (raw.length !== 1 || node.children)
              fail('SWAY_INCLUDE', 'Use one literal include filename.', {
                file: input.name,
                line: node.line,
              });
            const path = expand(raw[0]);
            inherits ??= path;
            const parent = local.include(path);
            if (parent) read(parent, ctx);
          } else if (key === 'set' && !ctx.bar && !ctx.output) {
            if (raw.length < 2 || !/^\$[\w-]+$/.test(raw[0]))
              fail('SWAY_VARIABLE', 'Expected set $name value.', { line: node.line });
            // Substitution uses already defined values. Unknown, unrelated variables are kept
            // unevaluated until a supported color or include actually refers to them.
            const value = substitute(raw.slice(1).join(' '), (name) => variables.get(name) ?? name);
            if (value.length > LIMITS.file) fail('FILE_LIMIT', 'Expanded variables exceed 1 MiB.');
            variables.set(raw[0], value);
          } else if (key === 'bar' && !ctx.bar && !ctx.output) {
            let rest = [...raw],
              id: string | undefined;
            if (rest.length && !['colors', 'id'].includes(rest[0]))
              id = identity(expand(rest.shift()!), 'bar');
            const idNode = node.children?.find((child) => child.args[0] === 'id');
            if (idNode) {
              if (idNode.args.length !== 2) fail('SWAY_IDENTIFIER', 'Expected one bar ID.');
              id = identity(expand(idNode.args[1]), 'bar');
            }
            id ??= `bar-${bars.length}`;
            let bar = bars.find((bar) => bar.id === id);
            if (!bar) {
              bar = { id, colors: Object.create(null) };
              bars.push(bar);
            }
            if (rest.length) visit([{ ...node, args: rest }], { bar });
            else if (node.children) visit(node.children, { bar });
          } else if (key === 'id' && ctx.bar && !ctx.colors) {
            // Resolved before walking the block so source paths use its final name.
          } else if (key === 'colors' && ctx.bar) {
            if (node.children) visit(node.children, { ...ctx, colors: true });
            else if (raw.length) visit([{ ...node, args: raw }], { ...ctx, colors: true });
          } else if (ctx.colors && ctx.bar && Object.hasOwn(SWAY_BAR_COLORS, key)) {
            const literals = args(),
              defaults = SWAY_BAR_COLORS[key as keyof typeof SWAY_BAR_COLORS];
            if (literals.length !== defaults.length || node.children)
              fail(
                'SWAY_BAR_COLOR',
                `Expected ${defaults.length} color${defaults.length === 1 ? '' : 's'} for ${key}.`,
                { line: node.line },
              );
            literals.forEach((literal, i) => {
              const part = key + (defaults.length === 1 ? '' : `.${BAR_PARTS[i]}`);
              set(ctx.bar!.colors, part, literal, `bar.${ctx.bar!.id}.colors.${part}`);
            });
          } else if (key === 'output' && !ctx.bar) {
            if (!raw.length) fail('SWAY_OUTPUT', 'Expected an output name.');
            const output = identity(expand(raw[0]), 'output');
            if (raw.length > 1) visit([{ ...node, args: raw.slice(1) }], { output });
            else if (node.children) visit(node.children, { output });
          } else if (ctx.output && (key === 'background' || key === 'bg')) {
            if (raw[1]?.toLowerCase() !== 'solid_color') {
              extras.push(`output.${ctx.output}.background`);
              continue;
            }
            if (raw.length !== 2 || node.children)
              fail('SWAY_BACKGROUND', 'Expected background #RRGGBB solid_color.', {
                line: node.line,
              });
            const literal = expand(raw[0]);
            if (!/^#[\da-f]{6}$/i.test(literal))
              fail('SWAY_BACKGROUND', 'Sway and Scroll desktop colors use opaque #RRGGBB.', {
                line: node.line,
              });
            outputs.set(
              ctx.output,
              decorationValue(
                swayColor(literal, 'output.background'),
                `${input.id}:output.${ctx.output}.background`,
              ),
            );
          } else if (
            !ctx.bar &&
            !ctx.output &&
            key.startsWith('client.') &&
            Object.hasOwn(clients, key.slice(7))
          ) {
            const literals = args(),
              state = key.slice(7),
              defaults = clients[state];
            if (literals.length < 3 || literals.length > 5 || node.children)
              fail(
                'SWAY_CLIENT_COLOR',
                'A window color setting needs border, background, text, and up to two optional colors.',
                { file: input.name, line: node.line },
              );
            // focused_tab_title accepts but ignores the last two colors natively.
            literals.forEach((literal) => compositorColor(literal, format));
            defaults.forEach((fallback, i) => {
              const path = `${key}.${SWAY_PARTS[i]}`;
              const sourcePath = i === 4 && !literals[4] ? `${key}.background` : path;
              set(values, path, literals[i] ?? (i === 4 ? literals[1] : fallback), sourcePath);
              if (!literals[i])
                values[path] = {
                  ...values[path],
                  origin: i === 4 ? 'source-derived' : 'inherited',
                  rule: `sway.${i === 4 ? 'child-border-background' : 'default-indicator'}`,
                  sourcePaths: i === 4 ? values[path].sourcePaths : [],
                };
            });
          } else if (
            format === 'scroll' &&
            !ctx.bar &&
            !ctx.output &&
            Object.hasOwn(SCROLL_SINGLE_COLORS, key)
          ) {
            const literals = args();
            if (literals.length !== 1 || node.children)
              fail('SCROLL_COLOR', 'Expected one hexadecimal color.', { line: node.line });
            set(values, key, literals[0]);
          } else if (
            format === 'scroll' &&
            key === 'default_decoration' &&
            !ctx.bar &&
            !ctx.output
          ) {
            if (node.children)
              fail('SCROLL_DECORATION', 'Use default_decoration shadow_color or dim_color.');
            // The other decoration arguments describe geometry or enabled effects; export only colors.
            for (let i = 0; i < raw.length; i++) {
              if (raw[i] === 'shadow_color' || raw[i] === 'dim_color') {
                if (!raw[i + 1]) fail('SCROLL_COLOR', 'Expected a hexadecimal decoration color.');
                const path = `default_decoration.${raw[i]}`;
                set(values, path, expand(raw[++i]));
              }
            }
          } else
            extras.push(
              [...Object.values(ctx).filter((v) => typeof v === 'string'), key].join('.'),
            );
        }
      }
      visit(statements(text, local.count), context);
    });
  }
  read(file);
  options.sway = { bars: [], outputs: [] };
  for (const bar of bars.filter((bar) => Object.keys(bar.colors).length)) {
    const prefix = `bar.${options.sway.bars.length}.colors`;
    options.sway.bars.push({ id: bar.id, prefix });
    for (const [key, literal] of Object.entries(swayBarDefaults(prefix))) {
      const part = key.slice(prefix.length + 1);
      values[key] = bar.colors[part] ?? decorationValue(compositorColor(literal, format));
    }
    for (const [dest, from] of [
      ...['background', 'statusline', 'separator'].map((key) => [`focused_${key}`, key]),
      ...BAR_PARTS.map((key) => [`binding_mode.${key}`, `urgent_workspace.${key}`]),
    ])
      if (!bar.colors[dest])
        values[`${prefix}.${dest}`] = {
          ...values[`${prefix}.${from}`],
          origin: 'inherited',
          rule: `sway.bar-fallback.${from}`,
        };
  }
  for (const [name, value] of outputs) {
    const key =
      name === '*' ? 'output.*.background' : `output.${options.sway.outputs.length}.background`;
    values[key] = value;
    if (name !== '*') options.sway.outputs.push({ name, key });
  }
  const theme = finishCompositor(format, file, values, options, extras);
  if (!values['client.focused_tab_title.border'])
    for (const part of BAR_PARTS)
      theme.colors[`client.focused_tab_title.${part}`] = {
        ...theme.colors[`client.focused_inactive.${part}`],
        origin: 'inherited',
        rule: 'sway.focused-tab-title',
      };
  return { ...theme, inherits };
}

export function serializeSway(
  name: string,
  format: 'sway' | 'scroll',
  values: Record<string, Value>,
  options: CompositorOptions,
): string {
  const color = (key: string) => rgbaHex(values[key].color);
  const lines = [
    `# ${name.replace(/[\r\n]+/g, ' ')} — ${format === 'sway' ? 'Sway' : 'Scroll'} colors`,
  ];
  const clients = format === 'scroll' ? SCROLL_CLIENTS : SWAY_CLIENTS;
  for (const [state, defaults] of Object.entries(clients))
    lines.push(
      `client.${state} ${defaults.map((_, i) => color(`client.${state}.${SWAY_PARTS[i]}`)).join(' ')}`,
    );
  lines.push(`output * background ${color('output.*.background')} solid_color`);
  for (const { name, key } of options.sway?.outputs ?? [])
    lines.push(`output ${JSON.stringify(name)} background ${color(key)} solid_color`);
  if (format === 'scroll') {
    for (const key of Object.keys(SCROLL_SINGLE_COLORS))
      lines.push(`${key.replace('.', ' ')} ${color(key)}`);
  }
  for (const { id, prefix } of options.sway?.bars ?? []) {
    lines.push(`bar ${JSON.stringify(id)} colors {`);
    for (const [key, defaults] of Object.entries(SWAY_BAR_COLORS))
      lines.push(
        `    ${key} ${defaults.map((_, i) => color(`${prefix}.${key}${defaults.length === 1 ? '' : `.${BAR_PARTS[i]}`}`)).join(' ')}`,
      );
    lines.push('}');
  }
  return [...lines, ''].join('\n');
}
