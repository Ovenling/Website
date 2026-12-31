import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { toHex, quantize } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { suggestRepair, type ColorRepair } from '../../src/core/repair';
import type { Job } from '../../src/core/types';

const file = {
  id: 'shared',
  name: 'shared-muted.colors',
  bytes: new Uint8Array(readFileSync(new URL('../fixtures/shared-muted.colors', import.meta.url))),
};
const job = (): Job => ({
  files: [file],
  rootId: file.id,
  options: {
    source: 'auto',
    target: 'vicinae',
    selection: 'row',
    replaceParent: false,
    overrides: {},
  },
});
function accept(j: Job, repair: ColorRepair) {
  for (const change of repair.changes) j.options.overrides[change.key] = toHex(change.after);
  return convert(j);
}

describe('default readability repairs', () => {
  it.each([
    ['vicinae', 'core.foreground', 'core.background'],
    ['kde', 'Window.ForegroundNormal', 'Window.BackgroundNormal'],
    ['btop', 'main_fg', 'main_bg'],
  ] as const)(
    'uses a 3.5:1 text target for %s without rounding a failing ratio up',
    (target, foreground, background) => {
      const j = job();
      j.options.target = target;
      j.options.overrides = { [foreground]: '#636363', [background]: '#000000' };
      const failing = convert(j).checks.find((check) => check.foreground === foreground)!;
      expect(failing.ratio).toBeGreaterThan(3.49);
      expect(failing.ratio).toBeLessThan(3.5);
      expect(failing.passes).toBe(false);
      j.options.overrides[foreground] = '#646464';
      const passing = convert(j).checks.find((check) => check.foreground === foreground)!;
      expect(passing.ratio).toBeGreaterThan(3.5);
      expect(passing.ratio).toBeLessThan(4.5);
      expect(passing.passes).toBe(true);
    },
  );

  it('preserves muted gray that already meets the relaxed target', () => {
    const j = job();
    j.options.overrides['main_window.footer.background'] = '#FFFFFF';
    const result = convert(j);
    const muted = result.checks.find((check) => check.label === 'Muted text')!;
    expect(muted.ratio).toBeGreaterThan(3.5);
    expect(muted.ratio).toBeLessThan(4.5);
    expect(muted.passes).toBe(true);
    expect(suggestRepair(result, muted.id)).toBeNull();
    expect(toHex(result.fields.find((field) => field.key === 'text.muted')!.color)).toBe('#787878');
  });

  it('keeps muted text gray and leaves the selection palette unchanged', () => {
    const j = job();
    j.options.overrides['main_window.footer.background'] = '#FFFFFF';
    j.options.overrides['text.muted'] = '#909090';
    const before = convert(j);
    const muted = before.checks.find((check) => check.label === 'Muted text')!;
    const repair = suggestRepair(before, muted.id)!;
    expect(repair.changes.map((change) => [change.key, toHex(change.after)])).toEqual([
      ['text.muted', '#888888'],
    ]);
    const after = accept(j, repair);
    expect(after.checks.find((check) => check.id === muted.id)?.passes).toBe(true);
    expect(
      after.fields.find((field) => field.key === 'list.item.selection.background')!.color,
    ).toEqual(before.fields.find((field) => field.key === 'list.item.selection.background')!.color);
  });

  it('repairs selected secondary text to the white row foreground independently of muted text', () => {
    const j = job();
    const before = convert(j);
    expect(
      before.checks
        .filter((check) => check.foreground === 'text.muted')
        .map((check) => check.background),
    ).toEqual(['core.background', 'main_window.footer.background']);
    const selected = before.checks.find((check) => check.label === 'Selected row secondary text')!;
    const repair = suggestRepair(before, selected.id)!;
    expect(repair.changes.map((change) => [change.key, toHex(change.after)])).toEqual([
      ['list.item.selection.secondary_foreground', '#FFFFFF'],
    ]);
    expect(accept(j, repair).fields.find((field) => field.key === 'text.muted')!.color).toEqual(
      before.fields.find((field) => field.key === 'text.muted')!.color,
    );
  });

  it('lightens muted text only as far as needed on a dark surface', () => {
    const j = job();
    j.options.overrides = {
      'core.background': '#000000',
      'main_window.footer.background': '#000000',
      'text.muted': '#606060',
    };
    const before = convert(j);
    const muted = before.checks.find((check) => check.label === 'Muted text')!;
    const repair = suggestRepair(before, muted.id)!;
    expect(repair.changes.map((change) => [change.key, toHex(change.after)])).toEqual([
      ['text.muted', '#646464'],
    ]);
  });

  it('preserves secondary-text opacity when a shade at the same alpha can pass', () => {
    const j = job();
    j.options.overrides = {
      'main_window.footer.background': '#FFFFFF',
      'text.muted': '#C0787878',
    };
    const before = convert(j);
    const muted = before.checks.find((check) => check.label === 'Muted text')!;
    const repair = suggestRepair(before, muted.id)!;
    expect(repair.changes).toHaveLength(1);
    expect(repair.changes[0].after.a).toBe(192 / 255);
    expect(repair.checks.find((check) => check.id === muted.id)?.passes).toBe(true);
  });

  it.each([
    [
      'Hovered row secondary text',
      'list.item.hover.secondary_foreground',
      'list.item.hover.background',
    ],
    ['Footer text', 'text.muted', 'main_window.footer.background'],
    ['Search text', 'core.foreground', 'core.background'],
    ['Footer action text', 'core.foreground', 'main_window.footer.background'],
    ['Hovered footer action text', 'core.foreground', 'list.item.hover.background'],
    [
      'Hovered footer secondary text',
      'list.item.hover.secondary_foreground',
      'list.item.hover.background',
    ],
  ])('checks and repairs the visible preview pair: %s', (label, foreground, background) => {
    const j = job();
    j.options.overrides[foreground] = '#777777';
    j.options.overrides[background] = '#777777';
    const before = convert(j);
    const check = before.checks.find((check) => check.label === label)!;
    expect(check).toMatchObject({ foreground, background, ratio: 1, passes: false });
    const repair = suggestRepair(before, check.id);
    expect(repair).not.toBeNull();
    expect(accept(j, repair!).checks.find((check) => check.label === label)?.passes).toBe(true);
  });

  it('checks translucent form buttons against the main surface', () => {
    const j = job();
    j.options.overrides = {
      'core.background': '#000000',
      'button.primary.hover.background': '#00FFFFFF',
      'button.primary.hover.foreground': '#000000',
    };
    const before = convert(j);
    const check = before.checks.find((check) => check.label === 'Hovered button text')!;
    expect(check.ratio).toBe(1);
    expect(toHex(check.backing)).toBe('#000000');
    const repair = suggestRepair(before, check.id)!;
    expect(repair.changes.map((change) => [change.key, toHex(change.after)])).toEqual([
      ['button.primary.hover.foreground', '#FFFFFF'],
    ]);
    expect(accept(j, repair).checks.find((next) => next.id === check.id)?.passes).toBe(true);
  });
  it('composites hovered footer actions over the footer instead of the main surface', () => {
    const j = job();
    j.options.overrides = {
      'core.background': '#FFFFFF',
      'main_window.footer.background': '#000000',
      'list.item.hover.background': '#00FFFFFF',
      'core.foreground': '#000000',
      'list.item.hover.secondary_foreground': '#000000',
    };
    const checks = convert(j).checks;
    const footer = checks.find((check) => check.label === 'Hovered footer action text')!;
    const search = checks.find((check) => check.label === 'Search text')!;
    expect(footer.ratio).toBe(1);
    expect(toHex(footer.backing)).toBe('#000000');
    const secondary = checks.find((check) => check.label === 'Hovered footer secondary text')!;
    expect(secondary.ratio).toBe(1);
    expect(toHex(secondary.backing)).toBe('#000000');
    expect(search.ratio).toBe(21);
  });

  it('fixes both uses of shared muted text while preserving passing pairs', () => {
    const j = job();
    j.options.overrides['main_window.footer.background'] = '#555555';
    j.options.overrides['text.muted'] = '#909090';
    const before = convert(j);
    const originals = structuredClone(before);
    const checks = before.checks.filter((check) => check.foreground === 'text.muted');
    expect(checks.slice(0, 2).map((check) => check.passes)).toEqual([false, false]);
    const repair = suggestRepair(before, checks[0].id)!;
    expect(repair.changes.map((change) => change.key)).toEqual([
      'text.muted',
      'main_window.footer.background',
    ]);
    expect(suggestRepair(before, checks[1].id)).toEqual(repair);
    const after = accept(j, repair);
    expect(after.checks).toEqual(repair.checks);
    for (const check of after.checks) {
      if (
        check.foreground === 'text.muted' ||
        before.checks.find((c) => c.id === check.id)?.passes
      ) {
        expect(check.passes, check.label).toBe(true);
      }
    }
    expect(before).toEqual(originals);
    expect(after.fields.find((field) => field.key === 'core.accent')!.color).toEqual(
      before.fields.find((field) => field.key === 'core.accent')!.color,
    );
    expect(
      repair.changes.every(
        (change) => JSON.stringify(quantize(change.after)) === JSON.stringify(change.after),
      ),
    ).toBe(true);
  });

  it('accepts successive defaults to completion without reintroducing warnings', () => {
    const j = job();
    const sourceBytes = j.files[0].bytes.slice();
    let result = convert(j);
    for (let step = 0; step < result.checks.length; step++) {
      const failing = result.checks.filter((check) => check.passes === false);
      if (!failing.length) break;
      const repair = suggestRepair(result, failing[0].id);
      expect(repair, failing[0].label).not.toBeNull();
      const after = accept(j, repair!);
      expect(after.checks.filter((check) => check.passes === false).length).toBeLessThan(
        failing.length,
      );
      for (const check of result.checks.filter((check) => check.passes)) {
        expect(after.checks.find((next) => next.id === check.id)?.passes, check.label).toBe(true);
      }
      result = after;
    }
    expect(result.checks.every((check) => check.passes)).toBe(true);
    expect(j.files[0].bytes).toEqual(sourceBytes);
    expect(convert(j).text).toBe(result.text);
  });

  it('recovers from the old black/white repair loop after other defaults were accepted', () => {
    const j = job();
    j.options.overrides = {
      'text.muted': '#FFFFFF',
      'list.item.selection.secondary_foreground': '#FFFFFF',
      'text.placeholder': '#000000',
      'button.primary.hover.foreground': '#000000',
    };
    const before = convert(j);
    const check = before.checks.find((check) => check.label === 'Muted text')!;
    const after = accept(j, suggestRepair(before, check.id)!);
    expect(
      after.checks
        .filter((check) => check.foreground === 'text.muted')
        .every((check) => check.passes),
    ).toBe(true);
    expect(
      after.fields.find((field) => field.key === 'list.item.selection.secondary_foreground')!.color,
    ).toEqual(
      before.fields.find((field) => field.key === 'list.item.selection.secondary_foreground')!
        .color,
    );
  });

  it('keeps a simple repair limited to its text color', () => {
    const j = job();
    j.options.overrides['text.placeholder'] = '#909090';
    const before = convert(j);
    const check = before.checks.find((check) => check.label === 'Search placeholder')!;
    const repair = suggestRepair(before, check.id)!;
    expect(repair.changes.map((change) => change.key)).toEqual(['text.placeholder']);
    expect(toHex(repair.changes[0].after)).toBe('#888888');
  });

  it('offers no automatic change for an unknown backdrop or a passing check', () => {
    const j = job();
    j.options.overrides['core.background'] = '#00FFFFFF';
    const result = convert(j);
    for (const check of result.checks.filter((check) => check.passes !== false)) {
      expect(suggestRepair(result, check.id)).toBeNull();
    }
    expect(suggestRepair(result, 'missing')).toBeNull();
  });

  it('reports no safe default instead of proposing a repair that breaks another pair', () => {
    const j = job();
    j.options.overrides = {
      'core.background': '#999999',
      'main_window.footer.background': '#000000',
      'core.foreground': '#999999',
      'text.default': '#404040',
    };
    const result = convert(j);
    const check = result.checks.find((check) => check.label === 'Muted text')!;
    expect(check.passes).toBe(false);
    expect(result.checks.find((check) => check.label === 'Primary text')?.passes).toBe(true);
    expect(result.checks.find((check) => check.label === 'Footer action text')?.passes).toBe(true);
    expect(suggestRepair(result, check.id)).toBeNull();
  });
});
