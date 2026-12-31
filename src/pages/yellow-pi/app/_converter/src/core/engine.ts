import { isTui, tuiChecks, tuiLabel } from './tui-profile';
import {
  isLauncher,
  launcherAsDesktop,
  launcherFromPalette,
  launcherChecks,
  launcherLabel,
} from './launcher-profile';
import { serializeLauncher } from '../adapters/launchers';
import { serializeZed } from '../adapters/zed';
import { zedTemplate, zedChecks } from './zed-profile';
import { neovimTemplate, neovimChecks } from './neovim-profile';
import { serializeNeovim } from '../adapters/neovim';
import {
  graphicsAsGtk,
  graphicsFromGtk,
  graphicsLabel,
  graphicsChecks,
  isGraphics,
} from './graphics-profile';
import { serializeGraphics } from '../adapters/graphics';
import { makeTui, serializeTui } from './tui-templates';
import { serializeClaudeCode } from '../adapters/claude-code';
import { serializeFuzzel } from '../adapters/fuzzel';
import { serializeCodex } from '../adapters/codex';
import { claudeTemplate, claudeChecks, claudeLabel } from './claude-code-profile';
import { codexTemplate, codexChecks } from './codex-profile';
import { serializeAntigravityIde } from '../adapters/antigravity-ide';
import { editorTemplate, editorChecks, editorLabel } from './editor-profile';
import { serializeBlender } from '../adapters/blender';
import { parseBat, serializeBat } from '../adapters/bat';
import { batTemplate, batChecks, batLabel } from './bat-profile';
import { braveTemplate, braveChecks, braveLabel, isBrave } from './brave-profile';
import { serializeBrave } from '../adapters/brave';
import { blenderTemplate, blenderChecks, blenderDefaultOptions } from './blender-profile';
import { serializeHyprland } from '../adapters/hyprland';
import { serializeQt } from '../adapters/qt';
import { qtTemplate, qtChecks, QT_KDE, QT_VIC, qtSourceKey, type QtRole } from './qt-profile';
import { serializeLabwc } from '../adapters/labwc';
import { serializeMango } from '../adapters/mango';
import { serializeNiri } from '../adapters/niri';
import { serializeSway } from '../adapters/sway';
import { serializeUmbriel } from '../adapters/umbriel';
import { isCompositor, compositorTemplate, compositorChecks } from './compositor-profile';
import { completeTerminal } from '../adapters/terminal';
import { serializeGhostty } from '../adapters/ghostty';
import { serializeKitty } from '../adapters/kitty';
import { serializeWezterm } from '../adapters/wezterm';
import { serializeStarship, starshipTemplate } from '../adapters/starship';
import { serializeHelix, helixTemplate } from '../adapters/helix';
import { helixChecks, resolveHelix } from './helix-profile';
import { isTerminal, isNewPalette, resolveTerminal, terminalChecks } from './terminal-profile';
import { completeGtk, serializeGtk } from '../adapters/gtk';
import { isGtk, gtkKey, GTK_KDE, GTK_VIC, GTK_CHECKS, type GtkRole } from './gtk-profile';
import { gtkPalette } from './gtk-color';
import { parseKde, serializeKde } from '../adapters/kde';
import {
  completeAlacritty,
  parseAlacritty,
  parseAlacrittyColor,
  serializeAlacritty,
} from '../adapters/alacritty';
import {
  ALACRITTY_FROM_BTOP,
  ALACRITTY_FROM_KDE,
  ALACRITTY_FROM_VIC,
  ALACRITTY_KEYS,
  BTOP_FROM_ALACRITTY,
  KDE_FROM_ALACRITTY,
  VIC_FROM_ALACRITTY,
  alacrittyIndexedKey,
} from './alacritty-profile';
import { alacrittyPalette } from './alacritty-palette';
import { completeCava, serializeCava } from '../adapters/cava';
import { completeFoot, serializeFoot } from '../adapters/foot';
import { completeEmacs, serializeEmacs } from '../adapters/emacs';
import { parseColorEdit, parseNative } from '../adapters/registry';
import { derivedPalette } from './derived-palette';
import { extendedFormat, mapExtended, terminalBridge } from './format-bridge';
import { CAVA_DEFAULT_OPTIONS } from './extended-profiles';
import { fuzzelChecks, fuzzelLabel, fuzzelTemplate } from './fuzzel-profile';
import { serializeApplication } from '../adapters/application-themes';
import {
  applicationChecks,
  applicationLabel,
  applicationTemplate,
  isApplication,
  resolveApplicationDefaults,
} from './application-profile';
import { completeVicinae, parseVicinae, serializeVicinae } from '../adapters/vicinae';
import {
  completeBtop,
  opaqueBtopPalette,
  parseBtop,
  parseBtopColor,
  serializeBtop,
} from '../adapters/btop';
import {
  BTOP_FROM_KDE,
  BTOP_FROM_VIC,
  BTOP_KEYS,
  KDE_FROM_BTOP,
  VIC_FROM_BTOP,
} from './btop-profile';
import { composite, contrast, parseQtColor, quantize, rgba, sameColor, toHex } from './color';
import { decode, detect, safeFilename, textFile, validateFiles } from './input';
import {
  categoryFor,
  KDE_DEFAULTS,
  KDE_KEYS,
  kdeSharedRole,
  labelFor,
  PROFILES,
  VIC_FROM_KDE,
  VIC_KEYS,
  type KdeKey,
  type SharedRole,
} from './profiles';
import {
  FORMAT_EXTENSIONS,
  TEXT_CONTRAST_TARGET,
  fail,
  type Color,
  type ContrastCheck,
  type Conversion,
  type Diagnostic,
  type Field,
  type Format,
  type Job,
  type NativeTheme,
  type Value,
} from './types';

