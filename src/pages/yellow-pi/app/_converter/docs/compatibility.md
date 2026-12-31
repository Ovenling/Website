# Compatibility contracts

These are **implementation profiles**, not a claim of release-wide native compatibility. The design's native rendering, cross-browser, accessibility, and performance acceptance gates remain separate.

## Neovim, VS Code and Zed

All three are source and destination formats, with native-path color editing, Undo/Redo,
approximate responsive previews, contrast checks and deterministic exports. Source code is
parsed as inert data in the browser worker. No editor process, remote include, uploaded script
or extension code is executed. Color exports are reparsed and compared before download.

**VS Code** shares the Antigravity IDE JSON/JSONC adapter: arbitrary workbench color IDs,
TextMate foreground/background and font styles, semantic token selectors and styles,
light/dark/high-contrast type, semantic-highlighting setting, and uploaded local theme includes
or TextMate files. Because the formats are indistinguishable, automatic detection chooses
VS Code; explicitly choose Antigravity for its label and installation guidance. The File tab
shows native theme JSON. Download creates a theme-only VSIX with no executable extension code.
Run **Extensions: Install from VSIX…**, then **Preferences: Color Theme**. Generated text colors
are adjusted when needed to meet checked contrast pairs; imported native colors are not changed
without an edit. This is color-theme support, not settings.json, keybindings, icon themes or
complete extension/VSIX import. Detailed selector/include limits are in the existing
[Antigravity contract](#antigravity-ide).

**Zed** reads JSON/JSONC families with `name`, `author`, and named light/dark `themes`.
The family selector chooses which member to inspect/edit and participates in Undo/Redo.
The profile covers all 138 scalar colors in the v0.2.0 schema, arbitrary syntax scope names
and their foreground/background, font style/weight, player cursor/background/selection arrays,
accents, and background appearance. Hex colors support RGB and RGBA. Export retains family
metadata, supported syntax styles and the other family members' supported content. Unknown
settings are reported and omitted; original formatting is not retained. Missing/null colors in
the selected member become explicit illustrative palette fallbacks, not claims about native
version-dependent defaults. The preview does not simulate window blur, OS decorations, fonts,
language grammars or collaborative sessions. Save JSON in `~/.config/zed/themes/`, then choose
the member with **theme selector: toggle** (`Ctrl+K Ctrl+T` on Linux/Windows, `Cmd+K Cmd+T` on macOS).
Do not overwrite an existing family without preserving a copy.

**Neovim** reads literal global `vim.api.nvim_set_hl(0, name, attrs)` calls, local function aliases,
literal palettes, uploaded `require` palette modules, `vim.cmd` strings containing supported
Vimscript, background/colorscheme-name assignments and 16 terminal colors. Literal `.vim`
files support `:highlight` definitions, links/clear/default, GUI colors/styles, numeric cterm
indices, background and terminal-color assignments. Lua replacement/update/default semantics
are supported within the supplied definitions. Imported links are flattened; linked attributes,
styles, special underline color, blend and cterm data survive export. `fg`/`bg` aliases require
an earlier explicit Normal definition. The bundled 707-name color map comes from Neovim 0.12.4;
RGB and `NONE` are supported, but RGBA highlights are not. Cross-format alpha is composited over
the source background with a warning; a `NONE` terminal default cannot be inferred from the file.
Missing groups use illustrative related colors. Runtime default groups, plugin/theme setup
functions, computed expressions, loops/conditionals, callbacks, namespaces, configuration and
font selection are not interpreted. Unsupported executable constructs fail rather than run.
Palette includes resolve only among uploaded files; missing/ambiguous/cyclic modules fail.

Download a standalone `.lua` colorscheme into `~/.config/nvim/colors/`, then run
`:colorscheme <downloaded-filename-without-.lua>`. Use the filename, not the display name.
Do not replace `init.lua`. The preview covers tabs, syntax, line numbers, completion, a floating
help window, selection/search, diagnostics, status and command lines; it is not a running editor.
To check generated schemes, load them in Neovim with `--clean -n -i NONE --headless`
and compare GUI highlights, terminal colors and fixture styles through the native API.
VS Code and Zed previews cover the format and schema, not native rendering.

Primary references: [Neovim highlight API](https://neovim.io/doc/user/api/#nvim_set_hl()),
[Neovim colorschemes](https://neovim.io/doc/user/syntax/#colorscheme),
[VS Code color themes](https://code.visualstudio.com/api/extension-guides/color-theme),
[VS Code theme colors](https://code.visualstudio.com/api/references/theme-color),
[Zed theme schema](https://zed.dev/schema/themes/v0.2.0.json),
[Zed theme extensions](https://zed.dev/docs/extensions/themes), and
[Zed appearance](https://zed.dev/docs/appearance).

## GIMP and Inkscape

Both profiles convert **interface colors**, not document colors, SVG drawings, `.gpl` drawing
palettes, arbitrary widget layouts, icons or image assets. They read GTK 3 `@define-color`
palettes and bounded GTK color expressions. Choose the application explicitly for ambiguous
generic CSS. Named helper colors are retained. Referenced stylesheets must be uploaded together:
quoted `@import` paths resolve only among supplied local files, in declaration order, with
cycle/missing/ambiguous dependency checks. Network URLs are rejected. Input CSS is never
injected into the browser or copied into exports; resolved literal colors and original override
bindings are emitted. This local dependency support is specific to these two profiles; the
generic GTK profiles still reject imports.

- **GIMP 3.2:** 17 native Default-theme names, including `fg-color`, `bg-color`, widget,
  selection, borders, disabled text, scrollbars and rulers. Sparse imports use the official
  Default light/dark values; a gray/grey-named input uses Default Gray fallbacks. Gray remains
  a palette, not a separate export variant. GIMP 2.x GTKRC is unsupported. Merge the downloaded
  `gimp.css` into the personal GIMP profile (normally `~/.config/GIMP/3.0/gimp.css`; verify the
  installed profile path) and restart. Preserve existing settings; do not edit generated
  `theme.css`. The preview shows theme-colored brush thumbnails, corresponding to GIMP's
  optional theme-following viewables. Canvas padding and sample artwork are illustrative.
- **Inkscape 1.4.4:** GTK 3 interface palette, completed to 45 roles plus supplied custom
  names. Missing values use an explicitly illustrative GTK baseline; installed themes can
  differ. Export includes widget, toolbar, ruler, menu and notebook color bindings. Merge
  into `ui/user.css` under the user configuration directory shown in Preferences → System
  (normally `~/.config/inkscape/ui/user.css`) and restart. This is not the future GTK 4 profile
  or a replacement for icon-color preferences. The preview's sample vector artwork, paint
  controls and drawing palette are not recolored by interface-theme edits.

Both destinations support semantic conversion in both directions, native-path color editing,
Undo, contrast checks and native-format reparse. CSS syntax checks alone
cannot establish how either application renders a theme.

Primary references:
[GIMP theme specification](https://developer.gimp.org/core/specifications/theme/),
[GIMP 3.2 Default palette](https://github.com/GNOME/gimp/blob/GIMP_3_2_0/themes/Default/gimp-dark.css),
[GIMP theme loader](https://github.com/GNOME/gimp/blob/GIMP_3_2_0/app/gui/themes.c),
[Inkscape 1.4.4 theme loader](https://gitlab.com/inkscape/inkscape/-/blob/INKSCAPE_1_4_4/src/ui/themes.cpp),
and [Inkscape widget styles](https://gitlab.com/inkscape/inkscape/-/blob/INKSCAPE_1_4_4/share/ui/style.css).

## Heroic and Prism Launcher

These profiles convert UI color data, not entire launcher configurations, game libraries,
credentials, icon packs or arbitrary custom layouts. Processing stays local. Exports are
reparsed and compared with every exported color before download. Generated palettes adjust
checked text colors toward a readable foreground when needed; same-format imported colors
remain unchanged unless explicitly edited.

**Heroic:** accepts CSS custom properties in `:root`, `html`, `body`, and a single theme class
matching the uploaded filename (`body.My_Theme` or `.My_Theme` for `My Theme.css`). Simple
comma-separated selector lists, declaration order, specificity and `!important` are supported.
Root references resolve before inheritance into body. Supports CSS named colors, RGB/RGBA,
HSL/HSLA, 3/4/6/8-digit CSS hex, bounded `var()` fallbacks, and `color-mix(in srgb, …)`.
Four/eight-digit hex uses alpha **last**, unlike Prism. Unknown named color helpers are retained;
non-color variables, gradients, widget-scoped/nested rules and assets are omitted. Imports are
rejected, never fetched. Color-scheme media palettes are rejected with a single-appearance
instruction; arbitrary conditional rules are outside this profile. Escaped/complex selectors,
relative colors, unsupported color spaces and SCSS are not supported.

Missing Heroic fields use the pinned Midnight Mirage/root palette plus explicitly illustrative
compatibility fallbacks. This is not computed CSS for every installed theme. References flatten
to independent editable literals. The export uses `body` variable overrides with `!important`,
so it does not depend on the downloaded filename's body class. Background gradients become
solid palette surfaces; no input stylesheet is injected into Yellow Pi. Put the downloaded
`.css` file in the folder chosen under Accessibility → Custom Themes Path, then select it under
Select Theme. Unselect/reselect to reload. Keep existing theme files as backups.

**Prism:** accepts a strict JSON object with `name`, `widgets`, `colors` and optional `logColors`.
The palette roles are Window, WindowText, Base, AlternateBase, ToolTipBase, ToolTipText, Text,
Button, ButtonText, BrightText, Link, Highlight and HighlightedText. `colors.fadeColor` and
`colors.fadeAmount` control disabled blending. Fade amounts must be finite numbers in [0,1];
the default is 0.5. Explicit style names and fade amounts survive re-export. QColor literals
and SVG names are accepted; eight-digit hex is **ARGB**. Invalid supplied colors fail explicitly.
Missing palette roles inherit Prism's pinned Dark base; an unspecified fade color is represented
by black. The profile does not expose unrelated QPalette roles that Prism's manifest ignores.

Optional log colors comprise Message, Launcher, Debug, Warning, Error and Fatal foregrounds,
plus each name suffixed with Highlight for backgrounds. Unspecified log values stay absent;
the preview uses illustrative view colors for them rather than claiming to reproduce Prism's
native log-color derivation. Newly generated themes specify all 12 log colors. Unknown metadata,
`qssFilePath`, `themeStyle.css`, standalone QSS and resources are not copied or read. The Prism
preview and reverse Qt mapping derive disabled colors using the native channel-wise blend;
inactive colors are not faded. Other Qt roles needed by a different destination are approximations.

To install, open Prism's Folders → Widget Themes, create a new theme directory, and save the
download as `theme.json` inside it. Use a fresh directory without an existing `themeStyle.css`,
which can override palette colors. Restart and choose it under Settings → Launcher → User
Interface → Widgets, not Icons. Existing themes remain untouched; Yellow Pi does not install
or activate anything.

The responsive previews show a Heroic library and Prism instance list/console; artwork and
instance icons are illustrative and do not change with theme edits. Heroic uses abstract cover
art and generic icons, not actual games or brand marks. Browser tests cover
import, inspect/edit/Undo, light and dark palettes, narrow layouts, downloads and offline behavior.
Check installation and rendering separately in each launcher.

Primary references:
[Heroic custom themes](https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/wiki/Custom-Themes),
[Heroic theme variables](https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/blob/a8b5a87bb40ba60f08ebf335cea120f8111b88dd/src/frontend/themes.scss),
[Heroic root colors](https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/blob/a8b5a87bb40ba60f08ebf335cea120f8111b88dd/src/frontend/styles/_colors.scss),
[Prism theme loader](https://github.com/PrismLauncher/PrismLauncher/blob/df96e1c76fc49f4e54d87dbf3d03d60eef3fb52f/launcher/ui/themes/CustomTheme.cpp),
[Prism palette behavior](https://github.com/PrismLauncher/PrismLauncher/blob/df96e1c76fc49f4e54d87dbf3d03d60eef3fb52f/launcher/ui/themes/ITheme.cpp),
and [Prism installation guide](https://prismlauncher.org/wiki/getting-started/change-themes/).

## Native profile inventory

| Profile                | Pinned reference                                                            | Inventory                                                                                      |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `kde-kf6.18-v1`        | KDE KColorScheme / KConfig v6.18.0                                          | 7 groups × 12 roles = 84 colors                                                                |
| `vicinae-d3abfbc-v1`   | Vicinae `d3abfbc2afe149d48c9bc3ba95f6689e965891c7`, toml++ 3.4.0 / TOML 1.0 | 53 recognized semantic colors                                                                  |
| `fuzzel-1.15.0-colors-v1` | Fuzzel 1.15.0 `fuzzel.ini(5)` color configuration | 12 RGBA launcher colors |
| `driftwm-colors-2026-09-v1`                                          | DriftWM `e1d72ed4c21ef55d65135eb817d2eabb7780ed46`                                                             | 5 global decoration and output-outline colors                                                                    |
| `walker-default-palette-2026-09-v1`                                  | Walker `42b3ed88abf50bc52638fb2835b7f17e3ea3ac4c` default theme                                                | 5 named GTK CSS colors                                                                                           |
| `ytm-player-theme-2026-09-v1`                                        | ytm-player `45af0220d4b1d2752568f2636191320cd9ea1ed7` theme loader                                             | 21 TOML color overrides                                                                                          |
| `glow-3-glamour-2-style-v2` | Charm Glow 3 / Glamour 2 JSON styles | 30 markdown style colors |
| `herdr-0.8-theme-custom-v3` | Herdr 0.8 custom theme overrides | 19 UI color tokens |
| `halloy-2026.8-theme-v2` | Halloy 2026.8 custom themes | 79 UI, buffer, server-message and IRC formatting colors |
| `konsole-colorscheme-v2` | Current Konsole `.colorscheme` data format | 30 normal, faint and intense colors plus background opacity |
| `nchat-color-conf-v2` | Current nchat `color.conf` reference | 38 foreground/background settings and text attributes |
| `pi-agent-theme-2026-09-v2` | Pi coding-agent JSON theme schema, checked 14 September 2026 | 59 UI and optional HTML-export colors |
| `rio-colors-2026-09-v2` | Rio Terminal color configuration, checked 14 September 2026 | 44 RGBA terminal and chrome colors |
| `rofi-1.7.9-rasi-colors-v2` | Rofi 1.7.9 Rasi color properties | 25 launcher color properties |
| `blender-5.1.1-theme-v1` | Blender 5.1.1 RNA theme API and native XML preset reader | 648 RGB/RGBA theme colors and 128 bounded theme appearance settings |
| `bat-0.26.1-syntect-5.3-tmtheme-v1` | bat 0.26.1 and syntect 5.3.0 | 25 recognized global colors plus ordered scope foreground/background rules; 23 colors in generated themes |
| `claude-code-2.1-custom-json-v1` | Official custom-theme reference, checked 14 September 2026 | 62 documented override tokens and six native base presets; sparse imports remain sparse |
| `codex-3abbf9f-syntect-tmtheme-v1` | Codex `3abbf9fe2c6b6910e9de61f6a0c5bb468f74b5c8` | TextMate scope rules and diff backgrounds; 20 fields in generated themes |
| `brave-chromium-149-theme-v1` / `brave-origin-chromium-149-theme-v1` | Chromium 149.0.7827.201; Brave core `ac3efb2048cf4a67d2bd44fd04bdc7c308448bd2` | 24 RGB/RGBA palette colors, six HSL tint settings, three display properties |
| `antigravity-ide-vscode-json-v1` | VS Code 1.104.0 theme reader and official Antigravity IDE distribution | 65 workbench fallback colors plus imported color IDs, TextMate and semantic rules; 72 fields in generated themes |
| `btop-1.4.7-v1`        | btop v1.4.7, `6e39144aaf5a6bc01b9f795010b0914431067183`                     | 48 recognized colors                                                                           |
| `alacritty-0.17.0-v1`  | Alacritty v0.17.0 color configuration and display palette                   | 46 standard colors plus explicit indexed colors (16–255)                                       |
| `cava-1.0.0-v1`        | Cava 1.0.0 color configuration                                              | Foreground/background and two sets of eight gradient declarations                              |
| `emacs-30.2-custom-v1` | Emacs 30.2 Custom themes                                                    | 53 standard faces with foreground/background, plus supplied custom faces and decoration colors |
| `foot-1.28.0-v1`       | Foot 1.28.0, `ab33c9a19d626f8d0ac0bd1adfdba21946ada948`                     | 62 standard colors plus explicit indexed colors (16–255)                                       |
| `gtk3-3.24-colors-v1` | GTK 3.24 named colors and CSS color properties | 45 semantic colors plus supplied custom named colors |
| `gimp-3.2-default-css-v1` | GIMP 3.2.0 Default theme and personal CSS loader | 17 native interface colors plus supplied named helpers |
| `inkscape-1.4.4-gtk3-css-v1` | Inkscape 1.4.4 GTK 3 theme and user CSS loader | 45 semantic interface colors plus supplied named helpers |
| `heroic-a8b5a87-css-colors-v1` | Heroic `a8b5a87bb40ba60f08ebf335cea120f8111b88dd` CSS variables | Native color variables plus supplied color helpers; flattened export |
| `prism-df96e1c-json-palette-v1` | Prism `df96e1c76fc49f4e54d87dbf3d03d60eef3fb52f` custom-theme loader | 13 QPalette roles, fade color/amount and 12 optional log colors |
| `gtk4-4.16-colors-v1` | GTK 4.16+ CSS variables and libadwaita color variable names | 45 semantic colors plus supplied custom named colors/variables |
| `qt5ct-qt6ct-palette-v1` | qt5ct 1.9, qt6ct `55dba8704c0a748b0ce9f2d3cc2cf200ca3db464`, Qt 6.8.3 QColor/QSettings | 21 useful QPalette roles × Active/Inactive/Disabled = 63 colors |
| `ghostty-1.2-colors-v1` | Ghostty v1.2.3 configuration and palette source | 24 standard colors plus explicit indexed colors (16–255) |
| `kitty-colors-v1` | Official Kitty configuration reference, checked 13 September 2026 | 38 standard colors plus explicit indexed colors (16–255) |
| `wezterm-toml-colors-v1` | Official WezTerm color-scheme reference and defaults, checked 13 September 2026 | 40 standard colors plus explicit indexed colors (16–255) |
| `starship-palette-styles-v1` | Official Starship style/configuration reference; preset fixtures at `471858d98097fff4e35c113582e52458b29a440e` | Selected palette entries and explicit style foreground/background pairs; 36 fields for a newly generated prompt |
| `helix-079a789-themes-v1` | Helix theme loader, palette/style parser and built-in themes at `079a789e8cb08ead67f19e1971a1b7438b37354b` | Supplied palette and scope colors, plus two effective UI roots; 97 color fields in generated themes |
| `hyprland-1b85c7a-colors-v1` | Hyprland color/configuration source at `1b85c7aa1b5c41d906880f0f495bcd0749a23175` | 22 base fields plus supplied gradient stops |
| `labwc-5f16403-colors-v1` | Labwc theme parser at `5f1640303ffe57fdd25c12dd31730a7909baab1b` | 30 base fields; imports also resolve 12 button colors and supplied gradient/outline colors |
| `mango-e2b9ca8-colors-v1` | Mango configuration at `e2b9ca85bad6af6c3d240a13c9f8eb2a09502663` and official theming reference | 21 colors |
| `niri-66d04a7-colors-v1` | Niri configuration and rendering source at `66d04a7d72e25a6c74307bab33a91924d124755d` | 13 base fields plus supplied gradient stops |
| `sway-793a1f0-colors-v1` | Sway at `793a1f0c4702e2223bded3e01623aeb5a442a3ca` | 24 base colors; 21 per supplied bar and additional solid output backgrounds |
| `scroll-a774a06-colors-v1` | Scroll at `a774a060b75b882ab0d20dc484bd0bf624f720ff` | 60 base colors; supplied bar/output palettes |
| `umbriel-5678f16-colors-v1` | Umbriel at `5678f161f3e5e42c72ce818402b4c2960db31bc2` | 18 semantic, border, and overview colors |

Inventories and explicit cross-format mappings live in `src/core/profiles.ts`, `src/core/btop-profile.ts`, `src/core/alacritty-profile.ts`, `src/core/extended-profiles.ts`, `src/core/gtk-profile.ts`, `src/core/qt-profile.ts`, `src/core/terminal-profile.ts`, `src/core/starship-profile.ts`, `src/core/compositor-profile.ts`, and `src/core/format-bridge.ts`. Research source checkouts are not modified.

## Claude Code

Custom JSON themes use `name`, a `base` preset, and an `overrides` map. This profile recognizes the 62 publicly documented tokens, including text/accent, mode, diff, transcript, meter, shimmer, subagent and rainbow colors. It accepts all six base presets and native `#RGB`, `#RRGGBB`, `rgb(r,g,b)`, `ansi256(n)` and `ansi:name` values. ANSI references remain references until edited. Alpha is unsupported. Unknown/invalid override entries are omitted, matching native ignore behavior; malformed JSON, duplicate keys and bounded-input failures are rejected. Files without supported overrides have no explicit palette to convert. See the [official terminal configuration reference](https://code.claude.com/docs/en/terminal-config#match-the-color-theme).

Sparse imports stay sparse: the base preset is retained without replacing its missing colors with an invented palette. Undocumented onboarding accents are outside this profile. Exporting from another format creates all 62 overrides, including subdued diff backgrounds derived from the source background. Save JSON in `~/.claude/themes/`, then choose it through `/theme` (Claude Code 2.1.118+). A newly created themes directory may require one restart.

Claude Code does not set the overall terminal background. The preview shows three backdrops and representative messages/diffs. Missing base colors use illustrative preview fallbacks, which are not exported; syntax-highlighting palettes and animated gradients are not reproduced. Indexed ANSI colors are illustrative because terminal palettes can differ. Contrast checks cover only explicit text/background pairs. Conversion to another app uses the message background as a related surface when supplied, otherwise the shared light/dark fallback.

## Codex CLI

[Codex CLI custom themes](https://learn.chatgpt.com/docs/cli-customization) are `.tmTheme` XML files placed in `$CODEX_HOME/themes/` (normally `~/.codex/themes/`) and selected with `/theme`. They affect syntax in code blocks and file diffs, rather than the surrounding terminal UI. Auto-detection uses bat for their shared TextMate grammar; select Codex in From when importing a Codex file. Conversion between bat and Codex preserves scope rules and font styles.

The bounded, inert plist reader and syntect selector behavior are shared with bat. Foregrounds preserve native alpha-byte markers: `00` means an ANSI index in the red byte, `01` means terminal default, and other alpha bytes render as opaque RGB. There is no opacity control. Syntect’s three-digit shorthand uses individual nibble values. The [pinned Codex highlighter](https://github.com/openai/codex/blob/3abbf9fe2c6b6910e9de61f6a0c5bb468f74b5c8/codex-rs/tui/src/render/highlight.rs) ignores ordinary syntax backgrounds. Diff backgrounds use literal RGB channels from `markup.inserted` and `markup.deleted`, falling back to `diff.inserted` and `diff.deleted`; their alpha bytes are discarded rather than interpreted as ANSI markers.

The dedicated fixed Rust preview shows white, gray and black backdrops. The surrounding UI and gutter use representative terminal/native defaults. Theme-global backgrounds are retained for palette interchange but do not repaint the terminal. Diff fallback colors follow the pinned native renderer. Theme backgrounds apply in truecolor and ANSI-256 terminals; native ANSI-16 diff rendering omits them. Scope matching is approximate for the fixed sample; the preview does not run language grammars. Tests exercise field preservation, syntax precedence, ANSI markers, diff scopes and deterministic cross-format exports.

## Brave and Brave Origin

Desktop Brave and Brave Origin share Chromium's extension theme manifest. Auto-detection chooses Brave; selecting Brave Origin explicitly uses the same palette reader and writer. Imports accept manifest version 2 or 3, integer RGB arrays, RGBA arrays with a fractional fourth channel, case-insensitive color/tint names and the legacy `ntp_section` header fallback. Alpha is quantized to native eight-bit values. Tints retain Chromium's relative saturation/lightness convention (`-1` leaves a component unchanged; `0.5` leaves saturation/lightness unchanged). Exports use manifest version 3. See [Chrome's theme documentation](https://developer.chrome.com/docs/extensions/develop/ui/themes) and the pinned [manifest reader](https://github.com/chromium/chromium/blob/149.0.7827.201/chrome/common/extensions/manifest_handlers/theme_handler.cc).

The supported palette is the 24-color overwritable table in [BrowserThemePack](https://github.com/chromium/chromium/blob/149.0.7827.201/chrome/browser/themes/browser_theme_pack.cc). Missing colors receive named, explicit fallbacks; native contrast-derived colors are approximated, and generated explicit colors freeze those fallbacks in the output. Source tints and supported display properties survive re-export. Tints that only affect images cannot be shown by this palette preview. Imported images, extension permissions, scripts, locale files and unrelated manifest metadata are omitted. Unresolved localized theme names use “Imported browser theme”, which can be renamed before download. Image-only themes, CRX/ZIP archives and mobile browser themes are outside this profile.

Put the downloaded JSON in its own folder, rename it `manifest.json`, then open `brave://extensions`, enable Developer mode and choose **Load unpacked** for that folder. Nothing is installed by Yellow Pi. Brave's [theme service](https://github.com/brave/brave-core/blob/ac3efb2048cf4a67d2bd44fd04bdc7c308448bd2/browser/themes/brave_theme_service.cc) uses Chromium themes; [Brave Origin](https://brave.com/blog/brave-origin/) shares the browser foundation while omitting optional features.

Generated browser themes shade the frame and inactive tabs separately from the toolbar/active tab, so tabs remain distinguishable on both light and dark palettes. Explicit imported browser colors remain intact. The previews illustrate normal tabs, toolbar, address bar, bookmarks, a simple new-tab palette and an inactive window, using generic icons. Native new-tab images/widgets, vertical tabs, system decorations and private/Tor theme suppliers can differ. Private color fields are retained for export but are not presented as a verified Brave private-window rendering.

## Antigravity IDE

Google still distributes the original [Antigravity IDE](https://antigravity.google/product/antigravity-ide) alongside its separate desktop app. This profile accepts VS Code color-theme JSON/JSONC. It preserves literal workbench color IDs, scope strings/arrays, ordered TextMate foreground/background rules and font styles, semantic token selectors/styles, and `semanticHighlighting`. Hex colors use normal RGB/RGBA order (`#RGB`, `#RGBA`, `#RRGGBB`, `#RRGGBBAA`). The bundled light/dark workbench fallback palette supplies omitted preview/export fields; extension-specific rendering and native default choices can differ. See [VS Code color themes](https://code.visualstudio.com/api/extension-guides/color-theme) and the pinned [theme reader](https://github.com/microsoft/vscode/blob/1.104.0/src/vs/workbench/services/themes/common/colorThemeData.ts).

`include` files and string `tokenColors` references are resolved only among uploaded files, by unambiguous filename, with cycle/depth limits. No path is opened and no URL is fetched. Local `.tmTheme` references use editor color semantics, independently of bat's ANSI encodings. Exports flatten inheritance; workbench `default` resets and inherited semantic style properties are resolved before serialization. Modern scope-less token rules are retained but do not replace editor foreground/background. VSIX archives, whole extensions and user settings files are not imported.

The download packages the verified theme JSON, a minimal contribution manifest and VSIX metadata as an uncompressed, theme-only `.vsix`. It contains no scripts or activation code and is created entirely in the browser. Install it with **Extensions: Install from VSIX…**, then select the theme under **Preferences: Color Theme**. The File tab exposes the JSON payload. Packaging follows the [VS Code extension instructions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) and [vsce's manifest structure](https://github.com/microsoft/vscode-vsce/blob/main/src/package.ts).

The dedicated preview shows editor chrome, explorer, code, terminal and status bar. Syntax uses fixed Rust samples with simple parent scopes and semantic selectors; advanced TextMate selectors and full language grammars are retained on export but are not executed in the preview. Theme-specified token backgrounds are retained as data; VS Code uses the editor surface for ordinary syntax text. Contrast checks and transient samples expose colors that are not used by this small example.

Antigravity 2.0 is a separate format, not an alias for IDE themes. Its [changelog](https://antigravity.google/changelog) confirms custom colors, but the public documentation did not identify an import/export schema. No 2.0 adapter is registered until that format is verified.

## bat tmTheme files

Import/export uses XML `.tmTheme` property lists. Newer JSON `.sublime-color-scheme` files and compiled bat caches are outside this profile. Save the downloaded file under `$(bat --config-dir)/themes/`, run `bat cache --build`, then select its filename without the extension using `bat --theme="name"` or bat's configuration file. The filename determines bat's theme name. See [bat's custom theme instructions](https://github.com/sharkdp/bat/tree/v0.26.1#adding-new-themes).

The importer retains recognized global colors, ordered scope selectors, foreground/background properties, explicit empty font-style resets, bold/italic/underline, and string metadata. Rules with unsupported style words such as `strikethrough` survive re-export, but do not affect preview colors or repairs, matching syntect's whole-rule fallback. It handles the legacy `gutterSettings` fallback. Defaults are black theme foreground, white theme background, and ANSI 238 for the gutter. Missing highlighted-line colors remain absent. Comma/pipe unions, parent scope paths, exclusions, and independent property precedence follow syntect's matcher. Malformed recognized colors/rules are rejected with an error. The XML reader accepts text, CDATA, standard/numeric entities and the standard Apple plist doctype without loading it; custom DTDs, external entities, binary plists and executable input are rejected. Inert popup CSS metadata is preserved but never rendered. See [syntect's theme reader](https://github.com/trishume/syntect/blob/v5.3.0/src/highlighting/theme_load.rs) and [scope matching](https://github.com/trishume/syntect/blob/v5.3.0/src/highlighting/selector.rs).

bat's alpha bytes are not fractional transparency. `00` encodes a terminal palette index in the red byte, `01` selects the terminal's default color, and other alpha values render as opaque RGB. Native encodings survive re-export; editing RGB replaces them. syntect's `#RGB` shorthand reads each digit as a byte value (`#ABC` becomes `#0A0B0C`). The picker therefore offers no opacity slider for bat. Cross-format output composites translucent source colors before export. See [bat's ANSI conversion](https://github.com/sharkdp/bat/blob/v0.26.1/src/terminal.rs).

The separate preview uses fixed Rust scope samples, with italics enabled, rather than a bundled syntax grammar. The regular terminal backdrop, header text, and theme-ignored token backgrounds are not presented as editable painted backgrounds. bat applies `lineHighlight` to highlighted lines and `gutterForeground` to line numbers and grid rules; ordinary theme/scope backgrounds are retained for conversion/export but do not paint normal bat output. Three terminal backdrops expose the dependency on the user's terminal. ANSI colors use an illustrative palette. Contrast repairs assess explicit text colors on known highlighted-line backgrounds, keep comments subdued when possible, and preview without moving the layout. See [bat's printer](https://github.com/sharkdp/bat/blob/v0.26.1/src/printer.rs).

## Blender XML themes

The Blender profile imports and exports XML interface theme presets. It covers all 648 color properties exposed by Blender 5.1.1: widgets, editor surfaces, syntax, axes, overlays, nodes, animation, and the ordered bone, collection, and strip palettes. RGB fields remain opaque; RGBA uses alpha last. The parser also accepts native numeric component arrays and mirrors Blender's RGB/RGBA size compatibility. Missing fields use the bundled factory defaults. Re-export preserves all recognized colors and 128 bounded appearance settings, including viewport gradient mode and widget shading/roundness. Other-format conversions map interface roles separately from the axis/syntax palette and keep Blender's overlay alpha values.

The reader runs in the browser worker, with no DOM parser or external resource loading. It rejects malformed XML, DTDs, entity declarations, processing instructions, invalid colors/settings, duplicate known sections, incomplete color collections, and excessive nesting/declarations. Unknown fields are omitted. Blender `.blend` files, Python scripts, font styles, unrelated preferences, add-ons, and assets are outside this palette profile. Exports include the empty `ThemeStyle` element required by Blender's preset loader. Install the XML through Edit → Preferences → Themes → Install.

The field inventory and defaults target Blender 5.1.1. Use `scripts/blender-schema.py` to inspect the schema. Other versions can import matching XML fields. Unknown fields are omitted. The Light preset contains two retired properties that Blender ignores.

The dedicated preview shows the 3D viewport, Outliner, properties, timeline, workspace tabs, and status bar with generic icons and neutral object shading. Click an element to inspect its foreground and background together, each with a description and editor. Native material rendering, every editor layout, typography, widget effects, and pixel-perfect fidelity are not simulated. Text checks use 3.5:1; viewport gradients are checked at both endpoints. Tall previews scroll within the sticky destination panel so repair controls remain reachable.

Run the opt-in native test only with an existing Blender 5.1.1 installation:

```sh
YELLOW_PI_BLENDER_NATIVE=1 npm test -- tests/unit/blender-native.test.ts
```

`YELLOW_PI_BLENDER` can specify the existing binary; `YELLOW_PI_BLENDER_PRESETS` can point to its `scripts/presets/interface_theme` directory to include both native presets. The test uses factory startup, disables auto-execution, isolates user configuration/scripts in a temporary directory, and independently compares every loaded color and setting through Blender's RNA API. It never downloads Blender or modifies the user's saved preferences.

## Qt palettes

Qt support uses qt5ct/qt6ct `.conf` color schemes: `[ColorScheme]` with the ordered `active_colors`, `inactive_colors`, and `disabled_colors` lists. This is QPalette color data; it does not import QSS, Kvantum assets, styles, fonts, or a `qt5ct.conf`/`qt6ct.conf` application configuration that merely points to another file.

All three lists are required. Imports accept 21 or 22 slots per group; missing Qt 6.6 Accent values copy that group's Highlight. Legacy palettes with 20 slots in all three lists gain the qt5ct compatibility placeholder: Active.Text with alpha set to 128 in every group. Mixed legacy/current lengths, invalid colors, more than 22 slots, malformed lists, and encoded QVariant data fail explicitly. Slot 17 is Qt's unused NoRole; it is omitted from editing and written as opaque black. Repeated assignments use the last value. The bounded INI subset handles double-quoted entries, semicolon comments, backslash line continuation, and literal quote/backslash/tab escapes; other escape sequences require literal colors.

The parser accepts all 148 QColor SVG names (including transparent), Qt hex widths 3/6/8/9/12, and ARGB alpha. Hex needs its `#`; CSS functions, RGBA eight-digit ordering, X11-only names, and runtime references are not Qt palette syntax. The RGB name table comes from the factual values in [Qt 6.8.3 QColor](https://github.com/qt/qtbase/blob/v6.8.3/src/gui/painting/qcolor.cpp). List syntax follows the supported subset of [QSettings](https://github.com/qt/qtbase/blob/v6.8.3/src/corelib/io/qsettings.cpp).

Exports always write 22 `#AARRGGBB` values per group and reparse every editable color. These files target qt5ct 1.9+ and qt6ct: Qt 5 ignores the final Accent slot, while Qt 6.6+ uses it. This was checked against [qt5ct 1.9's loader](https://svn.code.sf.net/p/qt5ct/code/tags/qt5ct-1.9/src/qt5ct-common/qt5ct.cpp) (SHA-256 `b8e2540c948af52ac1faf243a5c58759c9cf5f8eb4ed147509061deceb25883f`) and [qt6ct's loader](https://github.com/trialuser02/qt6ct/blob/55dba8704c0a748b0ce9f2d3cc2cf200ca3db464/src/qt6ct-common/qt6ct.cpp). Older qt5ct releases with an exact palette-length check are outside this export contract.

Mappings preserve separate window, view, button, selection, and tooltip pairs for GUI sources, and use terminal semantic roles for terminal sources. Generated bevels and disabled shades are Yellow Pi mappings, not a reproduction of every QStyle's defaults. Qt-to-GUI conversion uses the Inactive tooltip pair, as specified by [QPalette](https://doc.qt.io/qt-6/qpalette.html). The preview shows active widgets, an inactive window, disabled controls, and a tooltip, with live edits, comparison, and repair hover. Seventeen ordinary text pairs use the 3.5:1 target; deliberately disabled widgets are excluded from text repairs. Native widget styles may paint additional effects or ignore palette roles.

Save the file under `~/.config/qt5ct/colors/` or `~/.config/qt6ct/colors/`, then select a custom color scheme in the corresponding tool's Appearance settings. The tool's platform integration must already be configured.

## Native input

UTF-8 (optional BOM), LF/CRLF. Up to 1 MiB per theme, eight files / 8 MiB total, 10,000 declarations, 32 reference/parser levels, eight inheritance levels including bundled parents. A worker watchdog bounds synchronous parsing to five seconds. Only native theme files are accepted; project import/export is not supported.

KDE supports the Window, View, Button, Selection, Tooltip, Complementary and Header groups, RGB/RGBA integer lists, Qt-style hex, repeated groups, last-key-wins diagnostics, KConfig string escaping and inert immutable flags. Nested groups such as `[Colors:Header][Inactive]` are accepted up to 32 levels and kept separate from the active palette. Their declarations, localized metadata and unknown fields are excluded from native export. Input bytes remain unchanged in memory. Dynamic/deletion flags and active tint expressions are rejected. Missing active colors use the explicit KF 6.18 default tables, independent of the active desktop. Nested state colors and effects are retained as source information but not converted or previewed. Export deliberately writes `Enable=false` for disabled and inactive effects.

Vicinae supports TOML 1.0 via pinned `smol-toml` 1.4.2, typed metadata, local parents by case-sensitive filename stem, local/bundled inheritance, color references, opacity, and integer lighter/darker modifiers. Reference opacity blends against the current main background; literal opacity sets alpha. Literal modifiers apply lighter then darker using direct Qt factors; reference modifiers apply darker then lighter with 100 added. Cycles, missing parents, conflicting IDs and invalid active values block export. Native defaults derive under the current overlay before parent fallback. Self references are rejected, matching the parser's cycle check even though the native resolver has a self-inheritance branch.

KDE and Vicinae accept hex color widths 3/6/8/9/12. Eight-digit colors are Qt **ARGB**, never CSS RGBA. These profiles support a documented small named-color set in `color.ts`; other names require hex. Transform calculations follow QColor HSV semantics; native oracle checks are recorded separately. Export quantizes to eight-bit components and reparses every output for exact intended semantic equality. Source parsing retains higher precision until export quantization.

btop accepts `.theme` assignments such as `theme[main_fg]="#FFFFFF"`, two-digit grayscale (`#80`), and space-separated RGB integers. Quoted and unquoted values are supported; unknown keys remain inert and duplicates use the last value. Missing or empty required colors follow the pinned native defaults, including `inactive_fg` fallbacks for graph/meter backgrounds and CPU-gradient fallback when `process_start` is absent. Theme names come from filenames rather than structured metadata. Export writes all 48 recognized assignments and reparses every color.

An empty btop `main_bg` uses the terminal's background, so checks against it have an unknown backdrop. Empty gradient mid/end stops are preserved: an empty end uses the start color alone, while an empty mid with a defined end gives a two-stop gradient. Gradient interpolation matches the native integer-channel arithmetic. btop does not support arbitrary alpha colors; conversion composites them over the main background, using a light/dark backdrop when that background is unknown. The preview does not model terminal configuration, low-color mode, or btop's global background setting.

Alacritty accepts current `.toml` color themes, including inline/dotted tables and colors embedded in a full `alacritty.toml`. It supports primary, normal, bright, dim, cursor, vi cursor, selection, search, hints, footer-bar and line-indicator colors. RGB strings must be `#RRGGBB` or `0xRRGGBB`; arbitrary alpha, named colors and legacy YAML are not supported. Missing fields use the v0.17.0 defaults. When the dim table is absent, normal colors are multiplied by native f32 0.66 and truncated to bytes; when a partial dim table exists, its missing entries use the native dim defaults. Optional `None` values are resolved to their native defaults.

Alacritty `CellForeground` and `CellBackground` values are retained for cursor, selection, search and hint fields. The model also resolves their default-cell RGB for mapping and checks. Export preserves these references, including when primary colors are edited. Applying a fixed color to one of these fields replaces that reference; the Restore original color icon restores it. Indexed colors preserve explicitly supplied indices from 16 through 255; duplicate indices use the first entry after validating every entry, matching native lookup order. Invalid active fields block export. Unrelated configuration is omitted, while explicit `transparent_background_colors` and `draw_bold_text_with_bright_colors` settings survive Alacritty re-export. Nonempty configuration imports are rejected with instructions to open the referenced theme directly; no paths are read or fetched. Exports contain only `[colors]` configuration and can be added to the user's existing `[general].import` list.

Cava accepts a full configuration or a `[color]` section. Foreground/background support `#RRGGBB`, `default`, and the eight terminal color names. Native references survive same-format export; their preview uses an illustrative terminal palette because the user's terminal colors are unknown. Gradients accept contiguous hex stops, with at least two when enabled. Both vertical and horizontal gradients and `blend_direction` are preserved. The pinned native loop uses seven effective stops; an eighth declaration is retained on export but is not used for interpolation. Inactive or omitted stops remain optional. Nonempty external `theme` references are rejected rather than read. Exports are `.conf` color sections for copying into the main configuration or using with `cava -p`; audio and output settings are not exported.

Foot accepts full INI configuration or `[colors-dark]`, `[colors-light]`, and legacy `[colors]` palettes. It recognizes primary, regular/bright/dim ANSI, indexed, selection, cursor, search, URL/jump-label, scrollback, flash, sixel and CSD colors. Native colors are six-digit RGB without a `#`; CSD colors use eight-digit ARGB. Foreground/background pairs retain their native ordering. Decimal, octal and hexadecimal index aliases use last-assignment precedence. Alpha and flash alpha are parsed separately and quantized to the shared eight-bit color model. Explicit alpha mode, dim blend direction, dim amount and blur options survive export. Includes are rejected with instructions to open the referenced color file directly. Legacy cursor pairs are normalized to current syntax.

Foot's missing colors use the pinned native Starlight defaults. Generated dim colors use native f32 interpolation and channel truncation; custom dims are retained. Unspecified cursor, selection and CSD defaults follow their referenced colors after edits and are omitted where appropriate to preserve native default behavior. When both source palettes exist, the sidebar selects the one to convert. Export contains only that palette and can be included from `foot.ini` before any sections. The preview represents the selected palette, not terminal escape sequences, sixel graphics, blur, transparency against the desktop, or every native renderer quirk. In particular, the pinned renderer consults its dark custom-dim table in some light-mode cases; the preview displays the selected dim fields.

Emacs accepts data-oriented `.el` Custom themes using `deftheme` and `custom-theme-set-faces`, with literal color values, local palette bindings, quoted/quasiquoted face lists, and a bounded subset of pure list/string constructors and conditionals. The reader has depth, operation and computed-data limits; it does not evaluate Lisp, load files, call external programs, or resolve arbitrary theme frameworks. Unsupported expressions required to determine colors fail explicitly. Unrelated startup forms remain inert. Input may include an ANSI color vector. True-color display clauses select the requested light/dark appearance; the sidebar exposes both when declared.

Emacs colors support X11 names and RGB hex widths 3/6/9/12. Foreground/background and distant-foreground, underline, overline, strike-through and box colors are retained, including custom faces. Face inheritance and inverse video are resolved, with cycles rejected. Safe weight, slant and decoration attributes survive export; arbitrary fonts, runtime conditions and code do not. Missing/inherited surfaces follow their default or parent face when edited or repaired. The exported file contains literal Custom faces for the selected appearance, uses a matching safe `name-theme.el`/`provide-theme` identifier, and can be loaded from `custom-theme-directory`. It is a color-theme conversion, not a lossless Lisp-program rewrite.

GTK 3 accepts palette `.css` files with `@define-color`, forward `@name` references, CSS color names, RGB hex widths 3/6/9/12, comma-separated `rgb()`/`rgba()`, and GTK `alpha`, `shade`, `lighter`, `darker`, and `mix` expressions. GTK alpha multiplies the existing alpha; shade modifies HSL saturation/lightness. GTK 3 rejects HSL input and four/eight-digit alpha hex, matching its native CSS parser. Use `rgba()` for transparency.

GTK 4 additionally accepts global custom properties in `:root` or `*`, `var()` with color fallbacks, HSL, modern space-separated RGB/HSL, alpha-last CSS hex, and `color-mix(in srgb, ...)` with premultiplied alpha. Legacy named colors remain separate from variables. Root specificity, `!important`, and source order determine the root palette. Simple `prefers-color-scheme: light`/`dark` media blocks expose the source-palette selector; export contains only the selected appearance. Unmarked legacy-only CSS asks the user to choose GTK 3 or GTK 4 because their syntax overlaps. Generated files identify their GTK version.

GTK is a **palette conversion**, not a complete CSS/theme rewriter. Scoped widget variables, arbitrary cascade conditions, relative/current colors, other color spaces, and unsupported expressions needed by a color fail explicitly. Unrelated widget rules, geometry, images and non-color custom properties are ignored. Cycles and missing required colors fail; CSS imports are rejected with instructions to open the referenced palette directly. Input CSS is never injected into the browser, and assets/imports are never loaded. Missing roles use named relationships or Yellow Pi's own neutral light/dark baseline, not a claim about every installed GTK theme's defaults.

GTK output contains resolved literals and original widget color rules for windows, views, entries, buttons, selection, headers, sidebars, cards, popovers, tooltips and status colors. This also recolors GTK 3 themes whose compiled styles do not reference all named colors. GTK 4 exports require **GTK 4.16+** and expose libadwaita color variables along with helper variables for the explicit override rules. Install guidance uses `gtk-3.0/gtk.css` or `gtk-4.0/gtk.css` and retains existing user configuration. The converter never installs or activates a theme itself.

Ghostty accepts `key = value` color directives and repeated `palette = index=color` entries with decimal, binary, octal or hexadecimal indices. Kitty accepts `key value` directives and `color0` through `color255`. Duplicate colors use the final assignment. Both retain background opacity and their native cursor/selection references on re-export, with references following edits and temporary repairs. Kitty's `none` cursor and selection semantics are resolved separately: two `none` selection colors reverse the cell, while only a `none` foreground preserves the cell foreground. Ghostty supports RGB hex and X11 names; Kitty additionally accepts short hex and `rgb:R/G/B`. Non-color settings are excluded. External theme/include directives and generated palettes are rejected with instructions to open the actual color file; no included file or command is loaded.

WezTerm accepts standalone TOML color schemes with `[colors]`, exactly eight `ansi` and `brights` entries, indexed colors, cursor/selection colors, scrollbar/split colors, and tab-bar colors. CSS RGB/HSL literals and names are supported; selection colors preserve alpha and a transparent selection foreground keeps the cell foreground. Tab intensity, underline, italic and strikethrough settings survive export; supplied tab style tables require foreground and background. Exports include `[metadata].name`. Lua configurations, advanced copy-mode/quick-select color specifications, and runtime color changes are outside this profile. Lua is never executed.

Starship imports the selected `[palettes.name]` table and explicit style strings in module styles, rich formats/symbols, continuation prompts, Git status segments, shell messages, and profiles. Hex colors, ANSI names/indices, attributes, inverted colors, and live palette aliases are supported. Compatibility spellings used in upstream presets (`magenta`/`bright-magenta`, `regular`) are normalized to Starship's documented ANSI purple or undecorated style. Other configuration remains inert TOML data, including commands; imported files receive no extra palettes or prompt modules. Unselected palettes remain unchanged. Same-format export preserves the prompt structure and module settings, but TOML formatting/comments are not retained.

Starship runtime-only style variables and `prev_fg`/`prev_bg` references remain intact. Mixed runtime-variable/literal styles are rejected. ANSI colors and default/previous backgrounds cannot be assessed without the actual terminal context. The preview repeats identical prompt samples on white, gray and black backgrounds; unknown-backdrop entries are hidden instead of producing a warning list. Known explicit foreground/background pairs retain their checks and optional repairs. The preview does not evaluate shell modules or render the full preset layout. A conversion from another format produces a small named palette and prompt configuration, not a universal recoloring patch for every existing preset.

All twelve official Starship preset TOMLs are pinned as offline test fixtures. Eight contain explicit colors and pass import, every-field editing, and re-export checks: Catppuccin Powerline, Gruvbox Rainbow, Jetpack, No Nerd Fonts, Pastel Powerline, Plain Text Symbols, Pure Prompt, and Tokyo Night. Bracketed Segments, Nerd Font Symbols, No Empty Icons, and No Runtime Versions have no explicit colors to convert; the importer explains this rather than inventing a palette. This is data-conversion evidence, not a native rendering check. See `tests/fixtures/starship-presets/README.md` for provenance.

## Mapping and inspection

The shared model retains every source native color and registered semantic surface role. Cross-format mapping is a sparse overlay followed by destination-native completion. Direct mappings retain source origin and paths; generated fields record related-role or default rule IDs. Same-format output preserves all recognized color fields. KDE Window Active (`Window.ForegroundActive`) supplies Vicinae's selected-row background. The accent and search focus border use View Focus; text selection retains KDE's Selection pair. When converting back to KDE, selection conflicts default to the complete list-row pair; the Colors sidebar can select the text-selection pair. Palette slots come from the named destination palette, never from an unrelated source accent.

All exported fields appear in the searchable Colors sidebar. The inline editor displays native source paths such as `Colors:View.DecorationFocus`; internal file IDs, mapping rules and origin categories stay in the conversion model. Generated fields without source paths are labeled Default color. Previews use the exact quantized destination fields used for export. Ordinary secondary labels use muted text, while selected and hovered rows use their dedicated secondary foregrounds. Default repairs check every actual use of the shared text color and never turn a passing check into a failure. Selected secondary text first tries the row's readable primary foreground. Other subdued text first tries a bounded tint/shade search for the smallest passing RGB change, preserving alpha. Repairs then fall back to black or white text and, if necessary, a bounded tint/shade search on one background. Candidates are checked after eight-bit quantization. Hovering or focusing Preview repair temporarily renders its proposed colors without modifying export or history. Leaving or cancelling restores applied values. Clicking opens a dialog listing every proposed color change and changed contrast ratio; accepting it creates one undoable adjustment. If the bounded search finds no safe proposal, the dialog explains that manual editing is needed. Repairs remain optional and do not perform general perceptual optimization.

The Vicinae conversion has 17 text-pair checks. Search text uses the main background; footer actions use the footer background and its actual hover overlay. Secondary footer actions switch from muted text to the hover secondary foreground on hover. General form button checks use the main background. The main-window preview follows the supplied native screenshot: a plain search area, compact results, inline secondary text, and a slim footer. Some checked colors belong to other native screens and remain accessible in Colors. During a repair preview, normally hidden form colors are illustrated with a temporary sample; hovered row/footer repairs reveal the corresponding hover state. Separate `VicinaePreview.svelte` and `KdePreview.svelte` components own each layout and its responsive styles.

btop maps main surfaces, text, selection, muted text, borders and status colors through explicit per-format tables. KDE's Selection pair supplies btop's selected-process pair. Missing graph starts and midpoints derive from the destination background toward their mapped endpoint; generated fields retain their rule IDs. Its dedicated `BtopPreview.svelte` shows CPU, memory, network and processes with deterministic sample data and native gradient interpolation. Eleven checks cover main/muted text, titles, shortcuts, selected/followed rows, process details, graph text and status banners.

Alacritty maps terminal surfaces, selection and named ANSI colors to and from the other supported formats. For conversion from other formats, ANSI black/white take the darker/lighter main surface colors regardless of appearance. Generated bright colors blend the mapped normal palette toward white; generated dim colors use native dimming. Cross-format output composites alpha over the terminal background, using a light/dark opaque backing if needed. Its separate `AlacrittyPreview.svelte` shows normal/bright/dim swatches, supplied indexed colors, sample terminal output, both cursor modes, selection, search, hints and the search footer. Twelve checks cover the default terminal-cell text/background pairs. These do not check every ANSI foreground/background combination, runtime escape-sequence color changes, window opacity, fonts or terminal rendering. The two native color flags are preserved but not simulated. Repair proposals recompute cell references so previewed ratios and applied/exported colors agree.

Cava, Emacs and Foot use the same registry, worker, editor, comparison and destination-specific history. Their native layouts live in `CavaPreview.svelte`, `EmacsPreview.svelte` and `FootPreview.svelte`. Cava shows deterministic spectrum bars and both gradient directions, with no text contrast checks. Foot has nine checked text pairs; Emacs has 25. The Emacs repair preview adds a temporary face sample when the checked face is not otherwise visible. Native defaults and inherited face backgrounds are recomputed for repairs and edits, including the original half of a comparison.

GTK has separate `Gtk3Preview.svelte` (file list) and `Gtk4Preview.svelte` (preferences) components, with shared color/style helpers. Both use the resolved export palette, including dependent references during edits, original/current comparisons and temporary repairs. Each has 30 text checks at the shared target. Native paths remain visible in the editor. Translucent secondary-text repairs try small shade changes, then the smallest passing opacity increase before opaque black/white fallbacks. Repair samples overlay the preview without changing its height. Reverse mappings keep window/view/selection text independent from sidebar/card/accent foregrounds.

Text checks and automatic repairs use a 3.5:1 target across all formats. Ratios are assessed before display rounding. The contrast section appears only when at least one visible pair fails or has an unknown backdrop; passing-only results have no contrast panel. Starship hides unknown pairs and supplies the three visual backdrops instead.

Ghostty, Kitty and WezTerm share terminal semantic mappings while retaining separate parsers, defaults and preview components. Their previews show ANSI colors, cursor/selection samples and applicable tab surfaces. They have three, nine and eight text checks respectively; WezTerm hover-tab repairs reveal the corresponding tab state. Starship checks every modeled style pair where both effective colors are known; terminal/default/previous colors remain unassessed. Palette aliases stay live during manual edits, repairs, and original/current comparison. Extra indexed colors map by index between terminal formats.

Each native preview shows one palette until the current destination has a color override. Overrides enable the original/current labels, divider and comparison footnote. Undoing or resetting every override hides those controls again; switching to an unedited destination also shows one palette. Original colors appear on the left and current colors on the right, with separate clipping so translucent colors do not blend between them. Arrow keys move the divider, Shift increases the step, and Home/End reveal either palette. Its position survives adjustments, undo/redo, tabs and destination changes, without changing exported colors. While hovering or focusing a repair, the proposed palette temporarily fills the preview; the saved divider position resumes when the preview ends.

Color text and picker changes apply automatically as soon as they are valid. Partial or invalid input leaves the last valid palette visible; validation errors appear on blur or Enter. Optional empty values are also committed on blur/Enter, with Cava's gradient constraints checked before applying them. A continuous typing/picker gesture takes one Undo step. The restore icon beside the color heading removes the field's override, including restoring native references; restoration can itself be undone.

The picker offers opacity according to the destination field's capability, independent of its current value. RGB gestures preserve alpha; opacity gestures preview immediately and commit on release, with Escape or pointer cancellation restoring the previous value. Blender uses its per-field RGB/RGBA schema. Foot exposes background, flash and CSD opacity; WezTerm exposes selection opacity. Sway/Scroll desktop backgrounds remain opaque. Alacritty, btop, Cava, Emacs, Helix and Starship palette colors do not offer opacity; native empty/default colors are not fractional transparency.

Ghostty and Kitty background edits use an ARGB value in the editor, then export opaque RGB and the separate native background-opacity setting. Foot likewise exports its separate background/flash alpha settings. This does not loosen native RGB parsers or add window-opacity settings to Alacritty or WezTerm scheme files. WezTerm selection foreground at 0% means the original cell foreground, exported as `none`; increasing opacity returns it to an explicit selection color.

## Helix themes

Native TOML themes support quoted dotted scope keys, foreground string shorthand, style-table foreground/background, all native modifiers, underline color/style, and rainbow style arrays. Palette entries accept RGB hex or ANSI indices; scope colors additionally accept case-sensitive palette names, native terminal color names, and the terminal default. Alpha colors and palette-to-palette references are invalid. Parsing never executes code or opens external paths.

Inheritance uses a case-sensitive filename stem. Custom parents must be uploaded; missing, ambiguous, cyclic, or over-deep chains block export. Helix's built-in default and base16_default theme configurations are bundled as data under MPL 2.0. Parent palettes merge by color name, while child scopes replace whole inherited styles. Exports flatten the resulting theme, preserve palette references and style attributes, and reparse every resulting color. Source formatting and comments are not retained.

Generated themes map terminal semantic colors to UI and syntax scopes, with explicit palette references and a small related surface shade. Conversion out uses editor foreground/background, comment, selection, cursor, statusline, and syntax colors as terminal semantic roles. Some syntax distinctions collapse when the destination has fewer roles. Unknown terminal defaults use the destination's normal fallback colors.

The separate editor preview shows syntax text, line numbers, selection, a cursor, completion menu, buffer line and statusline. It resolves the longest matching whole scope and follows palette edits and temporary repairs. Bold, italic, reversal, strikethrough and underline appearance are modeled; blinking, concealment and native dim rendering are not. Terminal colors are illustrative and their checks remain unassessed. Twenty-two representative text pairs use the shared 3.5:1 target. The preview does not execute syntax queries, reproduce every editor mode, or establish native-rendering equivalence.

Save an exported file in `~/.config/helix/themes/` and set `theme` to its filename without `.toml` in `~/.config/helix/config.toml`, or choose it with `:theme`. Native Helix parsing, rendering and installation have not been run.

## Compositor colors

Hyprland, Labwc, Mango, and Niri share decoration roles for borders, title/tab surfaces, shadows, desktop backgrounds and overlays. KDE and Vicinae map directly to those roles; other formats use the terminal semantic bridge. Converting a compositor palette to an application theme generates application colors from those roles. Application content in the compositor previews is neutral sample content: these compositors do not control client widget colors.

Hyprland accepts legacy `.conf` color assignments, groups, literal variables and supplied `source` files, plus current Lua `hl.config` tables. The bounded Lua reader supports literal palette tables, references, concatenation and supplied literal modules through `require`; it never evaluates Lua or runs calls. Computed or conditional color configuration must be flattened before importing. Native RGB/RGBA strings, hash colors and ARGB integers are supported. Gradients support up to ten stops with an angle; native alpha truncation and inherited defaults follow the pinned source. Downloads are `hl.config` Lua fragments for Hyprland 0.55+, not legacy `.conf` files. Place the file beside `hyprland.lua` and require its filename without `.lua` after other color settings.

Labwc accepts `themerc` key/value colors, X11 names, native short hex, alpha, wildcard declarations and per-button overrides. Native short hex expands each nibble by sixteen (`#fff` is `#f0f0f0`); the editor uses normal CSS hex to avoid that ambiguity. Solid, vertical-gradient and split-vertical titlebars retain their texture mode and color stops. Window-switcher outlines retain up to three colors. Exports contain color assignments and supported title texture modes, not `rc.xml`, geometry, fonts or image assets. Use the contents in `~/.config/labwc/themerc-override`, or save them as `themerc` in the chosen theme directory.

Mango accepts native unsigned 32-bit hexadecimal RGBA assignments, with or without `0x`, and provided `source`/`source-optional` files. Short literals are zero-padded integers, not CSS shorthand (`0x123456` means `0x00123456`); negative and overflowing integers are unsupported. Inline comments begin at a whitespace-preceded `#` outside quotes. Inherited defaults follow the pinned configuration parser rather than the wiki, including the drop overlay and jump-label/group-bar colors. The profile includes desktop, border, shadow, jump-label and monocle group-bar colors; the preview also renders the group-bar decoration border. Unrelated commands and layout settings are ignored. Downloads use canonical `key=0xRRGGBBAA` `.conf` fragments to include with `source=./filename.conf` after existing color settings.

Niri accepts global KDL `layout` colors for the background, focus ring, borders, shadows, tab indicators and insertion hint. CSS colors, legacy four-byte colors and two-stop gradients are supported, including angle, interpolation space and window/workspace-relative parameters. A gradient takes precedence over a solid declaration in the same block; a later solid-only block replaces it. Scoped output/window/workspace rules are not merged into the global palette. Color defaults follow the pinned renderer, including inactive shadows and tab-indicator inheritance. Downloads are color-only `.kdl` layout fragments; include the file after other layout colors with `include "filename.kdl"`. Effect toggles, widths and layout rules are not exported.

All external references resolve only against files the user supplies, by filename; no filesystem paths or URLs are opened. Missing, ambiguous, cyclic, overly deep or overly large include chains fail explicitly. Includes are flattened into the exported color fragment. Source bytes remain unchanged. Every generated field and supported gradient/outline metadata is reparsed before a download is enabled.

Same-format exports preserve the supported native colors and gradient metadata. Cross-format conversion is approximate where capabilities differ: Niri uses the first/last colors of longer gradients; Hyprland uses its own interpolation and angle semantics; Labwc split boundaries and workspace-relative gradients cannot be reproduced by every destination. CSS previews approximate the native renderers. Labwc's six and Mango's four text pairs use the shared 3.5:1 contrast target; Labwc title gradients are sampled for the worst contrast. Hyprland group text can overlay arbitrary client content and Niri's modeled fields contain no text, so those profiles do not propose automatic text repairs.

Verify parsing, rendering and installation in each target compositor separately from browser previews.

## Sway, Scroll, and Umbriel

Sway and Scroll import literal `client.*` color tuples, `set $name` variables, supplied `include` files, nested or inline bar colors, and `output ... background #RRGGBB solid_color`. Sway has 23 effective client colors plus the default solid desktop color. Missing child borders follow that tuple's background; omitted split indicators use their native defaults. The focused-tab title inherits the focused-inactive title when not explicitly supplied. The ignored `client.background` and `client.placeholder` commands do not become editable fields. Shared files without a distinguishing header or Scroll-specific command require choosing Sway or Scroll in the source selector.

Scroll adds the pinned, pinned-focused, selected, selected-focused, sticky, and sticky-focused tuples, jump/workspace label foregrounds and backgrounds, and `default_decoration` shadow/dim colors. Its profile has 60 base fields. Sway/Scroll conversions preserve exact shared keys, including distinct inactive states. Imported native bars keep all 21 colors per bar, their IDs and native fallback relationships; additional solid output backgrounds remain separate. Generated palettes from other formats do not create bars. Colors use `#RRGGBB` or `#RRGGBBAA`, except desktop colors, which require opaque RGB. Alpha from another format's desktop color is composited over black. Wallpaper paths, gradients, shell expansion, wildcard includes, per-window rules, bindings and commands are outside this literal palette profile. Unrelated non-color settings are not exported.

Sway/Scroll downloads are `.conf` fragments. Save beside `~/.config/sway/config` or `~/.config/scroll/config` and include the filename after existing colors and bar definitions. Bar definitions in the fragment select the imported bar IDs instead of creating anonymous duplicates. These fragments include solid output backgrounds, which replace wallpaper backgrounds on those outputs when applied. They contain no bindings, launch commands, layout settings, shadow enablement or geometry.

Umbriel imports `[colors]`, `[colors.border]` and `[colors.overview]`: seven internal-panel colors, insertion hint, backdrop, shadow, five borders, and three overview colors. Hex colors support RGB or RGBA. `[include].files` are merged in order, then `[include.optional].files`, then the local document's keys; a local key wins even when its table appears before the include declaration. Optional missing files are skipped, while malformed supplied files still fail. Includes use only explicitly supplied local files. Exports flatten the eighteen colors into TOML and exclude geometry, commands, workspace/window/layer rules and effect switches.

Save Umbriel's downloaded TOML beside `~/.config/umbriel/config.toml` and add its filename to `[include].files`. Remove overlapping local `[colors]` keys because the including document wins over its includes. A TOML file containing only `colors.background` is also a valid minimal WezTerm scheme, so its format must be selected explicitly.

The three separate previews use neutral application content. Sway shows square titlebars and tiled windows; Scroll shows scrolling columns, labels and sample decorations; Umbriel shows overview chrome and an internal keybindings panel. The previews illustrate color surfaces, not the user's geometry/effect configuration. Title and supplied bar text pairs, Scroll label pairs, and six Umbriel panel text roles use the existing 3.5:1 target. Translucent backgrounds without a known backing are not automatically repaired. Hover/focus repairs update the preview without changing exported colors until accepted.

Overview and jump samples remain visible throughout color editing. Scroll's numeric overlays are its jump labels; they are centered on fully visible windows with rectangular text backgrounds. Workspace names are centered above the workspace preview, without an invented `: workspace` suffix. Umbriel's dark workspace surface belongs to overview mode. Its shortcut badges sit inside each window card's top-left corner, use the badge color for the text, and use the native opaque keycap background (panel background mixed 9% toward the label color). Keybinding chords use the corresponding native keycap background. Sway uses full-width titlebars above the side/bottom content borders, square corners, and one title row for a tabbed container; the selected inactive tab and hidden tabs use their respective native states.

## Upstream evidence

- [Blender theme XML import/export](https://docs.blender.org/manual/en/latest/editors/preferences/themes.html). Version 5.1.1 schema and preset behavior were checked against the installed RNA API, `_rna_xml.py`, `bl_operators/presets.py`, and `bl_ui/space_userpref.py`.

- [Vicinae parser](https://github.com/vicinaehq/vicinae/blob/d3abfbc2afe149d48c9bc3ba95f6689e965891c7/src/server/src/theme/theme-parser.cpp) and [resolver/defaults](https://github.com/vicinaehq/vicinae/blob/d3abfbc2afe149d48c9bc3ba95f6689e965891c7/src/server/src/theme/theme-file.cpp).
- [KColorScheme v6.18.0](https://github.com/KDE/kcolorscheme/blob/v6.18.0/src/kcolorscheme.cpp) and [KConfig v6.18.0](https://github.com/KDE/kconfig/tree/v6.18.0).
- [btop v1.4.7 defaults, parser and gradient generation](https://github.com/aristocratos/btop/blob/6e39144aaf5a6bc01b9f795010b0914431067183/src/btop_theme.cpp) and [theme installation](https://github.com/aristocratos/btop/blob/6e39144aaf5a6bc01b9f795010b0914431067183/README.md#themes).
- [Alacritty v0.17.0 color configuration/defaults](https://github.com/alacritty/alacritty/blob/v0.17.0/alacritty/src/config/color.rs), [display palette and RGB parsing](https://github.com/alacritty/alacritty/blob/v0.17.0/alacritty/src/display/color.rs), and [configuration/import documentation](https://alacritty.org/config-alacritty.html).
- [Cava 1.0.0 color parsing and gradients](https://github.com/karlstav/cava/blob/1.0.0/config.c).
- [Foot 1.28.0 configuration](https://codeberg.org/dnkl/foot/src/commit/ab33c9a19d626f8d0ac0bd1adfdba21946ada948/config.c) and [color rendering](https://codeberg.org/dnkl/foot/src/commit/ab33c9a19d626f8d0ac0bd1adfdba21946ada948/render.c).
- [Emacs Custom themes](https://www.gnu.org/software/emacs/manual/html_node/elisp/Custom-Themes.html), [face attributes](https://www.gnu.org/software/emacs/manual/html_node/elisp/Face-Attributes.html), and [Emacs 30.2 X11 color names](https://github.com/emacs-mirror/emacs/blob/emacs-30.2/etc/rgb.txt).
- [GTK 3 CSS overview](https://docs.gtk.org/gtk3/css-overview.html) and [properties](https://docs.gtk.org/gtk3/css-properties.html), [GTK 4 CSS properties](https://docs.gtk.org/gtk4/css-properties.html) and [CSS provider](https://docs.gtk.org/gtk4/class.CssProvider.html), and [libadwaita CSS variables](https://gnome.pages.gitlab.gnome.org/libadwaita/doc/main/css-variables.html).
- [Ghostty configuration](https://ghostty.org/docs/config/reference), [v1.2.3 config source](https://github.com/ghostty-org/ghostty/blob/v1.2.3/src/config/Config.zig), and [palette defaults](https://github.com/ghostty-org/ghostty/blob/v1.2.3/src/terminal/color.zig).
- [Kitty configuration and color defaults](https://sw.kovidgoyal.net/kitty/conf/).
- [WezTerm color schemes](https://wezterm.org/config/appearance.html), [configuration defaults](https://github.com/wezterm/wezterm/blob/main/config/src/color.rs), and [terminal defaults](https://github.com/wezterm/wezterm/blob/main/term/src/color.rs).
- [Starship configuration](https://starship.rs/config/), [style strings](https://starship.rs/advanced-config/#style-strings), [style parser](https://github.com/starship/starship/blob/471858d98097fff4e35c113582e52458b29a440e/src/config.rs), and [preset files](https://github.com/starship/starship/tree/471858d98097fff4e35c113582e52458b29a440e/docs/public/presets/toml).
- [Qt QColor](https://doc.qt.io/qt-6/qcolor.html), [smol-toml](https://github.com/squirrelchat/smol-toml/tree/v1.4.2), [Vite workers](https://vite.dev/guide/features#web-workers).

- [Helix themes](https://docs.helix-editor.com/themes.html), [pinned loader and parser](https://github.com/helix-editor/helix/blob/079a789e8cb08ead67f19e1971a1b7438b37354b/helix-view/src/theme.rs), and [RGB/ANSI and modifier definitions](https://github.com/helix-editor/helix/blob/079a789e8cb08ead67f19e1971a1b7438b37354b/helix-view/src/graphics.rs).
- [Hyprland variables](https://wiki.hypr.land/Configuring/Basics/Variables/) and [pinned configuration/color source](https://github.com/hyprwm/Hyprland/tree/1b85c7aa1b5c41d906880f0f495bcd0749a23175/src/config).
- [Labwc theme reference](https://labwc.github.io/labwc-theme.5.html) and [pinned theme parser](https://github.com/labwc/labwc/blob/5f1640303ffe57fdd25c12dd31730a7909baab1b/src/theme.c).
- [Mango theming](https://github.com/mangowm/mango/wiki/theming), [includes](https://github.com/mangowm/mango/wiki/basics), and [pinned configuration source](https://github.com/mangowm/mango/tree/e2b9ca85bad6af6c3d240a13c9f8eb2a09502663).
- [Niri layout colors](https://niri-wm.github.io/niri/Configuration%3A-Layout.html), [includes](https://niri-wm.github.io/niri/Configuration%3A-Include.html), and [pinned configuration source](https://github.com/niri-wm/niri/tree/66d04a7d72e25a6c74307bab33a91924d124755d/niri-config/src).
- [Sway client color parser](https://github.com/swaywm/sway/blob/793a1f0c4702e2223bded3e01623aeb5a442a3ca/sway/commands/client.c), [bar defaults](https://github.com/swaywm/sway/blob/793a1f0c4702e2223bded3e01623aeb5a442a3ca/sway/config/bar.c), and [solid backgrounds](https://github.com/swaywm/sway/blob/793a1f0c4702e2223bded3e01623aeb5a442a3ca/sway/commands/output/background.c).
- [Scroll client colors](https://github.com/dawsers/scroll/blob/a774a060b75b882ab0d20dc484bd0bf624f720ff/sway/commands/client.c), [defaults](https://github.com/dawsers/scroll/blob/a774a060b75b882ab0d20dc484bd0bf624f720ff/sway/config.c), and [decoration commands](https://github.com/dawsers/scroll/blob/a774a060b75b882ab0d20dc484bd0bf624f720ff/sway/commands/decoration.c).
- [Umbriel palette reference](https://docs.noctalia.dev/umbriel/appearance/), [include precedence](https://docs.noctalia.dev/umbriel/configuration/#include), and [pinned example configuration](https://github.com/noctalia-dev/umbriel/blob/5678f161f3e5e42c72ce818402b4c2960db31bc2/examples/config.toml).
- [Sway scene/titlebar geometry](https://github.com/swaywm/sway/blob/793a1f0c4702e2223bded3e01623aeb5a442a3ca/sway/desktop/transaction.c) and [decoration states](https://github.com/swaywm/sway/blob/793a1f0c4702e2223bded3e01623aeb5a442a3ca/sway/tree/container.c).
- [Scroll jump-mode tutorial](https://github.com/dawsers/scroll/blob/a774a060b75b882ab0d20dc484bd0bf624f720ff/TUTORIAL.md#jump-mode) and [workspace/jump label rendering](https://github.com/dawsers/scroll/blob/a774a060b75b882ab0d20dc484bd0bf624f720ff/sway/tree/layout.c).
- [Umbriel overview behavior](https://docs.noctalia.dev/umbriel/workspaces-overview/), [badge rendering](https://github.com/noctalia-dev/umbriel/blob/5678f161f3e5e42c72ce818402b4c2960db31bc2/src/overview/overview.cpp), and [keycap color calculation](https://github.com/noctalia-dev/umbriel/blob/5678f161f3e5e42c72ce818402b4c2960db31bc2/src/scene/color.h).

Test themes are original Yellow Pi fixtures plus the separately licensed Starship preset references; none are bundled in the application. Default palette data and resolution rules are identified by their upstream provenance above. Helix's two built-in theme configurations are bundled under their upstream license; native program binaries are not shipped. License notices ship in `third-party-notices.txt` alongside the built application.

## Application and terminal themes

Generated Herdr palettes use subtle selected-row/tab surfaces with readable primary, muted, and accent colors. Imported Herdr values remain unchanged. Pane-title backgrounds mask the border beneath the labels, and the illustrative server badge uses a paired foreground/background. Konsole and Rio use the fictional `user@workstation` prompt.

Charm Glow imports and exports bounded Glamour JSON style colors for rendered Markdown. Its profile uses native `hr.color`, `task.color`, and `table.color` fields, retains formatting within the supported style sections, and generates distinct heading, link, code, and body roles. Generated text is adjusted toward readable contrast; imported colors are not automatically changed. Herdr exports a `terminal` base with `[theme.custom]` overrides, including `active_row_bg` and `selection_bg`. Reset aliases remain native `reset` values, not opaque black. Mode-specific light/dark overrides and built-in preset resolution remain outside this shared-override profile.

Halloy preserves RGBA hex values and inline `font_style` tables. Missing UI colors remain transparent, and server-message colors inherit an explicit `default`; the optional IRC formatting fallback palette is illustrative. Pi resolves bounded `vars` references and 0–255 palette indices. Missing/cyclic references are rejected, terminal-default strings survive export, and optional scrollbar, search, and maximum-thinking colors follow their documented fallback tokens. The remaining missing Pi fields receive an illustrative palette. JSON is parsed as data only.

Konsole reads normal, faint, and intense `Color=r,g,b` sections and preserves separate background opacity. Missing intensity variants inherit the normal entry. Rio includes tab-border and active-split colors, uses native `#RRGGBBAA` alpha, and derives omitted dim colors from the normal palette. nchat accepts ANSI names/indices and `0xRRGGBB`, preserves supported text attributes, and keeps empty colors following the default foreground/background after edits. Per-user color generation remains outside this profile. Rofi accepts dot/space-separated selectors, optional leading `#`, comma-separated selector groups, global background/text properties, and bounded `@variable` references. Normal, alternate, selected, urgent, and active result colors are previewed through their exported fields. `@theme` and `@import` are rejected rather than loading external files; advanced Rasi layout/conditionals are outside this color profile.

All eight formats convert through the shared semantic palette but retain their native parser and serializer. Their previews approximate Markdown, workspace, chat, terminal, agent, and launcher surfaces; they do not run native applications or promise pixel-identical rendering.

Glow includes an external documentation link; following it is an explicit user action. Pi uses a neutral illustrative terminal backdrop rather than misusing its HTML-export colors. Herdr terminal-pane contents are illustrative: its UI theme does not control programs running inside those panes. Terminal defaults and omitted built-in palettes cannot be reconstructed exactly without the host application; generated literal fallbacks are labeled as inherited.

Installation locations: Glow styles can be passed with `glow -s`; Herdr colors merge into `~/.config/herdr/config.toml`; Halloy themes go in its configuration `themes/` folder; Konsole schemes go in `~/.local/share/konsole/`; nchat uses `~/.config/nchat/color.conf`; Pi uses `~/.pi/agent/themes/`; Rio uses `~/.config/rio/themes/`; and Rofi themes can go in `~/.local/share/rofi/themes/`.

References: [Glow repository](https://github.com/charmbracelet/glow), [Glamour repository](https://github.com/charmbracelet/glamour), [Herdr configuration](https://herdr.dev/docs/configuration/), [Halloy custom themes](https://halloy.chat/guides/custom-themes), [Konsole Breeze scheme](https://github.com/KDE/konsole/blob/master/data/color-schemes/Breeze.colorscheme), [nchat configuration](https://github.com/d99kris/nchat), [Pi themes](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/docs/themes.md), [Rio configuration](https://rioterm.com/docs/config), and [Rofi theme format](https://davatorium.github.io/rofi/current/rofi-theme.5/).

## DriftWM, Walker and ytm-player

These profiles convert in both directions through the shared semantic palette. The previews are
browser approximations, with editable color tokens, original/converted comparison, Undo, and
native downloads. Files are parsed as bounded data; no commands, URLs, imports or application
configuration are executed. Sparse files can require manually choosing the source format.

- **DriftWM:** TOML `[decorations]` fields `bg_color`, `fg_color`, `border_color`, and
  `border_color_focused`, plus `[output.outline].color`. Colors accept `#RRGGBB` and alpha-last
  `#RRGGBBAA`. Missing colors use the upstream defaults. Downloads contain only these five
  fields; per-output/per-window overrides, wallpaper, geometry, opacity settings and commands
  are excluded and reported as unused. Merge fields into existing sections of
  `~/.config/driftwm/config.toml`, without duplicating headers or replacing the whole config.
  `driftwm --check-config` validates the configuration; changes hot-reload. Borders need a
  nonzero `border_width`; title bars need server decorations on individual windows. The
  preview shows these enabled, but the download does not enable them. Wallpaper and client
  content are explicitly illustrative and not controlled by these colors.
- **Walker:** its default theme's `@define-color` palette: `window_bg_color`, `accent_bg_color`,
  `theme_fg_color`, `error_bg_color`, `error_fg_color`. Literal GTK 4 colors, locally defined
  named/custom-property helper colors and bounded `alpha`, `mix`, `shade`, `lighter`/`darker` references are resolved
  locally and flattened on export. Custom properties respect specificity and `!important`;
  conditional light/dark styles are rejected. Alpha exports use `rgba()`. Missing named colors use the
  upstream default palette. CSS imports, cycles and missing references fail; arbitrary widget
  CSS and XML layouts are not converted or injected into the page, and a warning makes this
  limitation explicit. Exports include a small original stylesheet using the native default
  widget classes. Save as `~/.config/walker/themes/yellow-pi/style.css`, set
  `theme = "yellow-pi"` in `~/.config/walker/config.toml`, and restart Walker. Default XML
  layouts are inherited. The reference-inspired export and preview use a rectangular frame,
  seven result rows, shortcut labels, and a subtle background/text mix for the input and selected
  result. Preview application names and bundled icons are generic, not the user's installed
  applications or icon theme. It is illustrative, not a full CSS renderer.
- **ytm-player:** `[colors]` TOML, or legacy root-level color fields, covers all 21 current
  `ThemeColors` fields: base/background/text/status colors, playback background, active/inactive
  tabs, selected items, progress and lyrics states. The current application maps all 21 into
  CSS variables too, despite the shorter nine-field example in its documentation. Inputs use
  literal `#RRGGBB` or `rgb(r,g,b)`; terminal ANSI/default references and nonliteral Rich color
  expressions are rejected rather than assigned invented host colors. Alpha is unsupported.
  Missing fields use a clearly labeled illustrative ytm-dark palette; actual inherited values
  depend on the active Textual theme. Exports make every displayed field explicit. Save as
  `~/.config/ytm-player/theme.toml` and restart the app. No authentication, playback, networking
  or other settings are copied. Derived Textual widgets may still depend on the active base
  theme; the preview does not claim to replace that theme.

Primary sources:
[DriftWM reference config](https://github.com/malbiruk/driftwm/blob/e1d72ed4c21ef55d65135eb817d2eabb7780ed46/config.reference.toml),
[DriftWM color parser](https://github.com/malbiruk/driftwm/blob/e1d72ed4c21ef55d65135eb817d2eabb7780ed46/src/config/parse_helpers.rs),
[Walker default theme](https://github.com/abenz1267/walker/blob/42b3ed88abf50bc52638fb2835b7f17e3ea3ac4c/resources/themes/default/style.css),
[Walker theming](https://walkerlauncher.com/docs/theming),
[ytm-player theme loader](https://github.com/peternaame-boop/ytm-player/blob/45af0220d4b1d2752568f2636191320cd9ea1ed7/src/ytm_player/ui/theme.py), and
[ytm-player CSS overrides](https://github.com/peternaame-boop/ytm-player/blob/45af0220d4b1d2752568f2636191320cd9ea1ed7/src/ytm_player/app/_app.py).

## Launcher and terminal utilities

These profiles cover color data, not execution of configuration or exact native rendering. Each format converts in both directions with the other supported formats. Indexed and terminal-default references survive native round trips; their preview colors are illustrative. The five terminal utilities use opaque color edits; Fuzzel preserves its native RGBA opacity.

| Software | Accepted native input | Generated fields | Installation |
| --------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------: | ----------------------------------------------------------------------------------------------------- |
| Fuzzel | INI `[colors]` entries using native eight-digit `RRGGBBAA` values | 12 | Merge `[colors]` into `~/.config/fuzzel/fuzzel.ini`, or include the downloaded file by absolute path. |
| fzf | `--color` options, color lists and literal `FZF_DEFAULT_OPTS` assignments; base presets, aliases and attributes | 46 | Use the downloaded options file with `FZF_DEFAULT_OPTS_FILE`, or copy its `--color` option. |
| Fastfetch | JSON/JSONC display, logo and module colors, inline format colors, named/indexed colors and supported SGR styles | 13 | Merge into `~/.config/fastfetch/config.jsonc`, or pass the file with `fastfetch --config`. |
| lazygit | YAML `gui.theme`, author colors, branch patterns and custom icon colors | 12 | Merge into the native configuration, or layer it using `--use-config-file`. |
| tmux | Literal `set`/`set-option`/`setw` style directives, foreground/background/underline colors, attributes and appended styles | 37 | Add a `source-file` line to `~/.tmux.conf` and reload the configuration. |
| Yazi | TOML inline styles, named colors, file-type rules and icon colors; current `mgr` and legacy `manager` tables | 95 | Merge into `~/.config/yazi/theme.toml` and restart Yazi. |

Fastfetch, lazygit and Yazi preserve other imported configuration as inert data. YAML anchors are expanded with bounded alias and nesting limits. Commands, modules, shell substitutions, plugins and includes are never run. Fuzzel imports only recognized `[colors]` entries; `include` paths and unrelated launcher settings are reported as unused and never loaded. fzf exports color options only. tmux exports recognized literal color/style directives only: dynamic expressions, inline status-format styling and unrelated settings are outside this profile. Yazi flavor references remain in imported configuration, but external flavors and syntax theme files are not resolved; upload the flavor's inline color TOML to convert it.

Previews show representative content rather than evaluating prompts, file systems, commands or complete application layouts. Explicit foreground/background pairs support optional contrast repairs. Unknown terminal backdrops are represented by white, gray and black samples instead of contrast warnings. fzf, tmux and Yazi show a single preview when the theme supplies opaque body colors and has no terminal-default color references. Complex Yazi file matching rules are preserved for export; the preview samples only simple patterns.

References: [Fuzzel configuration manual](https://man.archlinux.org/man/fuzzel.ini.5), [fzf manual](https://github.com/junegunn/fzf/blob/master/man/man1/fzf.1), [Fastfetch color specification](https://github.com/fastfetch-cli/fastfetch/wiki/Color-Format-Specification), [lazygit configuration](https://github.com/jesseduffield/lazygit/blob/master/docs/Config.md), [tmux manual](https://github.com/tmux/tmux/blob/master/tmux.1), and [Yazi theme specification](https://yazi-rs.github.io/docs/configuration/theme/). Validation uses authored fixtures, parser/export round trips and browser previews; native applications were not downloaded or run.
