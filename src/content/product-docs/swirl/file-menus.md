---
title: File menus
description: Drag photos onto a menu action or pass a list of files from your file manager.
order: 5
---

Use a file menu to pick an app while you’re dragging files. For example, you can drop several photos onto **Open in GIMP** and send them all to GIMP at once.

## Make a menu for photos

1. In the [editor](/swirl/docs/build-a-menu/), choose **New menu** and name it **Images**.
2. Select the menu in the editor. In the inspector under **Show when → File selection**, choose **Specific types** and check **Images**.
3. Add a **Command** action named **Open in GIMP**. Enter `gimp` if it’s on your search path, or the full path to the program.
4. Save with **Ctrl+S**.

Keep a regular desktop menu as the default under **Settings → Global settings → Interaction** so Swirl can open without files. File menus use **Command** actions. Swirl adds each file’s full path as a separate argument after any arguments you’ve entered. The program decides what to do with the files.

## Drop files onto an action

On Windows, X11, or a Wayland desktop with `xx-hotkey-v1`, open **Settings → Global settings → Interaction**. Next to **File drag menu**, click **Unbound** and [record a shortcut](/swirl/docs/shortcuts/#set-a-global-shortcut) such as **Ctrl+Alt+D**. Choose **Apply**. Swirl leaves this shortcut unassigned until you choose one.

On Windows, Swirl listens at sign-in by default. If automatic startup is off, [start the listener manually](/swirl/docs/shortcuts/#windows-shortcuts). You can also use the **Default menu** shortcut during a drag. Choose local files that your file manager allows you to copy.

On Linux, you can bind a desktop shortcut to `swirl drag` for files only. On X11 and Hyprland, use `swirl show` if you want the same key to open your regular menu when you’re not dragging files. This Hyprland Lua example uses **F10**.

~~~lua
hl.bind("F10", hl.dsp.exec_cmd("swirl show"), { dont_inhibit = true })
~~~

Start dragging the photos with the left mouse button. Keep the button down and the pointer moving as you tap your shortcut. Steer toward **Open in GIMP** and check the file count in the center. Release over the action to run it, or in the center to cancel.

Swirl waits up to 16 ms for matching files before showing the wheel. If the file manager sends the paths too late, nothing opens. On X11 the file manager must offer local paths through XDND during the drag. If it grabs the keyboard, try a window manager binding.

Swirl accepts a drop as a copy, so the file manager leaves the originals in place. If your desktop offers only a move or the file list arrives too late, [pass the files directly](#choose-with-the-keyboard).

## Match a mix of files

Swirl checks filename extensions. Files with unknown or missing extensions count as **Other files**. Checking both **Images** and **Videos** requires a selection containing both kinds and no others. Choose **All files** to accept any selection.

If several menus match or different menus handle different parts of the selection, Swirl shows a chooser with file counts. Move into a menu’s slice to open its wheel. Its actions receive only the files that match.

## Choose with the keyboard

To skip dragging, pass each absolute path separately. On Linux you can also pass local `file://` addresses.

~~~sh
swirl files -- "$HOME/Pictures/Photo 1.jpg" "$HOME/Pictures/Photo 2.jpg"
~~~

In PowerShell, use the installed executable.

~~~powershell
& "$env:LOCALAPPDATA\Programs\Swirl\swirl.exe" files -- 'C:\Pictures\Photo 1.jpg' 'C:\Pictures\Photo 2.jpg'
~~~
