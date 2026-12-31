import { contrast, luminance, rgba } from './color';
import {
  TEXT_CONTRAST_TARGET,
  type Color,
  type ContrastCheck,
  type NativeTheme,
  type Value,
} from './types';

export const FUZZEL_KEYS = [
  'background',
  'text',
  'message',
  'prompt',
  'placeholder',
  'input',
  'match',
  'selection',
  'selection-text',
  'selection-match',
  'counter',
  'border',
] as const;
export type FuzzelKey = (typeof FUZZEL_KEYS)[number];

// Fuzzel 1.15.0 defaults from fuzzel.ini(5).
export const FUZZEL_DEFAULTS: Record<FuzzelKey, string> = {
  background: 'fdf6e3ff',
  text: '657b83ff',
  message: '657b83ff',
  prompt: '586e75ff',
  placeholder: '93a1a1ff',
  input: '657b83ff',
  match: 'cb4b16ff',
  selection: 'eee8d5ff',
  'selection-text': '586e75ff',
  'selection-match': 'cb4b16ff',
  counter: '93a1a1ff',
  border: '002b36ff',
};

export const FUZZEL_FROM_TERMINAL: Record<FuzzelKey, string> = {
  background: 'primary.background',
  text: 'primary.foreground',
  message: 'primary.dim_foreground',
  prompt: 'normal.blue',
  placeholder: 'primary.dim_foreground',
  input: 'primary.foreground',
  match: 'normal.blue',
  selection: 'selection.background',
  'selection-text': 'selection.text',
  // A selected match inherits the selected foreground so the generated pair
  // cannot become unreadable merely because the accent equals the selection.
  'selection-match': 'selection.text',
  counter: 'primary.dim_foreground',
  border: 'primary.dim_foreground',
};

export function completeFuzzel(mapped: Record<string, Value>): Record<FuzzelKey, Value> {
  return Object.fromEntries(
    FUZZEL_KEYS.map((key) => [
      key,
      mapped[key] ?? {
        color: fuzzelColor(FUZZEL_DEFAULTS[key]),
        origin: 'inherited',
        sourcePaths: [],
        rule: `fuzzel.1.15.0.default.${key}`,
      },
    ]),
  ) as Record<FuzzelKey, Value>;
}

export function fuzzelTemplate(source: NativeTheme, terminal: Record<string, Value>): NativeTheme {
  const mapped: Record<string, Value> = {};
  for (const [key, role] of Object.entries(FUZZEL_FROM_TERMINAL)) {
    const value = terminal[role];
    if (value)
      mapped[key] = {
        ...value,
        cellReference: undefined,
        nativeLiteral: undefined,
        derived: undefined,
        gtkExpression: undefined,
        rule: `fuzzel.from.${role}`,
      };
  }
  return {
    format: 'fuzzel',
    name: source.name,
    description: '',
    variant: source.variant,
    colors: completeFuzzel(mapped),
    diagnostics: [],
    extras: [],
  };
}

export function fuzzelTerminal(source: NativeTheme): Record<string, Value> {
  const map: Record<string, FuzzelKey> = {
    'primary.background': 'background',
    'primary.foreground': 'text',
    'primary.dim_foreground': 'placeholder',
    'selection.background': 'selection',
    'selection.text': 'selection-text',
    'normal.blue': 'match',
  };
  return Object.fromEntries(
    Object.entries(map).map(([role, key]) => [role, { ...source.colors[key] }]),
  );
}

export function fuzzelColor(input: string): Color {
  const value = input.trim();
  if (!/^[\da-f]{8}$/i.test(value))
    throw new Error('Use exactly eight hexadecimal RGBA digits without #.');
  return rgba(
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
    parseInt(value.slice(6, 8), 16) / 255,
  );
}

export const fuzzelColorText = (color: Color) =>
  [color.r, color.g, color.b, color.a]
    .map((component) =>
      Math.round(component * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

const labels: Record<FuzzelKey, string> = {
  background: 'Background',
  text: 'Entry text',
  message: 'Message text',
  prompt: 'Prompt text',
  placeholder: 'Placeholder text',
  input: 'Input text',
  match: 'Matched text',
  selection: 'Selected entry background',
  'selection-text': 'Selected entry text',
  'selection-match': 'Selected matched text',
  counter: 'Match counter',
  border: 'Border',
};
export const fuzzelLabel = (key: string) => labels[key as FuzzelKey];

export function fuzzelChecks(colors: Record<string, Color>): ContrastCheck[] {
  const pairs: [string, FuzzelKey, FuzzelKey][] = [
    ['Entry text', 'text', 'background'],
    ['Message text', 'message', 'background'],
    ['Prompt text', 'prompt', 'background'],
    ['Placeholder text', 'placeholder', 'background'],
    ['Input text', 'input', 'background'],
    ['Matched text', 'match', 'background'],
    ['Selected entry text', 'selection-text', 'selection'],
    ['Selected matched text', 'selection-match', 'selection'],
    ['Match counter', 'counter', 'background'],
  ];
  const root = colors.background;
  const backing = root.a < 1 ? rgba(0, 0, 0, 0) : root;
  return pairs.map(([label, foreground, background], index) => {
    const ratio = contrast(colors[foreground], colors[background], backing);
    return {
      id: `fuzzel-${index}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}

export const fuzzelVariant = (colors: Record<string, Value>) =>
  luminance(colors.background.color) > 0.4 ? 'light' : 'dark';
