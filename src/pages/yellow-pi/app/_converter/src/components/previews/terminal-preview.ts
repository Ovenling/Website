import { toCss } from '../../core/color';
import { terminalPalette } from '../../core/terminal-profile';
import type { NativePreviewProps } from './types';

export function terminalView({ result, colors, original = false }: NativePreviewProps) {
  const palette = terminalPalette(result.fields, colors, original);
  const c = (key: string) => toCss(palette[key]);
  // These samples use default foreground/background cells. Resolve their references
  // with the proposed palette, including Kitty's conditional reverse selection.
  return { palette, c, cell: c };
}