export function toShared(source: NativeTheme): Map<SharedRole, Value> {
  source = launcherAsDesktop(source);
  const shared = new Map<SharedRole, Value>();
  if (source.format === 'qt' || source.format === 'blender') {
    const palette =
      source.format === 'qt' ? source.colors : qtTemplate(source, terminalBridge(source));
    for (const [role, key] of Object.entries(QT_KDE))
      shared.set(kdeSharedRole(key as KdeKey), palette[qtSourceKey(role as QtRole)]);
    for (const [role, key] of Object.entries(QT_VIC))
      shared.set(`vicinae.${key}` as SharedRole, palette[qtSourceKey(role as QtRole)]);
    shared.set(kdeSharedRole('Window.ForegroundActive'), palette['Active.Highlight']);
    shared.set('vicinae.text.selection.background', palette['Active.Highlight']);
    shared.set('vicinae.text.selection.foreground', palette['Active.HighlightedText']);
    shared.set(
      'vicinae.list.item.selection.secondary_foreground',
      palette['Active.HighlightedText'],
    );
    shared.set('vicinae.core.accent_foreground', palette['Active.HighlightedText']);
    shared.set('vicinae.text.muted', palette['Active.PlaceholderText']);
  } else if (source.format === 'kde')
    for (const key of KDE_KEYS) shared.set(kdeSharedRole(key), source.colors[key]);
  else if (source.format === 'vicinae') {
    for (const key of VIC_KEYS) shared.set(`vicinae.${key}`, source.colors[key]);
    // The ordered mapping gives input precedence over grid and rows over selected text.
    for (const [vic, kde] of Object.entries(VIC_FROM_KDE))
      if (!shared.has(kdeSharedRole(kde))) shared.set(kdeSharedRole(kde), source.colors[vic]);
  } else if (isGtk(source.format)) {
    // A sidebar/card foreground must not replace the main window's text.
    // Native focus and accent fills have their own explicit precedence.
    for (const [role, kde] of Object.entries(GTK_KDE)) {
      const key = kdeSharedRole(kde as KdeKey);
      if (!shared.has(key) || role === 'focus')
        shared.set(key, source.colors[gtkKey(source.format, role as GtkRole)]);
    }
    for (const [role, vic] of Object.entries(GTK_VIC)) {
      const key = `vicinae.${vic}` as SharedRole;
      if (!shared.has(key) || role === 'accentBg')
        shared.set(key, source.colors[gtkKey(source.format, role as GtkRole)]);
    }
  } else if (source.format === 'btop') {
    for (const key of BTOP_KEYS) shared.set(`btop.${key}`, source.colors[key]);
    for (const [vic, btop] of Object.entries(VIC_FROM_BTOP)) {
      const value = source.colors[btop];
      if (value.color.a || btop === 'main_bg') shared.set(`vicinae.${vic}` as SharedRole, value);
    }
    for (const [kde, btop] of Object.entries(KDE_FROM_BTOP)) {
      const value = source.colors[btop];
      if (value.color.a || btop === 'main_bg') shared.set(kdeSharedRole(kde as KdeKey), value);
    }
  } else {
    const colors = extendedFormat(source.format) ? terminalBridge(source) : source.colors;
    for (const [vic, alacritty] of Object.entries(VIC_FROM_ALACRITTY))
      shared.set(`vicinae.${vic}` as SharedRole, colors[alacritty]);
    for (const [kde, alacritty] of Object.entries(KDE_FROM_ALACRITTY))
      shared.set(kdeSharedRole(kde as KdeKey), colors[alacritty]);
  }
  return shared;
}

