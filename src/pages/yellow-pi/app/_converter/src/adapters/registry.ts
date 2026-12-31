import { parseFzf } from './fzf';
import { parseLauncher, launcherColor, launcherColorText } from './launchers';
import { isLauncher } from '../core/launcher-profile';
import { parseGraphics } from './graphics';
import { isGraphics } from '../core/graphics-profile';
import { parseFuzzel } from './fuzzel';
import { parseFastfetch } from './fastfetch';
import { parseLazygit } from './lazygit';
import { parseTmux } from './tmux';
import { parseYazi } from './yazi';
import { isTui, tuiColor, tuiColorText } from '../core/tui-profile';
import { parseAntigravityIde } from './antigravity-ide';
import { parseZed } from './zed';
import { parseNeovim, neovimColor } from './neovim';
import { zedColor, zedColorText } from '../core/zed-profile';
import { editorColor, editorColorText } from '../core/editor-profile';
import { parseBlender } from './blender';
import { parseBat } from './bat';
import { parseCodex } from './codex';
import { parseClaudeCode } from './claude-code';
import { codexColor } from '../core/codex-profile';
import { claudeColor, claudeColorText } from '../core/claude-code-profile';
import { parseBrave } from './brave';
import { braveColorEdit, isBrave } from '../core/brave-profile';
import { batColor, batColorText } from '../core/bat-profile';
import { blenderColor, blenderColorText } from '../core/blender-profile';
import { parseHyprland } from './hyprland';
import { parseQt, qtPaletteColor } from './qt';
import { parseLabwc } from './labwc';
import { parseMango } from './mango';
import { parseNiri } from './niri';
import { parseSway, swayColor } from './sway';
import { parseUmbriel } from './umbriel';
import { isCompositor, isSway, compositorColor, rgbaHex } from '../core/compositor-profile';
import { parseGhostty } from './ghostty';
import { parseKitty } from './kitty';
import { parseWezterm } from './wezterm';
import { parseStarship, starshipColor } from './starship';
import { parseHelix } from './helix';
import { helixColor } from '../core/helix-profile';
import { terminalColor, terminalColorText } from './terminal';
import { isTerminal } from '../core/terminal-profile';
import { parseGtk } from './gtk';
import { parseGtkColor, gtkColorText } from '../core/gtk-color';
import { isGtk } from '../core/gtk-profile';
import { parseKde } from './kde';
import { parseVicinae } from './vicinae';
import { parseBtop, parseBtopColor } from './btop';
import { parseAlacritty, parseAlacrittyColor } from './alacritty';
import { cavaColor, cavaColorText, parseCava } from './cava';
import { footColor, footColorText, parseFoot } from './foot';
import { emacsColor, parseEmacs } from './emacs';
import { parseQtColor, rgba, toHex } from '../core/color';
import { btopColorText } from './btop';
import type { Format, InputFile, Options, Value } from '../core/types';
import { fuzzelColor, fuzzelColorText } from '../core/fuzzel-profile';
import { parseApplication } from './application-themes';
import { applicationColor, applicationColorText, isApplication } from '../core/application-profile';

