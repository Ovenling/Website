---
title: Tasks and quick capture
description: Keep a daily journal, set a global shortcut for Quick capture, and choose when to get task reminders.
order: 4
---

## Start a daily note

Choose **Today** or press **Ctrl+Shift+J** to open today’s page in **Journal**. You get one page per day in your time zone. Even if you rename or move it, **Today** still finds it. To open a different day, use the calendar beside **Today**. Dots mark days with entries.

To choose how new entries start, open the calendar and pick **Daily journal**, **Blank page**, or a saved template. To make your own, open a page and choose **Save as template…**. Parchment fills in `{{weekday}}` and `{{date}}` for the day you select. Existing entries stay as they are.

## Capture a thought

1. In Parchment, press **Ctrl+Shift+Q** or choose **Quick capture**. On a phone, use **New → Quick capture**.
2. Choose **Note** or **Task**, then type your text. For a task, use the bell to add a reminder.
3. Pick **Inbox**, **Today’s note**, or any page you can edit. Choose **Save note** or **Save task**, or press **Ctrl+Enter**. **Escape** cancels.

The first capture to **Inbox** creates that page. In the built-in daily journal, tasks go under **Priorities** and notes under **Notes**.

![Quick capture ready to save a note about testing an apple cake recipe to Inbox.](/images/products/parchment/quick-capture.webp)

## Set a global shortcut for Quick capture

While reading a recipe in your browser, you can add a missing ingredient to your shopping list with Quick capture. The global shortcut starts unassigned and is separate from **Ctrl+Shift+Q** inside Parchment.

1. On Windows, X11, or a Wayland desktop with `xx-hotkey-v1`, open **Settings → Shortcuts → Global shortcuts**.
2. Click **Unbound** beside **Quick capture**, then choose **Record shortcut**.
3. Press a free combination, such as **Ctrl+Alt+J**, then choose **Done**. Parchment saves the change immediately on this device. **Escape** cancels a recording in progress.
4. Switch to another app and try the shortcut. If the notebook is open, Parchment brings it forward and opens Quick capture. Otherwise, a small capture window opens. Unlock the workspace first if prompted.

To replace a shortcut, select it in the popup and choose **Record replacement**. Use **×** to remove one combination or **Unbind** to disable all of them. **Restore** brings back a managed shortcut if you have one.

### If the shortcut is missing or doesn’t work

If your Wayland desktop lacks `xx-hotkey-v1`, go to **Settings → Workspace → Quick capture** and use **Copy command**. Assign `parchment --capture` in your desktop’s shortcut settings. To always capture into one notebook, use `parchment --capture --workspace "/path/to/Journal.sqlite3"` with the path to your existing file.

If the shortcut stops working after sign-in, open Parchment once to start listening again. Check **Global shortcuts** for errors. If another app has claimed the same keys, choose a different combination.

Quick capture works with [LAN sync](/parchment/docs/sync-and-security/#sync-in-the-background) turned off. Windows uses `parchmentd.exe` in your sign-in session. On Linux, you can run `parchmentd --shortcuts` to listen for the shortcut without starting sync.

### Configure the shortcut in a file

Edit `%APPDATA%\ing.ovenl.parchment\config.toml` on Windows or `~/.config/ing.ovenl.parchment/config.toml` on Linux. If you set `XDG_CONFIG_HOME`, use its `ing.ovenl.parchment` folder instead.

```toml
[global_shortcuts]
quick_capture = ["Ctrl+Alt+J"]
```

The running shortcut listener picks up edits automatically. If you’re adding your first shortcut by hand, launch Parchment to start the listener.

With the [NixOS or Home Manager module](/parchment/docs/sync-and-security/#start-the-linux-sync-service) enabled, set `services.parchment.settings.globalShortcuts.quickCapture = [ "Ctrl+Alt+J" ];`. The module starts the listener with your graphical session. Your own `config.toml` takes priority over `config.nix.toml`. Set `quick_capture = []` to disable a managed shortcut or remove the line to inherit it again.

## Review and schedule tasks

Open **Tasks & reminders** with **Ctrl+Shift+T**. Search by task or page name, or filter by **Open**, **Today**, **Reminders**, or **Completed**. Check off a task here and it’s checked off on the page too. Press **Enter** to go to that page.

Checklists on [mind maps](/parchment/docs/mind-maps/) appear here too. In the example notebook, search for `Write place cards` to find a task from the **Around the table** branch.

Use the bell beside a checklist item to set a date, time, and repeat schedule. Choose **Notify → None** to keep a date without an alert. Choose **Apply** to save or **Clear** to remove the schedule.

The toolbar bell reopens pending reminders, including alerts from [database date fields](/parchment/docs/databases/). Snoozing delays the alert and keeps the original schedule. **Dismiss** clears one occurrence. Completing a task stops its alerts.

## Track progress on a page

Type `/progress` to add a progress bar. Pick the source that fits your plan.

- **Checklist** counts finished tasks. Choose **Add task** to start a list inside the block.
- **Manual** lets you enter a value and a target, such as 30 pages read out of 120.
- **Database** follows a saved view’s filters. Pick a checkbox or status to show the fraction completed. To measure progress toward a target, use **Record count** or the sum of a number field.

For example, in **Database** mode, choose the unfiltered **Table** view of [Orders](/parchment/docs/databases/), then **Status** and **Done**. Each time a package arrives and you mark it done, the bar advances. Switching modes keeps any tasks you added in **Checklist**.

## Get notifications outside the editor

Open **Settings → Notifications** on each device.

- For an unencrypted workspace, turn on **Notify when closed**. On desktop, open the workspace once after signing in. On Android, allow notifications. Android may delay delivery.
- For an encrypted workspace, use **Notify while locked**. Alerts show counts after the first unlock. Closing Parchment ends these reminders until you unlock again.
