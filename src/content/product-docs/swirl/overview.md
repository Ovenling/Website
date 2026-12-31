---
title: "Swirl documentation"
description: "Build a radial shortcut menu and open it with a pointer, keyboard, or gamepad."
order: 0
anchorRedirects:
  open-your-first-menu: "/swirl/docs/#linux-on-x11-or-wayland"
  desktop-support: "/swirl/docs/#linux-on-x11-or-wayland"
  linux-on-wayland: "/swirl/docs/#linux-on-x11-or-wayland"
---

Swirl arranges shortcuts in a ring around your pointer. Pick an item to open an app, file, or link, run a command, or send keystrokes. You can also [open a menu while dragging files](/swirl/docs/file-menus/) to choose what to do with them.

![Swirl’s Classic menu with shortcuts around a center button](/images/products/swirl/classic-menu-docs.webp)

## Windows

Use the x64 installer, `Swirl-VERSION-x64-setup.exe`. It’s unsigned, so compare its SHA-256 checksum with the entry in `SHA256SUMS` from the same release before running it.

The setup wizard starts Swirl in the background right away and registers it for future sign-ins. Silent setup (`/S`) skips the immediate launch. On the final screen, **Add a shortcut to the desktop** is checked by default.

Press **Ctrl+Alt+Space** to open the wheel. Choose **Notepad** or press **Escape** to dismiss it. To edit menus, open **Swirl Settings** from Start or the desktop shortcut.

If you disabled automatic startup, [start the listener manually](/swirl/docs/shortcuts/#windows-shortcuts) to use shortcuts or a gamepad. Before upgrading or uninstalling, close the editor and quit Swirl. Uninstalling keeps your menus and settings unless you check **Also permanently delete all Swirl app data**.

## Linux on X11 or Wayland

On x86-64 Linux, choose the DEB for Debian 13 or Ubuntu 26.04, or the RPM for Fedora 44 or 45.

For NixOS and Home Manager, see [managed settings](/swirl/docs/configuration/#work-with-managed-settings). To download prebuilt packages, [enable the Ovenling Cachix substituter on NixOS](/swirl/docs/configuration/#enable-cachix-on-nixos).

- **X11** works with or without a compositing manager. Compositing adds translucent edges and shadows.
- **Wayland** takes priority when both displays are available. Swirl supports Hyprland, Sway, Niri, KDE Plasma with KWin, MangoWC, LabWC, and Wayfire. On GNOME Shell 50, sign out and back in, then run `gnome-extensions enable ing.ovenl.swirl`. The companion extension in both packages supports Shell 50 only.

With the DEB or RPM, Swirl starts at your next sign-in on desktops that use the systemd graphical session. To start it now and try the wheel, run these commands in a desktop terminal.

~~~sh
systemctl --user daemon-reload
systemctl --user start ing.ovenl.swirl.service
swirl show
~~~

Choose **Open Home** on the starter wheel or press **Escape** to dismiss it. Open **Swirl Menu Editor** from the app launcher or run `swirl-editor`.

While Swirl is running, **Ctrl+Alt+Space** opens the wheel on X11 and on Wayland desktops that support `xx-hotkey-v1`. On other Wayland desktops, [assign a desktop shortcut](/swirl/docs/shortcuts/#linux-shortcuts) to `swirl show`.

## Make the menu your own

Click Swirl’s tray icon to open the wheel. Right-click for **Settings**, **About Swirl**, or **Quit Swirl**. On Linux, the tray needs a panel that supports StatusNotifierItem menus.

[Add a few actions](/swirl/docs/build-a-menu/) and save with **Ctrl+S**. The editor previews the wheel without running the commands. Open the wheel on your desktop to try them. Then [set up a shortcut](/swirl/docs/shortcuts/) to bring up the wheel from any app.
