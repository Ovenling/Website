---
title: Import and transfer items
description: Drop or paste items onto a shelf, add them from a terminal, and move them between apps and shelves.
order: 2
---

## Add items

Drop a file, folder, link, or image onto a shelf. If you drag a pin from Rolling Pin into Pantry, the shelf keeps a PNG copy even after you close the pin. Press **Ctrl+V** or **Shift+Insert** to paste. If you copied something like a link and only want the text, right-click and choose **Paste as text**.

In Flat view, a marker shows where the items will land on Windows, X11, and Wayland. If you drop several items at once, they keep their order and you can undo the whole drop in one step.

Pantry remembers where dropped files and folders are. It saves pasted images and text on the shelf itself. Try pasting a CSS color such as `#729992` to see a swatch, or a single emoji such as 🍋 to see a large preview. Emoji previews work offline. Copy either tile to get the original text.

Pantry supports PNG, AVIF, JPEG XL, JPEG, and WebP. When you paste or drop a browser image, Pantry tries to keep the original and can fall back to the PNG offered by the browser. For a picture on a page that requires sign-in, try [Send to Pantry](/pantry/docs/desktop-integration/#send-from-a-browser-or-pin-an-image).

## Add items from a terminal

Use a file path to keep a reference to the original. Pipe image data into Pantry to save a PNG copy on the shelf. These examples use a Linux shell. On Windows, see the [PowerShell example](/pantry/docs/#windows-x64).

```sh
pantry add text 'Follow up on the draft'
printf 'A note from the terminal' | pantry add
pantry --shelf work add files /absolute/path/to/reference.png
cat reference.jpg | pantry --shelf work add
pantry --shelf work add --background text 'Check the latest export'
```

Adding an item normally opens the shelf. Use **`--background`** to add it without opening or hiding the shelf. Piped images must fit within 11 MiB both before and after conversion to PNG. For a larger image, use `add files` with its path.

## Reconnect a missing file or folder

If you rename or move a file, its tile may show **Missing file** or a warning icon. Right-click the tile, choose **Locate replacement…**, then **Browse…** to the new location or enter the path. Choose **Replace** to update the tile. For **Missing folder**, choose another folder. **Ctrl+Z** restores the previous path.

## Send items to another app

Double-click an item to copy it. For several items, select them and press **Ctrl+C** or **Ctrl+Insert**. Pantry copies up to 256 items in shelf order.

Text and links can paste as separate lines. Files, pasted images, and notes with a file extension can arrive as files. On Linux, copying an AVIF, JPEG XL, JPEG, or WebP offers the original file for attachments and a PNG for apps that paste pixels. The receiving app chooses which format to use.

Drag the selection into another app, or onto another shelf to copy it there. To rearrange items on the same shelf, use Flat view and hold **Shift** as you drag. All selected items follow the pointer. Dragging without **Shift** leaves the order unchanged.

Right-click an item to change what happens when you copy or drag it.

- **Use as file…** lets you give a note an extension. For example, enter `.json` to copy or drag the note as `text.json`. The contents stay the same. Choose **Change extension…** to pick another extension or **Use as text** to switch back.
- **Download and use image** saves a supported image from a direct link. Pantry keeps the URL so you can switch back with **Use as link**. The download runs without your browser cookies, so it may fail if the site requires you to sign in.

## Transfer between shelves

Right-click a selection, choose **Copy to shelf** or **Move to shelf**, then pick a shelf. You can send items to a shelf even if it’s hidden or stopped.

When you move items, Pantry saves them on the new shelf before removing them from the old one. If removal fails, you’ll see an error and both shelves keep the items. The original files and folders stay where they are. Each shelf has its own Undo/Redo history.

To skip duplicates, turn on **Avoid duplicate items** in **Pantry Settings → Shelf Defaults → Imports** or in a single shelf’s settings. Pantry compares items of the same kind. It looks for an exact match in the text, image data, or file path. If it finds one, it selects the existing item.
