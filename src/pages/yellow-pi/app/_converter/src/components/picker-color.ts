import { quantize, rgba } from '../core/color';
import type { Color } from '../core/types';

export interface Hsv {
  h: number;
  s: number;
  v: number;
}
export const clampUnit = (value: number) => Math.max(0, Math.min(1, value));

export function toHsv(color: Color, previousHue = 0): Hsv {
  // Start with the RGB components displayed by the preview and hex field.
  color = quantize(color);
  const max = Math.max(color.r, color.g, color.b);
  const min = Math.min(color.r, color.g, color.b);
  const delta = max - min;
  const sector =
    delta === 0
      ? previousHue / 60
      : max === color.r
        ? (color.g - color.b) / delta
        : max === color.g
          ? (color.b - color.r) / delta + 2
          : (color.r - color.g) / delta + 4;
  return { h: (sector * 60 + 360) % 360, s: max === 0 ? 0 : delta / max, v: max };
}

export function fromHsv({ h, s, v }: Hsv, alpha = 1): Color {
  const hue = (((h % 360) + 360) % 360) / 60;
  const chroma = clampUnit(v) * clampUnit(s);
  const x = chroma * (1 - Math.abs((hue % 2) - 1));
  const m = clampUnit(v) - chroma;
  const [r, g, b] =
    hue < 1
      ? [chroma, x, 0]
      : hue < 2
        ? [x, chroma, 0]
        : hue < 3
          ? [0, chroma, x]
          : hue < 4
            ? [0, x, chroma]
            : hue < 5
              ? [x, 0, chroma]
              : [chroma, 0, x];
  return rgba(r + m, g + m, b + m, clampUnit(alpha));
}
