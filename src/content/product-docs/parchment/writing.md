---
title: Writing and search
description: Write and rearrange blocks, build galleries, clip passages from PDFs, and keep search results on a page.
order: 2
---

## Write and rearrange blocks

Each paragraph, heading, or checklist item is a block. **Enter** splits a paragraph. **Shift+Enter** adds a line inside it. In an empty block, type `/` and part of a name, then press **Enter** to insert the selected block.

Try `/toggle` for a section you can fold away or `/toc` for a table of contents that updates with your headings. In a `/code` block, press **Enter** for a new line of code or **Ctrl+Enter** to keep writing below the block.

Drag a block by its handle to move it. Drop it on a tab or a page in the sidebar to send it to the end of that page. Press **Ctrl+Z** to undo the move.

To select several blocks, drag from the margin or across a block boundary. Press **Ctrl+A** once to select the text in the active field and again to select the whole page body. The page title stays separate.

## Highlight a tip or warning

Type `/callout` and click its icon to choose **Note**, **Tip**, or **Warning**. You can also pick your own icon and background color. Give the callout a title and press **Enter** to write inside it. A checklist or other blocks you nest there share its background.

To resume writing outside the callout, use **Continue below** in the icon menu or press **Ctrl+Enter** in the title.

## Use Markdown shortcuts

In **Settings → Appearance → Block editing**, choose **Visual editing with Markdown on double-click** to edit a text block’s inline Markdown in place. Single-click to edit visually as usual. Press **Ctrl+Enter** or click outside to keep the changes. **Escape** restores the original text.

For colored text and highlights, use a span such as `<span style="color: red; background-color: blue">Hi</span>`. You can use either property alone. Markdown export keeps these colors in spans. Other readers may hide the styles.

Type a prefix at the start of a paragraph and press **Space**. Pasting the same characters keeps them as text.

| Type | Insert |
| --- | --- |
| `#`, `##`, `###` | Heading |
| `-` or `1.` | Bulleted or numbered list |
| `[]` or `[x]` | Open or completed task |
| `>` or `>>` | Quote or toggle |
| `[!tip]` | Tip callout |

Type `**bold**` or `*italic*`, or select text to change its color or highlight.

## Add footnotes

Suppose a recipe says “one teacup of flour” and you want to add the weight without interrupting the directions.

1. Type `/footnotes` in an empty block and choose **Footnotes** to add the list.
2. Place the cursor after “one teacup” or select those words. Choose **Add footnote** in the list or the formatting toolbar. The number goes at the cursor or just after the selection.
3. Write the weight in the list. Hover over the number in the recipe to read the note. Click the number in the list to jump back.

You can add references above or below the list. If you choose **Add footnote** immediately after inserting the list, the first number goes at the end of the preceding text. Drag the list by its handle to move it. The notes stay in the order their references appear in the text.

## Connect and organize pages

Type `@` or `[[` followed by a page name. Press **Enter** to insert the link. Use **Ctrl+Shift+K → Blocks** to link to a specific passage. The reference follows the block when you move it. Expand **backlinks** below a page title to see where other notes mention it.

Drag one page onto the middle of another in the sidebar to nest it. Drop it on **Workspace** or below the tree to bring it back to the top level. You can also choose **Move page…** and search by name or parent path. Star a page to keep a shortcut in **Favorites**.

To reuse a packing list on future trips, choose **Save as template…** in the page menu. Open **Templates → Saved** in the sidebar and select the template to make an independent copy.

## Add an icon or cover

Choose **Icon** in the page menu or click an existing icon beside a page title. Search **Emoji** for a train to mark a trip, pick a **Lucide** icon, or use a picture from your device. The built-in emoji work offline on all three platforms. Right-click a Lucide icon to pick a color. **Default color** restores the theme color and **Default icon** resets the icon itself.

Choose **Cover → Choose image…** to put a photo above the title. You can use a PNG, JPEG, or WebP file up to 32 MiB. Click the cover to replace it.

## Embed a page or mind map

To keep a packing list in view while you write an itinerary, type `/embed page` in an empty block and choose the page with the list. You can also choose a [mind map](/parchment/docs/mind-maps/).

Choose **Show full page** to expand the preview or **Collapse page** to shrink it again. Click the title above the preview to edit the original. Changes appear wherever you’ve embedded it. Removing the preview leaves the original page in place. If that page has embeds of its own, Parchment shows them as compact links.

## Embed selected blocks

Use `/embed blocks` to show just the train times from a longer travel note. Choose the source page, check the lines you want, and choose **Apply**.

