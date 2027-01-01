---
title: Settings and saved data
description: Set defaults for all shelves, change one shelf, and find your saved items.
order: 3
---

## Set defaults and overrides

Open **Pantry Settings** from your application menu or run `pantry settings`. You can do this with all shelves closed.

In the sidebar, choose **Application Settings** for Rolling Pin integration or **Shelf Defaults** for preferences shared by all shelves. To change one shelf or [assign its shortcut](/pantry/docs/desktop-integration/#open-a-shelf-with-a-desktop-shortcut), select it under **Saved shelves**. Edit a value to override it or use the reset icon beside it to inherit the default again.

Use **Ctrl+Page Up** and **Ctrl+Page Down** to switch sections. A dot marks an unsaved change. **Ctrl+Z** and **Ctrl+Shift+Z** undo and redo edits in the current section. **Apply** or **Ctrl+S** saves changes across all sections. **Discard** drops unsaved edits. Press **Escape** to close Settings. If you still have edits, Pantry asks whether to apply them, discard them, or keep editing.

Pantry checks for changes on disk when Settings regains focus and before saving. If you edited the same field elsewhere, choose **Review conflicts…** to pick the value to keep. If one section fails to save, you can retry it without losing changes saved in other sections.

For a quick change, use **View** on the shelf itself. Changes to the layout, grouping, header, and close button save immediately.

Use these commands to inspect settings or save the same preferences from a shell.

```sh
pantry config show --global
pantry list-themes
pantry config set --global theme darcula
pantry --shelf work config set view.mode rows
pantry --shelf work config set imports.avoid_duplicates true
pantry --shelf work config show
```

Most changes made through Settings or `pantry config set` take effect right away, even for an open shelf. Hidden shelves stay hidden. Under **Shelf Defaults → Motion**, turn **Animate shelf** and **Animate items** on or off independently.

To change how Pantry draws windows, choose **Shelf Defaults → Advanced → Renderer** and restart Pantry. Linux defaults to **CPU** and offers **GPU** via OpenGL on X11 and Wayland. Windows prefers Direct3D 12 and falls back to the CPU if hardware rendering fails.

Leave at least one layout enabled, either **Squares** or **Rows**. If you disable a shelf’s preferred layout, Pantry uses the other layout until you enable it again.

### Restart Pantry

Save pending edits first. Restarting clears Undo history but keeps saved items.

- **Windows** — Choose **Quit Pantry** in the tray, then open **Pantry Settings** from Start.
- **Linux with the login service** — Run `systemctl --user restart ing.ovenl.pantry.service`.
- **Standalone Linux** — Run `pantry --stop-daemon`, then `pantry settings`.

## Set the shortcut in a file

This example gives **Main Shelf** two shortcuts, Work its own shortcut and Photos a mouse gesture. Add the sections you need to your [user settings](/pantry/docs/settings-and-storage/#locate-your-files). Restart Pantry after editing the file.

```toml
[global_shortcuts]
toggle = ["Ctrl+Alt+P", "Ctrl+Alt+Shift+P"]

[pantries.Work]
toggle = ["Ctrl+Alt+W"]

[pantries.Photos]
toggle = ["Ctrl+Shift+Shake"]
```

Each shelf accepts a list of key combinations or one [mouse gesture](/pantry/docs/desktop-integration/#choose-a-shortcut-or-gesture-for-a-shelf). Set `toggle = []` to disable them, or remove the `toggle` line to inherit again. For letters, numbers, and other typing keys, include **Ctrl**, **Alt**, or **Super**. Windows reserves **F12**.

A shortcut saved in **Settings** goes in the shelf’s own file, such as `shelves/Work.toml`. Its top-level `toggle` overrides `[pantries.Work]` in `config.toml`. For **Main Shelf**, the named shelf setting in turn takes priority over `[global_shortcuts]`.

## Set defaults with Nix

With Pantry available as `inputs.pantry`, import `inputs.pantry.nixosModules.pantry` for system defaults or `inputs.pantry.homeManagerModules.pantry` for one account. Both accept the same shelf settings. For example, this gives the Work shelf compact rows and skips duplicate imports.

```nix
programs.pantry = {
  enable = true;
  settings.globalShortcuts.toggle = [ "Ctrl+Alt+Shift+P" ];
  settings.pantries = {
    "Main Shelf" = {};
    Work = { mode = "rows"; avoid_duplicates = true; toggle = [ "Ctrl+Alt+W" ]; };
  };
};
```

The module starts Pantry in the background at login. Set `programs.pantry.autostart = false;` to start it on demand. Choose one module to manage startup.

Changes you make in Pantry take priority over these defaults. Use **Restore** in the shortcut recorder or click the reset icon beside a shelf preference to clear that override.

### Install on NixOS

These steps assume an existing NixOS flake. While the repository is private,
Nix needs GitHub read access to `Ovenling/Pantry` even when using Cachix.

**Without Cachix**, go straight to the installation steps below. Nix uses
your configured caches and builds any missing packages locally.

**With Cachix**, [enable the Ovenling cache](#enable-cachix-on-nixos) first.
Then follow the same steps. On x86-64 Linux, Nix can download a matching
build. Keep the app’s pinned inputs to maximize cache hits.

Add this input at the top level of your system’s `flake.nix`.

```nix
inputs.pantry.url = "github:Ovenling/Pantry/v0.1.1";
```

Bind the inputs in your existing `outputs` function with
`outputs = inputs@{ nixpkgs, ... }: ...`. Add the following entries to
your host’s `nixpkgs.lib.nixosSystem` module list, keeping your other modules.

```nix
modules = [
  ./configuration.nix
  inputs.pantry.nixosModules.default
  { programs.pantry.enable = true; }
];
```

From the flake directory, replace `HOST` with the name under
`nixosConfigurations` and apply the configuration.

```sh
sudo nixos-rebuild switch --flake .#HOST
```

Keep the updated `flake.lock`. Run `pantry toggle` to open the default shelf.

#### Enable Cachix on NixOS

This optional step trusts Ovenling’s signing key system-wide. Do it once
for all Ovenling apps. Add these settings inside `configuration.nix`,
appending to existing lists if present. The cache is public and needs no token.

```nix
nix.settings.substituters = [ "https://ovenling.cachix.org" ];
nix.settings.trusted-public-keys = [
  "ovenling.cachix.org-1:vqCffyVwImYT90BabnmfjphNsqCeiFj7KHYtrf/by10="
];
```

Before adding the app, rebuild with your host name and check that both
the URL and the signing key appear in the output.

```sh
sudo nixos-rebuild switch --flake .#HOST
grep -F ovenling.cachix.org /etc/nix/nix.conf
```

## Locate your files

| System | Global settings | Shelf contents |
| --- | --- | --- |
| Windows | `%APPDATA%\ing.ovenl.pantry\config.toml` | `%LOCALAPPDATA%\ing.ovenl.pantry\<name>` |
| Linux | `~/.config/ing.ovenl.pantry/config.toml` | `~/.local/share/ing.ovenl.pantry/<name>/` |

On Linux, `$XDG_CONFIG_HOME` and `$XDG_DATA_HOME` replace `~/.config` and `~/.local/share` if you’ve set them. Managed defaults live in `config.nix.toml` alongside your settings or under `/etc/xdg/ing.ovenl.pantry/`.

Individual shelf preferences live in the `shelves` folder beside `config.toml`. Keep `version = 1` at the top of each shelf file. Back up this folder along with `config.toml` to keep your settings.

Use the exact name from `pantry list-shelves`. If **Work** doesn’t exist, choose **Add shelf…** in Settings or run `pantry --shelf Work config set view.mode rows` to create it with a row layout. Creating `shelves/Work.toml` alone won’t create the shelf. On Linux, keep the `shelves` directory private (`0700`) and its files readable and writable only by you (`0600`).

After editing the file, [restart Pantry](#restart-pantry) and run `pantry --shelf Work config show` to check the result. Use `pantry config show --global` to compare it with your defaults.

To back up a shelf, copy its entire folder so the item list stays with the saved text and images. Back up any files or folders you dropped onto the shelf separately. Pantry only stores their paths.

## Understand what Undo keeps

Pantry saves each change before showing it. If a save fails, the last saved version is still available.

Hiding a shelf preserves its Undo/Redo history. Quitting that shelf or restarting Pantry clears the history and keeps your saved items. Each running shelf can remember up to 100 actions and 128 MiB of extra data for Undo. If you make a new edit after Undo, you lose the option to redo the old one.
