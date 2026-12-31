---
title: Parchment documentation
description: Try the sample recipe notebook, explore a mind map, and sync notes across Linux, Windows, and Android.
order: 0
---

Parchment is an offline notebook for Linux, Windows, and Android. You can move a paragraph, a photo, or a checklist item by dragging it. Each of these is called a **block**.

A **database** keeps related pages together. In the example below, each project has its own page. You can sort the projects by cost or group them by how far along they are.

[Install Parchment](/parchment/docs/getting-started/#install-and-open-parchment) or explore the example below. On NixOS, you can [enable the Ovenling Cachix substituter](/parchment/docs/getting-started/#enable-cachix-on-nixos) before installing.

## Try the example notebook

On [Linux](/parchment/docs/getting-started/#linux), run `parchment --example` to open **Recipe notebook**. On [Windows](/parchment/docs/getting-started/#windows-11), use the full path in PowerShell. Parchment saves your changes in a separate workspace called **Example**, away from your own notes.

<figure>
  <picture>
    <source media="(max-width: 540px)" srcset="/images/products/parchment/recipe-narrow.webp" width="510" height="820">
    <img src="/images/products/parchment/recipe-notebook.webp" width="1550" height="820" alt="Recipe notebook showing the bookbinding checklist, €80 budget, €48 spent, and €32 left.">
  </picture>
  <figcaption>Recipe notebook in Graphite, Parchment’s default theme.</figcaption>
</figure>

1. In **Recipe notebook**, change **Budget** from 80 to 90. **Left** increases from €32 to €42.
2. Open **Suppliers** under **Winter projects**. Change **Invoice** for **The Bindery** from 48 to 50.
3. Return to **Projects**. The **Spent** column adds up linked invoices. The **Left** formula subtracts that total from the budget, leaving €40.
4. In **Recipe notebook**, check off **Print a test spread**. You’ll also find it under **Tasks & reminders → Completed**.

Open **Winter open house** in the sidebar to see the same notebook on a [mind map](/parchment/docs/mind-maps/#explore-winter-open-house). Follow **From the kitchen** to **Recipe notebook**. The arrow beside its name opens the page you just edited.

## Choose a guide

- [Write and search](/parchment/docs/writing/) to add footnotes, [clip part of a PDF](/parchment/docs/writing/#clip-part-of-a-pdf), or [keep search results on a page](/parchment/docs/writing/#keep-search-results-on-a-page).
- [Make a mind map](/parchment/docs/mind-maps/) to plan a gathering with recipes, guest lists, and a budget.
- [Capture notes and tasks](/parchment/docs/tasks-and-capture/) to keep a journal, [track progress](/parchment/docs/tasks-and-capture/#track-progress-on-a-page), and schedule reminders.
- [Create a database](/parchment/docs/databases/), [compare records](/parchment/docs/databases/#compare-records-side-by-side), and [calculate totals](/parchment/docs/formulas-and-automation/) from linked records.
- [Set up AI or local MCP](/parchment/docs/ai-and-mcp/) to let an assistant work with your notes.
- [Back up your workspace](/parchment/docs/files-and-backups/) to keep a snapshot, or [pair another device](/parchment/docs/sync-and-security/) to keep two copies in sync.
