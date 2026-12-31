import { COMPOSITOR_SPECS } from './compositor-profile';
import { UMBRIEL_SPEC } from './umbriel-profile';
import { gtkEvidence } from './gtk-css';
import { FORMAT_EXTENSIONS, LIMITS, fail, type InputFile, type Format } from './types';
import { BTOP_KEYS } from './btop-profile';
import { parse } from 'smol-toml';
import { jsonObject, readJson } from './json-reader';
import { CLAUDE_BASES } from './claude-code-profile';

export function validateFiles(files: InputFile[]): void {
  if (!files.length || files.length > LIMITS.files)
    fail('FILE_LIMIT', 'Choose between one and eight theme files.');
  if (new Set(files.map((f) => f.id)).size !== files.length)
    fail('DUPLICATE_FILE_ID', 'The selected files have duplicate identifiers.');
  let total = 0;
  for (const f of files) {
    if (typeof f.id !== 'string' || !f.id || f.id.length > 256)
      fail('FILE_ID', 'Each local input needs a nonempty identifier of at most 256 characters.');
    if (!(f.bytes instanceof Uint8Array) || f.bytes.length > LIMITS.file)
      fail('FILE_LIMIT', 'Each theme file must be at most 1 MiB.', { file: f.name });
    if (!f.name || f.name.length > 255 || /[\\/\u0000]/.test(f.name))
      fail('FILENAME', 'Enter just the filename, up to 255 characters. Leave out the folder path.');
    total += f.bytes.length;
  }
  if (total > LIMITS.total) fail('FILE_LIMIT', 'Choose files that add up to 8 MiB or less.');
}
export function decode(file: InputFile): string {
  if (file.bytes.length > LIMITS.file) fail('FILE_LIMIT', 'Each theme file must be at most 1 MiB.');
  let text: string;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(file.bytes);
  } catch {
    fail('ENCODING', 'Save this file as UTF-8 text and try again.', { file: file.name });
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text))
    fail(
      'BINARY_INPUT',
      'Choose a plain text theme file. If you have an archive, unpack it first.',
      {
        file: file.name,
      },
    );
  return text.replace(/\r\n/g, '\n');
}
export function detect(text: string): { formats: Format[]; reasons: string[] } {
  if (
    /Yellow Pi Heroic color theme/.test(text) ||
    (/--body-background\s*:/.test(text) && /--(?:navbar-background|text-default)\s*:/.test(text))
  )
    return { formats: ['heroic'], reasons: ['Contains Heroic interface color variables.'] };
  if (
    /"widgets"\s*:/.test(text) &&
    /"colors"\s*:/.test(text) &&
    /"(?:Window|WindowText|fadeAmount|fadeColor)"\s*:/.test(text)
  )
    return { formats: ['prism'], reasons: ['Contains a Prism widget theme palette.'] };
  if (
    /Yellow Pi GIMP 3 interface colors/.test(text) ||
    (/@define-color\s+fg-color\s/.test(text) && /@define-color\s+bg-color\s/.test(text))
  )
    return { formats: ['gimp'], reasons: ['Contains GIMP 3 interface palette names.'] };
  if (
    /Yellow Pi Inkscape interface colors/.test(text) ||
    (/@define-color\s+theme_bg_color\s/.test(text) &&
      /#(?:InkRuler|InkscapeCanvas|ToolToolbar)\b/.test(text))
  )
    return { formats: ['inkscape'], reasons: ['Contains Inkscape interface palette and widgets.'] };
  if (
    (/^\s*\[decorations\]\s*$/m.test(text) &&
      /^\s*(?:bg_color|fg_color|border_color(?:_focused)?)\s*=/m.test(text)) ||
    /Yellow Pi DriftWM color fragment/.test(text)
  )
    return { formats: ['driftwm'], reasons: ['Contains DriftWM decoration colors.'] };
  if (/^\s*(?:playback_bar_bg|lyrics_current|progress_filled|selected_item)\s*=/m.test(text))
    return { formats: ['ytm-player'], reasons: ['Contains ytm-player theme overrides.'] };
  if (
    /Yellow Pi Walker palette/.test(text) ||
    (/@define-color\s+window_bg_color\s/.test(text) &&
      /@define-color\s+accent_bg_color\s/.test(text) &&
      /\.(?:box-wrapper|item-box)\b/.test(text))
  )
    return { formats: ['walker'], reasons: ['Contains Walker default-theme palette and widgets.'] };
  if (
    /^\s*\[(?:Background|Foreground|Color[0-7](?:Faint|Intense)?)\]\s*$/m.test(text) &&
    /^\s*Color\s*=\s*\d+\s*,\s*\d+\s*,\s*\d+/m.test(text)
  )
    return { formats: ['konsole'], reasons: ['Contains Konsole color-scheme sections.'] };
  if (
    /^\s*\[theme\.custom\]\s*$/m.test(text) &&
    /^\s*(?:sidebar_bg|panel_bg|surface0|accent)\s*=/m.test(text)
  )
    return { formats: ['herdr'], reasons: ['Contains Herdr custom theme colors.'] };
  if (
    /^\s*\[general\]\s*$/m.test(text) &&
    /^\s*\[text\]\s*$/m.test(text) &&
    /^\s*\[buffer\]\s*$/m.test(text)
  )
    return { formats: ['halloy'], reasons: ['Contains a Halloy custom theme.'] };
  if (/^\s*(?:default_color_[bf]g|history_text_recv_color_fg|list_color_fg)\s*=/m.test(text))
    return { formats: ['nchat'], reasons: ['Contains nchat color.conf settings.'] };
  if (
    /^\s*(?:\*|window|mainbox|inputbar|element(?:\.[\w-]+)*)\s*\{/m.test(text) &&
    /(?:background-color|text-color|selected-normal-background)\s*:/m.test(text)
  )
    return { formats: ['rofi'], reasons: ['Contains Rofi Rasi color properties.'] };
  if (
    /^\s*\[colors\]\s*(?:[#;].*)?$/m.test(text) &&
    /^\s*(?:background|text|message|prompt|placeholder|input|match|selection|selection-text|selection-match|counter|border)\s*=\s*[\da-f]{8}\s*(?:[#;].*)?$/im.test(
      text,
    )
  )
    return { formats: ['fuzzel'], reasons: ['Contains a Fuzzel RGBA color section.'] };
  if (/--color(?:=|\s)/.test(text) || /^(?:dark,|light,)?(?:fg|bg|hl|fg\+):/m.test(text.trim()))
    return { formats: ['fzf'], reasons: ['Contains fzf color options.'] };
  if (
    /^\s*(?:set|set-option|setw|set-window-option)\s+.*(?:status-style|window-style|pane-active-border-style|mode-style)\b/m.test(
      text,
    )
  )
    return { formats: ['tmux'], reasons: ['Contains tmux style options.'] };
  if (
    /^gui:\s*(?:#.*)?$/m.test(text) &&
    /^\s+(?:theme|authorColors|branchColorPatterns):/m.test(text)
  )
    return { formats: ['lazygit'], reasons: ['Contains a lazygit GUI theme.'] };
  if (
    /^\s*\[(?:mgr|manager|app|indicator|filetype|flavor|mode|which|confirm|spot|notify|pick|cmp|tasks)(?:\.[^\]]+)?\]/m.test(
      text,
    )
  )
    return { formats: ['yazi'], reasons: ['Contains Yazi theme sections.'] };
  if (
    /\bvim\.(?:api\.nvim_set_hl|g\.colors_name)\b/.test(text) ||
    /^\s*hi(?:ghlight)?!?\s+(?:[\w@.-]+\s+)+(?:guifg|guibg|guisp)=/m.test(text)
  )
    return { formats: ['neovim'], reasons: ['Contains Neovim colorscheme highlights.'] };
  if (/^\s*(?:\{|\/\/|\/\*)/.test(text)) {
    try {
      const doc = readJson(text);
      if (
        jsonObject(doc) &&
        jsonObject(doc.colors) &&
        typeof doc.name === 'string' &&
        ['accent', 'borderAccent', 'userMessageBg', 'mdHeading'].some((key) =>
          Object.hasOwn(doc.colors as object, key),
        )
      )
        return { formats: ['pi-agent'], reasons: ['Contains a Pi coding-agent theme.'] };
      if (
        jsonObject(doc) &&
        ['document', 'block_quote', 'heading', 'code_block'].some((key) => jsonObject(doc[key]))
      )
        return { formats: ['glow'], reasons: ['Contains a Charm Glow / Glamour JSON style.'] };
      if (
        jsonObject(doc) &&
        (doc.display ||
          doc.logo ||
          doc.modules ||
          (typeof doc.$schema === 'string' && doc.$schema.includes('fastfetch')))
      )
        return {
          formats: ['fastfetch'],
          reasons: ['Contains Fastfetch display, logo or module configuration.'],
        };
      if (jsonObject(doc) && jsonObject(doc.gui) && doc.gui.theme)
        return { formats: ['lazygit'], reasons: ['Contains a lazygit GUI theme.'] };
      if (
        jsonObject(doc) &&
        (jsonObject(doc.overrides) || (CLAUDE_BASES as readonly unknown[]).includes(doc.base))
      )
        return {
          formats: ['claude-code'],
          reasons: ['Contains Claude Code color overrides and a base preset.'],
        };
      if (jsonObject(doc) && Array.isArray(doc.themes) && typeof doc.author === 'string')
        return { formats: ['zed'], reasons: ['Contains a Zed theme family.'] };
      if (
        jsonObject(doc) &&
        (doc.tokenColors ||
          doc.semanticTokenColors ||
          doc.include ||
          (jsonObject(doc.colors) && Object.keys(doc.colors).some((key) => key.includes('.'))))
      )
        return {
          formats: ['vscode'],
          reasons: ['Contains an Antigravity IDE / VS Code color theme.'],
        };
      if (jsonObject(doc) && jsonObject(doc.theme) && (doc.theme.colors || doc.theme.tints))
        return {
          formats: ['brave'],
          reasons: ['Contains a Chromium theme manifest, shared by Brave and Brave Origin.'],
        };
    } catch {
      /* Other formats and malformed-input errors are handled below. */
    }
  }
  if (
    text.trimStart().startsWith('<') &&
    /<plist(?:\s|>)/.test(text) &&
    /<key>\s*settings\s*<\/key>/.test(text)
  )
    return {
      formats: ['bat'],
      reasons: [
        'Contains a TextMate theme, shared by bat and Codex. Choose Codex to preview its syntax colors.',
      ],
    };
  if (
    text.trimStart().startsWith('<') &&
    /<bpy(?:\s|>)/.test(text) &&
    /<Theme(?:\s|>|\/)/.test(text)
  )
    return { formats: ['blender'], reasons: ['Contains a Blender XML theme.'] };
  const formats: Format[] = [],
    reasons: string[] = [];
  const scroll =
    /^\s*(?:client\.(?:selected|pinned|sticky)(?:_focused)?\s|(?:jump_labels_(?:color|background)|workspace_labels_(?:color|background)|default_decoration)\s)/m.test(
      text,
    );
  const sway =
    /^\s*client\.(?:focused|focused_inactive|focused_tab_title|unfocused|urgent)\s/m.test(text) ||
    /^\s*output\s+.*\b(?:bg|background)\s+.*\bsolid_color\b/m.test(text) ||
    (/^\s*bar\s*[^\n]*\{/m.test(text) && /\b(?:focused_workspace|statusline)\s/.test(text));
  if (scroll || sway) {
    if (scroll) formats.push('scroll');
    else if (/^#.* — Sway colors\s*$/m.test(text)) formats.push('sway');
    else formats.push('sway', 'scroll');
    reasons.push(
      scroll
        ? 'Contains Scroll color settings.'
        : 'Sway and Scroll share these color settings; choose the source format.',
    );
  }
  if (/^\s*\[ColorScheme\]\s*(?:;.*)?$/m.test(text)) {
    formats.push('qt');
    reasons.push('Contains a qt5ct / qt6ct color scheme.');
  }
  if (
    /\bhl\s*\.\s*config\s*[({]/.test(text) ||
    /^\s*(?:col\.(?:active|inactive)_border|general:col\.(?:active|inactive)_border)\s*=/m.test(
      text,
    )
  ) {
    formats.push('hyprland');
    reasons.push('Contains Hyprland color settings.');
  }
  if (/^\s*(?:window\.(?:active|inactive|\*)\.|menu\.|osd\.|border\.color\s*:)/m.test(text)) {
    formats.push('labwc');
    reasons.push('Contains Labwc themerc settings.');
  }
  if (
    new RegExp(`^\\s*(?:${Object.keys(COMPOSITOR_SPECS.mango).join('|')})\\s*=`, 'm').test(text)
  ) {
    formats.push('mango');
    reasons.push('Contains Mango color settings.');
  }
  if (
    /^\s*(?:layout|focus-ring|tab-indicator)\s*\{/m.test(text) &&
    /(?:active-color|inactive-color|active-gradient|background-color)\s/.test(text)
  ) {
    formats.push('niri');
    reasons.push('Contains Niri layout colors.');
  }
  if (
    /^\s*\[Colors:(Window|View|Button|Selection|Tooltip|Complementary|Header)\]/m.test(text) &&
    /^\s*(?:BackgroundNormal|ForegroundNormal|DecorationFocus)\s*=/m.test(text)
  ) {
    formats.push('kde');
    reasons.push('Contains KDE color groups and color-role keys.');
  }
  if (/^\s*\[meta\]/m.test(text) && /(?:\[colors\.|^\s*colors\.)/m.test(text)) {
    formats.push('vicinae');
    reasons.push('Contains Vicinae metadata and color tables.');
  }
  if (new RegExp(`^\\s*theme\\[(?:${BTOP_KEYS.join('|')})\\]\\s*=`, 'm').test(text)) {
    formats.push('btop');
    reasons.push('Contains btop theme color assignments.');
  }
  if (
    /^\s*(?:palette\s*=\s*(?:0x[\da-f]+|0o[0-7]+|0b[01]+|\d+)\s*=|(?:foreground|background|cursor-color|selection-background)\s*=\s*[^\s"'])/im.test(
      text,
    ) &&
    !/^\s*\[/m.test(text)
  ) {
    formats.push('ghostty');
    reasons.push('Contains Ghostty color assignments.');
  }
  if (
    !sway &&
    !scroll &&
    /^\s*(?:foreground|background|color\d+|cursor|selection_background|active_tab_background)\s+(?![=])\S+/m.test(
      text,
    )
  ) {
    formats.push('kitty');
    reasons.push('Contains Kitty color directives.');
  }
  let wezterm =
    /^\s*\[colors\]\s*$/m.test(text) &&
    /^\s*(?:foreground|background|cursor_bg|ansi|brights)\s*=\s*["'\[]/m.test(text);
  let umbriel =
    /^\s*\[colors\.(?:border|overview)\]/m.test(text) || /^#.* — Umbriel colors\s*$/m.test(text);
  let starship =
    /^\s*\[palettes\./m.test(text) ||
    /^\s*(?:palette|success_symbol|error_symbol)\s*=\s*["']/m.test(text);
  let helix =
    /^\s*["'](?:ui\.|keyword["']|comment["']|string["'])/m.test(text) ||
    /^\s*inherits\s*=/m.test(text.split(/^\s*\[/m)[0]);
  let alacritty =
    /^\s*(?:\[\[?colors\.(?:primary|normal|bright|dim|cursor|vi_mode_cursor|selection|search|hints|footer_bar|line_indicator|indexed_colors)(?:\.|\])|colors\.(?:primary|normal|bright|dim)\.)/m.test(
      text,
    );
  let rio =
    /^\s*\[colors\]\s*$/m.test(text) &&
    /^\s*(?:vi-cursor|tabs-active|search-match-background|light-foreground)\s*=/m.test(text);
  try {
    const doc = parse(text, { maxDepth: LIMITS.depth, integersAsBigInt: true });
    if (
      doc.$schema === 'https://starship.rs/config-schema.json' ||
      typeof doc.palette === 'string' ||
      doc.palettes ||
      doc.character ||
      (doc.directory && typeof doc.directory === 'object' && 'style' in doc.directory)
    )
      starship = true;
    helix =
      typeof doc.inherits === 'string' ||
      !!(doc.palette && typeof doc.palette === 'object' && !Array.isArray(doc.palette)) ||
      Object.keys(doc).some(
        (key) =>
          key.startsWith('ui.') ||
          ['keyword', 'comment', 'string', 'function', 'constant', 'type', 'rainbow'].includes(key),
      );
    if (doc.colors && typeof doc.colors === 'object' && !Array.isArray(doc.colors))
      wezterm = ['foreground', 'background', 'ansi', 'brights', 'cursor_bg', 'tab_bar'].some(
        (key) => Object.hasOwn(doc.colors as object, key),
      );
    if (doc.colors && typeof doc.colors === 'object' && !Array.isArray(doc.colors))
      rio = ['vi-cursor', 'tabs-active', 'search-match-background', 'light-foreground'].some(
        (key) => Object.hasOwn(doc.colors as object, key),
      );
    if (rio) wezterm = false;
    if (doc.colors && typeof doc.colors === 'object' && !Array.isArray(doc.colors)) {
      const keys = Object.keys(doc.colors);
      const uniqueUmbriel = keys.some(
        (key) =>
          key !== 'background' &&
          (Object.hasOwn(UMBRIEL_SPEC, `colors.${key}`) || key === 'border' || key === 'overview'),
      );
      if (uniqueUmbriel) {
        umbriel = true;
        wezterm = false;
      } else if (keys.length === 1 && keys[0] === 'background') umbriel = true;
    }
    if (doc.colors && typeof doc.colors === 'object' && !Array.isArray(doc.colors))
      alacritty = [
        'primary',
        'normal',
        'bright',
        'dim',
        'cursor',
        'vi_mode_cursor',
        'selection',
        'search',
        'hints',
        'footer_bar',
        'line_indicator',
        'indexed_colors',
        'transparent_background_colors',
        'draw_bold_text_with_bright_colors',
      ].some((key) => Object.hasOwn(doc.colors as object, key));
    if (rio) alacritty = false;
  } catch {
    /* Keep header evidence so malformed themes receive a syntax error. */
  }
  if (wezterm) {
    formats.push('wezterm');
    reasons.push('Contains a WezTerm color scheme.');
  }
  if (rio) {
    formats.push('rio');
    reasons.push('Contains Rio terminal colors.');
  }
  if (umbriel) {
    formats.push('umbriel');
    reasons.push('Contains Umbriel palette settings.');
  }
  if (starship) {
    formats.push('starship');
    reasons.push('Contains Starship palette or prompt styles.');
  }
  if (helix) {
    formats.push('helix');
    reasons.push('Contains Helix syntax scopes, interface styles, or a named palette.');
  }
  if (alacritty) {
    formats.push('alacritty');
    reasons.push('Contains Alacritty terminal color tables.');
  }
  if (/^\s*\[color\]\s*(?:[#;].*)?$/m.test(text)) {
    formats.push('cava');
    reasons.push('Contains a Cava color section.');
  }
  if (
    /^\s*\[(?:colors-dark|colors-light|colors)\]\s*(?:[#;].*)?$/m.test(text) &&
    /^\s*(?:background|foreground|regular[0-7]|bright[0-7]|cursor|alpha|[0-9]+)\s*=\s*(?:[0-9a-f]{6}\b|[0-9.]+\s*$)/im.test(
      text,
    )
  ) {
    formats.push('foot');
    reasons.push('Contains a Foot terminal palette.');
  }
  if (/^\s*\((?:deftheme|custom-theme-set-faces)\s/m.test(text)) {
    formats.push('emacs');
    reasons.push('Contains an Emacs Custom theme.');
  }
  const gtk = gtkEvidence(text);
  if (gtk.length) {
    formats.push(...gtk);
    reasons.push('Contains GTK palette CSS.');
  }
  return { formats, reasons };
}
export function safeFilename(name: string, target: Format): string {
  if (target === 'emacs') return `${emacsThemeId(name)}-theme.el`;
  let base = name
    .normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069<>:"/\\|?*]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/^[. -]+|[. -]+$/g, '')
    .slice(0, 80);
  if (!base || /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i.test(base)) base = 'theme';
  return `${base}-${target}.${FORMAT_EXTENSIONS[target]}`;
}
export function emacsThemeId(name: string): string {
  const id = name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
  return !id || id === 'user' || /^\d/.test(id) ? `yellow-pi-${id || 'theme'}` : id;
}
export const textFile = (name: string, text: string, id = name): InputFile => ({
  name,
  id,
  bytes: new TextEncoder().encode(text),
});
