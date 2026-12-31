---
title: Manage and organize shelves
description: Open and name shelves, set up their layout, search, and group related items.
order: 1
---

## Open or hide a shelf

`pantry toggle` opens or hides **Main Shelf**. Press **Ctrl+N** in Pantry or run `pantry new` to create another shelf with an automatic name. To give a shelf a name you can use in a script or shortcut, add `--shelf` as in this example.

```sh
pantry --shelf work new --background
pantry --shelf work show
pantry --shelf work hide
pantry list-shelves
```

`pantry list-shelves` includes saved shelves even when their windows are closed. Put quotes around names with spaces, as in `pantry --shelf 'Main Shelf' show`.

To hide a shelf, press **Escape**, click the close button in its header, or close its window. To stop the shelf and keep its saved items, run `pantry --shelf work quit`. Use `pantry --all show`, `pantry --all hide`, or `pantry --all quit` for all saved and running shelves.

Even after `pantry --all quit`, Pantry keeps running in the background. You can still use the [global shortcut](/pantry/docs/desktop-integration/#open-a-shelf-with-a-desktop-shortcut) to reopen **Main Shelf**.

In **Pantry Settings**, choose **Add shelf…** below **Saved shelves** to create an empty, hidden shelf. Right-click a shelf name in the sidebar to rename or delete it. Renaming an open shelf restarts it, keeping its items and settings and clearing its Undo/Redo history. You can’t rename or delete **Main Shelf** from Settings.

To remove another shelf, right-click inside it, choose **Delete this shelf**, and check the name and item count before confirming. This removes its saved items from Pantry. The original files stay where they are.

## Choose a layout and grouping

Drag the shelf’s header or **Alt+drag** to move the window. Drag an edge to resize it. On X11, Pantry asks to stay on top and remembers the shelf’s position on its monitor. A tiling window manager can override either choice.

Right-click and open **View** to choose squares for larger thumbnails or rows for easy-to-read labels. Rows fill each column from top to bottom. Scroll to browse and use **Ctrl+wheel** to resize items.

Right-click and choose **View → Group by** to change how Pantry arranges items.

- **Flat** lets you arrange items in any order. **Shift+drag** to move a selection.
- **By type** groups items under headings such as Images, Files, Links, and Text. Empty groups stay hidden.
- **By color** groups items by the colors you give them. Select one or more items and choose **Selection → Group color**, or **Alt+right-click** to open the swatches. **Shift+drag** a selection into a different group to change its color. Drop it in the uncolored group to clear the color.

Drag section headings to reorder them. Each shelf remembers separate orders for type and color groups. Your color markers remain visible in **Flat** and **By type**. To drop a new item in a specific spot, switch to **Flat**.

To make room for more items, choose **View → Hide shelf header**. You can still move the shelf with **Alt+drag**. Choose **View → Show shelf header** to bring it back. **View → Close button** lets you move the button to the left or right, or hide it.

![The Trail references shelf in row view with separate Files, Links, and Text sections.](/images/products/pantry/shelf-rows-docs.webp)

## Select, find, and preview

| Action | Control |
| --- | --- |
| Select multiple items | **Ctrl+click**, or drag a rectangle from empty shelf space. Hold **Ctrl** to add the rectangle to your selection. |
| Select all or invert the selection | **Ctrl+A** or **Ctrl+I** |
| Move through the displayed items | Arrow keys, **Home**, or **End** |
| Find an item by filename, path, URL, or text | **Ctrl+F**, then **Up** or **Down** to choose a match and **Enter** to select it |
| Preview one item in Quick Look | **Space**, then **Escape** to return |
| Remove the selection | **Delete** |
| Undo or redo the last edit | **Ctrl+Z** or **Ctrl+Shift+Z** |

Quick Look shows the full text or URL, file details, or an uncropped preview of a supported image. Find searches only the current shelf and ignores capitalization. If two files have the same name, look for their parent folders on the tiles.

![Quick Look showing the full Dawn ridge image from the Outing checklist shelf.](/images/products/pantry/quick-look-docs.webp)
