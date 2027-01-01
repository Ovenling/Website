---
title: Settings and shortcuts
description: Set a global capture shortcut, change editor keys and tools, and choose where to save screenshots.
order: 4
---

## Use the settings window

Right-click the tray icon and choose **Settings**. You can also open **Cookie Cutter Settings** from Start on Windows or run `cookie-cutter-settings` on Linux.

Pick a category in the sidebar. Outside text fields and popups, **Ctrl+Page Up** and **Ctrl+Page Down** switch categories. **Capture**, **Editor**, and **Tools** show a live preview beside the controls. In a narrow window, scroll down to see it.

- In **Capture**, choose whether to include the cursor and what to select automatically.
- In **Editor → Toolbar layout**, keep **Spacious** for labeled tools or choose **Compact** for a single row of icons. In Compact mode, open **Default** or the current profile name for tool settings and use the pixel dropdown for output padding.
- In **Tools**, select a tool and change its style for **Default** or **Profile 1–9**. QR outlines and markers use one style across all profiles. Turning off **Show in toolbar** also disables that tool’s shortcut. Region and Select are always available.
- In **Save**, choose the folder and filename. In **Notifications**, choose what to show after copying or saving.
- In **Limits**, adjust how long Cookie Cutter looks for sections, how many windows it checks, and how many suggestions it shows.
- **Rolling Pin** and **Pantry** control [where you can send a capture](/cookie-cutter/docs/export-integrations/). Both integrations are off by default.

<figure>
  <img src="/images/products/cookie-cutter/settings-docs.webp" width="1300" height="680" loading="lazy" decoding="async" alt="Cookie Cutter’s Capture settings on X11 with Easy window selection and Easy section selection turned on.">
  <figcaption>Adjust <strong>Dim outside selection</strong> to see the effect in the preview. Rolling Pin and Pantry have separate settings below Shortcuts.</figcaption>
</figure>

Dots mark categories with unsaved changes. Use the reset arrow beside a setting to return to its inherited value. **Ctrl+Z** and **Ctrl+Shift+Z** undo and redo edits across settings and profiles.

**Apply** or **Ctrl+S** checks your changes, saves the edited fields, and asks Cookie Cutter to reload them. If it’s stopped, the changes take effect at the next start. If another program changed your file, your draft stays open. Note any edits you want to keep before choosing **Discard** to load the latest file.

Press **Escape** outside a text field or popup to close Settings. If you have unsaved changes, you can apply them, discard them, or keep editing.

## Global capture shortcuts

Cookie Cutter starts with no global shortcut. You can assign one to take a screenshot while another app is active.