export function convert(job: Job): Conversion {
  validateFiles(job.files);
  const root = job.files.find((f) => f.id === job.rootId);
  if (!root) fail('MISSING_ROOT', 'Choose the theme file you want to convert.');
  const evidence = detect(decode(root));
  const format =
    job.options.source === 'auto'
      ? evidence.formats.length === 1
        ? evidence.formats[0]
        : undefined
      : job.options.source;
  if (!format)
    fail(
      evidence.formats.length ? 'AMBIGUOUS_SOURCE' : 'UNKNOWN_FORMAT',
      evidence.formats.length
        ? 'This file matches several formats. Choose its source format under From.'
        : 'Yellow π couldn’t identify this file. Choose the original app under From.',
    );
  const source = parseNative(format, root, job.files, job.options);
  const target = job.options.target;
  const terminal = terminalBridge(source);
  const zed = target === 'zed' ? zedTemplate(source, terminal) : undefined;
  const neovim = target === 'neovim' ? neovimTemplate(source, terminal) : undefined;
  const launcher = isLauncher(target)
    ? launcherFromPalette(
        target,
        source,
        terminal,
        mapExtended('gtk3', launcherAsDesktop(source), terminal),
      )
    : undefined;
  const prismOptions =
    target === 'prism'
      ? source.format === 'prism'
        ? source.prismOptions
        : { widgets: 'Fusion', fadeAmount: 0.5 }
      : undefined;
  const tui = isTui(target) ? makeTui(target, source, terminal) : undefined;
  const fuzzel =
    target === 'fuzzel'
      ? source.format === 'fuzzel'
        ? source
        : fuzzelTemplate(source, terminal)
      : undefined;
  const graphics = isGraphics(target)
    ? source.format === target
      ? source.colors
      : graphicsFromGtk(
          target,
          mapExtended('gtk3', graphicsAsGtk(source), terminal),
          source.variant,
        )
    : undefined;
  const application = isApplication(target)
    ? source.format === target
      ? source
      : applicationTemplate(target, source, terminal)
    : undefined;
  const claude = target === 'claude-code' ? claudeTemplate(source, terminal) : undefined;
  const codex = target === 'codex' ? codexTemplate(source, terminal) : undefined;
  const editor =
    target === 'antigravity-ide' || target === 'vscode'
      ? editorTemplate(source, terminal)
      : undefined;
  const brave = isBrave(target) ? braveTemplate(source, terminal, target) : undefined;
  const bat =
    target === 'bat'
      ? source.format === 'bat'
        ? source
        : source.format === 'codex'
          ? parseBat(
              textFile(
                'theme.tmTheme',
                serializeBat(source.name, source.colors, source.batOptions!),
              ),
            )
          : batTemplate(terminal)
      : undefined;
  if (bat && source.format === 'codex')
    for (const [key, value] of Object.entries(bat.colors)) {
      const original = source.colors[key];
      if (original)
        bat.colors[key] = { ...original, color: value.color, nativeLiteral: value.nativeLiteral };
    }
  const blender = target === 'blender' ? blenderTemplate(source, terminal) : undefined;
  const blenderOptions = blender ? (source.blenderOptions ?? blenderDefaultOptions()) : undefined;
  const qt = target === 'qt' ? qtTemplate(launcherAsDesktop(source), terminal) : undefined;
  const compositor = isCompositor(target)
    ? compositorTemplate(target, source, terminal)
    : undefined;
  const helix =
    target === 'helix' ? (source.format === 'helix' ? source : helixTemplate(terminal)) : undefined;
  const starship =
    target === 'starship'
      ? source.format === 'starship'
        ? source
        : starshipTemplate(terminal)
      : undefined;
  const terminalOptions =
    source.format === target && isTerminal(target) ? source.terminalOptions : undefined;
  const cavaOptions = source.format === 'cava' ? source.cavaOptions! : { ...CAVA_DEFAULT_OPTIONS };
  const footOptions = source.format === 'foot' ? source.footOptions : undefined;
  const emacsOptions = source.format === 'emacs' ? source.emacsOptions : undefined;
  const shared = toShared(source),
    mapped: Record<string, Value> = Object.create(null);
  const diagnostics: Diagnostic[] = [...source.diagnostics];
  if (neovim && source.format !== 'neovim') diagnostics.push(...neovim.diagnostics);
  if (graphics && source.format !== target)
    diagnostics.push({
      code: 'GRAPHICS_OVERRIDE',
      severity: 'info',
      message:
        'Interface color overrides only. Installed widget geometry, icon themes, drawing palettes and document artwork are not converted.',
    });
  const name = (job.options.name ?? source.name).trim();
  if (!name || name.length > 256 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(name))
    fail(
      'OUTPUT_NAME',
      'Enter a theme name with 1 to 256 characters. Leave out control characters.',
    );
  if (source.format === target)
    diagnostics.push({
      code: 'REEXPORT',
      severity: 'info',
      message:
        'Inspect / re-export mode: recognized colors are preserved; formatting and unsupported settings are not preserved in the native file.',
    });
  if (neovim) {
    Object.assign(mapped, neovim.colors);
  } else if (zed) {
    Object.assign(mapped, zed.colors);
  } else if (launcher) {
    Object.assign(mapped, launcher);
  } else if (graphics) {
    Object.assign(mapped, graphics);
  } else if (tui) {
    Object.assign(mapped, tui.colors);
  } else if (fuzzel) {
    Object.assign(mapped, fuzzel.colors);
  } else if (application) {
    Object.assign(mapped, application.colors);
  } else if (claude) {
    Object.assign(mapped, claude.colors);
  } else if (codex) {
    Object.assign(mapped, codex.colors);
  } else if (editor) {
    Object.assign(mapped, editor.colors);
  } else if (brave) {
    Object.assign(mapped, brave.colors);
  } else if (bat) {
    Object.assign(mapped, bat.colors);
  } else if (blender) {
    Object.assign(mapped, blender);
  } else if (qt) {
    Object.assign(mapped, qt);
  } else if (compositor) {
    Object.assign(mapped, compositor.colors);
  } else if (helix) {
    Object.assign(mapped, helix.colors);
  } else if (starship) {
    Object.assign(mapped, starship.colors);
  } else if (extendedFormat(target)) {
    Object.assign(mapped, mapExtended(target, source, terminal));
  } else if (target === 'vicinae') {
    for (const key of VIC_KEYS) {
      let value = shared.get(`vicinae.${key}`);
      const kde = VIC_FROM_KDE[key];
      if (!value && kde) value = shared.get(kdeSharedRole(kde));
      if (
        key === 'list.item.selection.secondary_foreground' &&
        source.format === 'kde' &&
        value?.origin === 'inherited'
      ) {
        value = shared.get(kdeSharedRole('Selection.ForegroundNormal'));
        if (value) value = { ...value, rule: 'mapping.selection-secondary-from-primary' };
      }
      if (value) mapped[key] = value;
    }
  } else if (target === 'btop') {
    for (const key of BTOP_KEYS) {
      if (source.format === 'btop') mapped[key] = source.colors[key];
      else {
        const sourceKey = (
          source.format === 'kde'
            ? BTOP_FROM_KDE
            : source.format === 'alacritty' || extendedFormat(source.format)
              ? BTOP_FROM_ALACRITTY
              : BTOP_FROM_VIC
        )[key];
        if (sourceKey)
          mapped[key] = extendedFormat(source.format)
            ? terminal[sourceKey]
            : source.colors[sourceKey];
      }
    }
  } else if (target === 'alacritty') {
    if (source.format === 'alacritty') Object.assign(mapped, source.colors);
    else if (extendedFormat(source.format)) Object.assign(mapped, terminal);
    else {
      const mapping =
        source.format === 'kde'
          ? ALACRITTY_FROM_KDE
          : source.format === 'btop'
            ? ALACRITTY_FROM_BTOP
            : ALACRITTY_FROM_VIC;
      for (const [key, sourceKey] of Object.entries(mapping))
        mapped[key] = source.colors[sourceKey];
    }
  } else {
    for (const key of KDE_KEYS) {
      const direct = shared.get(kdeSharedRole(key));
      if (direct) mapped[key] = direct;
    }
    if (source.format === 'vicinae') {
      const row = source.colors['list.item.selection.background'],
        text = source.colors['text.selection.background'];
      if (
        !sameColor(row.color, text.color) ||
        !sameColor(
          source.colors['list.item.selection.foreground'].color,
          source.colors['text.selection.foreground'].color,
        )
      ) {
        diagnostics.push({
          code: 'COLLAPSED_SELECTION',
          severity: 'warning',
          message: `KDE has one selection pair. This conversion uses ${job.options.selection === 'row' ? 'selected-row' : 'selected-text'} colors.`,
        });
      }
      // The row background maps to Window Active, but KDE's selection still uses
      // the complete row/text pair chosen for this conversion.
      mapped['Selection.BackgroundNormal'] = job.options.selection === 'text' ? text : row;
      if (job.options.selection === 'text') {
        mapped['Selection.ForegroundNormal'] = source.colors['text.selection.foreground'];
        mapped['Selection.ForegroundInactive'] = source.colors['text.selection.foreground'];
      }
    }
    diagnostics.push({
      code: 'KDE_EFFECTS_POLICY',
      severity: 'warning',
      message:
        'KDE inactive and disabled effects are explicitly disabled in this export. The preview shows base color states.',
    });
  }
  const extendedBase =
    neovim?.colors ??
    zed?.colors ??
    launcher ??
    graphics ??
    tui?.colors ??
    fuzzel?.colors ??
    application?.colors ??
    claude?.colors ??
    codex?.colors ??
    editor?.colors ??
    brave?.colors ??
    bat?.colors ??
    blender ??
    qt ??
    (compositor
      ? compositor.colors
      : helix
        ? helix.colors
        : starship
          ? starship.colors
          : isTerminal(target)
            ? completeTerminal(mapped, target, source.variant, source.format === target)
            : isGtk(target)
              ? completeGtk(mapped, target, source.variant)
              : target === 'cava'
                ? completeCava(mapped, source.variant, source.format === 'cava')
                : target === 'foot'
                  ? completeFoot(mapped, source.variant, footOptions, source.format === 'foot')
                  : target === 'emacs'
                    ? completeEmacs(mapped, source.variant)
                    : undefined);
  const keys: readonly string[] = extendedBase
    ? Object.keys(extendedBase)
    : target === 'vicinae'
      ? VIC_KEYS
      : target === 'btop'
        ? BTOP_KEYS
        : target === 'alacritty'
          ? [
              ...ALACRITTY_KEYS,
              ...Object.keys(mapped)
                .filter(alacrittyIndexedKey)
                .sort((a, b) => Number(a.slice(8)) - Number(b.slice(8))),
            ]
          : KDE_KEYS;
  const base =
    extendedBase ??
    (target === 'vicinae'
      ? completeVicinae(
          Object.fromEntries(Object.entries(mapped).map(([k, v]) => [k, v.color])),
          source.variant,
        )
      : target === 'btop'
        ? completeBtop(mapped, source.variant)
        : target === 'alacritty'
          ? completeAlacritty(mapped, {
              native: source.format === 'alacritty',
              variant: source.variant,
            })
          : Object.fromEntries(KDE_KEYS.map((key) => [key, kdeFallback(key, shared)])));
  if (target === 'alacritty' || extendedBase)
    for (const key of Object.keys(mapped)) mapped[key] = base[key];
  if (target === 'btop') {
    const opaque = opaqueBtopPalette(
      Object.fromEntries(keys.map((key) => [key, mapped[key] ?? base[key]])),
      source.variant,
    );
    for (const key of keys) {
      if (mapped[key]) mapped[key] = opaque[key];
      else base[key] = opaque[key];
    }
  }
  const fields: Field[] = keys.map((key) => {
    const value = mapped[key] ?? base[key];
    let sourcePaths = value.sourcePaths;
    if (!mapped[key] && target === 'vicinae')
      sourcePaths = [
        ...new Set(
          sourcePaths.flatMap((p) =>
            p.startsWith('mapped:colors.')
              ? (mapped[p.slice(14)]?.sourcePaths ?? [])
              : p.startsWith('bundled:')
                ? []
                : [p],
          ),
        ),
      ];
    const original = quantize(value.color);
    return {
      ...value,
      cellReference:
        target === 'alacritty' || isNewPalette(target) ? value.cellReference : undefined,
      originalCellReference:
        target === 'alacritty' || isNewPalette(target) ? value.cellReference : undefined,
      nativeLiteral:
        isTui(target) ||
        target === 'neovim' ||
        target === 'bat' ||
        target === 'codex' ||
        target === 'claude-code' ||
        target === 'cava' ||
        target === 'helix' ||
        isApplication(target) ||
        isNewPalette(target)
          ? value.nativeLiteral
          : undefined,
      originalNativeLiteral:
        isTui(target) ||
        target === 'neovim' ||
        target === 'bat' ||
        target === 'codex' ||
        target === 'claude-code' ||
        target === 'cava' ||
        target === 'helix' ||
        isApplication(target) ||
        isNewPalette(target)
          ? value.nativeLiteral
          : undefined,
      gtkExpression: isGtk(target) ? value.gtkExpression : undefined,
      originalGtkExpression: isGtk(target) ? value.gtkExpression : undefined,
      derived:
        target === 'foot' || target === 'emacs' || target === 'helix' || isNewPalette(target)
          ? value.derived
          : undefined,
      originalDerived:
        target === 'foot' || target === 'emacs' || target === 'helix' || isNewPalette(target)
          ? value.derived
          : undefined,
      sourcePaths,
      color: original,
      original,
      key,
      label: launcher
        ? launcherLabel(key)
        : graphics
          ? graphicsLabel(key)
          : tui
            ? tuiLabel(key)
            : claude
              ? claudeLabel(key)
              : codex
                ? batLabel(key, codex.batOptions)
                : editor
                  ? editorLabel(key, editor.editorOptions)
                  : brave
                    ? braveLabel(key)
                    : bat
                      ? batLabel(key, bat.batOptions)
                      : fuzzel
                        ? fuzzelLabel(key)
                        : application
                          ? applicationLabel(key)
                          : labelFor(key),
      category: categoryFor(key),
      treatment: mapped[key] ? 'mapped' : 'generated',
      rule: mapped[key] ? `mapping.${source.format}.${target}.${key}:${value.rule}` : value.rule,
    };
  });
  for (const [key, input] of Object.entries(job.options.overrides)) {
    const field = fields.find((f) => f.key === key);
    if (!field) fail('UNKNOWN_OVERRIDE', `This theme format has no color named “${key}”.`);
    try {
      const edited = parseColorEdit(target, key, input);
      field.color = quantize(edited.color);
      field.nativeLiteral = edited.nativeLiteral;
      field.cellReference = edited.cellReference;
    } catch {
      fail('INVALID_OVERRIDE', `Enter a valid hexadecimal color for ${field.label}.`, {
        nativePath: key,
      });
    }
    field.treatment = 'adjusted';
    field.rule = 'user.override';
    delete field.derived;
    delete field.gtkExpression;
  }
  if (isNewPalette(target)) {
    resolveTerminal(Object.fromEntries(fields.map((field) => [field.key, field])));
  }
  if (isApplication(target))
    resolveApplicationDefaults(
      target,
      Object.fromEntries(fields.map((field) => [field.key, field])),
    );
  if (target === 'helix')
    resolveHelix(Object.fromEntries(fields.map((field) => [field.key, field])));
  if (target === 'alacritty') {
    const resolved = alacrittyPalette(fields);
    for (const field of fields) field.color = resolved[field.key];
  }
  if (isGtk(target)) {
    const resolved = gtkPalette(fields);
    for (const field of fields) field.color = resolved[field.key];
  }
  if (target === 'foot' || target === 'emacs') {
    const resolved = derivedPalette(fields);
    for (const field of fields) field.color = resolved[field.key];
  }
  const generated = fields.filter((f) => f.treatment === 'generated').length;
  const quantized = keys.filter((key) => {
    const c = (mapped[key] ?? base[key]).color;
    return [c.r, c.g, c.b, c.a].some((n) => Math.abs(n - Math.round(n * 255) / 255) > 1e-10);
  });
  if (quantized.length)
    diagnostics.push({
      code: 'QUANTIZED_COLORS',
      severity: 'info',
      message: `${quantized.length} fields are rounded to eight-bit components for native export.`,
      relatedRoles: quantized,
    });
  if (generated)
    diagnostics.push({
      code: 'GENERATED_COLORS',
      severity: 'info',
      message: `${generated} destination fields use related-role rules or bundled defaults. Inspect each field in Colors.`,
    });
  const used = new Set(fields.flatMap((f) => f.sourcePaths));
  const unused = Object.entries(source.colors)
    .filter(
      ([, v]) =>
        v.origin === 'explicit' && v.sourcePaths.length && !v.sourcePaths.some((p) => used.has(p)),
    )
    .map(([key]) => key);
  unused.push(...source.extras);
  if (unused.length)
    diagnostics.push({
      code: 'UNUSED_SOURCE',
      severity: 'warning',
      message: `${unused.length} source fields have no representation in this export.`,
    });
  const colors = Object.fromEntries(fields.map((f) => [f.key, f.color]));
  const fieldValues = Object.fromEntries(fields.map((field) => [field.key, field]));
  const text = neovim
    ? serializeNeovim(name, fieldValues, neovim.neovimOptions!, source.variant)
    : zed
      ? serializeZed(name, fieldValues, zed.zedOptions!)
      : launcher && isLauncher(target)
        ? serializeLauncher(target, name, fieldValues, prismOptions)
        : graphics && isGraphics(target)
          ? serializeGraphics(target, name, fieldValues, source.variant)
          : tui && isTui(target)
            ? serializeTui[target](name, fieldValues, tui.tuiOptions!)
            : application && isApplication(target)
              ? serializeApplication(target, name, fieldValues, application.applicationOptions)
              : claude
                ? serializeClaudeCode(name, fieldValues, claude.claudeCodeOptions!)
                : codex
                  ? serializeCodex(name, fieldValues, codex.batOptions!)
                  : editor
                    ? serializeAntigravityIde(name, fieldValues, editor.editorOptions!)
                    : brave
                      ? serializeBrave(name, fieldValues, brave.braveOptions!)
                      : bat
                        ? serializeBat(name, fieldValues, bat.batOptions!)
                        : blender
                          ? serializeBlender(name, fieldValues, blenderOptions!)
                          : qt
                            ? serializeQt(name, fieldValues)
                            : compositor
                              ? target === 'hyprland'
                                ? serializeHyprland(name, fieldValues, compositor.options)
                                : target === 'labwc'
                                  ? serializeLabwc(name, fieldValues, compositor.options)
                                  : target === 'mango'
                                    ? serializeMango(name, fieldValues)
                                    : target === 'sway' || target === 'scroll'
                                      ? serializeSway(name, target, fieldValues, compositor.options)
                                      : target === 'umbriel'
                                        ? serializeUmbriel(name, fieldValues)
                                        : serializeNiri(name, fieldValues, compositor.options)
                              : helix
                                ? serializeHelix(name, fieldValues, helix.helixOptions!)
                                : target === 'ghostty'
                                  ? serializeGhostty(name, fieldValues, terminalOptions)
                                  : target === 'kitty'
                                    ? serializeKitty(name, fieldValues, terminalOptions)
                                    : target === 'wezterm'
                                      ? serializeWezterm(name, fieldValues, terminalOptions)
                                      : starship
                                        ? serializeStarship(
                                            name,
                                            fieldValues,
                                            starship.starshipOptions!,
                                          )
                                        : isGtk(target)
                                          ? serializeGtk(name, fieldValues, target, source.variant)
                                          : target === 'cava'
                                            ? serializeCava(name, fieldValues, cavaOptions)
                                            : target === 'foot'
                                              ? serializeFoot(
                                                  name,
                                                  fieldValues,
                                                  source.variant,
                                                  footOptions,
                                                )
                                              : target === 'emacs'
                                                ? serializeEmacs(
                                                    name,
                                                    fieldValues,
                                                    source.variant,
                                                    emacsOptions,
                                                  )
                                                : target === 'vicinae'
                                                  ? serializeVicinae(
                                                      name,
                                                      source.description,
                                                      source.variant,
                                                      colors,
                                                    )
                                                  : target === 'btop'
                                                    ? serializeBtop(name, colors)
                                                    : target === 'alacritty'
                                                      ? serializeAlacritty(
                                                          name,
                                                          Object.fromEntries(
                                                            fields.map((field) => [
                                                              field.key,
                                                              field,
                                                            ]),
                                                          ),
                                                          source.format === 'alacritty'
                                                            ? source.alacrittyOptions
                                                            : undefined,
                                                        )
                                                      : target === 'fuzzel'
                                                        ? serializeFuzzel(name, fieldValues)
                                                        : serializeKde(
                                                            name,
                                                            source.description,
                                                            colors,
                                                          );
  const verificationFile = textFile('yellow-pi-verification.' + FORMAT_EXTENSIONS[target], text);
  const reparsed = parseNative(target, verificationFile, [verificationFile], {
    sourceTheme: target === 'zed' ? name : undefined,
    sourceVariant: source.variant,
  });
  for (const field of fields)
    if (
      !sameColor(field.color, reparsed.colors[field.key]?.color) ||
      field.cellReference !== reparsed.colors[field.key].cellReference ||
      field.nativeLiteral !== reparsed.colors[field.key].nativeLiteral
    )
      fail(
        'EXPORT_MISMATCH',
        `The exported file would change ${field.label}. Yellow π stopped the conversion.`,
        { nativePath: field.key },
      );
  if (blender && JSON.stringify(reparsed.blenderOptions) !== JSON.stringify(blenderOptions))
    fail('EXPORT_MISMATCH', 'The exported file would change the Blender theme settings.');
  if (neovim)
    for (const [group, attributes] of Object.entries(neovim.neovimOptions!.groups))
      if (JSON.stringify(reparsed.neovimOptions?.groups[group]) !== JSON.stringify(attributes))
        fail('EXPORT_MISMATCH', 'The exported file would change Neovim highlight styles.', {
          nativePath: group,
        });
  if (codex && JSON.stringify(reparsed.batOptions) !== JSON.stringify(codex.batOptions))
    fail('EXPORT_MISMATCH', 'The exported file would change the Codex syntax rules.');
  if (
    claude &&
    JSON.stringify(reparsed.claudeCodeOptions) !== JSON.stringify(claude.claudeCodeOptions)
  )
    fail('EXPORT_MISMATCH', 'The exported file would change the Claude Code base preset.');
  if (bat && JSON.stringify(reparsed.batOptions) !== JSON.stringify(bat.batOptions))
    fail(
      'EXPORT_MISMATCH',
      'The exported file would change the bat syntax rules or theme settings.',
    );
  if (editor && JSON.stringify(reparsed.editorOptions) !== JSON.stringify(editor.editorOptions))
    fail(
      'EXPORT_MISMATCH',
      'The exported file would change the editor syntax rules or theme settings.',
    );
  if (brave && JSON.stringify(reparsed.braveOptions) !== JSON.stringify(brave.braveOptions))
    fail('EXPORT_MISMATCH', 'The exported file would change the browser theme settings.');
  if (compositor) {
    for (const [key, gradient] of Object.entries(compositor.options.gradients)) {
      const actual = reparsed.compositorOptions?.gradients[key];
      if (
        !actual ||
        actual.stops.join('|') !== gradient.stops.join('|') ||
        actual.angle !== gradient.angle ||
        actual.space !== gradient.space ||
        !!actual.split !== !!gradient.split ||
        !!actual.hyprlandAngle !== !!gradient.hyprlandAngle ||
        actual.relativeTo !== gradient.relativeTo
      )
        fail(
          'EXPORT_MISMATCH',
          `The exported file would change the gradient for ${key}. Yellow π stopped the conversion.`,
        );
    }
    for (const [key, stops] of Object.entries(compositor.options.outlines ?? {})) {
      if (reparsed.compositorOptions?.outlines?.[key]?.join('|') !== stops.join('|'))
        fail('EXPORT_MISMATCH', `The exported file would change the outline for ${key}.`);
    }
  }
  if (
    (target === 'kde' || target === 'vicinae') &&
    (reparsed.name !== name || reparsed.description !== source.description)
  )
    fail(
      'EXPORT_METADATA_MISMATCH',
      'The exported file would change the theme name or description.',
    );
  if (fields.some((f) => !sameColor(f.original, mapped[f.key]?.color ?? base[f.key].color)))
    fail('INTERNAL_COLOR', 'Yellow π couldn’t save the colors accurately in this format.');
  const checks = readability(target, colors, fields, {
    editorOptions: editor?.editorOptions,
    batOptions: (codex ?? bat)?.batOptions,
    claudeCodeOptions: claude?.claudeCodeOptions,
    tuiOptions: tui?.tuiOptions,
    blenderOptions,
    helixOptions: helix?.helixOptions,
    compositorOptions: compositor?.options,
  });
  const failing = checks.filter((c) => c.passes === false).length;
  if (failing)
    diagnostics.push({
      code: 'LOW_CONTRAST',
      severity: 'warning',
      message: `${failing} text/background pairs fall below ${TEXT_CONTRAST_TARGET}:1. Your colors are preserved; repairs are optional.`,
    });
  if (checks.some((c) => c.ratio === null))
    diagnostics.push({
      code: 'UNKNOWN_BACKING',
      severity: 'warning',
      message: isApplication(target)
        ? 'Readability depends on an unknown native backdrop or terminal-default color and is unassessed.'
        : 'The main surface is transparent. Readability depends on an unknown native backdrop and is unassessed.',
    });
  return {
    source,
    target,
    profile: PROFILES[target],
    name,
    variant: source.variant,
    fields,
    diagnostics,
    unused,
    checks,
    text,
    filename: safeFilename(name, target),
    prismOptions,
    zedOptions: zed?.zedOptions,
    neovimOptions: neovim?.neovimOptions,
    braveOptions: brave?.braveOptions,
    editorOptions: editor?.editorOptions,
    batOptions: (codex ?? bat)?.batOptions,
    claudeCodeOptions: claude?.claudeCodeOptions,
    tuiOptions: tui?.tuiOptions,
    blenderOptions: target === 'blender' ? blenderOptions : undefined,
    cavaOptions: target === 'cava' ? cavaOptions : undefined,
    footOptions: target === 'foot' ? footOptions : undefined,
    emacsOptions: target === 'emacs' ? emacsOptions : undefined,
    terminalOptions,
    starshipOptions: starship?.starshipOptions,
    helixOptions: helix?.helixOptions,
    compositorOptions: compositor?.options,
  };
}

