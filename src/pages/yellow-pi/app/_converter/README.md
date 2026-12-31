# Yellow π

> [!NOTE]
> This project is made with AI.

> [!WARNING]
> This project is still in early development. Bugs, incomplete features, and
> breaking changes are likely before 1.0.

A local color-theme converter by Ovenling, supporting KDE, Vicinae, Fuzzel, Charm Glow, Herdr, Halloy, Konsole, nchat, Pi agent, Rio Terminal, Rofi, btop, Blender, bat, Claude Code, Codex, fzf, Fastfetch, lazygit, tmux, Yazi, Brave, Brave Origin, Antigravity IDE, Neovim, VS Code, Zed, Alacritty, Cava, Emacs, Foot, GTK 3, GTK 4, Qt, Ghostty, Kitty, Starship, WezTerm, Helix, Hyprland, Labwc, Mango, Niri, Sway, Scroll, and Umbriel. Pronounced **Yellow Pie**; plain-text name **Yellow Pi**. Import or paste a native theme, adjust its colors if needed, then download the converted theme. There are no project files or conversion reports.

Supported inputs include KDE `.colors`, Vicinae/Alacritty TOML, Fuzzel `[colors]` INI, btop `.theme`, Cava `[color]` configuration, Foot INI colors, data-oriented Emacs Custom themes, and GTK palette CSS. Foot, Emacs, and GTK 4 files with both appearances offer a source-palette selector. Exports contain the selected palette. Emacs input is interpreted as bounded color data; arbitrary Lisp and third-party theme frameworks are not executed. GTK converts named colors and global color variables into an override stylesheet; it does not copy widget layouts or assets. GTK 4 exports require GTK 4.16 or newer.

Ghostty and Kitty accept native color configuration, including ANSI/indexed palettes, cursor/selection references, and background opacity. WezTerm accepts standalone TOML color schemes, including tab colors and selection alpha; Lua configurations are not executed. Starship accepts a selected named palette and explicit prompt styles, preserving the source configuration's other settings. Conversion from another format creates a small prompt configuration. Symbol/layout-only Starship presets contain no palette to convert; the preview illustrates colors rather than executing the prompt. See the [preset fixture results](tests/fixtures/starship-presets/README.md).

