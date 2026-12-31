import { isTui, tuiTerminal } from './tui-profile';
import { editorTerminal } from './editor-profile';
import { zedTerminal } from './zed-profile';
import { neovimTerminal } from './neovim-profile';
import { BLENDER_TERMINAL } from './blender-profile';
import { batTerminal } from './bat-profile';
import { claudeTerminal } from './claude-code-profile';
import { codexTerminal } from './codex-profile';
import { braveTerminal, isBrave } from './brave-profile';
import { isCompositor, compositorTerminal } from './compositor-profile';
import { QT_GTK, QT_TERMINAL, qtTemplate, qtSourceKey, type QtRole } from './qt-profile';
import { isGraphics } from './graphics-profile';
import { launcherAsDesktop, isLauncher } from './launcher-profile';
import {
  isNewPalette,
  isTerminal,
  TERMINAL_MAP,
  terminalIndex,
  nativeAnsiKey,
} from './terminal-profile';
import { starshipTerminal } from './starship-profile';
import { helixStyleKeys } from './helix-profile';
import {
  isGtk,
  gtkKey,
  GTK_ROLES,
  GTK_KDE,
  GTK_VIC,
  GTK_TERMINAL,
  fixedGtkValue,
  type GtkRole,
} from './gtk-profile';
import { completeAlacritty } from '../adapters/alacritty';
import {
  ALACRITTY_FROM_BTOP,
  ALACRITTY_FROM_KDE,
  ALACRITTY_FROM_VIC,
  ANSI_NAMES,
} from './alacritty-profile';
import { EMACS_TO_TERMINAL, FOOT_TO_TERMINAL, footIndexedKey } from './extended-profiles';
import type { Format, NativeTheme, Value } from './types';
import { fuzzelTerminal } from './fuzzel-profile';
import { applicationTerminal, isApplication } from './application-profile';

export const extendedFormat = (format: Format) =>
  isTui(format) ||
  isApplication(format) ||
  format === 'fuzzel' ||
  format === 'qt' ||
  format === 'blender' ||
  format === 'bat' ||
  format === 'codex' ||
  format === 'claude-code' ||
  format === 'antigravity-ide' ||
  format === 'vscode' ||
  format === 'zed' ||
  format === 'neovim' ||
  isBrave(format) ||
  isCompositor(format) ||
  format === 'cava' ||
  format === 'foot' ||
  format === 'emacs' ||
  format === 'helix' ||
  isGtk(format) ||
  isGraphics(format) ||
  isLauncher(format) ||
  isNewPalette(format);
