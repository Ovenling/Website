# Native reference harnesses

This is a development-only oracle, never part of `dist/`. It does not start a GUI or change the active desktop theme.

**Explicit user permission is required before downloading or installing native verification binaries**, including ephemeral Nix-shell packages. Automatic command approval does not satisfy this requirement. Prefer already installed tools; source/configuration text can be inspected without obtaining executables. The Ghostty, Kitty, Starship and WezTerm update was verified with source references, data fixtures and browser checks only; no new native binaries were obtained or run.

Prerequisites: Python 3, Git, a C++23 compiler, Qt 6 headers/libraries, and a local Vicinae checkout containing commit `d3abfbc2afe149d48c9bc3ba95f6689e965891c7`.

Run these commands from the website root.

```sh
converter_dir=src/pages/yellow-pi/app/_converter
(
  cd "$converter_dir"
  python3 scripts/build-native-oracle.py \
    --vicinae-source /path/to/vicinae \
    --qt-prefix /path/to/qt
)

YELLOW_PI_NATIVE_ORACLE="$PWD/$converter_dir/artifacts/native/vicinae-oracle" \
  npm run test:yellow-pi
```

The script reads the pinned commit with `git show`, placing reference sources in a fresh temporary directory. It does not use uncommitted source changes. Parser, resolver, defaults, and transformation code are compiled unchanged. Two unrelated UI include files are replaced by small shims so the harness can link without the full Vicinae application. The shim's string-formatting method is not involved in the tested resolution paths.

The tests compare all 53 supported colors against Vicinae's own parser/resolver, test a custom local parent and transformation tables, and compare Qt's hex parsing and 120 lighter/darker results. The compiled harness, generated files, and QColor result log are in the converter's ignored `artifacts/native/` directory.

The recorded run used **Qt 6.11.2** and the pinned Vicinae commit. `npm run test:yellow-pi` without `YELLOW_PI_NATIVE_ORACLE` skips these three integration tests and runs the engine and worker lifecycle tests. Missing or broken explicitly selected native executables fail the suite.

This harness does **not** verify KDE's native parser, theme installation, rendered application states, compositor behavior, or shipping Safari. Those remain release validation work.

## bat

`tests/unit/bat-native.test.ts` uses an already installed bat executable:

```sh
YELLOW_PI_BAT_NATIVE=1 YELLOW_PI_BAT=/path/to/bat \
  npm run test:yellow-pi -- bat-native.test.ts
```

The harness builds a cache from generated themes and authored fixtures in a temporary directory. `BAT_CONFIG_PATH`, `BAT_CACHE_PATH`, explicit source/target paths, and fixed command options isolate it from user settings and caches. Native output verifies RGB/index/default encodings, shorthand parsing, syntax styles, gutter colors and line-highlight backgrounds. Every supported source format produces an accepted theme. All test files are cleaned up. The recorded version is bat 0.26.1; no packages are downloaded and no user theme is installed.

Optionally set `YELLOW_PI_BAT_REFERENCE_DIR` to a directory containing existing `.tmTheme` files. The harness compares their native ANSI output with Yellow Pi re-exports using the same Rust sample and highlighted line. This check passed with the public Catppuccin Latte and Mocha theme files; the harness itself never downloads reference files.

## Emacs, Foot and Cava

The separate `tests/unit/extended-native.test.ts` suite uses installed native executables. It needs no Qt/Vicinae harness and does not change user configuration or start a desktop window.

```sh
YELLOW_PI_NATIVE_THEMES=1 \
YELLOW_PI_EMACS=/path/to/emacs \
YELLOW_PI_FOOT=/path/to/foot \
YELLOW_PI_CAVA=/path/to/cava \
npm run test:yellow-pi -- extended-native.test.ts
```

With the opt-in flag, command names default to `emacs`, `foot` and `cava` on PATH. Explicit missing/broken tools fail. Without the flag, these three tests skip. The recorded native versions are Emacs 30.2, Foot 1.27.0 and Cava 0.10.7, while the source profiles target Emacs 30.2, Foot 1.28.0 and Cava 1.0.0.

- Emacs runs `--batch -Q`, loads only generated literal Custom themes, and independently compares every exported foreground/background with `face-attribute`. Original Yellow Pi, KDE and Vicinae fixtures are converted first. An optional `YELLOW_PI_EMACS_REFERENCE=/path/to/wombat-theme.el` adds a real upstream theme as parser input; imported Lisp is never executed. The recorded run included the Emacs 30.2 Wombat source, kept outside the repository.
- Foot runs `--check-config` on exports from five source formats. This verifies acceptance by its independent native parser, not graphical rendering.
- Cava runs with `/dev/zero` silent input and raw output to a temporary regular file. The test requires actual output frames and no configuration error, then interrupts Cava and removes its temporary directory. It verifies startup with the generated color section, not rendered gradient pixels.

Generated files and controlled Cava output use test-created temporary directories that are cleaned up afterwards. These checks do not install a theme, validate every version or reproduce the user's compositor/terminal.

## GTK 3 and GTK 4

`tests/unit/gtk-native.test.ts` uses Python ctypes and installed GTK shared libraries. Each major runs in its own process because loading both into one process conflicts in GType registration. No GUI/display, package installation, user configuration or active theme is involved.

```sh
YELLOW_PI_GTK_NATIVE=1 \
YELLOW_PI_GTK3_LIBRARY=/path/to/libgtk-3.so \
YELLOW_PI_GTK4_LIBRARY=/path/to/libgtk-4.so \
npm run test:yellow-pi -- gtk-native.test.ts
```

`YELLOW_PI_PYTHON` optionally selects Python 3. With the opt-in flag, missing libraries or parser failures fail the suite; without it the five GTK tests skip. Requests use temporary JSON files cleaned up after each call. The oracle loads only original test fixture data and generated stylesheets. The fixture's intentionally absent image is replaced with `none` for native parsing; the application parser is separately tested to ignore it.

Recorded versions: **GTK 3.24.52** and **GTK 4.22.4**. Both native CSS providers accept exports from all nine formats and their source fixtures. GTK 3's symbolic-color API independently verifies shade/lighter, alpha multiplication, mix, high-precision hex, CSS names and references. These checks establish native syntax acceptance and sampled GTK 3 arithmetic, not computed GTK 4 widget colors, GTK 4.16 binary compatibility, installation or rendered fidelity.

`tests/unit/graphics-native.test.ts` reuses this oracle for GIMP and Inkscape. Setting
`YELLOW_PI_GTK3_LIBRARY` enables two tests validating generated light/dark interface CSS in
GTK 3.24.52. No GTK 4 library, display, application installation or theme activation is needed.
Run with `npm run test:yellow-pi -- graphics-native.test.ts`. Omit the library
variable to skip.
