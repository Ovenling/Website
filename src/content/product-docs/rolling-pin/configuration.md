---
title: Configuration
description: Configure global shortcuts, starting opacity, save locations, and image limits, or troubleshoot rendering.
order: 3
---

## Edit the user configuration

Create a `config.toml` file for your account. Include `schema_version = 1` in every file. Rolling Pin rejects unknown keys.

- **Windows** — Use `%APPDATA%\ing.ovenl.rolling_pin\config.toml`. Set pin behavior under `[pin]` and image limits under `[limits]`. Windows asks where to save each image, so leave out `[save]`.
- **Linux** — Use `$XDG_CONFIG_HOME/ing.ovenl.rolling_pin/config.toml`, usually `~/.config/ing.ovenl.rolling_pin/config.toml`. Rolling Pin reads system settings first, then your user settings. In each folder, `config.toml` overrides individual settings in `config.nix.toml`.

This example starts pins slightly translucent and lets them fade to 5% opacity.

```toml
schema_version = 1

[pin]
default_opacity = 0.85
minimum_opacity = 0.05
```

On Linux, add this section to save pins in a dated folder under Documents.

```toml
[save]
directory = "xdg-documents:References/{year}/{month}/{day}"
filename = "Pin_{date}_{time}.png"
```

## Global shortcuts in TOML