const fixed = (value: Value): Value => ({
  ...value,
  cellReference: undefined,
  nativeLiteral: undefined,
  derived: undefined,
  gtkExpression: undefined,
});
export function terminalBridge(source: NativeTheme): Record<string, Value> {
  source = launcherAsDesktop(source);
  if (source.format === 'alacritty') return source.colors;
  const mapped: Record<string, Value> = Object.create(null);
  if (isTerminal(source.format)) {
    for (const [key, role] of Object.entries(TERMINAL_MAP[source.format]))
      if (!mapped[role]) mapped[role] = fixed(source.colors[key]);
    for (const [key, value] of Object.entries(source.colors)) {
      const index = terminalIndex(source.format, key);
      if (index !== undefined && index >= 16) mapped[`indexed.${index}`] = fixed(value);
    }
  }
  if (isCompositor(source.format)) Object.assign(mapped, compositorTerminal(source));
  if (source.format === 'antigravity-ide' || source.format === 'vscode')
    Object.assign(mapped, editorTerminal(source));
  if (source.format === 'zed') Object.assign(mapped, zedTerminal(source));
  if (source.format === 'neovim') Object.assign(mapped, neovimTerminal(source));
  if (source.format === 'bat') Object.assign(mapped, batTerminal(source));
  if (source.format === 'codex') Object.assign(mapped, codexTerminal(source));
  if (source.format === 'claude-code') Object.assign(mapped, claudeTerminal(source));
  if (isBrave(source.format)) Object.assign(mapped, braveTerminal(source));
  if (source.format === 'blender') {
    for (const [role, key] of Object.entries(BLENDER_TERMINAL))
      mapped[role] = fixed(source.colors[key]);
  }
  if (source.format === 'qt') {
    for (const [role, key] of Object.entries(QT_TERMINAL))
      mapped[key] = fixed(source.colors[qtSourceKey(role as QtRole)]);
  }
  if (isTui(source.format)) Object.assign(mapped, tuiTerminal(source));
  if (isApplication(source.format)) Object.assign(mapped, applicationTerminal(source));
  if (source.format === 'fuzzel') Object.assign(mapped, fuzzelTerminal(source));
  if (source.format === 'starship') Object.assign(mapped, starshipTerminal(source.colors));
  if (source.format === 'helix') {
    for (const [role, scope, property] of [
      ['primary.background', 'ui.background', 'background'],
      ['primary.foreground', 'ui.text', 'foreground'],
      ['primary.dim_foreground', 'comment', 'foreground'],
      ['selection.background', 'ui.selection', 'background'],
      ['selection.text', 'ui.selection', 'foreground'],
      ['cursor.cursor', 'ui.cursor', 'background'],
      ['cursor.text', 'ui.cursor', 'foreground'],
      ['footer_bar.background', 'ui.statusline', 'background'],
      ['footer_bar.foreground', 'ui.statusline', 'foreground'],
      ['normal.red', 'error', 'foreground'],
      ['normal.green', 'string', 'foreground'],
      ['normal.yellow', 'warning', 'foreground'],
      ['normal.blue', 'keyword', 'foreground'],
      ['normal.magenta', 'constant', 'foreground'],
      ['normal.cyan', 'type', 'foreground'],
    ] as const) {
      const key = helixStyleKeys(source.helixOptions, scope)[property];
      const value = source.colors[key];
      if (value?.color.a) mapped[role] = fixed(value);
    }
  }
  const mapping =
    source.format === 'foot'
      ? FOOT_TO_TERMINAL
      : source.format === 'emacs'
        ? EMACS_TO_TERMINAL
        : source.format === 'kde'
          ? ALACRITTY_FROM_KDE
          : source.format === 'vicinae'
            ? ALACRITTY_FROM_VIC
            : source.format === 'btop'
              ? ALACRITTY_FROM_BTOP
              : {};
  for (const [key, sourceKey] of Object.entries(mapping))
    if (
      source.colors[sourceKey] &&
      (source.colors[sourceKey].color.a || key === 'primary.background')
    )
      mapped[key] = fixed(source.colors[sourceKey]);
  if (isGtk(source.format))
    for (const [role, key] of Object.entries(GTK_TERMINAL))
      mapped[key] = fixed(source.colors[gtkKey(source.format, role as GtkRole)]);
  if (source.format === 'foot')
    for (const [key, value] of Object.entries(source.colors))
      if (footIndexedKey(key)) mapped[key] = fixed(value);
  if (source.format === 'emacs') {
    const syntax: Record<string, string> = {
      red: 'error',
      green: 'font-lock-string-face',
      yellow: 'warning',
      blue: 'font-lock-keyword-face',
      magenta: 'font-lock-constant-face',
      cyan: 'font-lock-variable-name-face',
    };
    for (const [color, face] of Object.entries(syntax))
      if (source.colors[`ansi-color-${color}.foreground`].origin !== 'explicit')
        mapped[`normal.${color}`] = fixed(source.colors[`${face}.foreground`]);
  }
  if (source.format === 'cava') {
    mapped['primary.background'] = fixed(source.colors.background);
    mapped['primary.foreground'] = fixed(source.colors.foreground);
    const prefix = source.cavaOptions?.gradient
      ? 'gradient_color_'
      : source.cavaOptions?.horizontalGradient
        ? 'horizontal_gradient_color_'
        : null;
    const stops = prefix
      ? Array.from({ length: 7 }, (_, i) => source.colors[prefix + (i + 1)]).filter(
          (value) => value.color.a,
        )
      : [source.colors.foreground];
    const start = stops[0] ?? source.colors.foreground,
      mid = stops[Math.floor((stops.length - 1) / 2)] ?? start,
      end = stops.at(-1) ?? start;
    for (const [name, value] of Object.entries({
      green: start,
      cyan: start,
      yellow: mid,
      blue: mid,
      magenta: end,
      red: end,
    }))
      mapped[`normal.${name}`] = fixed(value);
  }
  return completeAlacritty(mapped, { variant: source.variant });
}

