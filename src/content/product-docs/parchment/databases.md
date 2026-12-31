---
title: Databases and views
description: Keep track of packages you’re waiting for and see when they’re due on a calendar.
order: 5
---

You’ve ordered a teapot and a few mugs for Nina’s birthday. Enter the order once in Parchment to see its delivery date on a calendar and keep it on a list of packages you’re waiting for.

## Create a record

Each row in a database is a **record**. Click its title to open a page where you can keep notes, pictures, and files.

1. Choose **+ → New database** in the sidebar and name it **Orders**. On a phone, use **New → New database**.
2. In **Table**, click **+** at the end of the header row. Add a **Date** property called **Due**.
3. Choose **New** and name the record **Nina’s tea set**. Set **Status** to **To do**. Under **Due**, pick a day this week. Add a [reminder](/parchment/docs/tasks-and-capture/) if you like, then choose **Apply**.
4. Open **Nina’s tea set** and paste in the tracking link or add a picture of the teapot.

When the package is on its way, switch to **Board** and drag the card to **In progress**. Switch back to **Table** and you’ll see the new status there too. On a touch screen, choose **Arrange** before dragging and **Done** to resume scrolling.

<figure>
  <img src="/images/products/parchment/projects-board.webp" width="980" height="580" loading="lazy" decoding="async" alt="The Projects board showing Recipe notebook and Holiday photos under In progress.">
  <figcaption>The <a href="/parchment/docs/#try-the-example-notebook">example workspace</a> groups projects by status. Open a card to edit its page.</figcaption>
</figure>

## Save a delivery list

Choose **+** beside the view tabs and add a **List**. If the tabs don’t fit, open the current view’s menu and choose **Add view**. Click the active tab and change **View name** to **Deliveries**.

To see only packages that are late or due this week, set up two filters.

1. Open **Filter** and add **Status is not Done**.
2. Choose **Add group**. Inside it, select **Any rule · OR** and add **Due is before today** and **Due is this week**. Keep the outer group on **All rules · AND**.
3. In **Sort**, set the first rule to **Due** and **Ascending**. Open **Visible properties** and show **Due** and **Status**.

Once the package arrives, mark **Nina’s tea set** as **Done** on the board. It disappears from **Deliveries**, but you can still find it in **Table**. Use **Search records** to search the current view by title or property value.

## Choose another view

Add a **Calendar** and select **Due** to see when each package should arrive. If the shop gives you a new date, drag the order to that day. This also changes **Due** in the table.

Use **Gallery** to browse by cover image or **Form** to enter a new order. For plans that span several days, try **Timeline**. Drag either end of a bar to change the dates.

To see totals and trends, choose **Chart**, **Pivot table**, or **Heatmap**.

If you keep long notes on each order, you can [add an AI summary column](/parchment/docs/ai-and-mcp/#summarize-database-records) to read a short version in the table.

## Show a saved view on a page

On your weekly planning page, type `/`, choose **Database view**, and select **Deliveries** under **Orders**. The embedded list uses the saved filters. Editing a record here updates every view that includes it.

You can also [show the list on a mind map](/parchment/docs/mind-maps/#show-a-database-on-the-map). In the compact view, open a record to edit it or select the view title to change the layout. A form shows its fields on the map and keeps the responses out of the preview.

Right-click a view tab and choose **Delete view…** to remove the view. The confirmation shows which remaining view will replace it on pages and in templates. All records stay in the database.

## Compare records side by side

To compare two orders, add a second order to the table. On your planning page, type `/comparison` and choose **Record comparison**. Click **Choose records…**, select **Orders**, check at least two records and choose **Apply**.

Each order gets a column. Choose **Differences only** to hide properties with matching values. For a number such as [Total](/parchment/docs/formulas-and-automation/#add-up-the-linked-items), green marks the lowest value when there’s no tie.

Use **+** to change which orders appear or rearrange their columns. Click a cover or title to open the record. Edits appear in the comparison, and the record’s backlinks lead back to your planning page.
