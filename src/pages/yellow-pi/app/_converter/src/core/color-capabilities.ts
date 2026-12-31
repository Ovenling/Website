import blender from './blender-schema.json' with { type: 'json' };
import type { Format } from './types';

export type ColorOpacity = 'none' | 'alpha' | 'setting';

// Capabilities describe what the destination can preserve, independent of the
// current color. An empty/default terminal color is not an alpha channel.
export function colorOpacity(format: Format, key: string): ColorOpacity {
  switch (format) {
    case 'blender':
      return (blender.fields as Record<string, { channels: number }>)[key]?.channels === 4
        ? 'alpha'
        : 'none';
    case 'ghostty':
    case 'kitty':
      return key === 'background' ? 'setting' : 'none';
    case 'foot':
      return key === 'background' || key === 'flash'
        ? 'setting'
        : key.startsWith('csd.')
          ? 'alpha'
          : 'none';
    case 'wezterm':
      return key === 'selection_fg' || key === 'selection_bg' ? 'alpha' : 'none';
    case 'konsole':
      return key === 'Background' ? 'setting' : 'none';
    case 'rio':
    case 'rofi':
    case 'driftwm':
    case 'walker':
      return 'alpha';
    case 'sway':
    case 'scroll':
      return key.startsWith('output.') ? 'none' : 'alpha';
    case 'kde':
    case 'antigravity-ide':
    case 'vscode':
    case 'zed':
    case 'brave':
    case 'brave-origin':
    case 'vicinae':
    case 'fuzzel':
    case 'gtk3':
    case 'gimp':
    case 'inkscape':
    case 'heroic':
    case 'prism':
    case 'gtk4':
    case 'qt':
    case 'hyprland':
    case 'labwc':
    case 'mango':
    case 'niri':
    case 'umbriel':
      return 'alpha';
    case 'alacritty':
    case 'neovim':
    case 'bat':
    case 'fzf':
    case 'fastfetch':
    case 'lazygit':
    case 'tmux':
    case 'yazi':
    case 'codex':
    case 'claude-code':
    case 'btop':
    case 'cava':
    case 'emacs':
    case 'helix':
    case 'starship':
    case 'glow':
    case 'herdr':
    case 'halloy':
    case 'nchat':
    case 'pi-agent':
    case 'ytm-player':
      return 'none';
  }
}
