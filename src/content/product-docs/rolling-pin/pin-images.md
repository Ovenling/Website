---
title: Pin images
description: Pin an image from a file, your clipboard, or another command and choose where it opens.
order: 1
---

## Pin a file or clipboard image

Give `rolling-pin` an image filename, pipe an image into it, or copy an image and use `--clipboard`. In a Linux shell, try any of these commands.

```sh
rolling-pin "reference.png"
cat reference.jxl | rolling-pin
rolling-pin --clipboard
```

On Windows, the installer leaves your PATH unchanged. In PowerShell, set the path once per session, then use `& $pin` in place of `rolling-pin`.

```powershell
$pin = "$env:LOCALAPPDATA\Programs\Rolling Pin\rolling-pin.exe"
& $pin "$env:USERPROFILE\Pictures\reference.png" --width 640
& $pin --clipboard
& $pin status --json
```

The Windows clipboard accepts PNG, JPEG, AVIF, and Windows bitmap (DIB) images. On Linux, Rolling Pin looks for a supported original format first and falls back to PNG. If a browser puts the image URL on the clipboard, Rolling Pin may download it separately without browser cookies.

To pin a copied picture without switching apps, [assign a shortcut to **Pin from clipboard**](/rolling-pin/docs/controls/#set-up-global-shortcuts).

## Supported image formats

Files and piped images use the same formats on both systems. Rolling Pin recognizes PNG, JPEG, JPEG XL, AVIF, WebP, GIF, BMP, TIFF, ICO, PNM, TGA, QOI, and SVG by their contents. Animated images open as stills. For a HEIC photo, export a JPEG or PNG first.

Rolling Pin renders SVGs with the fonts on your computer. If a picture is missing from an SVG, embed it in the document as a PNG, JPEG, GIF, WebP, or AVIF. Rolling Pin skips references to other files and websites.

## Choose an output, size, or position

Replace `DP-1` with your display’s name. Windows lists display names under `outputs` in `status --json`. Sizes and positions use desktop pixels on Windows and logical pixels on X11 and Wayland. The same options work for piped and clipboard images.

```sh
rolling-pin reference.png --output DP-1
rolling-pin reference.png --width 640 --height 480
rolling-pin reference.png --output DP-1 --x 100 --y 80
```

| Option | Effect |
| --- | --- |
| `--output` | Chooses the screen where the pin opens. Windows and X11 use the primary screen when available. Otherwise, including on Wayland, Rolling Pin uses the first screen it finds. |
| `--width`, `--height` | Sets the starting size. The image keeps its proportions. Set both to fit it inside a box. |
| `--x`, `--y` | Places the top-left corner across the whole desktop. Leave out either coordinate to center the pin on that axis on the chosen screen. You can use negative numbers and fractions. |

By default, Rolling Pin centers the image on the screen. Small images open at their original size. Larger ones shrink to fit within 80% of the screen. You can set a larger size yourself. A pin can span screens. If you place one entirely in a gap between screens, it moves to the nearest screen.

## Use pin IDs in scripts

When you open an image, `rolling-pin` starts its background process if needed and prints the pin ID. Use `--json` to get an object with a `pin_id` field. If the import fails, the command exits with a nonzero status.

```sh
pin_id="$(rolling-pin reference.png)"
rolling-pin status --json
rolling-pin close "$pin_id"
```

Use `rolling-pin close-all` to dismiss all pins. To hide them temporarily, run `rolling-pin hide`, then `rolling-pin show` to bring them back. Pins may stay hidden until you unlock your session or a screenshot finishes.
