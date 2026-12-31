import { describe, expect, it } from 'vitest';
import { emptyOverrides } from '../../src/core/types';
import {
  adjustmentShortcut,
  emptyHistory,
  recordAdjustment,
  travelHistory,
  type AdjustmentState,
} from '../../src/session/adjustment-history';

function state(vicinae: Record<string, string> = {}): AdjustmentState {
  return {
    overrides: { ...emptyOverrides(), vicinae },
    selection: 'row',
    target: 'vicinae',
  };
}

describe('adjustment history', () => {
  it('undoes a continuous color edit in one step and redoes its final value', () => {
    const group = Symbol('picker');
    const before = state({ 'core.accent': '#112233' });
    let history = emptyHistory();
    let previous = before;
    for (let i = 0; i < 150; i++) {
      const next = state({ 'core.accent': `#${i.toString(16).padStart(6, '0')}` });
      history = recordAdjustment(history, previous, next, group);
      previous = next;
    }
    expect(history.past).toHaveLength(1);
    const undo = travelHistory(history, 'undo')!;
    expect(undo.state).toEqual(before);
    expect(travelHistory(undo.history, 'redo')!.state).toEqual(previous);
  });

  it('keeps separate editing gestures and restores separate from live edits', () => {
    const firstGroup = Symbol('typing');
    const before = state(),
      first = state({ 'core.accent': '#123456' });
    const second = state({ 'core.accent': '#ABCDEF' });
    const firstHistory = recordAdjustment(emptyHistory(), before, first, firstGroup);
    for (const group of [Symbol('new gesture'), undefined]) {
      const history = recordAdjustment(firstHistory, first, second, group);
      expect(history.past).toHaveLength(2);
      expect(travelHistory(history, 'undo')!.state).toEqual(first);
    }
  });

  it('does not merge a new edit into a redone gesture, even with a reused token', () => {
    const group = Symbol('picker');
    const before = state(),
      first = state({ 'core.accent': '#123456' });
    const undo = travelHistory(recordAdjustment(emptyHistory(), before, first, group), 'undo')!;
    const redo = travelHistory(undo.history, 'redo')!;
    const second = state({ 'core.accent': '#ABCDEF' });
    const history = recordAdjustment(redo.history, redo.state, second, group);
    expect(history.past).toHaveLength(2);
    expect(travelHistory(history, 'undo')!.state).toEqual(first);
  });

  it('drops a gesture that returns to its starting state without absorbing the previous edit', () => {
    const initial = state(),
      before = state({ 'core.accent': '#112233' });
    const changed = state({ 'core.accent': '#445566' });
    const initialHistory = recordAdjustment(emptyHistory(), initial, before);
    const group = Symbol('typing');
    const reverted = recordAdjustment(
      recordAdjustment(initialHistory, before, changed, group),
      changed,
      before,
      group,
    );
    expect(reverted.past).toEqual(initialHistory.past);
    const next = recordAdjustment(reverted, before, changed, group);
    expect(next.past).toHaveLength(2);
    expect(travelHistory(next, 'undo')!.state).toEqual(before);
  });

  it('keeps Alacritty adjustments isolated through undo, redo and later edits', () => {
    const before = { ...state({ 'core.accent': '#123456' }), target: 'alacritty' as const };
    const after = {
      ...before,
      overrides: { ...before.overrides, alacritty: { 'primary.foreground': '#ABCDEF' } },
    };
    const undo = travelHistory(recordAdjustment(emptyHistory(), before, after), 'undo')!;
    expect(undo.state).toEqual(before);
    after.overrides.alacritty['primary.foreground'] = '#FFFFFF';
    const redo = travelHistory(undo.history, 'redo')!;
    expect(redo.state.target).toBe('alacritty');
    expect(redo.state.overrides.alacritty).toEqual({ 'primary.foreground': '#ABCDEF' });
    expect(redo.state.overrides.vicinae).toEqual({ 'core.accent': '#123456' });
  });
  it('preserves empty btop stops and other destinations through undo/redo', () => {
    const before = { ...state({ 'core.accent': '#123456' }), target: 'btop' as const };
    const after = { ...before, overrides: { ...before.overrides, btop: { cpu_mid: '' } } };
    const undo = travelHistory(recordAdjustment(emptyHistory(), before, after), 'undo')!;
    expect(undo.state).toEqual(before);
    after.overrides.btop.cpu_mid = '#FFFFFF';
    expect(travelHistory(undo.history, 'redo')!.state.overrides).toEqual({
      ...emptyOverrides(),
      kde: {},
      vicinae: { 'core.accent': '#123456' },
      btop: { cpu_mid: '' },
      alacritty: {},
    });
  });
  it('undoes and redoes a multi-color repair as one adjustment', () => {
    const before = state({ 'core.accent': '#315BEF' });
    const after = state({
      ...before.overrides.vicinae,
      'text.muted': '#000000',
      'list.item.selection.background': '#4269F0',
    });
    const recorded = recordAdjustment(emptyHistory(), before, after);
    const undo = travelHistory(recorded, 'undo')!;
    expect(undo.state).toEqual(before);
    expect(travelHistory(undo.history, 'undo')).toBeNull();
    const redo = travelHistory(undo.history, 'redo')!;
    expect(redo.state).toEqual(after);
    expect(travelHistory(redo.history, 'redo')).toBeNull();
  });

  it('restores the edited destination and preserves the other destination colors', () => {
    const initial = state();
    const first = state({ 'core.accent': '#112233' });
    const before = { ...first, target: 'kde' as const };
    const after = {
      ...before,
      overrides: { ...before.overrides, kde: { 'Colors:View.ForegroundNormal': '#223344' } },
    };
    const recorded = recordAdjustment(
      recordAdjustment(emptyHistory(), initial, first),
      before,
      after,
    );
    const undoKde = travelHistory(recorded, 'undo')!;
    expect(undoKde.state).toEqual(before);
    const undoVicinae = travelHistory(undoKde.history, 'undo')!;
    expect(undoVicinae.state).toEqual(initial);
    const redoVicinae = travelHistory(undoVicinae.history, 'redo')!;
    expect(redoVicinae.state).toEqual(first);
    expect(travelHistory(redoVicinae.history, 'redo')!.state).toEqual(after);
  });

  it('restores selection policy and colors when reset is undone, and redoes reset', () => {
    const before = { ...state({ 'core.accent': '#112233' }), selection: 'text' as const };
    const cleared = state();
    const recorded = recordAdjustment(emptyHistory(), before, cleared);
    const undo = travelHistory(recorded, 'undo')!;
    expect(undo.state).toEqual(before);
    expect(travelHistory(undo.history, 'redo')!.state).toEqual(cleared);
  });

  it('clears redo after a new adjustment, but keeps it for a no-op', () => {
    const before = state(),
      after = state({ 'core.accent': '#112233' });
    const undo = travelHistory(recordAdjustment(emptyHistory(), before, after), 'undo')!;
    expect(recordAdjustment(undo.history, before, state())).toBe(undo.history);
    const branched = recordAdjustment(undo.history, before, state({ 'core.accent': '#445566' }));
    expect(travelHistory(branched, 'redo')).toBeNull();
    expect(travelHistory(branched, 'undo')!.state).toEqual(before);
  });

  it('isolates recorded snapshots from later source and restored-state mutations', () => {
    const before = state({ 'core.accent': '#112233' }),
      after = state({ 'core.accent': '#445566' });
    const recorded = recordAdjustment(emptyHistory(), before, after);
    before.overrides.vicinae['core.accent'] = '#778899';
    after.overrides.vicinae['core.accent'] = '#000000';
    const undo = travelHistory(recorded, 'undo')!;
    expect(undo.state.overrides.vicinae['core.accent']).toBe('#112233');
    undo.state.overrides.vicinae['core.accent'] = '#FFFFFF';
    const redo = travelHistory(undo.history, 'redo')!;
    expect(redo.state.overrides.vicinae['core.accent']).toBe('#445566');
    expect(travelHistory(redo.history, 'undo')!.state.overrides.vicinae['core.accent']).toBe(
      '#112233',
    );
  });

  it('keeps the most recent 100 adjustments and starts a new session with no history', () => {
    let history = emptyHistory();
    for (let index = 0; index < 105; index++) {
      history = recordAdjustment(
        history,
        state({ value: `${index}` }),
        state({ value: `${index + 1}` }),
      );
    }
    let firstRetained;
    for (let index = 0; index < 100; index++) {
      const undo = travelHistory(history, 'undo')!;
      firstRetained = undo.state;
      history = undo.history;
    }
    expect(firstRetained).toEqual(state({ value: '5' }));
    expect(travelHistory(history, 'undo')).toBeNull();
    expect(travelHistory(emptyHistory(), 'redo')).toBeNull();
  });
});

describe('adjustment shortcuts', () => {
  const key = {
    key: 'z',
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    altKey: false,
    defaultPrevented: false,
    isComposing: false,
  };

  it('supports Windows/Linux and macOS undo and redo combinations', () => {
    for (const modifier of [{ ctrlKey: true }, { metaKey: true }]) {
      expect(adjustmentShortcut({ ...key, ...modifier })).toBe('undo');
      expect(adjustmentShortcut({ ...key, ...modifier, shiftKey: true, key: 'Z' })).toBe('redo');
    }
    expect(adjustmentShortcut({ ...key, ctrlKey: true, key: 'y' })).toBe('redo');
  });

  it('ignores plain typing, unrelated modifiers, consumed keys and composition', () => {
    for (const event of [
      key,
      { ...key, metaKey: true, key: 'y' },
      { ...key, ctrlKey: true, key: 'x' },
      { ...key, ctrlKey: true, altKey: true },
      { ...key, ctrlKey: true, defaultPrevented: true },
      { ...key, ctrlKey: true, isComposing: true },
    ]) {
      expect(adjustmentShortcut(event)).toBeNull();
    }
  });
});
