import { fail, LIMITS, type Color, type Field, type Value } from './types';

// Foot's i_lerp uses native floats and truncates each component to a byte.
export function dimFoot(color: Color, amount = 1.5, light = false): Color {
  if (amount === 0) return color;
  const t = Math.fround(1 - Math.fround(1 / Math.fround(amount))),
    target = light ? 255 : 0;
  const channel = (value: number) => {
    const from = Math.round(value * 255);
    return Math.trunc(Math.fround(from + Math.fround((target - from) * t))) / 255;
  };
  return { ...color, r: channel(color.r), g: channel(color.g), b: channel(color.b) };
}

/** Follow native defaults after edits, including temporary repair colors. */
export function derivedPalette(
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
): Record<string, Color> {
  const values = Object.fromEntries(
    fields.map((field) => [
      field.key,
      {
        ...field,
        color: original ? field.original : (changes[field.key] ?? field.color),
        derived: original
          ? field.originalDerived
          : Object.hasOwn(changes, field.key)
            ? undefined
            : field.derived,
      },
    ]),
  );
  resolveDerived(values);
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.color]));
}
export function resolveDerived(values: Record<string, Value>): void {
  const done = new Set<string>(),
    visiting = new Set<string>();
  function resolve(key: string, depth = 0): Color {
    const value = values[key];
    if (!value) fail('COLOR_REFERENCE', `Missing color ${key}.`);
    if (done.has(key) || !value.derived) return value.color;
    if (visiting.has(key) || depth > LIMITS.depth)
      fail('COLOR_REFERENCE', 'Color defaults contain a cycle or exceed 32 levels.');
    visiting.add(key);
    const base = { ...resolve(value.derived.key, depth + 1), a: 1 };
    value.color =
      value.derived.kind === 'copy'
        ? base
        : dimFoot(base, value.derived.amount, value.derived.light);
    visiting.delete(key);
    done.add(key);
    return value.color;
  }
  for (const key of Object.keys(values)) resolve(key);
}
