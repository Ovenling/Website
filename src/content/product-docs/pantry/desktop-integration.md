---
title: Desktop and browser integration
description: Choose shortcuts or mouse gestures for your shelves, send items from your browser, and pin images with Rolling Pin.
order: 4
---

## Open a shelf with a desktop shortcut

Press **Ctrl+Alt+P** to show or hide **Main Shelf**, even while you’re working in another app. This shortcut works while Pantry is running on Windows, X11, and Wayland desktops with `xx-hotkey-v1` support.

1. Open **Pantry Settings**, select **Main Shelf** under **Saved shelves**, and scroll to **Global shortcuts**. If it’s missing, open the shelf once.
2. Under **Toggle this shelf**, choose **Keyboard shortcut** if there’s a choice of methods. Click the keys, select the combination to change, and choose **Record replacement**. To add one, leave the keys unselected and choose **Record shortcut**.
3. Press your new combination, such as **Ctrl+Alt+Shift+P**. Press **Esc** while recording to cancel.
4. Choose **Done**, then **Apply**. Switch to another app and try the shortcut twice.

Use **×** to remove one combination or **Unbind** to turn them all off. **Restore** clears the shelf override so Pantry uses the [configured default](/pantry/docs/settings-and-storage/#set-the-shortcut-in-a-file). For **Main Shelf**, the built-in default is **Ctrl+Alt+P**. Choose **Done → Apply** to save.

### Choose a shortcut or gesture for a shelf

Select another shelf by name and follow the same steps. Click **Unbound** to record its first shortcut. You can use the same combination for several shelves. Each press shows the hidden ones and hides the visible ones.

On Windows, X11, or GNOME with the Pantry companion enabled, you can choose a gesture instead of a keyboard shortcut. For example, choose **Ctrl + Shift + shake mouse** and click **Apply**. Hold those keys and quickly move the mouse back and forth. Release the keys before repeating the gesture. You can use any combination of **Ctrl**, **Alt** and **Shift**.

### Use the tray icon

Click the Pantry icon to show or hide **Main Shelf**. Right-click to open **Settings…**, see **About Pantry**, or choose **Quit Pantry**. On Linux, your desktop needs a tray that supports StatusNotifierItem menus.

For a bug report, open **About** in Settings and choose **Copy system information**. This copies the version, build, operating system, display scale, and theme.

### If the shortcut doesn’t work

- **Pantry hasn’t started.** Open **Pantry Settings**, then close it. Pantry keeps listening in the background without opening a shelf. The DEB and RPM enable startup at systemd-managed X11 and Wayland sign-ins. Run `systemctl --user mask ing.ovenl.pantry.service` to opt out or `systemctl --user unmask ing.ovenl.pantry.service` to restore login startup.
- **The shortcut controls are missing.** On Wayland desktops without `xx-hotkey-v1`, Pantry hides the keyboard recorder and ignores key combinations. Assign `pantry toggle` in your desktop’s keyboard settings. This command can also start Pantry for you.
- **Another app uses those keys.** Check the warning under **Global shortcuts** and choose a free combination. Avoid assigning the same keys in both Pantry and your desktop settings.

On Linux, you can also open a shelf by assigning `pantry --shelf work toggle` in your desktop settings.

## Keep shelves visible on GNOME

With the DEB or RPM on GNOME Shell 50, sign out and back in, then run `gnome-extensions enable ing.ovenl.pantry` to keep shelves above ordinary windows and visible across workspaces. In Home Manager, set `programs.pantry.gnome.enable = true;`. Without the extension, shelves open as regular windows.

## Send from a browser or pin an image

With **Send to Pantry** in Firefox or Chrome, right-click a link, image, selection, or the page itself. For a linked image, choose **Send image to Pantry** for the picture or **Send link to Pantry** for the destination. **Saved** confirms the transfer.

To choose a shelf, open **Send to Pantry** from the browser toolbar. **Send page to Pantry** saves the current address. The default destination is **Main Shelf**. Sending starts Pantry if needed and leaves the browser focused.

The extension tries to send the original image directly, up to 64 MiB. This can work on signed-in pages and for `blob:` and `data:` images. It leaves the clipboard alone. If the browser only allows access to the displayed pixels, the extension sends a still PNG without the original metadata. If neither method works, Pantry tries the HTTP or HTTPS address without browser cookies.

Pantry keeps the original PNG, AVIF, JPEG XL, JPEG, or WebP when available. It converts GIF, BMP, ICO, and SVG to PNG when possible. If a photo won’t transfer, check its dimensions as well as its file size. The limits are 33,554,432 pixels in total and 32,768 pixels on either side.

Pantry can save the source web address, including its query string. Temporary `blob:` and `data:` addresses aren’t saved. If you allow the extension in private windows, those items go to your regular shelf.

### Pin a shelf image

To keep an image above other windows, [install Rolling Pin](/rolling-pin/docs/#install-rolling-pin) and turn on **Rolling Pin integration** in **Application Settings**. On Linux, make sure `rolling-pin` is on your PATH. Right-click a pasted image or image file and choose **Pin via Rolling Pin**. Pantry sends JPEG XL images as PNGs. Your shelf and the original file stay unchanged.

### Save screenshots and QR results

In [Cookie Cutter](/cookie-cutter/docs/export-integrations/#send-a-capture-or-qr-result-to-pantry), open **Settings → Pantry**, turn on **Enable Pantry integration**, and choose a shelf. **Send to Pantry** saves the edited screenshot or the selected QR result without changing the shelf’s visibility. For several separate crops, open the button’s menu and choose **Send regions separately to Pantry**.

## Connect Firefox or Chrome

Install **Send to Pantry** separately in each browser. If you’re using a release ZIP, extract `send-to-pantry-firefox.zip` or `send-to-pantry-chrome.zip` first.

- **Firefox 140 or later** — In `about:debugging`, choose **This Firefox → Load Temporary Add-on** and select `manifest.json`. It lasts until Firefox restarts. A permanent installation requires a signed add-on.
- **Chrome** — In `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, and select the extracted folder. Copy the extension ID shown there.

Pantry’s browser helper connects the extension to the desktop app. The Windows installer and Linux DEB and RPM packages register Firefox automatically. If you installed the helper separately on Linux, run `pantry-browser-host install`.

For an unpacked Chrome extension, replace `ID` with the ID you copied. On Windows, run this in PowerShell.

```powershell
& "$env:LOCALAPPDATA\Programs\Pantry\pantry-browser-host.exe" install --chrome-id ID
```

On Linux, use the helper from the DEB, RPM, or Nix package.

```sh
pantry-browser-host install --chrome-id ID
```

In Home Manager, use `programs.pantry.browser.enable = true;` and set `programs.pantry.browser.chromeExtensionId` for Chrome. Home Manager keeps the helper path up to date.

If a send fails after an update, check that Pantry, the helper, and the extension are the same version. Restart Pantry and check the destination shelf before sending again.
