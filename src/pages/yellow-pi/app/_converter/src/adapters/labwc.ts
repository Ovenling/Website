import { decode } from '../core/input';
import { quantize } from '../core/color';
import {
  COMPOSITOR_SPECS,
  compositorColor,
  compositorOptions,
  decorationValue,
  finishCompositor,
  rgbaHex,
} from '../core/compositor-profile';
import { LIMITS, fail, type CompositorOptions, type InputFile, type Value } from '../core/types';

const textureKeys = ['window.active.title.bg', 'window.inactive.title.bg'];
const outlineKeys = [
  'osd.window-switcher.preview.border.color',
  'snapping.overlay.region.border.color',
  'snapping.overlay.edge.border.color',
];
const extraKeys = [
  ...textureKeys.flatMap((key) => [
    `${key}.colorTo`,
    `${key}.color.splitTo`,
    `${key}.colorTo.splitTo`,
  ]),
  ...['active', 'inactive'].flatMap((state) =>
    ['menu', 'iconify', 'max', 'shade', 'desk', 'close'].map(
      (button) => `window.${state}.button.${button}.unpressed.image.color`,
    ),
  ),
  ...outlineKeys,
];
const candidates = [...Object.keys(COMPOSITOR_SPECS.labwc), ...extraKeys, ...textureKeys];
// Bounded wildcard matching avoids backtracking expressions on uploaded text.
function glob(pattern: string, key: string): boolean {
  let p = 0,
    k = 0,
    star = -1,
    start = 0;
  while (k < key.length) {
    if (pattern[p] === '?' || pattern[p]?.toLowerCase() === key[k].toLowerCase()) {
      p++;
      k++;
    } else if (pattern[p] === '*') {
      star = p++;
      start = k;
    } else if (star !== -1) {
      p = star + 1;
      k = ++start;
    } else return false;
  }
  while (pattern[p] === '*') p++;
  return p === pattern.length;
}
export function parseLabwc(file: InputFile) {
  const values: Record<string, Value> = Object.create(null),
    options = compositorOptions(),
    extras: string[] = [];
  let count = 0;
  for (const [i, raw] of decode(file).split('\n').entries()) {
    const line = raw.trim();
    if (!line || /^[#!]/.test(line)) continue;
    if (++count > LIMITS.declarations)
      fail('DECLARATION_LIMIT', 'This theme has more than 10,000 declarations.');
    const match = /^([\w.*?-]+)\s*:\s*(.*?)\s*$/.exec(line);
    if (!match)
      fail('LABWC_SYNTAX', 'Expected a themerc key: value setting.', {
        file: file.name,
        line: i + 1,
      });
    const [, pattern, value] = match;
    if (pattern.length > 256)
      fail('LABWC_KEY', 'Theme property names must be at most 256 characters.');
    const keys =
      pattern === 'border.color'
        ? ['window.active.border.color', 'window.inactive.border.color']
        : candidates.filter((key) => glob(pattern, key));
    if (!keys.length) {
      extras.push(pattern);
      continue;
    }
    for (const key of keys) {
      if (textureKeys.includes(key)) {
        const kind = value.toLowerCase();
        if (!['solid', 'gradient vertical', 'gradient splitvertical'].includes(kind))
          fail(
            'LABWC_TEXTURE',
            'Supported title textures are Solid, Gradient Vertical, and Gradient SplitVertical.',
          );
        options.textures[key] =
          kind === 'solid'
            ? 'Solid'
            : kind === 'gradient vertical'
              ? 'Gradient Vertical'
              : 'Gradient SplitVertical';
      } else if (outlineKeys.includes(key)) {
        const list = value.split(',').map((v) => v.trim());
        if (!list.length || list.length > 3)
          fail('LABWC_OUTLINE', 'A window outline needs between one and three colors.');
        const stops = list.map((color, j) => {
          const stop = j ? `${key}.outline.${j + 1}` : key;
          values[stop] = decorationValue(compositorColor(color, 'labwc'), `${file.id}:${pattern}`);
          return stop;
        });
        options.outlines ??= Object.create(null);
        options.outlines![key] = stops;
      } else
        values[key] = decorationValue(compositorColor(value, 'labwc'), `${file.id}:${pattern}`);
    }
  }
  const theme = finishCompositor('labwc', file, values, options, extras),
    colors = theme.colors;
  const fallback = (key: string, from: string, alpha?: number) => {
    if (!values[key])
      colors[key] = {
        ...colors[from],
        color: { ...colors[from].color, ...(alpha === undefined ? {} : { a: alpha }) },
        origin: 'inherited',
        rule: `labwc.related.${from}`,
      };
  };
  fallback('menu.border.color', 'window.active.border.color');
  fallback('osd.bg.color', 'window.active.title.bg.color');
  fallback('osd.label.text.color', 'window.active.label.text.color');
  fallback('osd.border.color', 'osd.label.text.color');
  for (const state of ['active', 'inactive'])
    for (const button of ['menu', 'iconify', 'max', 'shade', 'desk', 'close'])
      fallback(
        `window.${state}.button.${button}.unpressed.image.color`,
        `window.${state}.button.unpressed.image.color`,
      );
  for (const kind of ['classic', 'thumbnail']) {
    fallback(
      `osd.window-switcher.style-${kind}.item.active.border.color`,
      'osd.label.text.color',
      128 / 255,
    );
    fallback(
      `osd.window-switcher.style-${kind}.item.active.bg.color`,
      'osd.label.text.color',
      38 / 255,
    );
  }
  for (const key of textureKeys) {
    const mode = options.textures[key] ?? 'Solid';
    options.textures[key] = mode;
    if (mode === 'Solid') continue;
    fallback(`${key}.colorTo`, `${key}.color`);
    if (mode === 'Gradient SplitVertical') {
      for (const [suffix, amount] of [
        ['color', 5 / 4],
        ['colorTo', 17 / 16],
      ] as const) {
        const base = colors[`${key}.${suffix}`];
        if (!colors[`${key}.${suffix}.splitTo`])
          colors[`${key}.${suffix}.splitTo`] = {
            ...base,
            color: quantize({
              ...base.color,
              r: Math.min(1, base.color.r * amount),
              g: Math.min(1, base.color.g * amount),
              b: Math.min(1, base.color.b * amount),
            }),
            origin: 'inherited',
          };
      }
    }
    options.gradients[`${key}.color`] = {
      angle: 180,
      split: mode === 'Gradient SplitVertical',
      stops: (mode === 'Gradient SplitVertical'
        ? ['color.splitTo', 'color', 'colorTo', 'colorTo.splitTo']
        : ['color', 'colorTo']
      ).map((suffix) => `${key}.${suffix}`),
    };
  }
  return theme;
}
export function serializeLabwc(
  name: string,
  values: Record<string, Value>,
  options: CompositorOptions,
): string {
  const lines = [`# ${name.replace(/[\r\n]+/g, ' ')} — Labwc colors`];
  for (const key of textureKeys) lines.push(`${key}: ${options.textures[key] ?? 'Solid'}`);
  const outlines = new Set(Object.values(options.outlines ?? {}).flat());
  for (const [key, value] of Object.entries(values))
    if (!outlines.has(key)) lines.push(`${key}: ${rgbaHex(value.color)}`);
  for (const [key, stops] of Object.entries(options.outlines ?? {}))
    lines.push(`${key}: ${stops.map((stop) => rgbaHex(values[stop].color)).join(', ')}`);
  return lines.join('\n') + '\n';
}