On Linux, [start the user service](/cookie-cutter/docs/#linux-on-x11-or-wayland) first. The **Global shortcuts** group appears on Windows, X11, and Wayland desktops with `xx-hotkey-v1` support, including Hyprland 0.57.2 and some builds of Niri.

If the group is missing, assign `cookie-cutter capture` in your desktop’s shortcut settings. Cookie Cutter keeps any global shortcuts in your file for use on a supported desktop.

1. Open **Cookie Cutter Settings → Shortcuts**. Under **Global shortcuts**, click **Unbound** beside **Capture screenshot**.
2. Choose **Record shortcut** and press a combination such as **Ctrl+Shift+F8**. Press **Esc** while recording to cancel without changing the current keys.
3. Choose **Done**, then **Apply**.

For letters, numbers, and other typing keys, include **Ctrl**, **Alt**, or **Super**. You can use **PrintScreen** alone if your desktop hasn’t reserved it. Windows reserves **F12**.

On Windows, applying a capture shortcut starts Cookie Cutter in the background. Setup registers the background process at sign-in. To start listening manually without taking a screenshot, run this in PowerShell.

~~~powershell
& "$env:LOCALAPPDATA\Programs\Cookie Cutter\cookie-cutterd.exe" --background
~~~

## Change a shortcut

In **Shortcuts**, click the keys beside an action. Choose **Record shortcut** to add another combination. To change one, select it in the dialog and choose **Record replacement**. If another editor action uses those keys, **Replace** moves them to the new action.

Click **×** to remove one combination or **Unbind** to clear them all for that action. **Restore** brings back the inherited capture shortcuts or the editor action’s default keys. Choose **Done**, then **Apply**.

## Edit the user configuration

Each file needs `schema_version = 1`. The location depends on your system.

- **Windows** uses `%APPDATA%\ing.ovenl.cookie_cutter\config.toml`.
- **Linux** uses `$XDG_CONFIG_HOME/ing.ovenl.cookie_cutter/config.toml`, usually `~/.config/ing.ovenl.cookie_cutter/config.toml`.

On Linux, Cookie Cutter reads system directories from lowest to highest priority, then your user directory. In each directory it reads the managed `config.nix.toml` before `config.toml`. Later files override only the settings they include.

This example assigns **Ctrl+Shift+F8** to capture and **Ctrl+Alt+S** to save. It also requires a region, hides Pencil, and saves to a dated Screenshots folder under Documents.

```toml
schema_version = 1

[global_shortcuts]
capture = ["Ctrl+Shift+F8"]

[capture]
select_all_screens_by_default = false

[editor]
disabled_tools = ["pencil"]

[editor.shortcuts]
save = ["Ctrl+Alt+S"]

[save]
directory = "xdg-documents:Screenshots/{year}/{month}/{day}"
filename = "Screenshot_{date}_{time}.png"
```

You can assign several shortcuts to one action, for example `capture = ["Ctrl+Shift+F8", "PrintScreen"]`. Write `Shift` separately and use the unshifted key name. Each list replaces the previous keys for that action. Use `capture = []` or `save = []` to clear them, or omit the line to inherit them.

You can also start the save path with `xdg-pictures`, `xdg-download`, or `xdg-desktop`. These names also work on Windows, where they point to your Pictures, Downloads, and Desktop folders. Use a relative path after that and end the filename with `.png`.

## Configure with Nix

With Cookie Cutter available as `inputs.cookie-cutter`, import `inputs.cookie-cutter.nixosModules.default` on NixOS or `inputs.cookie-cutter.homeManagerModules.default` in Home Manager. This example starts Cookie Cutter at sign-in and requires an explicit selection before you copy or save.

```nix
services.cookie-cutter = {
  enable = true;
  autostart = true;
  settings.globalShortcuts.capture = [ "Ctrl+Shift+F8" ];
  settings.capture.selectAllScreensByDefault = false;
};
```

The module writes defaults to `config.nix.toml`. You can still use **Cookie Cutter Settings** to override individual choices in your own `config.toml`.

### Install on NixOS

These steps assume an existing NixOS flake. While the repository is private,
Nix needs GitHub read access to `Ovenling/Cookie-Cutter` even when using Cachix.

**Without Cachix**, go straight to the installation steps below. Nix uses
your configured caches and builds any missing packages locally.

**With Cachix**, [enable the Ovenling cache](#enable-cachix-on-nixos) first.
Then follow the same steps. On x86-64 Linux, Nix can download a matching
build. Keep the app’s pinned inputs to maximize cache hits.

Add this input at the top level of your system’s `flake.nix`.

```nix
inputs.cookie-cutter.url = "github:Ovenling/Cookie-Cutter/v0.1.1";
```

Bind the inputs in your existing `outputs` function with
`outputs = inputs@{ nixpkgs, ... }: ...`. Add the following entries to
your host’s `nixpkgs.lib.nixosSystem` module list, keeping your other modules.

```nix
modules = [
  ./configuration.nix
  inputs.cookie-cutter.nixosModules.default
  ({ pkgs, ... }: {
    services.cookie-cutter = {
      enable = true;
      package = inputs.cookie-cutter.packages.${pkgs.stdenv.hostPlatform.system}.default;
    };
  })
];
```

From the flake directory, replace `HOST` with the name under
`nixosConfigurations` and apply the configuration.

```sh
sudo nixos-rebuild switch --flake .#HOST
```

Keep the updated `flake.lock`. Run `cookie-cutter capture` in a graphical session.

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

## Check and reload changes

These commands reload a running copy of Cookie Cutter only if the file passes validation. On Windows, use PowerShell.

~~~powershell
$cc = "$env:LOCALAPPDATA\Programs\Cookie Cutter\cookie-cutter.exe"
& $cc config check --file "$env:APPDATA\ing.ovenl.cookie_cutter\config.toml" --print
if ($LASTEXITCODE -eq 0) { & $cc reload }
~~~

On Linux, use the following commands.

```sh
config_home=${XDG_CONFIG_HOME:-$HOME/.config}
cookie-cutter config check \
  --file "$config_home/ing.ovenl.cookie_cutter/config.toml" \
  --print &&
  cookie-cutter reload
```

The checker validates the file offline. To see how many shortcuts are active and whether your desktop refused any, run `cookie-cutter status --verbose` on Linux or `& $cc status --verbose` in the same PowerShell window on Windows.

If a new combination is unavailable, the previous shortcuts stay active. Free the keys or choose another combination, then reload. If your Wayland desktop takes back a shortcut that was working, choose **Unbind**, apply the change, then assign it again.

## Common shortcuts

These defaults work inside the editor.

| Keys | Action |
| --- | --- |
| **R**, **V**, **Q** | Region, Select, QR scan. Hold **V** for at least a quarter of a second to switch to Select temporarily. |
| **A**, **S**, **T** | Arrow, Step, Text. |
| **Arrow keys** | Move a selection by 1 pixel. Hold **Shift** for 10 or **Ctrl** for 100. Windows uses physical pixels and Linux uses logical pixels. |
| **Ctrl+A**, **Ctrl+I** | Select all annotations or invert the annotation selection. |
| **Ctrl+Z**, **Ctrl+Shift+Z** | Undo or redo. **Ctrl+Y** also redoes. |
| **1–9**, **0** | Switch annotation profiles or restore the default profile. |
| **Enter**, **Ctrl+S**, **Ctrl+Shift+S**, **Ctrl+P** | Copy the final image, save, Save As, or Pin (with Rolling Pin enabled). |

At the bottom of **Shortcuts**, **Restore editor shortcuts** resets the editor keys and leaves global shortcuts alone. If your desktop lacks global shortcut support, the button reads **Restore all shortcuts**.

## Troubleshoot the display

On Windows, the editor and Settings use Direct3D 12 when available and fall back to software rendering. If the preview looks wrong, finish the capture, close Settings, and quit Cookie Cutter from the tray. In PowerShell, set `$env:COOKIE_CUTTER_RENDERER = "cpu"` before running the [capture command](/cookie-cutter/docs/#windows-11). Quit and start again outside that PowerShell session to restore automatic selection. The preview renderer doesn’t change how Cookie Cutter exports the PNG.

For a bug report, open **About** in the Settings footer and choose **Copy system information** to copy the version, build, operating system, display scale, and theme.
