---
title: Pantry documentation
description: Keep files, links, images, and notes within reach on Windows or Linux.
order: 0
---

Pantry gives you a shelf on your desktop for things you’ll need again. Drop in files, images, and links, or paste a note. Later, copy or drag them into the app where you need them.

Each shelf has its own name, layout, and settings. Pantry remembers what’s on it even after a restart.

![The Outing checklist shelf in square view with notes, a color swatch, a landscape image, a file, and a link.](/images/products/pantry/shelf-grid-docs.webp)

## Try your first shelf

1. On Windows, click the Pantry tray icon to show **Main Shelf**. If the icon is missing, open **Pantry Settings** from Start first. On Linux, run `pantry toggle`.
2. Drag a file in from your file manager, then paste a short note with **Ctrl+V**.
3. Select the note and press **Space** to preview it in Quick Look. Press **Escape** to return to the shelf.
4. Double-click the note to copy it, or drag the file from its shelf tile into another app.
5. Press **Escape** to hide the shelf. Open it the same way to pick up where you left off.

While Pantry is running, **Ctrl+Alt+P** shows or hides **Main Shelf** on Windows, X11, and supported Wayland desktops. You can [change the shortcut or set one for another shelf](/pantry/docs/desktop-integration/#open-a-shelf-with-a-desktop-shortcut).

## Install Pantry

### Windows x64

The `Pantry-VERSION-x64-setup.exe` installer is unsigned. Check its SHA-256 against the release’s `SHA256SUMS` before running it. Setup installs Pantry for your account. **Pantry Settings** in Start and the optional desktop shortcut both open Settings. Clear **Add a shortcut to the desktop** on the final screen to skip the shortcut.

The setup wizard starts Pantry in the background right away. Silent setup (`/S`) skips that first launch. Both register Pantry to start at sign-in. To opt out, disable Pantry in Windows **Startup apps**.

Before updating or uninstalling, right-click the tray icon and choose **Quit Pantry**. Uninstalling keeps your [shelves and settings](/pantry/docs/settings-and-storage/#locate-your-files) by default. **Also permanently delete all Pantry app data** erases every shelf, including saved notes and images. Files and folders linked from a shelf stay where they are.

The installer leaves your PATH unchanged. To follow the command examples in PowerShell, replace `pantry` with `& $pantry` after setting the path.

```powershell
$pantry = "$env:LOCALAPPDATA\Programs\Pantry\pantry.exe"
& $pantry --shelf work add text "Review the draft"
& $pantry list-shelves
```

### Linux x86-64

Choose the DEB for Debian 13 or Ubuntu 26.04, or the RPM for Fedora 44 or 45. Both work on X11 and Wayland. Install the package for your distribution, then open **Pantry Settings** from the application menu or run `pantry toggle`.

For NixOS or Home Manager, see [Set defaults with Nix](/pantry/docs/settings-and-storage/#set-defaults-with-nix). To download prebuilt packages, [enable the Ovenling Cachix substituter on NixOS](/pantry/docs/settings-and-storage/#enable-cachix-on-nixos).

For GNOME support or a browser extension, see [Desktop and browser integration](/pantry/docs/desktop-integration/).