<figure>
  <a href="/images/products/parchment/embed-blocks.webp" data-astro-prefetch="false">
    <img src="/images/products/parchment/embed-blocks.webp" width="920" height="570" loading="lazy" decoding="async" alt="Embed blocks with Choose the cover cloth, Print a test spread, and Punch the binding holes checked in Recipe notebook.">
  </a>
  <figcaption>The same picker works in notes and on <a href="/parchment/docs/mind-maps/#bring-in-a-page-or-a-few-blocks">mind maps</a>. Here, only the three bookbinding tasks will appear on the map.</figcaption>
</figure>

- Type in **Find blocks** to narrow the list. You can search for the return trip without losing the outbound times you’ve already checked.
- With the search field active, use **↑** and **↓** to move through the results, **Enter** to check or uncheck a block, and **Ctrl+Enter** to apply.
- To change the selection, click the block count beside the page title. Choose **Whole page** to include everything. On a whole-page preview, **Blocks…** lets you pick an excerpt again. On small screens, look for the **Choose blocks to embed** icon.

The excerpt follows the order of the blocks on the source page. If you move a selected block to another page or delete it, the preview marks it as unavailable. New blocks stay out of the excerpt until you select them.

## Add images and files

Use `/image` for PNG, JPEG, or WebP images and `/file` for attachments up to 64 MiB each. On desktop, you can also paste a screenshot or drag files to the blue line on the page. Use **Add a caption…** to make them easier to find.

When you open a file in another app, you’re editing a temporary copy. Choose **Replace…** to bring your changes back into Parchment.

To compare two photos, type `/image comparison`, choose both images, and drag the divider. Zooming or panning moves both images together.

## Make a gallery

Type `/gallery` and click the empty gallery to choose files or drop them onto it. You can mix photos, animated images (GIF, APNG, WebP) and videos (MP4, MOV, WebM, MKV). Parchment keeps the originals in your notebook.

Choose **Grid**, **Carousel**, or **Masonry**. Use **Edit** to add captions and drag thumbnails into order, then choose **Done**. Click an item to fill the window. Use **←** and **→** to browse and **Escape** to return to the page.

On Linux, videos that FFmpeg can play have muted previews. Choose **Open in video player** for sound or when a preview isn’t available. Windows and Android use the system player for videos.

## Clip part of a PDF

Type `/pdf viewer` to read a local PDF on the page. Parchment saves your highlights and notes alongside the original document. On Android, searching inside PDFs requires Android 15 or later.

To keep a train timetable beside your itinerary, choose **⋯ → Create excerpt…** in the viewer. Or type `/pdf excerpt` on another page and choose **Link a PDF…** for a document in the notebook or **Choose file…** for a new one.

1. Go to the page with the timetable, drag a rectangle around it and choose **Apply**.
2. Click the clipping to enlarge it. Use **Adjust crop** to include another row, or **Open in PDF** to return to the page.

Linked clippings follow highlights in the original. Moving the source page to Trash hides the clipping until you restore the page. The original page’s backlinks show where you used it.

## Use tools on a page

Type `/` in an empty block and choose a tool.

- In **Calculator**, enter one calculation per line. To scale a recipe from four servings to six, enter `flour = 200` on the first line and `flour * 6 / 4` on the next. You’ll need 300 grams.
- **Timer** offers a stopwatch, countdown, and Pomodoro mode. A running timer keeps time even if you close the notebook.
- **Drawing canvas** lets you sketch freehand or add arrows and labels over a photo.

## Find a passage or task

Press **Ctrl+F** to search this page or **Ctrl+K** for the whole workspace. Try `in:"Weekend trip" type:task is:open` to find unfinished tasks on that page and its subpages. **Enter** opens a match. **Ctrl+Enter** opens it in a new tab. Choose **Save** to name a query and run it again under **Saved**.

Use `type:link` to find links and embedded pages. In the [example notebook](/parchment/docs/#try-the-example-notebook), try `in:"Winter open house" type:link` to find the pages on the map, including **Recipe notebook**.

Use `type:pdf` for PDF documents and clippings, `type:table` for tables and record comparisons, or `type:image` to include galleries in an image search.

![Searching for “binding” finds a heading and a checklist item in Recipe notebook, with a preview of the surrounding text.](/images/products/parchment/search.webp)

## Keep search results on a page

On your weekly plan, type `/query` and open the filter menu. Choose **Open tasks** for a quick list or **Workspace search** to enter a **Ctrl+K** expression like `in:"Weekend trip" type:pdf` for the trip’s travel documents.

You can also choose a named search under **Saved searches**. Editing that search updates the block too. Open a result to jump to its source or check off a task right in the list.