function kdeFallback(key: KdeKey, shared: Map<SharedRole, Value>): Value {
  const [group, role] = key.split('.');
  const related: KdeKey[] = [];
  if (group === 'Header' || group === 'Complementary') related.push(`Window.${role}` as KdeKey);
  if (role === 'BackgroundAlternate') related.push(`${group}.BackgroundNormal` as KdeKey);
  if (role === 'ForegroundActive' || role === 'DecorationHover')
    related.push('View.DecorationFocus');
  if (role.startsWith('Foreground') || role.startsWith('Decoration'))
    related.push(`View.${role}` as KdeKey);
  for (const candidate of related) {
    const value = shared.get(kdeSharedRole(candidate));
    if (value) return { ...value, rule: `kde.related.${candidate}.to.${key}` };
  }
  return {
    color: parseQtColor(KDE_DEFAULTS[key]),
    origin: 'inherited',
    sourcePaths: [],
    rule: `kde.kf6.18.default.${key}`,
  };
}

export function readability(
  target: Format,
  colors: Record<string, Color>,
  fields: Field[] = [],
  options?: Pick<
    Conversion,
    | 'helixOptions'
    | 'compositorOptions'
    | 'blenderOptions'
    | 'batOptions'
    | 'editorOptions'
    | 'claudeCodeOptions'
    | 'tuiOptions'
  >,
): ContrastCheck[] {
  // Cava draws bars, not text; applying text contrast rules would recolor the artwork.
  if (target === 'cava') return [];
  if (isTui(target)) return tuiChecks(target, colors, fields, options?.tuiOptions);
  if (isApplication(target))
    return applicationChecks(
      target,
      colors,
      Object.fromEntries(fields.map((field) => [field.key, field])),
    );
  if (isGraphics(target)) return graphicsChecks(target, colors);
  if (isLauncher(target)) return launcherChecks(target, colors);
  if (target === 'zed') return zedChecks(colors);
  if (target === 'neovim') return neovimChecks(colors);
  if (target === 'fuzzel') return fuzzelChecks(colors);
  if (target === 'antigravity-ide' || target === 'vscode')
    return editorChecks(colors, options?.editorOptions);
  if (target === 'claude-code') return claudeChecks(colors, fields);
  if (target === 'codex') return codexChecks(colors, fields, options?.batOptions);
  if (target === 'bat') return batChecks(colors, fields, options?.batOptions);
  if (isBrave(target)) return braveChecks(colors);
  if (target === 'blender') return blenderChecks(colors, options?.blenderOptions);
  if (target === 'qt') return qtChecks(colors);
  if (isCompositor(target)) return compositorChecks(target, colors, options?.compositorOptions);
  if (target === 'helix') return helixChecks(colors, fields, options?.helixOptions);
  const root =
    target === 'starship'
      ? rgba(0, 0, 0, 0)
      : colors[
          isTerminal(target)
            ? 'background'
            : isGtk(target)
              ? gtkKey(target, 'windowBg')
              : target === 'vicinae'
                ? 'core.background'
                : target === 'btop'
                  ? 'main_bg'
                  : target === 'alacritty'
                    ? 'primary.background'
                    : target === 'foot'
                      ? 'background'
                      : target === 'emacs'
                        ? 'default.background'
                        : 'Window.BackgroundNormal'
        ];
  const backing = target === 'starship' || root.a < 1 ? rgba(0, 0, 0, 0) : root;
  const pairs = isTerminal(target)
    ? terminalChecks(target)
    : target === 'starship'
      ? Object.keys(colors)
          .filter((key) => !key.startsWith('palette.') && key.endsWith('.foreground'))
          .map((key) => [
            key.slice(0, -11).replaceAll('_', ' '),
            key,
            key.slice(0, -11) + '.background',
          ])
      : isGtk(target)
        ? GTK_CHECKS.map(([label, fg, bg]) => [label, gtkKey(target, fg), gtkKey(target, bg)])
        : target === 'foot'
          ? [
              ['Terminal text', 'foreground', 'background'],
              ['Selected text', 'selection-foreground', 'selection-background'],
              ['Cursor text', 'cursor.foreground', 'cursor.background'],
              ['Jump labels', 'jump-labels.foreground', 'jump-labels.background'],
              [
                'Scrollback indicator',
                'scrollback-indicator.foreground',
                'scrollback-indicator.background',
              ],
              [
                'Search without match',
                'search-box-no-match.foreground',
                'search-box-no-match.background',
              ],
              ['Search match', 'search-box-match.foreground', 'search-box-match.background'],
              ['URLs', 'urls', 'background'],
              ['Window title', 'csd.button-color', 'csd.color'],
            ]
          : target === 'emacs'
            ? [
                ['Buffer text', 'default.foreground', 'default.background'],
                ...[
                  'region',
                  'secondary-selection',
                  'mode-line',
                  'mode-line-inactive',
                  'header-line',
                  'line-number',
                  'line-number-current-line',
                  'minibuffer-prompt',
                  'shadow',
                  'highlight',
                  'hl-line',
                  'isearch',
                  'lazy-highlight',
                  'link',
                  'error',
                  'warning',
                  'success',
                  'font-lock-comment-face',
                  'font-lock-keyword-face',
                  'font-lock-string-face',
                  'font-lock-function-name-face',
                  'font-lock-type-face',
                  'font-lock-variable-name-face',
                  'font-lock-constant-face',
                ].map((face) => [
                  face.replaceAll('-', ' '),
                  `${face}.foreground`,
                  `${face}.background`,
                ]),
              ]
            : target === 'vicinae'
              ? [
                  ['Primary text', 'text.default', 'core.background'],
                  ['Muted text', 'text.muted', 'core.background'],
                  [
                    'Selected row text',
                    'list.item.selection.foreground',
                    'list.item.selection.background',
                  ],
                  [
                    'Selected row secondary text',
                    'list.item.selection.secondary_foreground',
                    'list.item.selection.background',
                  ],
                  ['Selected text', 'text.selection.foreground', 'text.selection.background'],
                  ['Search placeholder', 'text.placeholder', 'core.background'],
                  ['Button text', 'button.primary.foreground', 'button.primary.background'],
                  [
                    'Hovered button text',
                    'button.primary.hover.foreground',
                    'button.primary.hover.background',
                  ],
                  ['Tooltip text', 'tooltip.foreground', 'tooltip.background'],
                  ['Link text', 'text.links.default', 'core.background'],
                  ['Hovered row text', 'list.item.hover.foreground', 'list.item.hover.background'],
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
                ]
              : target === 'btop'
                ? [
                    ['Main text', 'main_fg', 'main_bg'],
                    ['Muted text', 'inactive_fg', 'main_bg'],
                    ['Box titles', 'title', 'main_bg'],
                    ['Shortcut text', 'hi_fg', 'main_bg'],
                    ['Selected process text', 'selected_fg', 'selected_bg'],
                    ['Followed process text', 'followed_fg', 'followed_bg'],
                    ['Paused banner text', 'proc_banner_fg', 'proc_pause_bg'],
                    ['Following banner text', 'proc_banner_fg', 'proc_follow_bg'],
                    ['Paused following banner text', 'proc_banner_fg', 'proc_banner_bg'],
                    ['Graph text', 'graph_text', 'main_bg'],
                    ['Process details', 'proc_misc', 'main_bg'],
                  ]
                : target === 'alacritty'
                  ? [
                      ['Terminal text', 'primary.foreground', 'primary.background'],
                      ['Bright text', 'primary.bright_foreground', 'primary.background'],
                      ['Dim text', 'primary.dim_foreground', 'primary.background'],
                      ['Cursor text', 'cursor.text', 'cursor.cursor'],
                      ['Vi cursor text', 'vi_mode_cursor.text', 'vi_mode_cursor.cursor'],
                      ['Selected text', 'selection.text', 'selection.background'],
                      [
                        'Search match text',
                        'search.matches.foreground',
                        'search.matches.background',
                      ],
                      [
                        'Focused match text',
                        'search.focused_match.foreground',
                        'search.focused_match.background',
                      ],
                      ['Hint label', 'hints.start.foreground', 'hints.start.background'],
                      ['Hint text', 'hints.end.foreground', 'hints.end.background'],
                      ['Search bar text', 'footer_bar.foreground', 'footer_bar.background'],
                      ['Line indicator', 'line_indicator.foreground', 'line_indicator.background'],
                    ]
                  : [
                      ['Window text', 'Window.ForegroundNormal', 'Window.BackgroundNormal'],
                      ['View text', 'View.ForegroundNormal', 'View.BackgroundNormal'],
                      ['Alternate row text', 'View.ForegroundNormal', 'View.BackgroundAlternate'],
                      ['Muted text', 'View.ForegroundInactive', 'View.BackgroundNormal'],
                      [
                        'Selected row text',
                        'Selection.ForegroundNormal',
                        'Selection.BackgroundNormal',
                      ],
                      [
                        'Selected row secondary text',
                        'Selection.ForegroundInactive',
                        'Selection.BackgroundNormal',
                      ],
                      ['Button text', 'Button.ForegroundNormal', 'Button.BackgroundNormal'],
                      ['Tooltip text', 'Tooltip.ForegroundNormal', 'Tooltip.BackgroundNormal'],
                      ['Link text', 'View.ForegroundLink', 'View.BackgroundNormal'],
                      ['Header text', 'Header.ForegroundNormal', 'Header.BackgroundNormal'],
                    ];
  const fieldMap = new Map(fields.map((field) => [field.key, field]));
  function runtimeColor(key: string, depth = 0): boolean {
    const field = fieldMap.get(key);
    if (!field || depth > 32) return true;
    return field.derived ? runtimeColor(field.derived.key, depth + 1) : !!field.nativeLiteral;
  }
  return pairs.map(([label, foreground, background], i) => {
    const pairBacking =
      target === 'vicinae' && label.startsWith('Hovered footer ')
        ? composite(colors['main_window.footer.background'], backing)
        : backing;
    const ratio =
      target === 'starship' &&
      (colors[foreground].a === 0 || runtimeColor(foreground) || runtimeColor(background))
        ? null
        : contrast(colors[foreground], colors[background], pairBacking);
    return {
      id: `${target}-${i}`,
      label,
      foreground,
      background,
      backing: pairBacking,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
