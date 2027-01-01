---
title: "Layercake documentation"
description: "Compose video in Lua, preview any frame, and render stills or clips."
order: 0
navigation:
  section: guides
  label: "Overview"
anchorRedirects:
  open-layercake-on-linux: "/layercake/docs/#install-layercake"
---

In Layercake, you write a scene in Lua and watch it play in Layercake Preview. You can layer text, shapes, and images over video, or use an animated shader like Lava Lagoon as the background.

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/lava-lagoon.webp" aria-label="Lava Lagoon shader with flowing orange edges between dark shapes">
    <source src="/images/products/layercake/demos/lava-lagoon.mp4" type="video/mp4">
  </video>
  <figcaption>Lava Lagoon, the shader used in the <a href="/layercake/docs/first-composition/">first composition guide</a>.</figcaption>
</figure>

## Install Layercake

These guides follow Layercake 0.1.0. If a scene from an older build won’t open, see [Updating older scenes](/layercake/docs/native-plugins/).

[Download Layercake](https://github.com/Ovenling/Layercake/releases/latest) for Windows or Linux. The package includes the Rust renderer, the Preview editor, and the media libraries. You don’t need to install the `ffmpeg` or `ffprobe` commands.

- On **Windows 11 x64**, run the per-user installer and open **Layercake** from Start. Setup offers a desktop shortcut and leaves `PATH` unchanged. For PowerShell commands, see [your first composition](/layercake/docs/first-composition/#inspect-frame-73).
- On **Ubuntu 26.04** or **Fedora 44** for x86-64, install the matching package with `sudo apt install ./filename.deb` or `sudo dnf install ./filename.rpm`, using the downloaded filename. Open **Layercake Preview** or run `layercake-preview` to choose a file.
- **Nix** supports x86-64 and ARM64 Linux. From a Layercake checkout, run `nix run .` to choose a file or `nix run .#layercake -- demo.motion.lua` to open a composition saved as `demo.motion.lua`.

For a declarative Nix install, add Layercake as a flake input named `layercake`. Import `inputs.layercake.nixosModules.default` in NixOS or `inputs.layercake.homeManagerModules.default` in Home Manager and set `programs.layercake.enable = true;`. Open **Layercake Preview** from the menu or run `layercake`.

On Linux, Preview runs on Wayland and X11. It uses OpenGL for the window, ALSA for playback, a desktop portal or Zenity for file dialogs, and `xdg-open` for completed exports. Choose the [composition renderer](/layercake/docs/command-line/#rendering-and-preflight-controls) separately.

Layercake uses [FFmpeg](https://ffmpeg.org/) under the [GNU LGPL version 3 or later](https://www.gnu.org/licenses/lgpl-3.0.html). The latest release provides [FFmpeg source and build instructions](https://github.com/Ovenling/Layercake/releases/latest/download/ffmpeg-source.tar.gz) and [Windows dependency sources and notices](https://github.com/Ovenling/Layercake/releases/latest/download/windows-dependency-sources.tar.gz). For your installed version, choose **Layercake Preview → About Layercake** to find the matching downloads or open the licenses folder.

### Install on NixOS

These steps assume an existing NixOS flake. While the repository is private,
Nix needs GitHub read access to `Ovenling/Layercake` even when using Cachix.

**Without Cachix**, go straight to the installation steps below. Nix uses
your configured caches and builds any missing packages locally.

**With Cachix**, [enable the Ovenling cache](#enable-cachix-on-nixos) first.
Then follow the same steps. On x86-64 Linux, Nix can download a matching
build. Keep the app’s pinned inputs to maximize cache hits.

Add this input at the top level of your system’s `flake.nix`.

```nix
inputs.layercake.url = "github:Ovenling/Layercake/v0.1.2";
```

Bind the inputs in your existing `outputs` function with
`outputs = inputs@{ nixpkgs, ... }: ...`. Add the following entries to
your host’s `nixpkgs.lib.nixosSystem` module list, keeping your other modules.

```nix
modules = [
  ./configuration.nix
  inputs.layercake.nixosModules.default
  { programs.layercake.enable = true; }
];
```

From the flake directory, replace `HOST` with the name under
`nixosConfigurations` and apply the configuration.

```sh
sudo nixos-rebuild switch --flake .#HOST
```

Keep the updated `flake.lock`. Run `layercake` to open Layercake Preview.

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

## Start with a composition

In [your first composition](/layercake/docs/first-composition/), you’ll save a four-second animation as a `.motion.lua` file. The composition sets the canvas size, frame rate, and duration. Its `setup` function adds layers and can return a second function to update them on each frame.

Open the file in **Layercake Preview**. After you save a change, press **F5** to reload it. Use [Export](/layercake/docs/preview-and-export/) for a PNG sequence, video, animated GIF, or soundtrack. For a single PNG or JPEG, use `layercake-render` from the terminal.

## Explore the built-ins

- Start with a [background shader](/layercake/docs/demo-shaders/) such as a moonlit sea or a city in the rain.
- Add [animated objects](/layercake/docs/demo-objects/) or [show how an app works](/layercake/docs/demo-interface-details/) with gestures like dragging a song up a playlist or trimming a video.
- Apply [materials](/layercake/docs/demo-effects-materials/) or [motion effects](/layercake/docs/demo-effects-motion/) to your artwork. Each clip links to the Lua options for that effect.

## Reuse parts of a scene

Put a layout you use often in a Lua function or a reusable component. You can make the title, color, or file an input, then change it in Preview or on the command line without editing the scene.
