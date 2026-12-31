---
title: Desktop and browser integration
description: Start Rolling Pin in the background, pin images from a browser or Cookie Cutter, and set up GNOME support.
order: 4
anchorRedirects:
  pin-an-image-from-firefox: "/rolling-pin/docs/desktop-integration/#pin-an-image-from-firefox-or-chrome"
---

## Start Rolling Pin in the background

Opening a pin or applying a change in **Rolling Pin Settings** starts the background process. Closing the last pin leaves your [global shortcuts](/rolling-pin/docs/controls/#set-up-global-shortcuts) available. Quitting Rolling Pin or signing out stops them.

On Windows, setup starts Rolling Pin in the background at sign-in. To opt out, disable it in **Startup apps**. To start listening manually without opening an image, run this in PowerShell.

```powershell
& "$env:LOCALAPPDATA\Programs\Rolling Pin\rolling-pind.exe" --background
```

The DEB and RPM start Rolling Pin at systemd-managed X11 and Wayland sign-ins. To resume listening after **Quit Rolling Pin**, run `systemctl --user start ing.ovenl.rolling_pin.service`. To opt out of automatic startup, run `systemctl --user mask ing.ovenl.rolling_pin.service`. The [NixOS and Home Manager modules](/rolling-pin/docs/configuration/#configure-with-nix) start it at login by default.

Click the tray icon to pick a file on Windows or pin the clipboard image on Linux. Right-click to open **Settings…**, see **About Rolling Pin**, or choose **Quit Rolling Pin**. On Linux, your desktop needs a tray that supports StatusNotifierItem menus.

For a bug report, open **About** in Settings and choose **Copy system information**. This copies the version, build, operating system, display scale, and theme.

## Pin an image from Firefox or Chrome

With **Pin with Rolling Pin** installed, right-click an image and choose **Pin image with Rolling Pin**. The extension tries to send the original image directly to the desktop app, up to 64 MiB. This can work on signed-in pages and for `blob:` and `data:` images. Your clipboard stays unchanged.

If the browser only allows access to the displayed pixels, the extension sends a still PNG without the original metadata. If neither method works, Rolling Pin tries the HTTP or HTTPS address without browser cookies. For a restricted image, try a saved file or the clipboard. Keep the extension and browser helper on matching versions.

### Connect the browser

Install the extension separately in each browser. If you’re using a release ZIP, extract `pin-with-rolling-pin-firefox.zip` or `pin-with-rolling-pin-chrome.zip` first.

- **Firefox 140 or later** — In `about:debugging`, choose **This Firefox → Load Temporary Add-on** and select `manifest.json`. It lasts until Firefox restarts. A permanent installation requires a signed add-on.
- **Chrome** — In `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the extracted folder. Copy the extension ID shown there.

The Windows installer and Linux DEB and RPM packages connect the browser helper to Firefox automatically. If you installed the helper separately on Linux, run `rolling-pin-browser-host install`.

To connect an unpacked Chrome extension, replace `ID` with the ID from Chrome. On Windows, run this in PowerShell.

```powershell
& "$env:LOCALAPPDATA\Programs\Rolling Pin\rolling-pin-browser-host.exe" install --chrome-id ID
```

On Linux, use the helper from the DEB, RPM, or Nix package.

```sh
rolling-pin-browser-host install --chrome-id ID
```

If you move the installation, repeat the registration. In Home Manager, use `services.rolling-pin.browser.enable = true;` and set `services.rolling-pin.browser.chromeExtensionId` for Chrome. Home Manager keeps the helper path up to date.

## Keep a screenshot on screen

In [Cookie Cutter](/cookie-cutter/docs/export-integrations/#send-an-image-to-rolling-pin), turn on **Settings → Rolling Pin → Enable Rolling Pin integration**. Take a screenshot and choose **Pin** or press **Ctrl+P** to open the finished PNG. To get one pin per separate crop, open the **Pin** menu and choose **Pin regions separately**. Overlapping regions stay together.

With the integration enabled, Cookie Cutter hides existing pins during capture by default. To capture your pins too, turn on **Include Rolling Pin images** in Cookie Cutter’s capture settings.

## Use Rolling Pin on GNOME

On GNOME Shell 50 with Wayland, enable the companion extension before opening your first pin. The DEB and RPM include it. In NixOS or Home Manager, select the GNOME package in your [Rolling Pin configuration](/rolling-pin/docs/configuration/#configure-with-nix).

```nix
services.rolling-pin.package =
  inputs.rolling-pin.packages.${pkgs.stdenv.hostPlatform.system}.rolling-pin-gnome;
```

Sign out and back in so GNOME discovers the extension. Run `gnome-extensions enable ing.ovenl.rolling_pin`, then `systemctl --user restart ing.ovenl.rolling_pin.service` if you use the login service. Save any pins you want to keep before restarting the service or disabling the extension. Either action closes the pins.
