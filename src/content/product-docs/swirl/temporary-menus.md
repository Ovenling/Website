---
title: "Create a menu from a script"
description: "Pass text, JSON, or TOML choices to Swirl, build nested menus, and handle the result in a script."
order: 4
---

Use `swirl --dmenu` when choices come from a script or change with each launch. Swirl opens the choices in a temporary radial menu and prints the selection to standard output. Your script decides what to do with it.

## Read a list of choices

Pipe one choice per line into Swirl or give it the path to a file.

~~~sh
printf '%s\n' Draft Review Publish | swirl --dmenu
swirl --dmenu choices.txt
~~~

On Windows, use PowerShell and the path to the installed command.

~~~powershell
$swirl = "$env:LOCALAPPDATA\Programs\Swirl\swirl.exe"
& $swirl --dmenu choices.txt
~~~

In plain-text mode, Swirl trims whitespace and skips empty lines. It prints the text you pick or `-1` if you press **Escape** or cancel another way. Reserve `-1` for cancellation and check for it before using the result.

~~~sh
choice=$(printf '%s\n' Draft Review Publish | swirl --dmenu) || exit 1
if [ "$choice" = "-1" ]; then
  exit 0
fi
printf 'Selected %s\n' "$choice"
~~~

Input must be UTF-8 and at most 64 KiB. Keep top-level choices short enough to read around the wheel.

## Build a nested JSON menu

Use `--json` to give choices IDs, icons, or shortcuts and organize them in folders. Save this menu as `choices.json`.

~~~json
{
  "label": "Project",
  "items": [
    {
      "id": "review",
      "label": "Review draft",
      "icon": "lucide:file-text",
      "angle": 180,
      "shortcut": "r"
    },
    {
      "id": "export",
      "label": "Export",
      "icon": "lucide:folder",
      "angle": 0,
      "shortcut": "e",
      "children": [
        {
          "id": "pdf",
          "label": "PDF",
          "icon": "lucide:file",
          "shortcut": "p"
        },
        {
          "id": "web",
          "label": "Web",
          "icon": "lucide:globe",
          "shortcut": "w",
          "children": [
            {
              "id": "html",
              "label": "HTML",
              "icon": "lucide:file-code",
              "shortcut": "h"
            },
            {
              "id": "markdown",
              "label": "Markdown",
              "icon": "lucide:file-text",
              "shortcut": "m"
            }
          ]
        }
      ]
    }
  ]
}
~~~

Give Swirl the filename or redirect the JSON to its standard input.

~~~sh
swirl --dmenu --json choices.json
swirl --dmenu --json < choices.json
~~~

Choose **Export**, then **Web**, then **HTML**. Swirl prints `html` only when you pick the final item. Press **Backspace** to go up one ring. The temporary menu uses Swirl’s global appearance and opens at the pointer. You can click or use the keyboard.

![The Web submenu with HTML and Markdown choices and controls to return to Export or Project.](/images/products/swirl/dmenu-json-docs.webp)

## JSON fields and limits

At the top level, include a nonempty `items` array. If you leave out `label`, Swirl displays “Choose an item.”

| Item field | Meaning |
| --- | --- |
| `id` | Required stable identifier, unique across the entire menu tree. It starts with an ASCII letter or digit, uses only ASCII letters, digits, periods, underscores, or hyphens, and is at most 64 bytes long. |
| `label` | Required visible text. Menu and item labels must be nonempty, single-line, and free of surrounding whitespace. Each can contain up to 64 characters as displayed and 256 UTF-8 bytes. |
| `icon` | Optional icon reference, such as `lucide:file-text`, an icon theme name, or an absolute path to artwork. |
| `angle` | Optional angle in degrees clockwise from the right. Use a finite number from 0 up to 360, excluding 360. Leave it out for automatic placement. |
| `shortcut` | Optional key within this ring. Use one printable non-whitespace character other than 0–9, a function key (F1–F24 on Windows, F1–F35 on Linux), or `Super`. Shortcuts in the same ring must be unique, ignoring ASCII letter case. |
| `children` | Optional array of items. It turns an item into a folder. Folders can contain other folders. An empty array creates an empty folder that the wheel skips. |

Each ring can contain up to 32 items, with up to 16 item levels in the menu. Unknown fields such as `action` are rejected. The caller handles the selected ID. The UTF-8 input limit is 64 KiB, including whitespace.

## Handle the result

Swirl waits for you to choose an item or close the menu. It prints the selected ID followed by a newline. To cancel, press **Escape** or right-click on the top-level menu. Swirl prints `-1`.

Both outcomes count as success. If the menu is invalid, the daemon can’t start, or another menu is already open, Swirl exits with a nonzero status. It writes the error to standard error and leaves standard output empty.

~~~sh
choice=$(swirl --dmenu --json choices.json) || exit 1

case "$choice" in
  -1) exit 0 ;;
  review) printf '%s\n' 'Review the draft' ;;
  pdf) printf '%s\n' 'Export a PDF' ;;
  html) printf '%s\n' 'Export HTML' ;;
  markdown) printf '%s\n' 'Export Markdown' ;;
esac
~~~

Closing the waiting client also closes its temporary menu. Your saved menus still work with your usual desktop shortcuts.

## Use the same structure in TOML

TOML uses the same fields as JSON, and Swirl still prints the ID you choose. Save this smaller example as `choices.toml`.

~~~toml
label = "Project"

[[items]]
id = "review"
label = "Review draft"
icon = "lucide:file-text"

[[items]]
id = "export"
label = "Export"
icon = "lucide:folder"

[[items.children]]
id = "pdf"
label = "PDF"

[[items.children]]
id = "html"
label = "HTML"
~~~

Run `swirl --dmenu --toml choices.toml` and select **Export**, then **PDF**, to receive `pdf`.