export function mapExtended(
  target: Format,
  source: NativeTheme,
  terminal: Record<string, Value>,
): Record<string, Value> {
  source = launcherAsDesktop(source);
  if (source.format === target) return source.colors;
  const mapped: Record<string, Value> = Object.create(null);
  const copy = (dest: string, from: string) => {
    if (terminal[from]) mapped[dest] = fixed(terminal[from]);
  };
  if (isTerminal(target)) {
    for (const [key, role] of Object.entries(TERMINAL_MAP[target])) copy(key, role);
    for (const [key, value] of Object.entries(terminal))
      if (/^indexed\.\d+$/.test(key))
        mapped[nativeAnsiKey(target, Number(key.slice(8)))] = fixed(value);
  } else if (isGtk(target)) {
    if (source.format === 'qt' || source.format === 'blender') {
      const palette = source.format === 'qt' ? source.colors : qtTemplate(source, terminal);
      for (const [role, gtkRole] of Object.entries(QT_GTK))
        mapped[gtkKey(target, gtkRole)] = fixed(palette[qtSourceKey(role as QtRole)]);
      mapped[gtkKey(target, 'unfocusedBg')] = fixed(palette['Inactive.Window']);
      mapped[gtkKey(target, 'unfocusedFg')] = fixed(palette['Inactive.WindowText']);
      mapped[gtkKey(target, 'disabledBg')] = fixed(palette['Disabled.Window']);
      return mapped;
    }
    const mapping =
      source.format === 'kde' ? GTK_KDE : source.format === 'vicinae' ? GTK_VIC : GTK_TERMINAL;
    for (const role of Object.keys(GTK_ROLES) as GtkRole[]) {
      const from = isGtk(source.format) ? gtkKey(source.format, role) : mapping[role];
      if (!from) continue;
      const value =
        isGtk(source.format) || source.format === 'kde' || source.format === 'vicinae'
          ? source.colors[from]
          : terminal[from];
      if (value) mapped[gtkKey(target, role)] = fixedGtkValue(value);
    }
  } else if (target === 'foot') {
    for (const [from, dest] of Object.entries(FOOT_TO_TERMINAL)) copy(dest, from);
    copy('urls', 'normal.blue');
    copy('flash', 'normal.yellow');
    for (const [key, value] of Object.entries(terminal))
      if (footIndexedKey(key)) mapped[key] = fixed(value);
  } else if (target === 'cava') {
    copy('background', 'primary.background');
    copy('foreground', 'primary.foreground');
    copy('gradient_color_1', 'normal.blue');
    copy('gradient_color_2', 'normal.cyan');
    copy('gradient_color_3', 'normal.green');
    copy('gradient_color_4', 'normal.yellow');
    copy('gradient_color_5', 'normal.red');
  } else if (target === 'emacs') {
    for (const [from, dest] of Object.entries(EMACS_TO_TERMINAL))
      if (!mapped[dest]) copy(dest, from);
    const syntax: Record<string, string> = {
      'font-lock-keyword-face': 'blue',
      'font-lock-string-face': 'green',
      'font-lock-function-name-face': 'blue',
      'font-lock-type-face': 'yellow',
      'font-lock-variable-name-face': 'cyan',
      'font-lock-constant-face': 'magenta',
      'font-lock-builtin-face': 'magenta',
      error: 'red',
      warning: 'yellow',
      success: 'green',
      link: 'blue',
      'link-visited': 'magenta',
      'minibuffer-prompt': 'blue',
    };
    for (const [face, color] of Object.entries(syntax))
      copy(`${face}.foreground`, `normal.${color}`);
    for (const name of ANSI_NAMES)
      for (const prefix of ['', 'bright-'])
        copy(`ansi-color-${prefix}${name}.background`, `${prefix ? 'bright' : 'normal'}.${name}`);
    for (const face of [
      'font-lock-comment-face',
      'font-lock-comment-delimiter-face',
      'font-lock-doc-face',
      'line-number',
    ])
      copy(`${face}.foreground`, 'primary.dim_foreground');
    const gui =
      source.format === 'kde'
        ? {
            'mode-line.background': 'Header.BackgroundNormal',
            'mode-line.foreground': 'Header.ForegroundNormal',
            'mode-line-inactive.foreground': 'Header.ForegroundInactive',
            'fringe.background': 'View.BackgroundAlternate',
            'region.background': 'Selection.BackgroundNormal',
            'region.foreground': 'Selection.ForegroundNormal',
          }
        : source.format === 'vicinae'
          ? {
              'mode-line.background': 'main_window.footer.background',
              'mode-line.foreground': 'core.foreground',
              'mode-line-inactive.foreground': 'text.muted',
              'fringe.background': 'core.background',
              'region.background': 'text.selection.background',
              'region.foreground': 'text.selection.foreground',
            }
          : {};
    for (const [key, from] of Object.entries(gui))
      if (source.colors[from]) mapped[key] = fixed(source.colors[from]);
  }
  return mapped;
}
