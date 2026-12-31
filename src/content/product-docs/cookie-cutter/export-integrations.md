---
title: Export and share
description: Copy or save a PNG, pin it above your workspace, or send it to a shelf.
order: 3
---

## Copy or save a PNG

| Action | Result |
| --- | --- |
| **Copy** or **Enter** | Places the finished PNG on the clipboard. |
| **Save** or **Ctrl+S** | Saves the capture to the configured folder. |
| **Save → Save as…** or **Ctrl+Shift+S** | Lets you choose a folder and filename for the PNG. |

For an image you [opened from a file](/cookie-cutter/docs/capture-regions/#edit-an-existing-image), **Save** also opens **Save As**. On Windows, **Copy** puts both a PNG and a bitmap on the clipboard so you can paste into apps that expect either format.

The editor closes once the copy or save succeeds. If it fails, check the message at the bottom of the editor. You can try again without losing your edits.

Cookie Cutter saves to `Pictures/Screenshots/YYYY/MM/DD/` by default. It uses the same UTC time for the folder and the `Screenshot_DATE_TIME.png` filename. If that name is taken, Cookie Cutter adds a number. You can change the folder in [Settings and shortcuts](/cookie-cutter/docs/configuration/).

## Send an image to Rolling Pin

Install [Rolling Pin](/rolling-pin/docs/) separately and turn on **Settings → Rolling Pin → Enable Rolling Pin integration**. Choose **Pin** or press **Ctrl+P** to keep the crop above your other windows. Cookie Cutter closes once Rolling Pin displays the image. The pin appears where you made the selection, including any output padding.

Cookie Cutter hides existing pins while it takes the screenshot by default. To capture them too, turn on **Include Rolling Pin images** under **Cookie Cutter Settings → Capture**. If Cookie Cutter can’t find Rolling Pin, set **Rolling Pin executable** in the integration settings.

## Send a capture or QR result to Pantry

Install [Pantry](/pantry/docs/), then open **Cookie Cutter Settings → Pantry**. Turn on **Enable Pantry integration**. Choose a **Shelf** or use Pantry’s default, then apply your changes.

Choose **Send to Pantry** in the editor to send the screenshot. In the QR results panel, the same button sends the selected code’s text and leaves the editor open. Sending an item won’t open or hide the shelf.

## Export regions separately

To get a separate image for each crop, open the **Save**, **Pin**, or **Send to Pantry** dropdown and choose the separate-region action. Overlapping regions form one image, even if they overlap in a chain. Regions that touch only at an edge or corner stay separate. Cookie Cutter adds padding after it groups the regions.

The main buttons still produce one combined image. To hide the extra options, turn off **Separate region actions** under **Settings → Editor → Toolbar actions**.
