import type { Color, Field } from './types';

/** Resolve the default terminal cell; preview cells can supply their own foreground/background. */
export function alacrittyPalette(
  fields: Field[],
  changes: Record<string, Color> = {},
  original = false,
): Record<string, Color> {
  const colors = Object.fromEntries(
    fields.map((field) => [
      field.key,
      original ? field.original : (changes[field.key] ?? field.color),
    ]),
  );
  for (const field of fields) {
    const reference = original ? field.originalCellReference : field.cellReference;
    if (reference && (original || !Object.hasOwn(changes, field.key)))
      colors[field.key] =
        colors[reference === 'CellForeground' ? 'primary.foreground' : 'primary.background'];
  }
  return colors;
}
