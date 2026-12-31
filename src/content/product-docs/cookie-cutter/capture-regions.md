---
title: Capture and crop
description: Choose exactly which windows, screens, or areas appear in the exported image.
order: 1
---

## Start a capture

Click the tray icon or press your [global shortcut](/cookie-cutter/docs/configuration/#global-capture-shortcuts). Pressing it again while you’re editing leaves the current capture open. You can also use the [PowerShell command](/cookie-cutter/docs/#windows-11) on Windows or run `cookie-cutter capture` on Linux with the [user service running](/cookie-cutter/docs/#linux-on-x11-or-wayland).

To wait for a capture to finish in a PowerShell script, use the full path. Setup leaves your `PATH` unchanged.

~~~powershell
$cc = "$env:LOCALAPPDATA\Programs\Cookie Cutter\cookie-cutter.exe"
& $cc capture --wait
~~~

On Linux, use `cookie-cutter capture --wait` in a script. If your desktop uses the screenshot portal, it may ask for permission first. The portal can save a screenshot file, which Cookie Cutter leaves in place.

The toolbar appears on the screen under the pointer on Windows and on each screen on Linux. Drag its dotted handle to move it out of the way. Press **Escape** to cancel. On Linux, `cookie-cutter cancel` also stops a pending portal request.

## Pick and adjust regions

The **Region** tool starts out selected. Drag to draw a rectangle, or click empty desktop space to select the whole monitor.

Hover over a sidebar, toolbar, or panel. Click its outline to select it. Hold **Alt** to target the whole window, or **Shift** and click to expand your last selection to include the outline. Anything covering the window when you took the screenshot stays in the picture.

![Cookie Cutter outlining a selected region on the frozen desktop](/images/products/cookie-cutter/region-docs.webp)

Drag inside a region to move it, drag a handle to resize it, or drag outside all regions to add another. To work with several regions, switch to **Select**. **Shift+click** adds a region to your selection, **Ctrl+click** toggles it, and **Delete** removes the selected regions.

## If no outline appears

Check **Cookie Cutter Settings → Capture**. You can switch **Easy section selection** and **Easy window selection** on or off independently.

On Windows, give Cookie Cutter a moment to find panels in the frozen screenshot. It does this on your computer. Protected windows may appear blank.

On X11, Cookie Cutter gets the positions of visible windows from your window manager. On Wayland, setup depends on the desktop.

- On GNOME Shell 50, enable the optional Window Targets extension with `gnome-extensions enable ing.ovenl.cookie_cutter` if it’s installed.
- On KDE Plasma, allow access to KWin’s window management protocol.
- On Wayfire, enable the `ipc` and `ipc-rules` plugins.
- On LabWC, draw a rectangle or select the monitor.

## Understand the output bounds

- If you export without drawing a region, you get all captured screens by default. Turn off automatic screen selection in [Settings](/cookie-cutter/docs/configuration/) to require a selection first.
- Once you select a region, the image includes only the areas you selected. They keep their positions relative to each other, with transparent gaps in between.
- **Output padding** adds a little of the surrounding screenshot to each region. It starts at 0. With **Region** active, scroll over the canvas to adjust it. The dashed cyan outline shows which extra pixels will appear in the image.
- You can see all your annotations while editing. The PNG includes only the parts inside the final crop. It leaves out the outlines and editor controls.

## Edit an existing image

On Linux, run `cookie-cutter --file "photo.jpg"` or pass image data on standard input with `cookie-cutter < "photo.jpg"`. On both X11 and Wayland, **Save As** needs a desktop file chooser portal.

On Windows, use PowerShell and replace the example path with your own.

~~~powershell
& "$env:LOCALAPPDATA\Programs\Cookie Cutter\cookie-cutter.exe" --file "C:\Pictures\photo.jpg"
~~~

Windows accepts PNG, JPEG, GIF, BMP, TIFF, WebP, and ICO files up to 64 MiB.

Cookie Cutter fits large images on screen while keeping the original detail for export. The whole image is selected until you draw a crop. Window outlines only appear on desktop captures. **Ctrl+S** opens **Save As** so you can choose a new filename.
