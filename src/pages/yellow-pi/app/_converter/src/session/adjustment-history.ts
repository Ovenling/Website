import { FORMATS, type Format, type Overrides, type Variant } from '../core/types';

export interface AdjustmentState {
  overrides: Overrides;
  selection: 'row' | 'text';
  target: Format;
  sourceVariant?: Variant;
  sourceTheme?: string;
}
interface Change {
  before: AdjustmentState;
  after: AdjustmentState;
}
export interface AdjustmentHistory {
  past: Change[];
  future: Change[];
  group?: symbol;
}
const limit = 100;

export function emptyHistory(): AdjustmentHistory {
  return { past: [], future: [] };
}

function snapshot(state: AdjustmentState): AdjustmentState {
  return {
    ...state,
    overrides: Object.fromEntries(
      FORMATS.map((format) => [format, { ...state.overrides[format] }]),
    ) as Overrides,
  };
}

function sameState(before: AdjustmentState, after: AdjustmentState): boolean {
  return (
    before.selection === after.selection &&
    before.target === after.target &&
    before.sourceVariant === after.sourceVariant &&
    before.sourceTheme === after.sourceTheme &&
    FORMATS.every((format) => {
      const previous = before.overrides[format],
        next = after.overrides[format];
      return (
        Object.keys(previous).length === Object.keys(next).length &&
        Object.entries(previous).every(([key, value]) => next[key] === value)
      );
    })
  );
}

export function recordAdjustment(
  history: AdjustmentHistory,
  before: AdjustmentState,
  after: AdjustmentState,
  group?: symbol,
): AdjustmentHistory {
  if (sameState(before, after)) return history;
  const previous = history.past.at(-1);
  if (group && history.group === group && previous && sameState(previous.after, before)) {
    // One typing/picker gesture is one change, including a return to its starting value.
    if (sameState(previous.before, after)) return { past: history.past.slice(0, -1), future: [] };
    return {
      past: [...history.past.slice(0, -1), { before: previous.before, after: snapshot(after) }],
      future: [],
      group,
    };
  }
  return {
    past: [
      ...history.past.slice(-(limit - 1)),
      { before: snapshot(before), after: snapshot(after) },
    ],
    future: [],
    group,
  };
}

export function travelHistory(history: AdjustmentHistory, direction: 'undo' | 'redo') {
  const undo = direction === 'undo';
  const entries = undo ? history.past : history.future;
  const change = entries.at(-1);
  if (!change) return null;
  return {
    state: snapshot(undo ? change.before : change.after),
    history: undo
      ? { past: entries.slice(0, -1), future: [...history.future, change] }
      : { past: [...history.past, change], future: entries.slice(0, -1) },
  };
}

export function adjustmentShortcut(
  event: Pick<
    KeyboardEvent,
    'key' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey' | 'defaultPrevented' | 'isComposing'
  >,
): 'undo' | 'redo' | null {
  if (
    event.defaultPrevented ||
    event.isComposing ||
    event.altKey ||
    !(event.ctrlKey || event.metaKey)
  )
    return null;
  const key = event.key.toLowerCase();
  if (key === 'z') return event.shiftKey ? 'redo' : 'undo';
  if (key === 'y' && event.ctrlKey && !event.metaKey && !event.shiftKey) return 'redo';
  return null;
}
