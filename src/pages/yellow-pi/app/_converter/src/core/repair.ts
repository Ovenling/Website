import { isNewPalette, terminalPalette } from './terminal-profile';
import { helixPalette } from './helix-profile';
import { batSelectors } from './bat-profile';
import { isGtk, gtkKey } from './gtk-profile';
import { gtkPalette } from './gtk-color';
import { mix, quantize, rgba, sameColor } from './color';
import { readability } from './engine';
import { alacrittyPalette } from './alacritty-palette';
import { derivedPalette } from './derived-palette';
import type { Color, ContrastCheck, Conversion } from './types';

export interface ColorRepair {
  changes: { key: string; before: Color; after: Color }[];
  checks: ContrastCheck[];
}

// Repairs must fix every checked use of the shared text color without creating new failures.
// Keep secondary text subdued when a nearby shade passes. Selected secondary text
// can share its row's readable primary foreground. Background changes are a fallback.
export function suggestRepair(result: Conversion, checkId: string): ColorRepair | null {
  const selected = result.checks.find((check) => check.id === checkId);
  if (!selected || selected.passes !== false) return null;
  const colors = Object.fromEntries(result.fields.map((field) => [field.key, field.color]));
  const related = result.checks.filter((check) => check.foreground === selected.foreground);
  const neutral = [rgba(0, 0, 0), rgba(1, 1, 1)];

  function proposal(changes: Record<string, Color>): ColorRepair | null {
    const checks = readability(
      result.target,
      result.target === 'helix'
        ? helixPalette(result.fields, changes)
        : isNewPalette(result.target)
          ? terminalPalette(result.fields, changes)
          : isGtk(result.target)
            ? gtkPalette(result.fields, changes)
            : result.target === 'alacritty'
              ? alacrittyPalette(result.fields, changes)
              : result.target === 'foot' || result.target === 'emacs'
                ? derivedPalette(result.fields, changes)
                : { ...colors, ...changes },
      result.fields.map((field) =>
        Object.hasOwn(changes, field.key)
          ? {
              ...field,
              color: changes[field.key],
              nativeLiteral: undefined,
              derived: undefined,
              cellReference: undefined,
            }
          : field,
      ),
      result,
    );
    if (
      checks.some((check, index) => {
        const previous = result.checks[index];
        return previous.foreground === selected!.foreground || previous.passes === true
          ? check.passes !== true
          : previous.passes === null && check.passes === false;
      })
    )
      return null;
    return {
      changes: Object.entries(changes)
        .filter(([key, color]) => !sameColor(colors[key], color))
        .map(([key, color]) => ({ key, before: colors[key], after: color })),
      checks,
    };
  }

  const selectedPrimary =
    result.target === 'vicinae' &&
    selected.foreground === 'list.item.selection.secondary_foreground'
      ? 'list.item.selection.foreground'
      : result.target === 'kde' && selected.foreground === 'Selection.ForegroundInactive'
        ? 'Selection.ForegroundNormal'
        : null;
  if (selectedPrimary) {
    const matchingRow = proposal({ [selected.foreground]: colors[selectedPrimary] });
    if (matchingRow) return matchingRow;
  }

  const batRule =
    (result.target === 'bat' || result.target === 'codex') &&
    /^rules\.\d+\.foreground$/.test(selected.foreground)
      ? result.batOptions?.rules[Number(selected.foreground.split('.')[1])]
      : undefined;
  const editorRule =
    (result.target === 'antigravity-ide' || result.target === 'vscode') &&
    /^tokenColors\.\d+\.foreground$/.test(selected.foreground)
      ? result.editorOptions?.rules[Number(selected.foreground.split('.')[1])]
      : undefined;
  const editorScope = Array.isArray(editorRule?.scope)
    ? editorRule.scope.join(',')
    : (editorRule?.scope ?? '');
  const subdued =
    ((result.target === 'antigravity-ide' || result.target === 'vscode') &&
      (/(?:^|[\s,])comment(?:[.\s,]|$)/.test(editorScope) ||
        [
          'colors.editorLineNumber.foreground',
          'colors.descriptionForeground',
          'colors.tab.inactiveForeground',
          'colors.panelTitle.inactiveForeground',
        ].includes(selected.foreground))) ||
    (batRule &&
      batSelectors(batRule.scope).some(({ path }) =>
        path.some((scope) => /^comment(?:\.|$)/.test(scope)),
      )) ||
    (result.target === 'qt' && selected.foreground.endsWith('.PlaceholderText')) ||
    (isGtk(result.target) && selected.foreground === gtkKey(result.target, 'mutedFg')) ||
    selected.foreground === 'inactive_fg' ||
    selected.foreground === 'graph_text' ||
    selected.foreground === 'text.muted' ||
    selected.foreground === 'colors.text_muted' ||
    selected.foreground === 'text.placeholder' ||
    selected.foreground === 'primary.dim_foreground' ||
    selected.foreground === 'shadow.foreground' ||
    selected.foreground === 'font-lock-comment-face.foreground' ||
    selected.foreground === 'mode-line-inactive.foreground' ||
    (result.target === 'helix' &&
      /^(?:comment|ui\.linenr|ui\.text\.inactive|ui\.statusline\.inactive)\.foreground$/.test(
        selected.foreground,
      )) ||
    selected.foreground.endsWith('.secondary_foreground') ||
    selected.foreground.endsWith('.ForegroundInactive');
  if (subdued) {
    const original = colors[selected.foreground];
    let nearest: ColorRepair | null = null;
    let distance = Infinity;
    for (const endpoint of neutral) {
      for (let step = 1; step <= 255; step++) {
        const color = quantize(mix(original, { ...endpoint, a: original.a }, step / 255));
        const delta =
          (color.r - original.r) ** 2 + (color.g - original.g) ** 2 + (color.b - original.b) ** 2;
        if (!delta || delta >= distance) continue;
        const candidate = proposal({ [selected.foreground]: color });
        if (candidate) {
          nearest = candidate;
          distance = delta;
        }
      }
    }
    if (nearest) return nearest;
    // GTK often dims labels with alpha. If shading cannot pass, raise opacity
    // just enough to keep the existing secondary color rather than make it black.
    if ((isGtk(result.target) || result.target === 'qt') && original.a < 1) {
      for (let alpha = Math.round(original.a * 255) + 1; alpha <= 255; alpha++) {
        const candidate = proposal({ [selected.foreground]: { ...original, a: alpha / 255 } });
        if (candidate) return candidate;
      }
    }
  }

  const textOnly = neutral
    .map((color) => proposal({ [selected.foreground]: color }))
    .filter((repair): repair is ColorRepair => repair !== null);
  const score = (repair: ColorRepair) =>
    Math.min(
      ...repair.checks
        .filter((check) => check.foreground === selected.foreground)
        .map((check) => check.ratio!),
    );
  textOnly.sort((a, b) => score(b) - score(a));
  if (textOnly.length) return textOnly[0];

  let best: ColorRepair | null = null;
  let distance = Infinity;
  for (const foreground of neutral) {
    for (const background of new Set(related.map((check) => check.background))) {
      if (background === selected.foreground) continue;
      const original = colors[background];
      for (const endpoint of neutral) {
        // Preserve alpha and check the exact eight-bit colors that will be exported.
        for (let step = 1; step <= 255; step++) {
          const color = quantize(mix(original, { ...endpoint, a: original.a }, step / 255));
          const delta =
            (color.r - original.r) ** 2 + (color.g - original.g) ** 2 + (color.b - original.b) ** 2;
          if (delta >= distance) continue;
          const candidate = proposal({ [selected.foreground]: foreground, [background]: color });
          if (candidate) {
            best = candidate;
            distance = delta;
          }
        }
      }
    }
  }
  return best;
}
