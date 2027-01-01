---
title: Getting started
description: Install Parchment, start a notebook, and open two pages side by side.
order: 1
---

## Install and open Parchment

Choose the package for your device. Compare its checksum with the entry in `SHA256SUMS` from the same release. If you plan to [sync your notes](/parchment/docs/sync-and-security/), use the same Parchment version everywhere.

### Linux

On an x86-64 desktop, choose the **DEB** for Debian 13 or Ubuntu 26.04, or the **RPM** for Fedora 44. Match the distribution and version in the filename. Open the package with your software installer, then launch **Parchment** from the desktop menu. Right-click the launcher for **Quick capture**.

With **Nix** flakes enabled, run `nix run path:.` from the Parchment source directory to try it or `nix profile add path:.` to install it. For [background sync](/parchment/docs/sync-and-security/#start-the-linux-sync-service), you can also install Parchment with its NixOS or Home Manager module.

#### Install on NixOS

These steps assume an existing NixOS flake. While the repository is private,
Nix needs GitHub read access to `Ovenling/Parchment` even when using Cachix.

**Without Cachix**, go straight to the installation steps below. Nix uses
your configured caches and builds any missing packages locally.

**With Cachix**, [enable the Ovenling cache](#enable-cachix-on-nixos) first.
Then follow the same steps. On x86-64 Linux, Nix can download a matching
build. Keep the app’s pinned inputs to maximize cache hits.

Add this input at the top level of your system’s `flake.nix`.

```nix
inputs.parchment.url = "github:Ovenling/Parchment/v0.1.2";
```

Bind the inputs in your existing `outputs` function with
`outputs = inputs@{ nixpkgs, ... }: ...`. Add the following entries to
your host’s `nixpkgs.lib.nixosSystem` module list, keeping your other modules.

```nix
modules = [
  ./configuration.nix
  inputs.parchment.nixosModules.default
  { services.parchment.enable = true; }
];
```

From the flake directory, replace `HOST` with the name under
`nixosConfigurations` and apply the configuration.

```sh
sudo nixos-rebuild switch --flake .#HOST
```

Keep the updated `flake.lock`. Launch **Parchment** from the application menu. The module also enables its user-session helpers.

##### Enable Cachix on NixOS

This optional step trusts Ovenling’s signing key system-wide. Do it once
for all Ovenling apps. Add these settings inside `configuration.nix`,
appending to existing lists if present. The cache is public and needs no token.

```nix
nix.settings.substituters = [ "https://ovenling.cachix.org" ];
nix.settings.trusted-public-keys = [
  "ovenling.cachix.org-1:vqCffyVwImYT90BabnmfjphNsqCeiFj7KHYtrf/by10="
];
```

Before adding the app, rebuild with your host name and check that both
the URL and the signing key appear in the output.

```sh
sudo nixos-rebuild switch --flake .#HOST
grep -F ovenling.cachix.org /etc/nix/nix.conf
```

### Windows 11

Run `Parchment-VERSION-x64-setup.exe` for your account. The installer is unsigned. Open **Parchment** or **Quick capture** from Start. Setup registers the sync helper at sign-in. On the final screen, **Add a shortcut to the desktop** is checked by default. You still choose which workspaces may sync in the background.

To follow a command such as `parchment --example` in these guides, use the full path in PowerShell.

```powershell
& "$env:LOCALAPPDATA\Programs\Parchment\parchment.exe" --example
```

Close the editor before updating or uninstalling. Uninstalling keeps your notebooks by default. **Also permanently delete all Parchment app data** erases notebooks, attachments, settings, quick unlock and sync data in [Parchment’s folders](/parchment/docs/files-and-backups/#find-your-desktop-files). Back up any notebooks you want to keep first. Files you saved elsewhere stay in place.

### Android

Install the signed APK on Android 9 or later with OpenGL ES 3. The same APK works on 64-bit ARM phones and x86-64 emulators. [Back up each workspace](/parchment/docs/files-and-backups/#back-up-and-restore) before removing an older app. Uninstalling deletes its private notebooks and device credentials.

On Android, **Pages** opens the workspace full screen. Use **Search** for both pages and commands. Switch between **All**, **Pages** and **Actions** to narrow the results. Tap **⋯** beside Settings for actions on the current page, record, or database. From a record, tap the table icon to return to its database.

## Choose a workspace

Your first workspace is called **Personal**. Parchment keeps its pages, mind maps, databases, and attachments together in one file on your device, so you can work offline. On desktop, run `parchment --example` to try the [sample notebook](/parchment/docs/#try-the-example-notebook) in a separate **Example** workspace.

Select the workspace name above the page list or press **Ctrl+O**. Choose **New workspace** to start another notebook. To bring in an existing file, choose **Import workspace…** and then **Import copy**. Edits go into the new copy. Parchment remembers your last workspace on this device.

Parchment saves as you write. If you close, lock, or switch workspaces during a save, Parchment finishes saving first.

On desktop, run `parchment --workspace "Journal.sqlite3"` to edit a file in place. A new path creates an empty workspace. Opening a file this way leaves your usual startup workspace unchanged.

## Write your first page

1. Click **+** beside the workspace name in the sidebar and choose **New page**, or press **Ctrl+N**.
2. Name the page **Weekend trip**. Click below the title and write your first paragraph.
3. Press **Enter**. Type `/checklist`, press **Enter**, and write “Book train tickets”.

Press **Ctrl+Shift+P** to find commands for the pane you’re using. To change a keyboard shortcut on desktop, press **Ctrl+,** and choose **Shortcuts**. Find the command, click its binding and choose **Record shortcut**. You can also [give Quick capture a global shortcut](/parchment/docs/tasks-and-capture/#set-a-global-shortcut-for-quick-capture) to jot down a note while using another app.

To sketch out a route, choose **+ → New mind map** and give each stop its own branch. You can [embed the map in your trip notes](/parchment/docs/writing/#embed-a-page-or-mind-map).

## Adjust the writing space

Choose a [theme](/parchment/#themes) in **Settings → Theme** on desktop or **Settings → Appearance** on Android. For illustrated themes, set **Ambient animations** to **Subtle** or **Lively** to turn on motion. The default is **Off**. The desktop Settings window follows your system’s light or dark color scheme independently of the notebook theme.

In **Appearance**, choose the body font, line spacing, and writing width. Use **Ctrl+Plus** and **Ctrl+Minus** to resize the whole interface. **Ctrl+0** returns to 100%. Appearance settings apply to every workspace on this device.

On desktop, drag the edge of a sidebar to resize it. Under **Settings → Appearance → Sidebar**, choose which shortcuts to show. Hiding **Search** leaves **Ctrl+K** available. With **App name and icon → Auto**, Search moves into the sidebar header on Windows and on Linux desktops where Parchment detects a title bar. Choose **Show** or **Hide** to set the header yourself.

## Manage desktop settings

Press **Ctrl+,** to open Settings. Use **Ctrl+Page Up** and **Ctrl+Page Down** to switch sections. Changes save automatically. While Settings is open, **Ctrl+Z** and **Ctrl+Shift+Z** undo and redo changes such as a new font or theme. Passwords, device pairing and workspace operations stay outside this history.

Click the tray icon to bring Parchment forward. Right-click for **Settings**, **About Parchment**, or **Quit Parchment**. The icon is on by default. To hide it, turn off **Appearance → System tray → Show tray icon**. On Linux, your desktop needs a tray that supports StatusNotifierItem menus.

Open **Settings → About** to check your version or **Copy system information**. **OSS licenses** lets you search and read third-party notices offline.

## Compare pages

To see two pages at once, right-click a page in the sidebar and choose **Open beside**. Drag the divider to give either page more room. Double-click a tab to go back to one pane without closing the other tabs.

Press **Ctrl+T** to find a page in a new tab, **Ctrl+Tab** to switch tabs, or **Ctrl+W** to close one.

## Use the touch controls

On a narrow screen, tap **Pages** to browse the workspace or **New → New page** to start writing. Tap a block to edit, use **+** to add a block, and tap the checkmark to finish.

On Android, tap the floating **Tabs** button above the bottom bar. Its number tells you how many tabs are open. Tap a tab to switch to it, **×** to close it, or **New tab** to open another. In narrow desktop windows, **Tabs** and **Actions** are both in the bottom bar.

## Find a setting on a small screen

Tap the gear to open **Settings**. Under **Your workspace**, choose **Security** to set a PIN. Under **Preferences**, choose **Appearance** to change the font. The back arrow returns to the list. Tap **×** inside a section to close Settings.
