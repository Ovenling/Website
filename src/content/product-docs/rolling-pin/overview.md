---
title: Rolling Pin documentation
description: Keep a reference photo or screenshot in view on Windows 11 or Linux with X11 or Wayland.
order: 0
anchorRedirects:
  linux-with-wayland: "/rolling-pin/docs/#linux-x86-64"
---

Rolling Pin keeps an image above your other windows. Pin a reference photo beside a drawing or leave a screenshot in view while you write.

## Your first pin

- **Windows** — Right-click the Rolling Pin icon in the notification area and choose **Pin an image…** or **Pin from clipboard**. If the icon is missing, [start Rolling Pin](/rolling-pin/docs/desktop-integration/#start-rolling-pin-in-the-background). Drop another image file onto the pin to open a second one.
- **Linux** — Run `rolling-pin reference.png` in a terminal, replacing `reference.png` with the path to your image. To pin a picture you’ve copied, run `rolling-pin --clipboard`.

Drag the pin to move it. Scroll to change its opacity or hold **Ctrl** and scroll to resize it. To send the image to another app, hold **Ctrl** while dragging it into the other window.

Open **Rolling Pin Settings** to pin a copied image, hide or show all pins, or make pins clickable again. On Windows, X11, and supported Wayland desktops, you can also [assign global shortcuts](/rolling-pin/docs/controls/#set-up-global-shortcuts) for these actions.

Pins disappear when you close them, quit Rolling Pin, or sign out. To keep a PNG, right-click the pin and choose **Save as…** on Windows or **Save** on Linux.

![A garden reference sheet pinned over its folder in the file manager](/images/products/rolling-pin/desktop-docs.webp)

## Install Rolling Pin

### Windows 11 x64

The `Rolling-Pin-VERSION-x64-setup.exe` installer is unsigned. Check its SHA-256 against the release’s `SHA256SUMS` before running it. Setup installs Rolling Pin for your account. **Rolling Pin Settings** in Start and the optional desktop shortcut both open Settings. Clear **Add a shortcut to the desktop** on the final screen to skip the shortcut.

The setup wizard starts Rolling Pin in the background right away. Silent setup (`/S`) skips that first launch. Both register Rolling Pin to start at sign-in.

Before updating or uninstalling, save any pins you want to keep. Right-click the icon in the notification area and choose **Quit Rolling Pin**. Uninstalling keeps your settings and logs by default. **Also permanently delete all Rolling Pin app data** removes the app’s two AppData folders. Images saved elsewhere stay in place.

### Linux x86-64

Choose the DEB for Debian 13 or Ubuntu 26.04, or the RPM for Fedora 44 or 45.

For NixOS or Home Manager, see [Configure with Nix](/rolling-pin/docs/configuration/#configure-with-nix). To download prebuilt packages, [enable the Ovenling Cachix substituter on NixOS](/rolling-pin/docs/configuration/#enable-cachix-on-nixos).

- **X11** — Pins work without a desktop extension. Partial transparency requires a compositing manager.
- **Wayland** — Your desktop needs layer-shell support or, on GNOME Shell 50, the [companion extension](/rolling-pin/docs/desktop-integration/#use-rolling-pin-on-gnome). Rolling Pin prefers Wayland when both displays are available.
