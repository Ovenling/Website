import { decode } from '../core/input';
import { configWords } from '../core/config-words';
import { tuiBuilder, tuiColorText, type StyleDefinition } from '../core/tui-profile';
import { fail, type InputFile, type TuiOptions, type Value } from '../core/types';
export const TMUX_STYLES: Record<string, StyleDefinition> = {
  'status-style': { fg: 'footer_bar.foreground', bg: 'footer_bar.background' },
  'status-left-style': { fg: 'footer_bar.foreground', bg: 'footer_bar.background' },
  'status-right-style': { fg: 'footer_bar.foreground', bg: 'footer_bar.background' },
  'window-status-style': { fg: 'primary.dim_foreground', bg: 'footer_bar.background' },
  'window-status-current-style': {
    fg: 'selection.text',
    bg: 'selection.background',
    attrs: ['bold'],
  },
  'window-status-activity-style': { fg: 'normal.yellow', bg: 'footer_bar.background' },
  'window-status-bell-style': { fg: 'normal.red', bg: 'footer_bar.background' },
  'window-status-last-style': { fg: 'normal.cyan', bg: 'footer_bar.background' },
  'pane-border-style': { fg: 'primary.dim_foreground' },
  'pane-active-border-style': { fg: 'normal.blue' },
  'pane-border-status-style': { fg: 'primary.foreground', bg: 'primary.background' },
  'message-style': { fg: 'primary.foreground', bg: 'primary.background' },
  'message-command-style': { fg: 'normal.yellow', bg: 'primary.background' },
  'mode-style': { fg: 'selection.text', bg: 'selection.background' },
  'copy-mode-match-style': { fg: 'selection.text', bg: 'normal.yellow' },
  'copy-mode-current-match-style': { fg: 'selection.text', bg: 'normal.blue' },
  'window-style': { fg: 'primary.foreground', bg: 'primary.background' },
  'window-active-style': { fg: 'primary.foreground', bg: 'primary.background' },
  'clock-mode-colour': { fg: 'normal.blue' },
  'display-panes-colour': { fg: 'primary.dim_foreground' },
  'display-panes-active-colour': { fg: 'normal.blue' },
};
const styleAttrs =
  /^(?:no)?(?:none|default|acs|bright|bold|dim|underscore|blink|reverse|hidden|italics|overline|strikethrough|double-underscore|curly-underscore|dotted-underscore|dashed-underscore)$/;
export function parseTmux(file: InputFile) {
  const b = tuiBuilder('tmux', file);
  for (const line of decode(file)
    .replace(/\\\r?\n/g, ' ')
    .split('\n')) {
    const words = configWords(line);
    if (!['set', 'set-option', 'setw', 'set-window-option'].includes(words[0])) continue;
    const i = words.findIndex((w) => Object.hasOwn(TMUX_STYLES, w));
    if (i < 0) continue;
    const id = words[i],
      input = words.slice(i + 1).join(' ');
    if (!input || /#\{|\$|`/.test(input))
      fail(
        'TMUX_DYNAMIC',
        'Use literal colors such as #336699 in your tmux theme. Yellow π can’t evaluate dynamic format expressions.',
      );
    if (id.endsWith('-colour')) {
      b.add([id], { fg: input });
      continue;
    }
    const values: Partial<Record<'fg' | 'bg' | 'us', string>> = {},
      attrs: string[] = [];
    for (const part of input.split(/[ ,]+/).filter(Boolean)) {
      const match = /^(fg|bg|us)=(.+)$/.exec(part);
      if (match) values[match[1] as 'fg' | 'bg' | 'us'] = match[2];
      else if (part === 'default') {
        values.fg = 'default';
        values.bg = 'default';
        attrs.length = 0;
      } else if (styleAttrs.test(part)) attrs.push(part);
      else fail('TMUX_STYLE', `Unsupported tmux style term “${part}”.`);
    }
    if (words.slice(1, i).some((w) => w.startsWith('-') && w.includes('a'))) {
      const prior = b.options.styles[id];
      if (prior) {
        for (const c of ['fg', 'bg', 'us'] as const)
          if (!values[c] && prior[c]) values[c] = tuiColorText(b.colors[prior[c]!]);
        attrs.unshift(...prior.attrs);
      }
    }
    b.add([id], values, attrs);
  }
  return b.finish();
}
export function serializeTmux(_name: string, colors: Record<string, Value>, options: TuiOptions) {
  return (
    Object.entries(options.styles)
      .map(
        ([id, s]) =>
          `set-option -g ${id} '${id.endsWith('-colour') ? tuiColorText(colors[s.fg!]) : [...(['fg', 'bg', 'us'] as const).flatMap((c) => (s[c] ? [`${c}=${tuiColorText(colors[s[c]!])}`] : [])), ...s.attrs].join(',')}'`,
      )
      .join('\n') + '\n'
  );
}
