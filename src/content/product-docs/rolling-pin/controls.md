---
title: Move, crop, and share
description: Move and crop pins, share the original image, and set up global shortcuts for clipboard images and click-through pins.
order: 2
---

## Move and resize a pin

| Gesture | Result |
| --- | --- |
| **Drag** | Moves the pin, including between displays. |
| **Scroll** | Adjusts opacity. |
| **Ctrl+scroll** | Resizes around the pointer. |
| **0** | Resets opacity. |
| **Ctrl+0** | Restores the initial display size. |
| **Arrow keys** | Nudges a focused pin by 1 pixel. Add **Shift** for 10 pixels. |
| **Ctrl+drag** | Sends the original image to another app. |

On Windows, **Ctrl+drag** offers a temporary PNG file. On Linux, the receiving app can choose PNG data or a temporary file. Keep the pin open until the other app has finished reading the file.

Right-click a pin and open **Size** or **Opacity**. Click **Increase size** or **Decrease size** repeatedly to zoom around the pin’s center. Opacity works the same way. The submenu stays in place until you reset the value or leave the menu.

Use **Up** and **Down** to highlight a command, **Right** to open a submenu, and **Enter** to choose. On Linux, a submenu replaces the main list. Choose **Back** or press **Left** or **Escape** to return. On Windows, submenus open beside the main list.

## Crop, flip, or rotate the view

Right-click the image and choose **Flip horizontal** to mirror it. **Rotate clockwise** and **Rotate counterclockwise** turn the view by 90°.

Choose **Crop view**. When the amber outline appears, drag around the part you want to keep. The area outside the rectangle darkens. Release to finish, or press **Escape** or right-click to cancel. The rectangle must be at least 2 pixels wide and tall. Changing the monitor layout, hiding pins, or switching windows mid-drag also cancels the crop.

**Reset view** removes cropping, flipping, and rotation while keeping the current zoom. **Reset size** returns the pin to its starting size, including any dimensions you set on the command line.

Copying, saving, and dragging to another app always use the full original image. Any changes you make to the view, opacity, or border stay on screen.

On Windows, focus a pin and press **F** to flip, **R** or **Shift+R** to rotate, and **C** to crop. **Ctrl+C** copies the image and **Ctrl+S** opens **Save as…**. **Escape** cancels a crop or dismisses a menu. Otherwise, it closes the focused pin.

![Rolling Pin’s context menu with crop, rotation, size, and opacity controls](/images/products/rolling-pin/menu-docs.webp)

## Use the window beneath a pin

You can click through transparent parts of a pin. To click through the entire image, right-click it and choose **Click through**.

Click the turquoise lock at the top right of a pin to make just that pin interactive again. The lock stays visible on the screen showing the largest part of the image.

On Windows, right-click the Rolling Pin icon in the notification area and choose **Restore interaction** to restore every pin. The same menu lets you hide, show, or close all pins. On Linux, restore interaction with this command.

```sh
rolling-pin pins interactive
```

Choose **Close** on a pin to remove just that one. To keep a copy first, choose **Save as…** on Windows or **Save** on Linux. See [where images are saved](/rolling-pin/docs/configuration/#saved-and-temporary-images).

## Set up global shortcuts

If you trace drawings, try assigning a shortcut to **Restore interaction** before turning on **Click through**. When you’re ready to move the reference again, press your shortcut while the drawing app is still active.

You can also run any of these actions immediately by clicking the icon at the far right of its row in **Rolling Pin Settings**. This works even if your desktop doesn’t support global shortcuts. All three shortcuts start unbound. These combinations are examples.

| Action | Example | What it does |
| --- | --- | --- |
| **Pin from clipboard** | **Ctrl+Shift+F9** | Opens a copied picture as a new pin. |
| **Toggle visibility** | **Ctrl+Shift+F10** | Hides all pins. Press again to bring them back. |
| **Restore interaction** | **Ctrl+Shift+F11** | Turns off **Click through** on all pins. |

1. Open **Rolling Pin Settings** or run `rolling-pin settings`. You can also right-click the tray icon and choose **Settings…**.
2. Click **Unbound** beside an action, choose **Record shortcut**, and press the keys. Press **Esc** while recording to cancel.
3. Choose **Done**, then **Apply** or press **Ctrl+S**. **Discard** returns to the saved shortcuts.

To add a second shortcut, click the current keys and choose **Record shortcut**. To change one, select it inside the popup and choose **Record replacement**. **×** removes one shortcut. **Unbind** clears all shortcuts for the action. **Restore** or the row’s reset button returns to the [inherited settings](/rolling-pin/docs/configuration/#global-shortcuts-in-toml).

After closing the recorder, use **Ctrl+Z** and **Ctrl+Shift+Z** to undo or redo edits before applying. If you close Settings with unsaved changes, you can apply them, discard them, or keep editing.

### If a shortcut doesn’t work

- **Check your desktop.** Global shortcuts work on Windows, X11, and Wayland desktops that support `xx-hotkey-v1`. If the recorder is missing, assign commands such as `rolling-pin --clipboard`, `rolling-pin hide`, `rolling-pin show`, or `rolling-pin pins interactive` in your desktop’s shortcut settings.
- **Check that Rolling Pin is running.** Applying a change starts it in the background. If you’ve quit the app or disabled automatic startup, [start Rolling Pin](/rolling-pin/docs/desktop-integration/#start-rolling-pin-in-the-background) before using a shortcut.
- **Check for a conflict.** Each combination can belong to only one action, including shortcuts set through Nix. If your desktop or another app already uses the keys, choose a different combination. For letters, numbers, and other typing keys, include **Ctrl**, **Alt**, or **Super**. Windows reserves **F12**.

With Rolling Pin running, `rolling-pin status --json` shows the number of active combinations under `global_shortcuts`. Check `last_error` for a reason if a shortcut failed. A conflict at startup leaves other available shortcuts active. If your desktop rejects a change when you apply it, Rolling Pin keeps your previous shortcuts.
