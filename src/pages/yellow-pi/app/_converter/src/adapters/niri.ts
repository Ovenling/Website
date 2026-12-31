import { parseKdl, type KdlNode } from '../core/kdl';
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
import { rgba, quantize } from '../core/color';
import { fail, type CompositorOptions, type InputFile, type Value } from '../core/types';
import { localThemeFiles } from './compositor-input';
const spaces = [
  'srgb',
  'srgb-linear',
  'oklab',
  'oklch',
  ...['shorter', 'longer', 'increasing', 'decreasing'].map((hue) => `oklch ${hue} hue`),
];
export function parseNiri(file: InputFile, files: InputFile[] = [file], replaceParent = false) {
  const colors: Record<string, Value> = Object.create(null),
    options = compositorOptions(),
    extras: string[] = [];
  const gradients = new Map<string, { node: KdlNode; file: InputFile }>();
  const local = localThemeFiles(files, replaceParent);
  let inherits: string | undefined,
    focusOff = false;
  function read(input: InputFile) {
    local.read(input, (text) => {
      const visit = (nodes: KdlNode[], prefix = '') => {
        for (const node of nodes) {
          local.count();
          const key = prefix ? `${prefix}.${node.name}` : node.name;
          if (key === 'include') {
            if (node.args.length !== 1)
              fail('NIRI_INCLUDE', 'Expected one literal include filename.');
            inherits ??= node.args[0];
            const parent = local.include(
              node.args[0],
              node.props.optional === 'true' || node.props.optional === '#true',
            );
            if (parent) read(parent);
          } else if (
            key === 'layout' ||
            /^layout\.(?:focus-ring|border|shadow|tab-indicator|insert-hint)$/.test(key)
          )
            visit(node.children, key);
          else if (key === 'layout.focus-ring.off' || key === 'layout.focus-ring.on') {
            focusOff = key.endsWith('.off');
          } else if (Object.hasOwn(COMPOSITOR_SPECS.niri, key)) {
            if (!nodes.some((other) => other.name === node.name.replace(/color$/, 'gradient')))
              gradients.delete(key);
            const color =
              node.args.length === 1
                ? compositorColor(node.args[0], 'niri')
                : node.args.length === 4 &&
                    node.args.every((arg) => /^\d+$/.test(arg) && +arg <= 255)
                  ? rgba(
                      ...(node.args.map((arg) => +arg / 255) as [number, number, number, number]),
                    )
                  : fail('NIRI_COLOR', 'Expected a CSS color string or four RGBA bytes.', {
                      nativePath: key,
                      line: node.line,
                      file: input.name,
                    });
            colors[key] = decorationValue(color, `${input.id}:${key}`);
          } else if (key.endsWith('-gradient') || key === 'layout.insert-hint.gradient') {
            const colorKey = key.replace(/gradient$/, 'color');
            if (
              !Object.hasOwn(COMPOSITOR_SPECS.niri, colorKey) ||
              !gradientCapable('niri', colorKey)
            ) {
              extras.push(key);
              continue;
            }
            gradients.set(colorKey, { node, file: input });
          } else extras.push(key);
        }
      };
      visit(parseKdl(text));
    });
  }
  read(file);
  for (const [key, { node, file: input }] of gradients) {
    const {
      from,
      to,
      angle = '180',
      'relative-to': relativeTo = 'window',
      in: space = 'srgb',
    } = node.props;
    if (
      !from ||
      !to ||
      node.args.length ||
      Object.keys(node.props).some(
        (prop) => !['from', 'to', 'angle', 'relative-to', 'in'].includes(prop),
      ) ||
      !spaces.includes(space) ||
      !['window', 'workspace-view'].includes(relativeTo) ||
      !/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(angle)
    )
      fail(
        'NIRI_GRADIENT',
        'Use from/to colors, a numeric angle, and a supported gradient space and reference.',
        { nativePath: key, line: node.line, file: input.name },
      );
    putGradient(
      colors,
      options,
      key,
      [compositorColor(from, 'niri'), compositorColor(to, 'niri')],
      `${input.id}:${key.replace(/color$/, 'gradient')}`,
      +angle,
      space,
      relativeTo as 'window' | 'workspace-view',
    );
  }
  const theme = finishCompositor('niri', file, colors, options, extras);
  if (!colors['layout.shadow.inactive-color']) {
    const source = theme.colors['layout.shadow.color'];
    theme.colors['layout.shadow.inactive-color'] = {
      ...source,
      color: quantize({ ...source.color, a: source.color.a * 0.75 }),
      origin: 'inherited',
      rule: 'niri.inactive-shadow',
    };
  }
  for (const state of ['active', 'inactive', 'urgent']) {
    const key = `layout.tab-indicator.${state}-color`,
      from = `layout.${focusOff ? 'border' : 'focus-ring'}.${state}-color`;
    if (colors[key]) continue;
    theme.colors[key] = {
      ...theme.colors[from],
      origin: 'inherited',
      rule: `niri.related.${from}`,
    };
    const gradient = options.gradients[from];
    if (gradient)
      options.gradients[key] = {
        ...gradient,
        stops: gradient.stops.map((stop, i) => {
          const target = i ? `${key}.stop.${i + 1}` : key;
          theme.colors[target] = { ...theme.colors[stop], origin: 'inherited' };
          return target;
        }),
      };
  }
  return { ...theme, inherits };
}
export function serializeNiri(
  name: string,
  values: Record<string, Value>,
  options: CompositorOptions,
): string {
  const lines = [`// ${name.replace(/[\r\n]+/g, ' ')} — Niri colors`, 'layout {'];
  lines.push(`    background-color "${rgbaHex(values['layout.background-color'].color)}"`);
  const stops = new Set(Object.values(options.gradients).flatMap((g) => g.stops.slice(1)));
  for (const group of ['focus-ring', 'border', 'shadow', 'tab-indicator', 'insert-hint']) {
    lines.push(`    ${group} {`);
    for (const [key, value] of Object.entries(values)) {
      if (!key.startsWith(`layout.${group}.`) || stops.has(key)) continue;
      const property = key.slice(`layout.${group}.`.length),
        gradient = options.gradients[key];
      lines.push(
        gradient
          ? `        ${property.replace(/color$/, 'gradient')} from="${rgbaHex(values[gradient.stops[0]].color)}" to="${rgbaHex(values[gradient.stops.at(-1)!].color)}" angle=${gradient.angle} relative-to="${gradient.relativeTo ?? 'window'}" in="${gradient.space ?? 'srgb'}"`
          : `        ${property} "${rgbaHex(value.color)}"`,
      );
    }
    lines.push('    }');
  }
  return [...lines, '}', ''].join('\n');
}
