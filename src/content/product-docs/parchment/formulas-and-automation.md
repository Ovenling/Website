---
title: Formulas and automation
description: Add up the cost of a birthday gift and have Parchment add a note when the package arrives.
order: 6
---

## Calculate a line total

Start with [Nina’s tea set in the Orders database](/parchment/docs/databases/). How much did the teapot and mugs cost altogether?

Create a second database called **Items**. Give the mugs one row and the teapot another.

In **Properties → Add property**, add two **Number** fields called **Quantity** and **Unit price**. Add a **Formula** property called **Line total**, enter the calculation below, and choose **Apply**.

```text
[Quantity] * [Unit price]
```

Enter **4** and **12** in the **Mugs** row. The formula gives you **48**. For **Teapot**, enter a quantity of **1** and a unit price of **35**.

Click any formula cell to edit the calculation for the whole column. Type `[` to see properties or press **Ctrl+Space** for suggestions. The formula still works if you rename a property.

## Link items to an order

In **Orders**, choose **Properties → Add property → Relation**. Select the **Items** database and name the relation **Items**.

Click the **Items** cell for **Nina’s tea set**. Find **Mugs** and **Teapot** and use **+** to link each one. Use **×** to remove a link without deleting the item.

To see which order an item belongs to, open the relation’s **Two-way** menu and choose **New reverse property**. Editing either column updates both.

## Add up the linked items

A **Rollup** lets one row calculate a value from the rows you linked to it. In **Orders**, add a **Rollup** called **Total**. Set **Relation** to **Items**, **Calculation** to **Sum**, and **Related property** to **Line total**. Choose **Apply**.

The total for **Nina’s tea set** is now **83**. Change the number of mugs to **5** and the total rises to **95**. Rollups skip records in Trash.

## Write a follow-up automatically

When a gift arrives, Parchment can leave you a note to wrap it. In **Orders**, add a **Text** property called **Follow-up**. Open **⋯ → Automations → New automation** and name the rule **Wrap the gift**.

1. Under **When**, choose **Property changed** and select **Status**.
2. Under **Only if**, add **Status is Done**.
3. Under **Then**, choose **Add action → Set property**. Select **Follow-up** and enter `Wrap {{title}} (arrived {{date}})`.
4. Leave **Enabled** checked and choose **Save rule**.

If you already marked **Nina’s tea set** as **Done**, move it back to **In progress**. Now mark it **Done**. The note in **Follow-up** includes the order name and today’s date.

This rule runs for every order you mark **Done**. To turn it off after the example, pause it in **Rules**. You can see what it changed in **History**.

For a weekly review, use **On a schedule** with **Create from template**. Leave **Only if** empty to create one review. Adding conditions creates one per matching record.