export function parseNative(
  format: Format,
  file: InputFile,
  files: InputFile[] = [file],
  options: Partial<Options> = {},
) {
  if (isGraphics(format)) return parseGraphics(format, file, files);
  if (isLauncher(format)) return parseLauncher(format, file);
  if (isApplication(format)) return parseApplication(format, file);
  switch (format) {
    case 'fzf':
      return parseFzf(file);
    case 'fuzzel':
      return parseFuzzel(file);
    case 'fastfetch':
      return parseFastfetch(file);
    case 'lazygit':
      return parseLazygit(file);
    case 'tmux':
      return parseTmux(file);
    case 'yazi':
      return parseYazi(file);
    case 'claude-code':
      return parseClaudeCode(file);
    case 'codex':
      return parseCodex(file);
    case 'antigravity-ide':
    case 'vscode':
      return parseAntigravityIde(file, files, options.replaceParent, format);
    case 'zed':
      return parseZed(file, options.sourceTheme);
    case 'neovim':
      return parseNeovim(file, files);
    case 'brave':
    case 'brave-origin':
      return parseBrave(file, format);
    case 'sway':
    case 'scroll':
      return parseSway(file, format, files, options.replaceParent);
    case 'umbriel':
      return parseUmbriel(file, files, options.replaceParent);
    case 'blender':
      return parseBlender(file);
    case 'bat':
      return parseBat(file);
    case 'qt':
      return parseQt(file);
    case 'hyprland':
      return parseHyprland(file, files, options.replaceParent);
    case 'labwc':
      return parseLabwc(file);
    case 'mango':
      return parseMango(file, files, options.replaceParent);
    case 'niri':
      return parseNiri(file, files, options.replaceParent);
    case 'helix':
      return parseHelix(file, files, options.replaceParent);
    case 'ghostty':
      return parseGhostty(file);
    case 'kitty':
      return parseKitty(file);
    case 'wezterm':
      return parseWezterm(file);
    case 'starship':
      return parseStarship(file);
    case 'gtk3':
    case 'gtk4':
      return parseGtk(file, format, options.sourceVariant);
    case 'kde':
      return parseKde(file);
    case 'vicinae':
      return parseVicinae(file, files, options.replaceParent);
    case 'btop':
      return parseBtop(file);
    case 'alacritty':
      return parseAlacritty(file);
    case 'cava':
      return parseCava(file);
    case 'foot':
      return parseFoot(file, options.sourceVariant);
    case 'emacs':
      return parseEmacs(file, options.sourceVariant);
  }
}
export function parseColorEdit(
  format: Format,
  key: string,
  input: string,
): Pick<Value, 'color' | 'nativeLiteral' | 'cellReference'> {
  if (isGraphics(format)) return { color: parseGtkColor(input, 'gtk3') };
  if (isLauncher(format)) return { color: launcherColor(format, input) };
  if (format === 'zed') return { color: zedColor(input) };
  if (format === 'neovim') return neovimColor(input);
  if (isTui(format)) return tuiColor(input, format);
  if (isApplication(format)) return { color: applicationColor(input, format, key) };
  if (format === 'fuzzel') return { color: fuzzelColorTextInput(input) };
  if (format === 'blender') return { color: blenderColor(key, input, true) };
  if (format === 'bat') return batColor(input);
  if (format === 'codex') return codexColor(input, key);
  if (format === 'claude-code') return claudeColor(input);
  if (format === 'antigravity-ide' || format === 'vscode') return { color: editorColor(input) };
  if (isBrave(format)) return { color: braveColorEdit(input) };
  if (format === 'qt') return { color: qtPaletteColor(input) };
  if (isSway(format)) return { color: swayColor(input, key) };
  if (format === 'umbriel') return { color: compositorColor(input, format) };
  if (isCompositor(format))
    return { color: compositorColor(input, input.startsWith('0x') ? format : 'niri') };
  if (isTerminal(format)) {
    // The editor carries background opacity in an ARGB value. The native
    // Ghostty/Kitty serializers split it into RGB plus the opacity setting.
    if (
      (format === 'ghostty' || format === 'kitty') &&
      key === 'background' &&
      /^#?[\da-f]{8}$/i.test(input.trim())
    )
      return { color: parseQtColor(input) };
    const color =
      format === 'wezterm' && key === 'selection_fg' && input.trim() === 'none'
        ? rgba(0, 0, 0, 0)
        : terminalColor(input, format, key);
    // WezTerm treats fully transparent selection text as the cell foreground.
    if (format === 'wezterm' && key === 'selection_fg' && color.a === 0)
      return { color, nativeLiteral: 'none', cellReference: 'CellForeground' };
    return { color };
  }
  if (format === 'starship') return { color: starshipColor(input) };
  if (format === 'helix') {
    const value = helixColor(input, /^palette\.[^.]+$/.test(key));
    // A typed terminal name becomes a fixed color, so a same-named palette
    // entry cannot silently change the edit when the output is re-imported.
    return {
      color: value.color,
      nativeLiteral:
        value.nativeLiteral === 'default' || /^\+?\d+$/.test(value.nativeLiteral ?? '')
          ? value.nativeLiteral
          : undefined,
    };
  }
  switch (format) {
    case 'gtk3':
    case 'gtk4':
      return { color: parseGtkColor(input, format) };
    case 'cava':
      return cavaColor(input, key);
    case 'foot':
      return { color: footColor(input, key) };
    case 'emacs':
      return { color: emacsColor(input) };
    case 'alacritty':
      return { color: parseAlacrittyColor(input) };
    case 'btop':
      return { color: parseBtopColor(input, key) };
    default:
      return { color: parseQtColor(input) };
  }
}
export function nativeColorText(
  format: Format,
  key: string,
  value: Pick<Value, 'color' | 'nativeLiteral'>,
): string {
  if (isGraphics(format)) return gtkColorText(value.color);
  if (isLauncher(format)) return launcherColorText(format, value.color);
  if (isTui(format)) return tuiColorText(value);
  if (isApplication(format))
    return value.nativeLiteral === 'default'
      ? ''
      : value.nativeLiteral === 'reset'
        ? 'reset'
        : format === 'konsole' && key === 'Background'
          ? toHex(value.color)
          : applicationColorText(format, value.color);
  if (format === 'fuzzel') return fuzzelColorText(value.color);
  if (format === 'zed') return zedColorText(value.color);
  if (format === 'neovim') return value.nativeLiteral ?? toHex(value.color);
  if (format === 'blender') return blenderColorText(key, value.color);
  if (format === 'bat') return batColorText(value);
  if (format === 'codex') return batColorText(value);
  if (format === 'claude-code') return claudeColorText(value);
  if (format === 'antigravity-ide' || format === 'vscode') return editorColorText(value.color);
  if (isCompositor(format)) return rgbaHex(value.color);
  if ((format === 'ghostty' || format === 'kitty') && key === 'background')
    return toHex(value.color);
  if (isTerminal(format)) return terminalColorText(format, key, value);
  if (format === 'starship' && value.nativeLiteral) return value.nativeLiteral;
  if (format === 'helix' && value.nativeLiteral) return value.nativeLiteral;
  if (isGtk(format)) return gtkColorText(value.color);
  if (format === 'cava') return cavaColorText(key, value);
  if (format === 'foot') return footColorText(key, value.color);
  return format === 'btop' ? btopColorText(key, value.color) : toHex(value.color);
}

// The editor uses Yellow Pi's #AARRGGBB convention while native Fuzzel files
// use RRGGBBAA without a prefix.
function fuzzelColorTextInput(input: string) {
  const value = input.trim();
  return /^#[\da-f]{8}$/i.test(value) ? parseQtColor(value) : fuzzelColor(value);
}
