import { describe, expect, it } from 'vitest';
import { rgba, toHex, validColor } from '../../src/core/color';
import { fromHsv, toHsv } from '../../src/components/picker-color';

describe('color picker coordinates', () => {
  it.each([
    [0, '#FF0000'],
    [60, '#FFFF00'],
    [120, '#00FF00'],
    [180, '#00FFFF'],
    [240, '#0000FF'],
    [300, '#FF00FF'],
    [360, '#FF0000'],
  ])('places hue %s at %s', (h, hex) => {
    expect(toHex(fromHsv({ h: Number(h), s: 1, v: 1 }))).toBe(hex);
  });
  it('preserves displayed RGB colors through picker initialization', () => {
    for (const r of [0, 0.03, 0.5, 0.72, 1])
      for (const g of [0, 0.18, 0.5, 0.97, 1])
        for (const b of [0, 0.42, 0.5, 0.6, 1]) {
          const color = rgba(r, g, b);
          expect(toHex(fromHsv(toHsv(color)))).toBe(toHex(color));
        }
  });
  it('keeps the chosen hue at gray and black so saturation can be restored', () => {
    expect(toHsv(rgba(0.4, 0.4, 0.4), 210)).toEqual({ h: 210, s: 0, v: 0.4 });
    expect(toHsv(rgba(0, 0, 0), 210)).toEqual({ h: 210, s: 0, v: 0 });
  });
  it('keeps out-of-bounds drags within RGB bounds', () => {
    expect(validColor(fromHsv({ h: -5, s: 3, v: -0.2 }))).toBe(true);
    expect(toHex(fromHsv({ h: 720, s: -3, v: 2 }))).toBe('#FFFFFF');
  });
  it('preserves opacity when changing hue, saturation or brightness', () => {
    for (const alpha of [0, 0.2, 128 / 255, 0.8, 1]) {
      const color = rgba(0.2, 0.4, 0.6, alpha);
      const hsv = toHsv(color);
      expect(toHex(fromHsv(hsv, alpha))).toBe(toHex(color));
      expect(fromHsv({ ...hsv, h: 160 }, alpha).a).toBe(alpha);
      expect(fromHsv({ ...hsv, s: 0.75 }, alpha).a).toBe(alpha);
      expect(fromHsv({ ...hsv, v: 0.25 }, alpha).a).toBe(alpha);
    }
  });
  it('changes opacity without changing RGB and clamps its endpoints', () => {
    const hsv = { h: 210, s: 0.6, v: 0.8 };
    const { a: _, ...opaque } = fromHsv(hsv);
    for (const alpha of [0, 0.5, 1]) {
      const { a, ...rgb } = fromHsv(hsv, alpha);
      expect(rgb).toEqual(opaque);
      expect(a).toBe(alpha);
    }
    expect(fromHsv(hsv, -1).a).toBe(0);
    expect(fromHsv(hsv, 2).a).toBe(1);
  });
});
