---
title: Files and backups
description: Import Markdown or CSV, print and export pages, recover an earlier version, or back up your notebook.
order: 8
---

## Find your desktop files

Parchment keeps your notes in SQLite files. The first notebook is `workspace.sqlite3`, and the [example notebook](/parchment/docs/#try-the-example-notebook) is `example.sqlite3`.

| Contents | Linux default | Windows |
| --- | --- | --- |
| Preferences and [Quick capture shortcut](/parchment/docs/tasks-and-capture/#configure-the-shortcut-in-a-file) | `~/.config/ing.ovenl.parchment/config.toml` | `%APPDATA%\ing.ovenl.parchment\config.toml` |
| Default and example notebooks | `~/.local/share/ing.ovenl.parchment/` | `%LOCALAPPDATA%\ing.ovenl.parchment` |
| Workspace labels, reminders, quick unlock and sync data | `~/.local/state/ing.ovenl.parchment/` | `%LOCALAPPDATA%\ing.ovenl.parchment` |

On Linux, `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, and `XDG_STATE_HOME` override the three base folders. Keep device data private. Use a [workspace backup](#back-up-and-restore) to transfer a notebook. Parchment won’t import files from earlier desktop layouts automatically.

## Import a note or spreadsheet

Open **Settings → Workspace** and look under **Import into this workspace**. Each import opens a new item. Press **Ctrl+Z** to undo the import in one step.

- **Markdown as a new page** accepts a UTF-8 file up to 32 MiB. If the file starts with a level-one heading, Parchment uses it as the title. Otherwise it uses the filename. It imports supported images embedded in the file and skips links to external files or remote images.
- **CSV as a new database** accepts a UTF-8 file up to 16 MiB with a header row. Separate columns with commas, semicolons, or tabs. Parchment takes record titles from the **Name** or **Title** column, or the first column if neither exists. It recognizes numbers, `YYYY-MM-DD` dates, true/false values, and web addresses. Codes with leading zeros stay as text.

## Export a page or database

Open the page menu and choose **Export → Export Markdown**. The file can embed up to 16 MiB of PNG, JPEG and WebP images. Larger images and other attachments appear as filenames and captions.

Markdown saves [embedded pages and excerpts](/parchment/docs/writing/#embed-selected-blocks) as Parchment links. The link remembers which blocks you chose, but the file leaves out their text. An embedded database view appears by database name.

[Record comparisons](/parchment/docs/databases/#compare-records-side-by-side) become Markdown tables. [PDF excerpts](/parchment/docs/writing/#clip-part-of-a-pdf) and gallery images share the image limit. Videos appear as filenames and captions. A [query block](/parchment/docs/writing/#keep-search-results-on-a-page) exports its filter and search text. The live results stay in Parchment.

In a database, open **Export** and choose what to include.

- **Current view as CSV** uses the saved filters, sort order and visible columns.
- **Entire database as CSV** includes hidden columns and ignores view filters.

Both options skip archived properties and records in Trash. CSV saves the results of formulas, the names of linked records, and the filenames of attachments. To keep the formulas, links, and files themselves, make a workspace backup.

## Print or save a PDF

Choose **Export → Export PDF** on a page or **Export → Current view as PDF** in a database. Press **Ctrl+P** to print on desktop. Linux includes local images and prints database views as tables. Windows and Android produce text-only output. Windows PDF export requires **Microsoft Print to PDF**.

When you embed a whole page, the printout shows its title. To include a passage in the printout or PDF, use `/embed blocks` and select the blocks you want.

Markdown, PDF, and printouts show the blocks from a [mind map](/parchment/docs/mind-maps/) one after another. To keep the branches and their positions, [back up the workspace](#back-up-and-restore).

## Recover a page

Before a big edit, open **Page history** from the page menu and choose **Save version**. Give it a name and choose **Save**. Parchment also keeps the last 100 automatic versions of each page.

Select a version to **Preview** it. For a mind map, the preview shows how you arranged the branches. Choose **Changes** or **Side by side** (**Split** on small screens) to compare the text with the current page.

**Restore version…** brings back the title, icon, cover, and blocks. On a map it also restores node positions and sizes. Parchment saves a **Before restore** version, and you can undo the restore with **Ctrl+Z**.

Restoring an excerpt brings back your choice of blocks. The text still comes from the original page. To undo changes to that text, open the original page’s history. Database properties keep their current values.

For a deleted page or record, open **Trash** in the sidebar and click its title to read it. Choose **Restore** in the banner to bring it back or **Delete forever** to remove it permanently.

## Back up and restore

Choose **Settings → Workspace → Back up workspace** to save a separate SQLite file. Keep it somewhere you can reach if you lose the device. On Android, back up before uninstalling. Uninstalling removes private workspaces.

A backup includes attachments, page history, and private chats. If you use [workspace encryption](/parchment/docs/sync-and-security/), you’ll need the password you used when you made that backup. Keep it even if you change your password later. Separate Markdown, CSV, and PDF exports can contain unencrypted content.

To restore a backup, choose **Restore backup** in the same settings, select the file, and choose **Restore**. Parchment checks the file and opens a new copy on this device. The original stays intact. Backups leave out LAN pairing credentials and sync history.

While Parchment is in development, it can only open files in the current workspace format. Workspaces and backups from older builds may be incompatible. Opening or restoring a file won’t upgrade it.
