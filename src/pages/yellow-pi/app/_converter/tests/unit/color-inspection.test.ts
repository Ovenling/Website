import { describe, expect, it } from 'vitest';
import { previewColorTarget } from '../../src/components/previews/color-inspection';

describe('preview color inspection', () => {
  it('returns text and its own background together', () => {
    const layers = [
      { color: 'selection.foreground', background: 'selection.background' },
      { background: 'window.background' },
    ];
    expect(previewColorTarget(layers)).toEqual({
      foreground: 'selection.foreground',
      background: 'selection.background',
    });
  });

  it('uses a nested accessory color and the containing row background', () => {
    const layers = [
      {}, // An icon or unstyled span can be the event target.
      { color: 'selection.secondary_foreground' },
      { color: 'selection.foreground', background: 'selection.background' },
      { background: 'window.background' },
    ];
    expect(previewColorTarget(layers)).toEqual({
      foreground: 'selection.secondary_foreground',
      background: 'selection.background',
    });
  });

  it('finds an inherited window backdrop behind ordinary text', () => {
    expect(previewColorTarget([{ color: 'link' }, {}, { background: 'window' }])).toEqual({
      foreground: 'link',
      background: 'window',
    });
  });

  it('keeps a single-color control editable when no second color exists', () => {
    expect(previewColorTarget([{ color: 'border' }])).toEqual({ foreground: 'border' });
    expect(previewColorTarget([{ color: 'swatch', background: 'swatch' }])).toEqual({
      foreground: 'swatch',
    });
  });

  it('does not select an unrelated desktop through a fixed application backdrop', () => {
    expect(
      previewColorTarget([{ color: 'label' }, { background: '' }, { background: 'desktop' }]),
    ).toEqual({ foreground: 'label' });
  });

  it('leaves unmarked space and controls to their existing behavior', () => {
    expect(previewColorTarget([{}, { background: 'window' }])).toBeUndefined();
  });
});
