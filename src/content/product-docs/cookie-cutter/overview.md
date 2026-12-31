---
title: Cookie Cutter documentation
description: Capture part of your screen, mark it up, and choose where the finished image goes.
order: 0
anchorRedirects:
  linux-on-wayland: "/cookie-cutter/docs/#linux-on-x11-or-wayland"
---

Cookie Cutter freezes your desktop so you can select a window, draw a crop, or combine several areas in one screenshot. You can also [open an existing image](/cookie-cutter/docs/capture-regions/#edit-an-existing-image) to add labels or read a QR code.

## Windows 11

Use the x64 installer, `Cookie-Cutter-VERSION-x64-setup.exe`. It’s unsigned, so compare its SHA-256 checksum with the entry in `SHA256SUMS` from the same release before running it.

The setup wizard starts Cookie Cutter in the background right away and registers it for future sign-ins. Silent setup (`/S`) skips the immediate launch. On the final screen, **Add a shortcut to the desktop** is checked by default.

Open **Cookie Cutter Settings** from Start or the desktop shortcut to [set a capture shortcut](/cookie-cutter/docs/configuration/#global-capture-shortcuts).

To capture without a shortcut, run this in PowerShell. Replace `capture` with `quit` to cancel an active capture and stop the background process.

~~~powershell
& "$env:LOCALAPPDATA\Programs\Cookie Cutter\cookie-cutter.exe" capture
~~~

To upgrade or uninstall, finish editing and close Settings first. Uninstalling keeps your preferences and shortcuts unless you check **Also permanently delete all Cookie Cutter app data**. Screenshots saved outside Cookie Cutter’s AppData folders stay in place.

## Linux on X11 or Wayland

On x86-64 Linux, choose the DEB for Debian 13 or Ubuntu 26.04, or the RPM for Fedora 44 or 45.

For NixOS or Home Manager, see [Configure with Nix](/cookie-cutter/docs/configuration/#configure-with-nix). To download prebuilt packages, [enable the Ovenling Cachix substituter on NixOS](/cookie-cutter/docs/configuration/#enable-cachix-on-nixos).

The DEB and RPM packages start the user service at your next sign-in on desktops that use the systemd graphical session. The Linux capture command needs this service running. To start it now, run these commands in a desktop terminal.

~~~sh
systemctl --user daemon-reload
systemctl --user start ing.ovenl.cookie_cutter.service
cookie-cutter status
~~~

If systemd skips the service, run `systemctl --user import-environment DISPLAY XDG_RUNTIME_DIR` on X11, adding `XAUTHORITY` if set. On Wayland, use `systemctl --user import-environment WAYLAND_DISPLAY XDG_RUNTIME_DIR`. Then start the service again.

- **X11** captures the desktop directly and opens a borderless editor on each monitor. Use a local TrueColor display with EGL support. Including the cursor requires XFixes. The **Capture backend** setting applies only to Wayland.
- **Wayland** takes priority when XWayland is also running. GNOME and KDE Plasma use the desktop screenshot portal, which can ask for permission and controls whether the cursor appears.

On both X11 and Wayland, **Save as…** and opening a scanned QR link need a working desktop portal.

## Your first capture

1. Click the tray icon or press your capture shortcut. You can also run the [PowerShell command](#windows-11) on Windows or `cookie-cutter capture` on Linux.
2. Drag a rectangle with the **Region** tool. Drag its handles to refine the crop. With the default settings, you can also skip this step to capture every screen.
3. Use **Arrow** to point out a detail or **Step** to number the places to click.
4. Press **Enter** to copy the screenshot as a PNG or **Ctrl+S** to save it. The editor closes once it succeeds.

Right-click the tray icon for **Settings**, **About Cookie Cutter**, or **Quit Cookie Cutter**. On Linux, the tray needs a panel that supports StatusNotifierItem menus.

![Cookie Cutter’s annotation toolbar above a screenshot of the desktop.](/images/products/cookie-cutter/editor-docs.webp)
