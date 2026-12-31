---
title: "Open and control menus"
description: "Record a global shortcut, set a different key for file drags, or hold a key and release it to choose an item."
order: 2
anchorRedirects:
  click-or-use-the-keyboard: "/swirl/docs/shortcuts/#choose-an-item"
---

## Set a global shortcut

With Swirl running, press **Ctrl+Alt+Space** to open the wheel. This built-in shortcut works on Windows, X11, and Wayland desktops that support `xx-hotkey-v1`. Swirl checks your [window rules](/swirl/docs/configuration/#match-the-active-window) and opens the first matching menu. If none match, it opens your default menu.

1. In the editor, open **Settings → Global settings → Interaction**. If **Global shortcuts** is missing on Linux, [use your desktop’s shortcut settings](#linux-shortcuts).
2. Click the combination beside **Default menu**, or click **Unbound** beside **File drag menu** to set a separate key for [dragging files](/swirl/docs/file-menus/#drop-files-onto-an-action).
3. Choose **Record shortcut** to add a combination. To change one, select it inside the popup and choose **Record replacement**.
4. Press the keys together. Use **Ctrl**, **Alt**, or **Super** with a letter, or try a function key on its own. Windows reserves **F12** for the debugger. **Escape** cancels recording.
5. Choose **Done**, then **Apply**. This saves the whole draft, including any menu edits. Swirl picks up the change automatically.

If the recorder reports a conflict, the old combination stays in place. Use **×** to remove one combination, **Unbind** to clear all shortcuts for that action, or **Restore** to use the [managed or built-in shortcuts](/swirl/docs/configuration/#configure-global-shortcuts). Apply your changes.

## Choose an item

Click an item, or use the **arrow keys** to move around the ring and **Enter** to confirm. **1–9** select the first nine items and **0** selects the tenth. Press **Backspace** to leave a folder or **Escape** to close the wheel.

## Windows shortcuts

Setup registers Swirl to listen for shortcuts at sign-in on every installation and upgrade.

To start listening manually, press **Win+R**, enter `%LOCALAPPDATA%\Programs\Swirl\swirld.exe` and press **Enter**. To open the wheel immediately, run `%LOCALAPPDATA%\Programs\Swirl\swirl-launcher.exe` instead. **Escape** dismisses the wheel and leaves the listener running.

Use PowerShell to check your files and see how many shortcuts Windows accepted. For example, `shortcuts=2/2` means both combinations registered.

~~~powershell
$bin = "$env:LOCALAPPDATA\Programs\Swirl"
& "$bin\swirld.exe" --check
& "$bin\swirl.exe" status
~~~

## Linux shortcuts

Shortcuts recorded in the editor work while `swirld` is running. Run `swirl status` and look for `global_shortcuts` to see how many registered. If a shortcut is missing, check whether another app or your desktop already uses those keys.

X11 registers shortcuts directly. On Wayland desktops without `xx-hotkey-v1`, Swirl hides the recorder and ignores the shortcut files. Choose a key combination in your desktop’s shortcut settings and set it to run this command.

~~~sh
swirl show
~~~

To ask for a specific menu, add its ID. This example uses `writing`.

~~~sh
swirl show writing
~~~

The menu still has to meet its conditions. Passing the default menu’s ID checks the same window rules as `swirl show`. Press **Escape** to close the menu.

If your shortcut runs a command only when you press the key, select your menu in the Settings sidebar and choose **Opening → Opening mode → Click to activate**. On X11 and Hyprland, you can also use the same shortcut [while dragging files](/swirl/docs/file-menus/).

## Use press and release

Under **Global settings → Interaction**, turn on **Hold and steer the default menu** and choose **Apply**. With the built-in shortcut, hold **Ctrl+Alt+Space**, move toward an item, then release **Space**. If the wheel stays open, check the menu’s **Opening mode**. Choose **Hold and steer** to select by releasing the key. Some menus require a click.

On Linux, **Hold and steer** and **Confirm on release** need both the key press and the release. You can also use your desktop’s Global Shortcuts portal if available. This Hyprland Lua binding sends both events.

~~~lua
hl.bind(
    "SUPER + SPACE",
    hl.dsp.global("ing.ovenl.swirl:main"),
    { dont_inhibit = true }
)
~~~

Start `swirld` before using a portal shortcut. Desktop commands and portal shortcuts work independently of the editor’s shortcuts, so avoid assigning the same combination twice.

If you’re writing a script, `swirl show` prints `shown <id>` when the menu opens. Use that ID with `swirl release <id>` or `swirl cancel <id>`. You can use `current` in place of the ID to control whichever menu is open.

## Use a gamepad

On Windows, Swirl listens at sign-in by default. If automatic startup is off, [start the listener manually](#windows-shortcuts). On Linux, start `swirld` with `SWIRL_GAMEPAD=1` in its environment. If you use the NixOS or Home Manager module, set `services.swirl.gamepad.enable = true`.

Press **Start** to open the wheel. Point the left stick toward an item or step through the ring with the D-pad. Press the bottom face button to confirm or the right face button to go back. **Select** or **Start** closes the wheel.

## Control a running menu

`swirl show` can start Swirl for you. On Linux it tries the user service first, then the bundled `swirld` program. On Windows, replace `swirl` in these commands with `& "$env:LOCALAPPDATA\Programs\Swirl\swirl.exe"` in PowerShell.

| Command | Result |
| --- | --- |
| `swirl status` | Shows whether Swirl is running and which menu is open. |
| `swirl cancel current` | Closes the active menu without selecting an item. |
| `swirl quit` | Stops Swirl’s background process. |
