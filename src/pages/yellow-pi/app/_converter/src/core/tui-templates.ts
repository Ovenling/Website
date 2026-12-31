import { FZF_STYLES, serializeFzf } from '../adapters/fzf';
import { FASTFETCH_STYLES, serializeFastfetch } from '../adapters/fastfetch';
import { LAZYGIT_STYLES, serializeLazygit } from '../adapters/lazygit';
import { TMUX_STYLES, serializeTmux } from '../adapters/tmux';
import { YAZI_STYLES, serializeYazi } from '../adapters/yazi';
import { tuiTemplate, type TuiFormat } from './tui-profile';
import type { NativeTheme, Value } from './types';
export const serializeTui = {
  fzf: serializeFzf,
  fastfetch: serializeFastfetch,
  lazygit: serializeLazygit,
  tmux: serializeTmux,
  yazi: serializeYazi,
};
export function makeTui(format: TuiFormat, source: NativeTheme, terminal: Record<string, Value>) {
  if (source.format === format) return source;
  const definitions = {
    fzf: FZF_STYLES,
    fastfetch: FASTFETCH_STYLES,
    lazygit: LAZYGIT_STYLES,
    tmux: TMUX_STYLES,
    yazi: YAZI_STYLES,
  };
  const doc = format === 'yazi' ? { filetype: { rules: [{ url: '*/' }, { url: '*' }] } } : {};
  // nth is attributes-only in fzf.
  const defs = { ...definitions[format] };
  if (format === 'fzf') delete defs.nth;
  return tuiTemplate(format, source, terminal, defs, doc);
}
