import { decode } from '../core/input';
import { configWords } from '../core/config-words';
import { tuiBuilder, tuiColorText, type StyleDefinition } from '../core/tui-profile';
import { fail, type InputFile, type TuiOptions, type Value } from '../core/types';
export const FZF_STYLES: Record<string, StyleDefinition> = {};
for (const name of ['fg', 'list-fg', 'preview-fg', 'query', 'header', 'footer'])
  FZF_STYLES[name] = { fg: 'primary.foreground' };
for (const name of ['bg', 'list-bg', 'preview-bg', 'input-bg', 'header-bg', 'footer-bg'])
  FZF_STYLES[name] = { bg: 'primary.background' };
for (const name of ['current-fg', 'selected-fg']) FZF_STYLES[name] = { fg: 'selection.text' };
for (const name of ['current-bg', 'selected-bg', 'gutter', 'alt-bg', 'alt-gutter'])
  FZF_STYLES[name] = { bg: 'selection.background' };
for (const name of [
  'hl',
  'prompt',
  'pointer',
  'marker',
  'spinner',
  'label',
  'list-label',
  'preview-label',
  'input-label',
  'header-label',
  'footer-label',
])
  FZF_STYLES[name] = { fg: 'normal.blue' };
for (const name of ['current-hl', 'selected-hl'])
  FZF_STYLES[name] = { fg: 'selection.text', attrs: ['bold'] };
for (const name of [
  'info',
  'border',
  'list-border',
  'preview-border',
  'input-border',
  'header-border',
  'footer-border',
  'separator',
  'scrollbar',
  'preview-scrollbar',
  'gap-line',
  'ghost',
  'disabled',
  'nomatch',
  'nth',
])
  FZF_STYLES[name] = { fg: 'primary.dim_foreground' };
const aliases: Record<string, string> = {
  'fg+': 'current-fg',
  'bg+': 'current-bg',
  'hl+': 'current-hl',
  input: 'query',
  'input-fg': 'query',
  'header-fg': 'header',
  'footer-fg': 'footer',
};
const attrs = new Set([
  'regular',
  'bold',
  'strong',
  'dim',
  'strip',
  'italic',
  'underline',
  'underline-double',
  'underline-curly',
  'underline-dotted',
  'underline-dashed',
  'blink',
  'reverse',
  'strikethrough',
]);
export function parseFzf(file: InputFile) {
  const builder = tuiBuilder('fzf', file);
  let words = configWords(decode(file));
  const assignment = words.find((w) => w.startsWith('FZF_DEFAULT_OPTS='));
  if (assignment) words = configWords(assignment.slice('FZF_DEFAULT_OPTS='.length));
  const expressions: string[] = [];
  for (let i = 0; i < words.length; i++) {
    if (words[i] === '--color') expressions.push(words[++i] ?? '');
    else if (words[i].startsWith('--color=')) expressions.push(words[i].slice(8));
  }
  if (!expressions.length && !words.some((w) => w.startsWith('--')))
    expressions.push(words.join(','));
  for (const expression of expressions)
    for (const item of expression.split(/[\s,]+/).filter(Boolean)) {
      if (['dark', 'light', 'base16', '16'].includes(item)) {
        builder.options.base = item === '16' ? 'base16' : item;
        for (const key of Object.keys(builder.colors)) delete builder.colors[key];
        builder.options.styles = {};
        continue;
      }
      if (['bw', 'no'].includes(item))
        fail(
          'FZF_MONOCHROME',
          'This fzf preset disables colors. Open a theme with color overrides.',
        );
      const [raw, ...parts] = item.toLowerCase().split(':'),
        name = aliases[raw] ?? raw;
      if (!FZF_STYLES[name] || !parts.length)
        fail('FZF_COLOR', `Unknown fzf color setting “${raw}”.`);
      const channel = FZF_STYLES[name].bg ? 'bg' : 'fg',
        prior = builder.options.styles[name];
      let color = prior?.[channel] ? tuiColorText(builder.colors[prior[channel]!]) : undefined,
        attributes = [...(prior?.attrs ?? [])];
      for (const part of parts)
        if (attrs.has(part)) {
          if (part === 'regular') attributes = ['regular'];
          else attributes.push(part);
        } else if (part) {
          if (name === 'nth') fail('FZF_NTH', 'fzf nth accepts attributes, not a color.');
          color = part;
        }
      builder.add([name], color === undefined ? {} : { [channel]: color }, [
        ...new Set(attributes),
      ]);
    }
  return builder.finish();
}
export function serializeFzf(_name: string, colors: Record<string, Value>, options: TuiOptions) {
  const entries = Object.entries(options.styles).map(([id, s]) =>
    [
      id,
      ...(s.fg ? [tuiColorText(colors[s.fg])] : s.bg ? [tuiColorText(colors[s.bg])] : []),
      ...s.attrs,
    ].join(':'),
  );
  return `--color='${[...(options.base ? [options.base] : []), ...entries].join(',')}'\n`;
}
