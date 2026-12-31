---
title: "Manage the menu library"
description: "Edit menus and global shortcuts in TOML, match menus to windows, and manage settings with Nix."
order: 3
---

Swirl stores global settings in `config.toml` and individual menus under `menus/`. The visual editor reads and saves this library directly.

- On Windows, open `%APPDATA%\ing.ovenl.swirl`.
- On Linux, open `$XDG_CONFIG_HOME/ing.ovenl.swirl/`, usually `~/.config/ing.ovenl.swirl/`.

## Define a menu in TOML

This example uses `menus/main.toml` in a new library. If you already have a main menu, use a different filename and unique IDs. Replace `kitty` with your terminal’s executable. To try it on Windows, use `argv = ["notepad.exe"]` and rename the item **Notepad**.

~~~toml
id = "main"
label = "Main"

[[items]]
id = "terminal"
label = "Terminal"
icon = "lucide:terminal"
shortcut = "t"

[items.action]
type = "exec"
argv = ["kitty"]
~~~

Use a unique ID for every menu and item in the library. You can change the labels on the wheel without changing the IDs. Here, `shortcut = "t"` selects Terminal while the wheel is open. Use a [global shortcut](#configure-global-shortcuts) to open the wheel.

This `config.toml` sets `main` as the default menu and puts it first in the list Swirl checks.

~~~toml
schemaVersion = 1
defaultMenu = "main"
menuOrder = ["main"]

[theme]
preset = "classic"
~~~

Swirl checks menus in `menuOrder` first, then any others in filename order. Put menus for specific situations before the general menu you want to fall back on.

Swirl uses the desktop’s icon theme for system icons. Remove old `iconTheme` or `icon_theme` keys before validating the file. After changing your desktop theme, reopen the editor or reload the configuration to refresh the icons.

## Match the active window

Select a menu in the editor. In the inspector, choose **Show when → Desktop**. To limit the menu to one whole screen, choose a **Monitor** even if the menu says **Always**. Use **Add condition** for more rules. All the conditions must match when you open the wheel. **Show always** clears the desktop conditions.

For example, set **Application** to Firefox’s application ID. Turn on **Screen area**, choose a **Monitor**, and set **Area** to **Left half**. The menu will match when Firefox is active and your pointer is in that half of the display. **Any monitor** uses the same relative area on every display. Swirl remembers a selected monitor even when you unplug it.

For a smaller target, choose **Custom area**. Enter **Left**, **Top**, **Width**, and **Height** as percentages, or click **Select on screen** and drag a rectangle. It stays on the monitor where you start dragging. Release to update the draft, or press **Escape** or right-click to cancel. Drawing a rectangle keeps **Any monitor** selected if you started with that option. Save with **Ctrl+S**.

To write a rule by hand, create a second menu with its own ID. Add a `when` table after `id` and `label`, before the items. This example also checks that the Firefox window title contains “Documentation”.

~~~toml
[when]
application = "firefox"
windowTitle = "*Documentation*"

[when.screenRegion]
x = 0.0
y = 0.0
width = 0.5
height = 1.0
~~~

On Wayland, use the application ID your desktop reports. On X11, use the window class from `WM_CLASS` (the instance name if the class is empty). On Windows, use the executable name, such as `firefox.exe` or `notepad.exe`. Application names and titles are case-sensitive. `*` matches any number of characters and `?` matches one.

To limit the rule to one display, add `output = "DP-1"` under `when.screenRegion` and replace `DP-1` with your display’s name. TOML uses fractions of the display’s width and height measured from the top left. For example, 50% in the editor is `0.5` in TOML. The rectangle must fit within one display and have a positive width and height.

Your desktop must tell Swirl which window is active for app and title rules to work. MangoWC, LabWC, and Wayfire use the foreign-toplevel management protocol for this. On Wayfire, add `foreign-toplevel` to the existing `plugins` list in `[core]`.

## Match dragged files

For a [file menu](/swirl/docs/file-menus/), use `[fileSelection]` in place of `[when]`. This example accepts one or more images. Its actions must use `type = "exec"`.

~~~toml
[fileSelection]
kinds = ["image"]
~~~

Other kinds are `video`, `audio`, and `other`. To accept every file, replace the `kinds` line with `all = true`.

## Configure global shortcuts

On Windows, X11, and Wayland desktops with `xx-hotkey-v1`, the [shortcut recorder](/swirl/docs/shortcuts/#set-a-global-shortcut) saves your changes in `shortcuts.toml` beside `config.toml`. You can also edit the file by hand. The built-in shortcut opens the wheel when you tap **Ctrl+Alt+Space**.

This example switches **Ctrl+Alt+Space** to hold and steer, then assigns **Ctrl+Alt+D** to the [file drag menu](/swirl/docs/file-menus/).

~~~toml
[[bindings]]
shortcut = "Ctrl+Alt+Space"
hold = true

[[bindings]]
shortcut = "Ctrl+Alt+D"
drag = true
~~~

Use a separate `[[bindings]]` table for each combination. Omit `hold` to tap and then click or use the keyboard. For a specific menu, add `menu = "writing"` to a regular binding, replacing `writing` with its ID. The editor keeps these named shortcuts when you change the other two actions. A `drag = true` binding needs a file menu. Leave out both `hold` and `menu` for that binding.

By default your file replaces the whole set of shortcuts. To change only the file drag key, keep just the second binding above and put `inherit = ["show", "named"]` before it. Each group (`show`, `drag`, or `named`) can either inherit shortcuts or supply its own. A file containing only `bindings = []` disables all shortcuts registered by Swirl. Desktop and portal bindings still work.

## Work with managed settings

If you use Swirl’s flake, import `inputs.swirl.nixosModules.default` in NixOS or `inputs.swirl.homeManagerModules.default` in Home Manager and set `services.swirl.enable = true`.

If you manage settings with `config.nix.toml` or `menus/<name>.nix.toml`, the editor saves your changes in the matching `.toml` file. Only the fields you set there override the managed settings.

For the same shortcuts as the TOML example, add this to your Swirl module configuration. Both modules write `shortcuts.nix.toml`. Choose **Restore** for an action in the editor and save to follow its managed settings again.

~~~nix
services.swirl.settings.globalShortcuts = {
  show = [ "Ctrl+Alt+Space" ];
  hold = true;
  drag = [ "Ctrl+Alt+D" ];
};
~~~

When you delete a managed menu, the editor writes `disabled = true` in the override file. When you delete an ordinary menu, it keeps a `.toml.bak` copy for recovery.

### Enable Cachix on NixOS

On x86-64 Linux, Nix can download Swirl from Ovenling’s binary cache on Cachix when the exact build is available. If the cache has no match, Nix can build it locally.

Enabling this optional substituter tells Nix to trust Ovenling’s signing key system-wide. Set it up once per machine, even if you install Ovenling apps through Home Manager.

Add these lines inside your NixOS system configuration, usually `/etc/nixos/configuration.nix`. If you already define either list, append the new entry to it.

```nix
nix.settings.substituters = [ "https://ovenling.cachix.org" ];
nix.settings.trusted-public-keys = [
  "ovenling.cachix.org-1:vqCffyVwImYT90BabnmfjphNsqCeiFj7KHYtrf/by10="
];
```

To use the cache for your first install, apply this change before adding Swirl. Run `sudo nixos-rebuild switch` with your usual flake arguments, if any. Then check that the following command prints both the URL and the public key.

```sh
grep -F ovenling.cachix.org /etc/nix/nix.conf
```

## Check your changes

Run `swirld --check` on Linux or `& "$env:LOCALAPPDATA\Programs\Swirl\swirld.exe" --check` in PowerShell. To check a standalone file containing `schemaVersion`, `defaultMenu`, and `[[menus]]`, add the filename after `--check`.

The daemon reloads TOML changes automatically. If it finds an error, it keeps the last working settings. Reopen the editor to see changes made in another program.

If a file changed while you were editing, Swirl pauses at **Files changed on disk** when you save. **Keep editing** leaves your draft intact. Note any changes you want to reapply before choosing **Reload from disk**, which discards all unsaved edits and reads the current menus and shortcuts.

## Troubleshoot the display

On Windows, the editor and wheel use Direct3D 12 when available and fall back to software rendering. To try software rendering, close the editor, quit Swirl from the tray, and run these commands in PowerShell.

~~~powershell
$env:SWIRL_RENDERER = "cpu"
$bin = "$env:LOCALAPPDATA\Programs\Swirl"
& "$bin\swirl-editor.exe"
~~~

Use `swirld.exe` in place of `swirl-editor.exe` to test the wheel. Restart Swirl outside that PowerShell session to restore automatic selection.

For a bug report, open **About** in the toolbar and choose **Copy system information** to copy the version, build, operating system, display scale, and theme.
