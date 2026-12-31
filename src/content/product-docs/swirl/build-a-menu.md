---
title: "Build a menu"
description: "Use the visual editor to add actions, group them in folders, and arrange the Classic menu."
order: 1
---

Open **Swirl Settings** from Start on Windows or **Swirl Menu Editor** on Linux. Select a menu on the left or choose **New menu** (**Ctrl+N**). Wide windows show **Menus** and **Items** in resizable columns. Narrow windows stack the two lists. Select an item in the list or on the wheel to edit it in the inspector on the right.

![Swirl Menu Editor with a radial preview, action list, and menu inspector](/images/products/swirl/editor-docs.webp)

## Add an action

1. Select a menu and choose **Add action** beside **Items**. Give the item a short name you can recognize at a glance.
2. Under **What it does**, choose an action. For **Command**, enter the program and each argument on separate rows. For **Application**, pick an installed app from the list. Use **File or URL** to open a file or link with your desktop’s default app.
3. Open **Choose icon…** and select **Browse Lucide icons…** or **Browse system icons…**. To use an emoji, type its reference into **Icon reference**. For example, `emoji:🦊` gives you a fox. The bundled emoji work offline.
4. Choose **Save**, then open the menu from your desktop and test the item.

Swirl can use icons from Windows applications and Start menu shortcuts or the current Linux icon theme. To use your own artwork, enter the full path to a PNG, SVG, JPEG, WebP, or JPEG XL file. For animated images, Swirl uses the first frame.

## Send keys or text

Use **Record keys…** to record one combination for a **Keyboard shortcut** or a sequence of presses and releases for a **Keyboard macro**. **Paste text** replaces the clipboard with the text you enter.

On Windows, Swirl returns focus to the previous app before sending keys. A macro stops if another app takes focus. On X11, sending keys requires XTEST. On Wayland, it needs the virtual keyboard protocol, which GNOME and KWin generally don’t provide. You can still navigate the wheel with the keyboard.

To choose an item by pressing a key while the menu is open, set **Menu shortcut**. For example, select Terminal, choose **Record**, and press **T**. You can use one printable character other than a digit, a function key, or Super. Windows recognizes **F1–F24** on the wheel and Linux supports **F1–F35**.

To open the wheel from another app, [record a global shortcut](/swirl/docs/shortcuts/#set-a-global-shortcut) under **Settings → Global settings → Interaction** on supported desktops.

## Arrange items and folders

Choose **Add folder** beside **Items** to make a submenu. You can save an empty folder. The wheel skips it until you add an item. Drop an item on the middle of a folder row to move it inside, or above or below a row to reorder the list. Drop it on a different menu to move it there.

Double-click a folder on the canvas to inspect it and use the breadcrumb or **Backspace** outside a text field to go back. Right-click an item for actions such as **Move to folder**, **Duplicate**, and **Delete**. You can also right-click a whole menu to duplicate or delete it. A duplicate gets new IDs for the menu and all its items. Keep at least one menu in the library.

Swirl spaces items automatically. Drag one around the wheel to set its angle. Hold **Shift** to snap to 15° steps. For an exact angle, choose **Placement → Custom** and edit the number. Angles run clockwise from 0° on the right to 90° at the bottom. Choose **Automatic** to let Swirl place the item again.

Scroll to zoom. Pan by dragging empty canvas space, using the middle mouse button, or holding **Space** while dragging. **Fit** returns to the full wheel. Zooming and panning only change the editor view.

## Set defaults and customize one menu

Click the **Settings** sliders in the top right. The sidebar lists **Global settings** followed by your menus. Pick a menu here or choose **Open this menu’s settings** in its inspector. Use **Ctrl+Page Up** and **Ctrl+Page Down** outside text fields and popups to switch categories.

- **Global settings → Interaction** sets the default menu, global shortcuts, and how you steer through folders.
- Each menu’s **Opening** page controls how it opens and where it appears. **Restore defaults** resets just those settings. Set [window and monitor rules](/swirl/docs/configuration/#match-the-active-window) in the editor’s menu inspector.
- **Appearance** controls style, labels, and item size. **Advanced** controls colors, gradients, spacing, and effects. Each menu follows the global values until you change them. **Use global appearance** clears its appearance overrides.

## Save and test

Under **Appearance → Menu style**, try **Classic**, **Round**, **Hex**, **Donut**, **Pie**, or **Clean**. Pie fits the items into equal slices. Switch back to Classic to see the angles you set by hand. The preview never runs your actions.

Choose **Save** in the editor footer, **Apply** in Settings, or **Ctrl+S** in either view to save the whole draft, including menus and shortcuts. Open the wheel on your desktop to test it. **Ctrl+Z** undoes changes and **Ctrl+Shift+Z** or **Ctrl+Y** redoes them.

**Back to editor** or **Escape** outside a text field or popup keeps the draft. **Discard** in Settings undoes changes since you opened Settings or last applied them, keeping earlier menu edits. **Discard** in the editor restores the entire library to its last saved or loaded state.

If Swirl finds an invalid setting, follow the message above the footer. Choose **Show item** to jump to the problem when available. For a failed write, fix the cause and choose **Retry save**. If [files changed on disk](/swirl/docs/configuration/#check-your-changes), decide whether to keep the draft or reload.
