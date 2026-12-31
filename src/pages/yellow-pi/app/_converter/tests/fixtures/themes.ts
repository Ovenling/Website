import { textFile } from '../../src/core/input';

export const butterlight = textFile(
  'Butterlight.colors',
  `# Original Yellow Pi example. No external theme assets.
[General]
Name=Butterlight
Description=A little sunlight for your desktop.

[Colors:Window]
BackgroundNormal=255,252,245
ForegroundNormal=8,28,48
ForegroundActive=220,229,255
[Colors:View]
BackgroundNormal=255,255,255
BackgroundAlternate=249,246,238
ForegroundNormal=8,28,48
ForegroundInactive=96,96,96
ForegroundLink=49,91,239
ForegroundVisited=120,72,155
ForegroundNegative=180,35,24
ForegroundPositive=43,119,72
DecorationFocus=49,91,239
[Colors:Selection]
BackgroundNormal=220,229,255
ForegroundNormal=8,28,48
ForegroundInactive=96,96,96
[Colors:Button]
BackgroundNormal=245,195,82
ForegroundNormal=8,28,48
[Colors:Tooltip]
BackgroundNormal=8,28,48
ForegroundNormal=255,252,245
[Colors:Header]
BackgroundNormal=249,246,238
ForegroundNormal=8,28,48
`,
);
export const midnight = textFile(
  'Midnight-Crumb.toml',
  `[meta]
name = "Midnight Crumb"
description = "An original dark example for Yellow Pi."
variant = "dark"
inherits = "vicinae-dark"

[colors.core]
background = "#161C2B"
foreground = "#ECE8DE"
secondary_background = "#222B3D"
border = "#48546A"
accent = "#E4B960"
accent_foreground = "#161C2B"

[colors.text]
muted = "#B2BCCB"
placeholder = "#9DAABE"

[colors.list.item.selection]
background = "#394963"
foreground = "#FFFFFF"
secondary_foreground = "#D5DFEB"

[colors.text.selection]
background = "#E4B960"
foreground = "#161C2B"
`,
);