You can [record shortcuts in Settings](/rolling-pin/docs/controls/#set-up-global-shortcuts) or add a `[global_shortcuts]` section to the same file. These examples use one combination per action.

```toml
[global_shortcuts]
pin_clipboard = ["Ctrl+Shift+F9"]
toggle_visibility = ["Ctrl+Shift+F10"]
restore_interaction = ["Ctrl+Shift+F11"]
```

Each list replaces the inherited keys for that action. To allow two combinations, use `pin_clipboard = ["Ctrl+Shift+F9", "Ctrl+Alt+Shift+I"]`. Use `pin_clipboard = []` to disable the shortcut or remove the line to inherit it again.

## Check and reload your settings

After editing the file, check your settings and ask a running copy of Rolling Pin to reload them. If the check fails, fix the reported problem first.

### Windows PowerShell

```powershell
$pin = "$env:LOCALAPPDATA\Programs\Rolling Pin\rolling-pin.exe"
& $pin config check --print
if ($LASTEXITCODE -eq 0) { & $pin reload }
```

### Linux shell

```sh
rolling-pin config check --print && rolling-pin reload
```

To check a separate file, use `rolling-pin config check --file example.toml --print`. The check catches duplicate combinations even on desktops that ignore global shortcuts. Your desktop can still reject a reserved shortcut when Rolling Pin tries to use it. Reloading also checks that open pins fit any new limits. If a reload fails, Rolling Pin keeps the previous settings.

## Configure with Nix

With Rolling Pin available as `inputs.rolling-pin`, import `inputs.rolling-pin.nixosModules.rolling-pin` in NixOS or `inputs.rolling-pin.homeManagerModules.rolling-pin` in Home Manager. Choose one to manage startup. Both modules accept the same settings and add the schema version for you.

```nix
services.rolling-pin = {
  enable = true;
  settings.pin.minimum_opacity = 0.05;
  settings.globalShortcuts = {
    pinClipboard = [ "Ctrl+Shift+F9" ];
    toggleVisibility = [ "Ctrl+Shift+F10" ];
    restoreInteraction = [ "Ctrl+Shift+F11" ];
  };
};
```

This starts Rolling Pin at login so your shortcuts are ready before you open a pin. Set `services.rolling-pin.autostart = false;` to start on demand. If you’ve already assigned keys in Settings, use **Restore** on that action and apply the change to use the Nix defaults.

### Install on NixOS

These steps assume an existing NixOS flake. While the repository is private,
Nix needs GitHub read access to `Ovenling/Rolling-Pin` even when using Cachix.

**Without Cachix**, go straight to the installation steps below. Nix uses
your configured caches and builds any missing packages locally.

**With Cachix**, [enable the Ovenling cache](#enable-cachix-on-nixos) first.
Then follow the same steps. On x86-64 Linux, Nix can download a matching
build. Keep the app’s pinned inputs to maximize cache hits.

Add this input at the top level of your system’s `flake.nix`.

```nix
inputs.rolling-pin.url = "github:Ovenling/Rolling-Pin/v0.1.2";
```

Bind the inputs in your existing `outputs` function with
`outputs = inputs@{ nixpkgs, ... }: ...`. Add the following entries to
your host’s `nixpkgs.lib.nixosSystem` module list, keeping your other modules.

```nix
modules = [
  ./configuration.nix
  inputs.rolling-pin.nixosModules.default
  { services.rolling-pin.enable = true; }
];
```

From the flake directory, replace `HOST` with the name under
`nixosConfigurations` and apply the configuration.

```sh
sudo nixos-rebuild switch --flake .#HOST
```

Keep the updated `flake.lock`. Run `rolling-pin image.png` with a local image.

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

## Pin and image defaults

| Setting | Default | What it controls |
| --- | --- | --- |
| `pin.default_opacity` | `1.0` | How opaque a new pin is. |
| `pin.minimum_opacity` | `0.10` | How far you can fade a pin by scrolling. |
| `pin.minimum_scale`, `pin.maximum_scale` | `0.10`, `8.0` | Minimum and maximum zoom. |
| `pin.wheel_factor` | `1.10` | How much each scroll step changes the zoom. |
| `pin.maximum_count` | `20` | How many pins you can keep open at once. |
| `limits.maximum_image_megapixels` | `128` | Maximum number of megapixels per image. |
| `limits.maximum_image_dimension` | `65535` | Maximum width or height in pixels. |
| `limits.maximum_image_memory_mib` | `1024` | Memory limit in MiB for the image data and display buffers Rolling Pin tracks across all pins. |

## Troubleshoot rendering

On Wayland and composited X11, Rolling Pin prefers Vulkan for pin buffers of at least 1 MiB (262,144 pixels). Smaller pins use the CPU. While Vulkan starts up or if it’s unavailable, pins still draw on the CPU. If direct display fails, Rolling Pin can use Vulkan to scale an image and copy the result back to the window.

On Windows, Rolling Pin prefers Direct3D 12 and falls back to the CPU. Check `views` in `rolling-pin status --json` for each pin’s `renderer` (`dx12` or `cpu`).

If a pin looks wrong, save any images you need and quit Rolling Pin. Set the `ROLLING_PIN_RENDERER` environment variable before starting it again. These choices require a restart. A TOML reload keeps the current renderer.

| Value | Where to use it |
| --- | --- |
| `cpu` | Disable acceleration on Linux or Windows. |
| `readback` | On Linux, skip direct presentation while still allowing Vulkan scaling. |
| `vulkan` | On Linux, test Vulkan even for small pins and software adapters. The background process reports the adapter and display method on standard error. |
| `dx12` | On Windows, allow the Microsoft software adapter for testing. |

Unset the variable and restart to restore automatic selection. Changing the renderer leaves the image used for copying and saving intact.

## Saved and temporary images

On Windows, choose **Save as…** and pick a new filename ending in `.png`. Rolling Pin won’t overwrite an existing file.

On Linux, **Save** writes to `Pictures/Rolling Pin/YYYY/MM/DD/Pin_DATE_TIME.png` by default. Rolling Pin uses UTC, creates missing folders, and picks a different filename if one is already taken. By default, only your account can read or write the files (`0600`).

Dragging a pin to another app can create a temporary PNG. On Linux, these files live in `$XDG_RUNTIME_DIR/ing.ovenl.rolling_pin/drag`. Temporary copies normally disappear when you close the pin.