Qt accepts qt5ct/qt6ct `.conf` palettes, including legacy files, SVG color names, and ARGB alpha. Active, inactive, and disabled colors remain separate. Downloads target qt5ct 1.9+ and qt6ct, with 63 editable colors and a dedicated Qt Widgets preview. This converts QPalette colors; it does not generate QSS or Kvantum styles. See the [Qt compatibility contract](docs/compatibility.md#qt-palettes).

See the [product and technical design](yellow-pi-design-document.md) for
the conversion model and [compatibility contracts](docs/compatibility.md)
for supported theme formats.

Helix accepts native TOML themes with syntax scopes, interface styles, named palettes, modifiers, underlines, and rainbow styles. Custom inherited themes come from files you provide; the built-in default and base16_default palettes are bundled. Exports flatten inheritance into a standalone theme. Its editor preview supports palette edits, comparison, and optional contrast repairs; terminal color names use illustrative colors because the actual terminal palette is unknown.

Hyprland, Labwc, Mango, and Niri convert window-decoration colors, including supported gradients and alpha. Each has its own preview. Imports accept literal Hyprland Lua or legacy configuration, Labwc `themerc`, Mango configuration, and global Niri KDL layout colors. Referenced color files must be provided locally; Lua is read as bounded data, never executed. Downloads contain color settings only: Hyprland 0.55+ Lua, Labwc theme assignments, Mango `.conf`, or a Niri `.kdl` fragment. They do not change layouts, launch commands, or enable effects. See [compatibility contracts](docs/compatibility.md#compositor-colors) for the supported syntax and installation guidance.

Sway and Scroll share a literal configuration reader for titlebars, borders, supplied bar palettes, solid output backgrounds, variables, and local includes. Scroll also supports pinned/sticky/selected states, labels, shadow and dimming colors. Umbriel imports and exports its eighteen TOML palette colors, including borders, overview surfaces, and internal panels. Each has a separate preview with live edits and optional contrast repairs. Downloads are color fragments; plain Sway/Scroll inputs may require choosing the source format. See [Sway, Scroll, and Umbriel compatibility](docs/compatibility.md#sway-scroll-and-umbriel).

bat imports and exports `.tmTheme` XML palettes, preserving ordered syntax rules, font styles and native ANSI/default color encodings. Its preview shows syntax, gutters and highlighted lines on white, gray and black terminal backgrounds. Themes convert in both directions with every supported format. See the [bat compatibility contract](docs/compatibility.md#bat-tmtheme-files) for installation and native rendering details.

Brave and Brave Origin accept Chromium `manifest.json` color themes, with 24 RGB/RGBA colors, tints and display settings. Both use the same native format. Downloads contain a palette-only manifest that can be loaded as an unpacked desktop theme. Images and extension code are not copied. See the [browser compatibility contract](docs/compatibility.md#brave-and-brave-origin).

VS Code and Antigravity IDE accept color-theme JSON/JSONC, workbench colors, inline TextMate rules, semantic token colors and uploaded local parents. Their editor preview supports paired color editing and transient repairs. Downloads are theme-only `.vsix` extensions; the File tab shows the theme JSON inside. Shared JSON automatically detects as VS Code; Antigravity remains selectable explicitly. Antigravity 2.0's separate desktop custom-theme format is not implemented. See the [IDE compatibility contract](docs/compatibility.md#antigravity-ide).

Neovim supports literal Lua/Vimscript highlights and local palette modules, exporting a standalone
Lua colorscheme. Zed supports JSON/JSONC theme families, including a selector for the member to
edit. Both have dedicated responsive previews, native color editing, Undo, contrast checks and
conversion in both directions with every supported format. See the [editor compatibility and
installation notes](docs/compatibility.md#neovim-vs-code-and-zed).

Claude Code imports and exports custom JSON themes with base presets and color overrides. Codex CLI uses `.tmTheme` files for syntax and diff colors. Both have separate previews on white, gray and black terminal backgrounds, live color editing, Undo and native installation instructions. Neither format changes the terminal’s own palette. See the [CLI theme compatibility details](docs/compatibility.md#claude-code).

Fuzzel, Charm Glow, Herdr, Halloy, Konsole, nchat, Pi agent, Rio Terminal, Rofi, fzf, Fastfetch, lazygit, tmux and Yazi support native color import/export, dedicated previews, color editing and Undo. Configuration is read as inert data. See the [application and terminal utility compatibility details](docs/compatibility.md#application-and-terminal-themes) for supported syntax and installation.

DriftWM, Walker and ytm-player also support native color import/export and dedicated previews.
DriftWM covers global decorations and output outlines; Walker converts its default-layout named
palette; ytm-player supplies 21 TOML color overrides. See the [compatibility limits and installation
steps](docs/compatibility.md#driftwm-walker-and-ytm-player).

GIMP 3.2 and Inkscape 1.4 also support interface-theme CSS, with dedicated toolbox, canvas and
dock previews. Uploaded local CSS dependencies are resolved without fetching or executing
anything. Export GIMP `gimp.css` or Inkscape `ui/user.css`; artwork and drawing palettes remain
unchanged. See the [graphics compatibility and installation notes](docs/compatibility.md#gimp-and-inkscape).

Heroic and Prism Launcher support native color import/export and dedicated library previews.
Heroic converts scoped CSS color variables; Prism converts `theme.json` palettes, disabled-state
fading and explicit log colors. See the [launcher compatibility and installation notes](docs/compatibility.md#heroic-and-prism-launcher).

## Development

Yellow π runs at `/yellow-pi/app/` in Ovenling's Astro site. Its source was
originally imported from Yellow π commit
`bfd8adacba7c5336c3fc26a1fab681e19a259e23`. Use Node.js 24.13 and run the
commands from the website root. The converter uses the website's
`package-lock.json`.

```sh
npm ci
npm run dev:yellow-pi
```

When resolving new dependency versions, use npm's `--before` flag with a UTC
cutoff at least three days in the past and save exact dependency versions.

```sh
npm run check:yellow-pi
npm run test:yellow-pi
npm run format:check:yellow-pi
npm run build
npm run test:browser:yellow-pi
```

The single Astro build puts the converter page and license notices in
`dist/yellow-pi/app/` and emits its assets under `dist/_astro/`. The page
enforces a restrictive Content Security Policy and bundles the conversion
worker inline. Theme data stays in the open tab's memory. A loaded session can
work offline.

Browser tests use the built Astro site and Chromium from `PATH` when available,
then Playwright's installed browser. Override its location with
`PLAYWRIGHT_CHROMIUM_EXECUTABLE`. The
[native harness guide](tests/native/README.md) lists prerequisites for the
opt-in native tests.

Ask the user explicitly before downloading or installing native verification binaries, including packages from an ephemeral Nix shell. Automatic command approval is not the user's permission. Existing tools and source/configuration text can be used without installing native tools.

## Layout

- `src/core/`: input limits, typed colors, shared roles, conversion and contrast repairs.
- `src/adapters/`: native format parsing and serialization, selected through a shared registry. Terminal formats share explicit semantic mappings; their syntax and defaults remain separate.
- `src/components/previews/`: separate native preview components and their styles. `NativeThemePreview.svelte` selects the destination component; `ThemePreview.svelte` owns comparison and temporary repair previews. `ColorSidebar.svelte` provides the searchable inline color editor.
- `src/worker/`, `src/session/`: revision-aware worker protocol and session lifecycle.
- `tests/unit/`, `tests/browser/`, `tests/native/`: distinct engine, browser, and native-reference checks.
- `assets/`: the converter favicon and license notices.
- [Production build check](../../../../../scripts/check-yellow-pi-build.mjs): route output, CSP, and startup assets.

See [compatibility contracts](docs/compatibility.md) for supported syntax, mapping rules, and remaining native verification work. Use `jj` for repository operations. Commit titles use Conventional Commits with empty bodies; leave an empty successor after each completed slice.
