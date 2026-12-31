---
title: AI and local MCP
description: Choose an AI provider, see what it receives, undo edits, and connect a local MCP client.
order: 7
---

## Choose a provider

AI and the local Model Context Protocol (MCP) server are both off by default. You can turn them on separately in **Settings → AI**. This choice applies to the current workspace on this device. Workspaces that use AI share the same provider and account settings.

Turn on **AI for this workspace** and choose a provider.

- **ChatGPT** opens your browser when you select **Continue with ChatGPT**. Allow Parchment to use your ChatGPT plan, then return to the app. Choose a model or leave **Automatic** selected.
- **OpenAI-compatible** appears as **Custom server** on narrow screens. Enter a base URL such as `http://localhost:11434/v1`, the model ID, and an API key if required. Use HTTPS for remote servers. The server needs Chat Completions support and the model needs function calling for workspace tools.

## Ask about your notes

Choose **AI chat → New chat** or click the sparkles button to chat beside a page. Type `@` to mention a note, `/tasks` to insert open tasks, or `/search tickets` to add search results. Press **Enter** to accept a suggestion and **Enter** again to send.

If your model accepts images, paste a photo into the message or drag it onto the chat field. You can attach up to four images per message. Click a thumbnail to enlarge it or choose **×** to remove it before sending.

Choose **Summarize page** in the page menu to read a summary in chat. To save an answer on the page, insert **AI instructions** from the slash menu, type your instructions, and leave the field to run them.

Use **Ctrl+K → Ask AI** to ask a question about several pages. Ordinary search stays on your device.

## Find an earlier chat

Open **AI chat** and search by title. Use the **⋯** menu beside a conversation to pin it, rename it, or delete it.

If you’ve forgotten the title, ask about something you discussed, like “Which pear variety did we pick for the garden?” The **Earlier chats** links below the reply take you to the conversations the assistant read.

Parchment saves a copy of your chats and the pictures you send in this device’s workspace. [Backups](/parchment/docs/files-and-backups/#back-up-and-restore) include them. LAN sync leaves them out.

## Summarize database records

In a database, choose **Properties → Add property → AI summary**. Choose **Generate** on one record to try it. Click the result to read it in full. If you edit that record later, choose **Regenerate** to update the summary.

**Generate all** in the column menu sends records to your provider one at a time. It includes **records hidden by filters** and skips locked records and those in Trash. **Stop generating** keeps the summaries already written. Saved summaries sync with the rest of the database.

## Check what goes to the provider

When you send a message from the side panel, Parchment includes the title and ID of the page or database you’re viewing. For a record, it also identifies the database it belongs to. Select **×** beside **Including** to leave out this reference or **Include page** to add it back. Full-page chats start without it. Workspace tools can still read your notes.

The provider receives your message, attached images, recent conversation, tool results, and the optional **System prompt** page. Parchment asks before sharing excerpts from earlier chats with a different provider.

## Review permissions and edits

Once enabled, chat and MCP can read and edit your workspace without asking each time. To undo an edit, choose **AI changes → Revert** before you lock or close the workspace. Parchment keeps up to 60 changes and won’t undo one if that would overwrite a newer edit.

For example, ask chat to “Copy Weekend trip into Travel and name it Spring trip.” A copy includes visible subpages and any databases and records the page owns. Links within the copy point to the new pages. If you ask to move a page, existing links still lead to it. Individual records stay in their database.

For each web request or Linux Bash command, choose **Allow once** or **Deny**. Read commands carefully before approving them. They run with your account’s permissions, and Parchment can’t undo their effects.

## Connect a local MCP client

On Linux or Windows, enable **Local MCP server**. Choose **Copy configuration** and paste it into your client’s MCP settings. Keep the workspace open and unlocked.

Any local program running under your account can use the workspace tools. MCP doesn’t give those programs access to chat history, web requests, or shell commands.
