---
title: "Interface detail demos"
description: "Watch a playlist change order, a clip snap into place, or a task move onto a calendar."
order: 20
navigation:
  section: demos
  label: "Interface details"
anchorRedirects:
  chat_thread: "/layercake/docs/demo-social/#chat_thread"
  command_palette: "/layercake/docs/demo-components/#command_palette"
  feedback-and-markers: "/layercake/docs/demo-interface-details/#status-and-feedback"
  folder_files: "/layercake/docs/demo-motion/#folder_files"
  media_player: "/layercake/docs/demo-story/#media_player"
---

The first eleven examples show how to animate gestures in apps, editors, and calendars. Set `at` and `duration` in seconds or use `progress` to hold a gesture at a particular point. For example, `scene.add:reorderable_list { progress = 0.5 }` pauses a track midway through a drag.

## Desktop and list interactions

<h3 id="app_dock"><code>app_dock</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/app-dock.webp" aria-label="Icons enlarge as the pointer crosses the dock, then the chosen app bounces as it opens.">
    <source src="/images/products/layercake/demos/app-dock.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/app-dock.webp" width="960" height="540" loading="lazy" decoding="async" alt="Icons enlarge as the pointer crosses the dock, then the chosen app bounces as it opens.">
  </video>
  <figcaption>Icons enlarge as the pointer crosses the dock, then the chosen app bounces as it opens. <a href="/layercake/docs/components-api/#app_dock">API reference</a></figcaption>
</figure>

<h3 id="token_input"><code>token_input</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/token-input.webp" aria-label="Typing a name brings up suggestions. The pointer adds a teammate and removes the first recipient.">
    <source src="/images/products/layercake/demos/token-input.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/token-input.webp" width="960" height="540" loading="lazy" decoding="async" alt="Typing a name brings up suggestions. The pointer adds a teammate and removes the first recipient.">
  </video>
  <figcaption>Typing a name brings up suggestions. The pointer adds a teammate and removes the first recipient. <a href="/layercake/docs/components-o-z/#token_input">API reference</a></figcaption>
</figure>

<h3 id="reorderable_list"><code>reorderable_list</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/reorderable-list.webp" aria-label="A track lifts out of the play queue and the other rows slide aside to make room for it.">
    <source src="/images/products/layercake/demos/reorderable-list.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/reorderable-list.webp" width="960" height="540" loading="lazy" decoding="async" alt="A track lifts out of the play queue and the other rows slide aside to make room for it.">
  </video>
  <figcaption>A track lifts out of the play queue and the other rows slide aside to make room for it. <a href="/layercake/docs/components-o-z/#reorderable_list">API reference</a></figcaption>
</figure>

<h3 id="swipe_actions"><code>swipe_actions</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/swipe-actions.webp" aria-label="A swipe reveals three actions. The pointer archives the message, then undoes the change.">
    <source src="/images/products/layercake/demos/swipe-actions.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/swipe-actions.webp" width="960" height="540" loading="lazy" decoding="async" alt="A swipe reveals three actions. The pointer archives the message, then undoes the change.">
  </video>
  <figcaption>A swipe reveals three actions. The pointer archives the message, then undoes the change. <a href="/layercake/docs/components-o-z/#swipe_actions">API reference</a></figcaption>
</figure>

## Creative tools

<h3 id="collaborative_cursors"><code>collaborative_cursors</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/collaborative-cursors.webp" aria-label="Two named pointers select parts of a postcard and leave comments.">
    <source src="/images/products/layercake/demos/collaborative-cursors.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/collaborative-cursors.webp" width="960" height="540" loading="lazy" decoding="async" alt="Two named pointers select parts of a postcard and leave comments.">
  </video>
  <figcaption>Two named pointers select parts of a postcard and leave comments. <a href="/layercake/docs/components-api/#collaborative_cursors">API reference</a></figcaption>
</figure>

<h3 id="radial_menu"><code>radial_menu</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/radial-menu.webp" aria-label="The pointer chooses a brush size from a circular menu and draws a stroke.">
    <source src="/images/products/layercake/demos/radial-menu.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/radial-menu.webp" width="960" height="540" loading="lazy" decoding="async" alt="The pointer chooses a brush size from a circular menu and draws a stroke.">
  </video>
  <figcaption>The pointer chooses a brush size from a circular menu and draws a stroke. <a href="/layercake/docs/components-o-z/#radial_menu">API reference</a></figcaption>
</figure>

<h3 id="variable_font_inspector"><code>variable_font_inspector</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/variable-font-inspector.webp" aria-label="Three sliders change the weight, width, and slant of a word.">
    <source src="/images/products/layercake/demos/variable-font-inspector.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/variable-font-inspector.webp" width="960" height="540" loading="lazy" decoding="async" alt="Three sliders change the weight, width, and slant of a word.">
  </video>
  <figcaption>Three sliders change the weight, width, and slant of a word. <a href="/layercake/docs/components-o-z/#variable_font_inspector">API reference</a></figcaption>
</figure>

<h3 id="video_timeline"><code>video_timeline</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/video-timeline.webp" aria-label="The playhead moves across three tracks before a clip snaps to the cut on another track.">
    <source src="/images/products/layercake/demos/video-timeline.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/video-timeline.webp" width="960" height="540" loading="lazy" decoding="async" alt="The playhead moves across three tracks before a clip snaps to the cut on another track.">
  </video>
  <figcaption>The playhead moves across three tracks before a clip snaps to the cut on another track. <a href="/layercake/docs/components-o-z/#video_timeline">API reference</a></figcaption>
</figure>

## Spreadsheets and calendars

<h3 id="spreadsheet_autofill"><code>spreadsheet_autofill</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/spreadsheet-autofill.webp" aria-label="Dragging the fill handle extends a series of numbers and draws a bar for each new value.">
    <source src="/images/products/layercake/demos/spreadsheet-autofill.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/spreadsheet-autofill.webp" width="960" height="540" loading="lazy" decoding="async" alt="Dragging the fill handle extends a series of numbers and draws a bar for each new value.">
  </video>
  <figcaption>Dragging the fill handle extends a series of numbers and draws a bar for each new value. <a href="/layercake/docs/components-o-z/#spreadsheet_autofill">API reference</a></figcaption>
</figure>

<h3 id="date_range_picker"><code>date_range_picker</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/date-range-picker.webp" aria-label="The pointer selects a start and end date, previews the range, and clicks Apply.">
    <source src="/images/products/layercake/demos/date-range-picker.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/date-range-picker.webp" width="960" height="540" loading="lazy" decoding="async" alt="The pointer selects a start and end date, previews the range, and clicks Apply.">
  </video>
  <figcaption>The pointer selects a start and end date, previews the range, and clicks Apply. <a href="/layercake/docs/components-api/#date_range_picker">API reference</a></figcaption>
</figure>

<h3 id="drag_to_schedule"><code>drag_to_schedule</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/drag-to-schedule.webp" aria-label="A task moves into the weekly calendar. Dragging its lower edge extends the time slot.">
    <source src="/images/products/layercake/demos/drag-to-schedule.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/drag-to-schedule.webp" width="960" height="540" loading="lazy" decoding="async" alt="A task moves into the weekly calendar. Dragging its lower edge extends the time slot.">
  </video>
  <figcaption>A task moves into the weekly calendar. Dragging its lower edge extends the time slot. <a href="/layercake/docs/components-api/#drag_to_schedule">API reference</a></figcaption>
</figure>

## Lists and product panels

<h3 id="activity_feed"><code>activity_feed</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/activity-feed.webp" aria-label="Lines connect each new event to the one before it.">
    <source src="/images/products/layercake/demos/activity-feed.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/activity-feed.webp" width="960" height="392" loading="lazy" decoding="async" alt="Lines connect each new event to the one before it.">
  </video>
  <figcaption>Lines connect each new event to the one before it. <a href="/layercake/docs/components-api/#activity_feed">API reference</a></figcaption>
</figure>

<h3 id="calendar"><code>calendar</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/calendar.webp" aria-label="Appointments line up by time across five weekdays.">
    <source src="/images/products/layercake/demos/calendar.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/calendar.webp" width="960" height="392" loading="lazy" decoding="async" alt="Appointments line up by time across five weekdays.">
  </video>
  <figcaption>Appointments line up by time across five weekdays. <a href="/layercake/docs/components-api/#calendar">API reference</a></figcaption>
</figure>

<h3 id="data_table"><code>data_table</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/data-table.webp" aria-label="The table highlights changing scores as projects switch places.">
    <source src="/images/products/layercake/demos/data-table.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/data-table.webp" width="960" height="392" loading="lazy" decoding="async" alt="The table highlights changing scores as projects switch places.">
  </video>
  <figcaption>The table highlights changing scores as projects switch places. <a href="/layercake/docs/components-api/#data_table">API reference</a></figcaption>
</figure>

<h3 id="file_tree"><code>file_tree</code></h3>

<figure>
  <img src="/images/products/layercake/demos/file-tree.webp" width="960" height="392" loading="lazy" decoding="async" alt="Nested folders show where each project file belongs.">
  <figcaption>Nested folders show where each project file belongs. <a href="/layercake/docs/components-api/#file_tree">API reference</a></figcaption>
</figure>

<h3 id="kanban_board"><code>kanban_board</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/kanban-board.webp" aria-label="Cards move between columns as the team completes each stage of work.">
    <source src="/images/products/layercake/demos/kanban-board.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/kanban-board.webp" width="960" height="392" loading="lazy" decoding="async" alt="Cards move between columns as the team completes each stage of work.">
  </video>
  <figcaption>Cards move between columns as the team completes each stage of work. <a href="/layercake/docs/components-g-n/#kanban_board">API reference</a></figcaption>
</figure>

<h3 id="notification_center"><code>notification_center</code></h3>

<figure>
  <img src="/images/products/layercake/demos/notification-center.webp" width="960" height="392" loading="lazy" decoding="async" alt="Notifications summarize recent results and suggest what to do next.">
  <figcaption>Notifications summarize recent results and suggest what to do next. <a href="/layercake/docs/components-g-n/#notification_center">API reference</a></figcaption>
</figure>

<h3 id="result_list"><code>result_list</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/result-list.webp" aria-label="A highlight follows the selected search result as the list scrolls.">
    <source src="/images/products/layercake/demos/result-list.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/result-list.webp" width="960" height="392" loading="lazy" decoding="async" alt="A highlight follows the selected search result as the list scrolls.">
  </video>
  <figcaption>A highlight follows the selected search result as the list scrolls. <a href="/layercake/docs/components-o-z/#result_list">API reference</a></figcaption>
</figure>

<h3 id="settings_list"><code>settings_list</code></h3>

<figure>
  <img src="/images/products/layercake/demos/settings-list.webp" width="960" height="392" loading="lazy" decoding="async" alt="Workspace preferences combine descriptions, values, and toggles.">
  <figcaption>Workspace preferences combine descriptions, values, and toggles. <a href="/layercake/docs/components-o-z/#settings_list">API reference</a></figcaption>
</figure>

<h3 id="settings_panel"><code>settings_panel</code></h3>

<figure>
  <img src="/images/products/layercake/demos/settings-panel.webp" width="960" height="392" loading="lazy" decoding="async" alt="The panel groups related workspace settings.">
  <figcaption>The panel groups related workspace settings. <a href="/layercake/docs/components-o-z/#settings_panel">API reference</a></figcaption>
</figure>

<h3 id="spreadsheet"><code>spreadsheet</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/spreadsheet.webp" aria-label="A budget spreadsheet shows the selected cells and the formula that uses them.">
    <source src="/images/products/layercake/demos/spreadsheet.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/spreadsheet.webp" width="960" height="392" loading="lazy" decoding="async" alt="A budget spreadsheet shows the selected cells and the formula that uses them.">
  </video>
  <figcaption>A budget spreadsheet shows the selected cells and the formula that uses them. <a href="/layercake/docs/components-o-z/#spreadsheet">API reference</a></figcaption>
</figure>

## Status and feedback

<h3 id="badge"><code>badge</code></h3>

<figure>
  <img src="/images/products/layercake/demos/badge.webp" width="960" height="392" loading="lazy" decoding="async" alt="Several badge styles show the same status.">
  <figcaption>Several badge styles show the same status. <a href="/layercake/docs/components-api/#badge">API reference</a></figcaption>
</figure>

<h3 id="banner"><code>banner</code></h3>

<figure>
  <img src="/images/products/layercake/demos/banner.webp" width="960" height="392" loading="lazy" decoding="async" alt="A banner announces the next review session.">
  <figcaption>A banner announces the next review session. <a href="/layercake/docs/components-api/#banner">API reference</a></figcaption>
</figure>

<h3 id="empty_state"><code>empty_state</code></h3>

<figure>
  <img src="/images/products/layercake/demos/empty-state.webp" width="960" height="392" loading="lazy" decoding="async" alt="An empty workspace invites the user to create a first collection.">
  <figcaption>An empty workspace invites the user to create a first collection. <a href="/layercake/docs/components-api/#empty_state">API reference</a></figcaption>
</figure>

<h3 id="progress_bar"><code>progress_bar</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/progress-bar.webp" aria-label="An export advances steadily toward completion.">
    <source src="/images/products/layercake/demos/progress-bar.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/progress-bar.webp" width="960" height="392" loading="lazy" decoding="async" alt="An export advances steadily toward completion.">
  </video>
  <figcaption>An export advances steadily toward completion. <a href="/layercake/docs/components-o-z/#progress_bar">API reference</a></figcaption>
</figure>

<h3 id="progress_ring"><code>progress_ring</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/progress-ring.webp" aria-label="A ring fills to match the progress value.">
    <source src="/images/products/layercake/demos/progress-ring.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/progress-ring.webp" width="960" height="392" loading="lazy" decoding="async" alt="A ring fills to match the progress value.">
  </video>
  <figcaption>A ring fills to match the progress value. <a href="/layercake/docs/components-o-z/#progress_ring">API reference</a></figcaption>
</figure>

<h3 id="skeleton"><code>skeleton</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/skeleton.webp" aria-label="A highlight sweeps across a blank card while its contents load.">
    <source src="/images/products/layercake/demos/skeleton.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/skeleton.webp" width="960" height="392" loading="lazy" decoding="async" alt="A highlight sweeps across a blank card while its contents load.">
  </video>
  <figcaption>A highlight sweeps across a blank card while its contents load. <a href="/layercake/docs/components-o-z/#skeleton">API reference</a></figcaption>
</figure>

<h3 id="skeleton_group"><code>skeleton_group</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/skeleton-group.webp" aria-label="A single shimmer moves across all the loading panels in a dashboard.">
    <source src="/images/products/layercake/demos/skeleton-group.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/skeleton-group.webp" width="960" height="392" loading="lazy" decoding="async" alt="A single shimmer moves across all the loading panels in a dashboard.">
  </video>
  <figcaption>A single shimmer moves across all the loading panels in a dashboard. <a href="/layercake/docs/components-o-z/#skeleton_group">API reference</a></figcaption>
</figure>

<h3 id="spinner"><code>spinner</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/spinner.webp" aria-label="An arc spins for as long as the scene plays.">
    <source src="/images/products/layercake/demos/spinner.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/spinner.webp" width="960" height="392" loading="lazy" decoding="async" alt="An arc spins for as long as the scene plays.">
  </video>
  <figcaption>An arc spins for as long as the scene plays. <a href="/layercake/docs/components-o-z/#spinner">API reference</a></figcaption>
</figure>

<h3 id="toast"><code>toast</code></h3>

<figure>
  <img src="/images/products/layercake/demos/toast.webp" width="960" height="392" loading="lazy" decoding="async" alt="A notification confirms the export and shows where the file went.">
  <figcaption>A notification confirms the export and shows where the file went. <a href="/layercake/docs/components-o-z/#toast">API reference</a></figcaption>
</figure>

<h3 id="tooltip"><code>tooltip</code></h3>

<figure>
  <img src="/images/products/layercake/demos/tooltip.webp" width="960" height="392" loading="lazy" decoding="async" alt="A tooltip explains the export button.">
  <figcaption>A tooltip explains the export button. <a href="/layercake/docs/components-o-z/#tooltip">API reference</a></figcaption>
</figure>

## Input and annotation overlays

<h3 id="callout"><code>callout</code></h3>

<figure>
  <img src="/images/products/layercake/demos/callout.webp" width="960" height="392" loading="lazy" decoding="async" alt="A line connects a label to the detail it describes.">
  <figcaption>A line connects a label to the detail it describes. <a href="/layercake/docs/components-api/#callout">API reference</a></figcaption>
</figure>

<h3 id="click_indicator"><code>click_indicator</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/click-indicator.webp" aria-label="A ring expands from the point of each click.">
    <source src="/images/products/layercake/demos/click-indicator.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/click-indicator.webp" width="960" height="392" loading="lazy" decoding="async" alt="A ring expands from the point of each click.">
  </video>
  <figcaption>A ring expands from the point of each click. <a href="/layercake/docs/components-api/#click_indicator">API reference</a></figcaption>
</figure>

<h3 id="cursor"><code>cursor</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/cursor.webp" aria-label="A pointer follows a path to its target.">
    <source src="/images/products/layercake/demos/cursor.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/cursor.webp" width="960" height="392" loading="lazy" decoding="async" alt="A pointer follows a path to its target.">
  </video>
  <figcaption>A pointer follows a path to its target. <a href="/layercake/docs/components-api/#cursor">API reference</a></figcaption>
</figure>

<h3 id="gesture_demonstrator"><code>gesture_demonstrator</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/gesture-demonstrator.webp" aria-label="Contact points show how fingers move and lift during swipes, pinches, rotations, and two-finger drags.">
    <source src="/images/products/layercake/demos/gesture-demonstrator.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/gesture-demonstrator.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Contact points show how fingers move and lift during swipes, pinches, rotations, and two-finger drags.">
  </video>
  <figcaption>Contact points show how fingers move and lift during swipes, pinches, rotations, and two-finger drags. <a href="/layercake/docs/components-g-n/#gesture_demonstrator">API reference</a></figcaption>
</figure>

<h3 id="highlight"><code>highlight</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/highlight.webp" aria-label="A pulsing outline draws attention to one result.">
    <source src="/images/products/layercake/demos/highlight.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/highlight.webp" width="1280" height="720" loading="lazy" decoding="async" alt="A pulsing outline draws attention to one result.">
  </video>
  <figcaption>A pulsing outline draws attention to one result. <a href="/layercake/docs/components-g-n/#highlight">API reference</a></figcaption>
</figure>

<h3 id="keyboard_visualizer"><code>keyboard_visualizer</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/keyboard-visualizer.webp" aria-label="A compact keyboard lights up each scheduled key press.">
    <source src="/images/products/layercake/demos/keyboard-visualizer.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/keyboard-visualizer.webp" width="1280" height="720" loading="lazy" decoding="async" alt="A compact keyboard lights up each scheduled key press.">
  </video>
  <figcaption>A compact keyboard lights up each scheduled key press. <a href="/layercake/docs/components-g-n/#keyboard_visualizer">API reference</a></figcaption>
</figure>

<h3 id="keycap"><code>keycap</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/keycap.webp" aria-label="The key moves down when pressed and springs back on release.">
    <source src="/images/products/layercake/demos/keycap.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/keycap.webp" width="960" height="392" loading="lazy" decoding="async" alt="The key moves down when pressed and springs back on release.">
  </video>
  <figcaption>The key moves down when pressed and springs back on release. <a href="/layercake/docs/components-g-n/#keycap">API reference</a></figcaption>
</figure>

<h3 id="magnifier"><code>magnifier</code></h3>

<figure>
  <img src="/images/products/layercake/demos/magnifier.webp" width="960" height="392" loading="lazy" decoding="async" alt="A circular lens enlarges the area beneath its center.">
  <figcaption>A circular lens enlarges the area beneath its center. <a href="/layercake/docs/components-g-n/#magnifier">API reference</a></figcaption>
</figure>

<h3 id="measurement_overlay"><code>measurement_overlay</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/measurement-overlay.webp" aria-label="A measurement updates as the distance between two guide lines changes.">
    <source src="/images/products/layercake/demos/measurement-overlay.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/measurement-overlay.webp" width="1280" height="720" loading="lazy" decoding="async" alt="A measurement updates as the distance between two guide lines changes.">
  </video>
  <figcaption>A measurement updates as the distance between two guide lines changes. <a href="/layercake/docs/components-g-n/#measurement_overlay">API reference</a></figcaption>
</figure>

<h3 id="selection_box"><code>selection_box</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/selection-box.webp" aria-label="The background grows with the selection box.">
    <source src="/images/products/layercake/demos/selection-box.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/selection-box.webp" width="1280" height="720" loading="lazy" decoding="async" alt="The background grows with the selection box.">
  </video>
  <figcaption>The background grows with the selection box. <a href="/layercake/docs/components-o-z/#selection_box">API reference</a></figcaption>
</figure>

<h3 id="shortcut"><code>shortcut</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/shortcut.webp" aria-label="A group of keycaps shows which keys make up a shortcut.">
    <source src="/images/products/layercake/demos/shortcut.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/shortcut.webp" width="960" height="392" loading="lazy" decoding="async" alt="A group of keycaps shows which keys make up a shortcut.">
  </video>
  <figcaption>A group of keycaps shows which keys make up a shortcut. <a href="/layercake/docs/components-o-z/#shortcut">API reference</a></figcaption>
</figure>

<h3 id="spotlight"><code>spotlight</code></h3>

<figure>
  <img src="/images/products/layercake/demos/spotlight.webp" width="960" height="392" loading="lazy" decoding="async" alt="A spotlight dims everything outside the action.">
  <figcaption>A spotlight dims everything outside the action. <a href="/layercake/docs/components-o-z/#spotlight">API reference</a></figcaption>
</figure>

<h3 id="text_selection"><code>text_selection</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/text-selection.webp" aria-label="A highlight spreads across the selected text.">
    <source src="/images/products/layercake/demos/text-selection.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/text-selection.webp" width="960" height="392" loading="lazy" decoding="async" alt="A highlight spreads across the selected text.">
  </video>
  <figcaption>A highlight spreads across the selected text. <a href="/layercake/docs/components-o-z/#text_selection">API reference</a></figcaption>
</figure>

<h3 id="touch_indicator"><code>touch_indicator</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/touch-indicator.webp" aria-label="Two contact points move apart and together to demonstrate pinch zoom.">
    <source src="/images/products/layercake/demos/touch-indicator.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/touch-indicator.webp" width="960" height="392" loading="lazy" decoding="async" alt="Two contact points move apart and together to demonstrate pinch zoom.">
  </video>
  <figcaption>Two contact points move apart and together to demonstrate pinch zoom. <a href="/layercake/docs/components-o-z/#touch_indicator">API reference</a></figcaption>
</figure>

## Icons and codes

<h3 id="barcode"><code>barcode</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/barcode.webp" aria-label="The EAN-13 barcode includes all thirteen digits and a clear margin on each side. Layercake validates the final digit.">
    <source src="/images/products/layercake/demos/barcode.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/barcode.webp" width="1280" height="720" loading="lazy" decoding="async" alt="The EAN-13 barcode includes all thirteen digits and a clear margin on each side. Layercake validates the final digit.">
  </video>
  <figcaption>The EAN-13 barcode includes all thirteen digits and a clear margin on each side. Layercake validates the final digit. <a href="/layercake/docs/components-api/#barcode">API reference</a></figcaption>
</figure>

<h3 id="icon"><code>icon</code></h3>

<figure>
  <img src="/images/products/layercake/demos/icon.webp" width="960" height="392" loading="lazy" decoding="async" alt="Each Lucide icon uses its lowercase name with hyphens between words.">
  <figcaption>Each Lucide icon uses its lowercase name with hyphens between words. <a href="/layercake/docs/components-g-n/#icon">API reference</a></figcaption>
</figure>

<h3 id="qr_code"><code>qr_code</code></h3>

<figure>
  <img src="/images/products/layercake/demos/qr-code.webp" width="960" height="392" loading="lazy" decoding="async" alt="Rounded QR cells leave a clear margin around the logo.">
  <figcaption>Rounded QR cells leave a clear margin around the logo. <a href="/layercake/docs/components-o-z/#qr_code">API reference</a></figcaption>
</figure>

## Product labels and reviews

<h3 id="price_tag"><code>price_tag</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/price-tag.webp" aria-label="A price tag with clipped corners swings from a punched hole.">
    <source src="/images/products/layercake/demos/price-tag.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/price-tag.webp" width="704" height="424" loading="lazy" decoding="async" alt="A price tag with clipped corners swings from a punched hole.">
  </video>
  <figcaption>A price tag with clipped corners swings from a punched hole. <a href="/layercake/docs/components-o-z/#price_tag">API reference</a></figcaption>
</figure>

<h3 id="rating"><code>rating</code></h3>

<figure>
  <img src="/images/products/layercake/demos/rating.webp" width="960" height="392" loading="lazy" decoding="async" alt="A row of five stars shows the rating.">
  <figcaption>A row of five stars shows the rating. <a href="/layercake/docs/components-o-z/#rating">API reference</a></figcaption>
</figure>

<h3 id="review_summary"><code>review_summary</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/review-summary.webp" aria-label="Five bars show how many reviews each rating received, alongside the weighted average.">
    <source src="/images/products/layercake/demos/review-summary.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/review-summary.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Five bars show how many reviews each rating received, alongside the weighted average.">
  </video>
  <figcaption>Five bars show how many reviews each rating received, alongside the weighted average. <a href="/layercake/docs/components-o-z/#review_summary">API reference</a></figcaption>
</figure>

## Instrument readouts

<h3 id="analog_clock"><code>analog_clock</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/analog-clock.webp" aria-label="The hour, minute, and second hands follow the time you set.">
    <source src="/images/products/layercake/demos/analog-clock.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/analog-clock.webp" width="704" height="424" loading="lazy" decoding="async" alt="The hour, minute, and second hands follow the time you set.">
  </video>
  <figcaption>The hour, minute, and second hands follow the time you set. <a href="/layercake/docs/components-api/#analog_clock">API reference</a></figcaption>
</figure>

<h3 id="battery_indicator"><code>battery_indicator</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/battery-indicator.webp" aria-label="Battery segments fill partway to show the exact charge level.">
    <source src="/images/products/layercake/demos/battery-indicator.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/battery-indicator.webp" width="704" height="424" loading="lazy" decoding="async" alt="Battery segments fill partway to show the exact charge level.">
  </video>
  <figcaption>Battery segments fill partway to show the exact charge level. <a href="/layercake/docs/components-api/#battery_indicator">API reference</a></figcaption>
</figure>

<h3 id="compass"><code>compass</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/compass.webp" aria-label="A two-tone needle points to a heading measured clockwise from north.">
    <source src="/images/products/layercake/demos/compass.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/compass.webp" width="704" height="424" loading="lazy" decoding="async" alt="A two-tone needle points to a heading measured clockwise from north.">
  </video>
  <figcaption>A two-tone needle points to a heading measured clockwise from north. <a href="/layercake/docs/components-api/#compass">API reference</a></figcaption>
</figure>

<h3 id="hourglass"><code>hourglass</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/hourglass.webp" aria-label="The hourglass drains over time, then shows four preset sand levels.">
    <source src="/images/products/layercake/demos/hourglass.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/hourglass.webp" width="1280" height="720" loading="lazy" decoding="async" alt="The hourglass drains over time, then shows four preset sand levels.">
  </video>
  <figcaption>The hourglass drains over time, then shows four preset sand levels. <a href="/layercake/docs/components-g-n/#hourglass">API reference</a></figcaption>
</figure>

<h3 id="radar_scope"><code>radar_scope</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/radar-scope.webp" aria-label="A radar sweep picks up targets and leaves fading echoes.">
    <source src="/images/products/layercake/demos/radar-scope.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/radar-scope.webp" width="1280" height="720" loading="lazy" decoding="async" alt="A radar sweep picks up targets and leaves fading echoes.">
  </video>
  <figcaption>A radar sweep picks up targets and leaves fading echoes. <a href="/layercake/docs/components-o-z/#radar_scope">API reference</a></figcaption>
</figure>

<h3 id="segmented_display"><code>segmented_display</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/segmented-display.webp" aria-label="A seven-segment display shows negative numbers and decimal points.">
    <source src="/images/products/layercake/demos/segmented-display.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/segmented-display.webp" width="704" height="424" loading="lazy" decoding="async" alt="A seven-segment display shows negative numbers and decimal points.">
  </video>
  <figcaption>A seven-segment display shows negative numbers and decimal points. <a href="/layercake/docs/components-o-z/#segmented_display">API reference</a></figcaption>
</figure>

<h3 id="speed_gauge"><code>speed_gauge</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/speed-gauge.webp" aria-label="The dial uses the sweep angle, units, and precision you choose.">
    <source src="/images/products/layercake/demos/speed-gauge.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/speed-gauge.webp" width="1280" height="720" loading="lazy" decoding="async" alt="The dial uses the sweep angle, units, and precision you choose.">
  </video>
  <figcaption>The dial uses the sweep angle, units, and precision you choose. <a href="/layercake/docs/components-o-z/#speed_gauge">API reference</a></figcaption>
</figure>

<h3 id="thermometer"><code>thermometer</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/thermometer.webp" aria-label="The liquid rises and falls along a temperature scale.">
    <source src="/images/products/layercake/demos/thermometer.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/thermometer.webp" width="704" height="424" loading="lazy" decoding="async" alt="The liquid rises and falls along a temperature scale.">
  </video>
  <figcaption>The liquid rises and falls along a temperature scale. <a href="/layercake/docs/components-o-z/#thermometer">API reference</a></figcaption>
</figure>

<h3 id="time_display"><code>time_display</code></h3>

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/time-display.webp" aria-label="A message appears when the countdown ends.">
    <source src="/images/products/layercake/demos/time-display.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/time-display.webp" width="960" height="392" loading="lazy" decoding="async" alt="A message appears when the countdown ends.">
  </video>
  <figcaption>A message appears when the countdown ends. <a href="/layercake/docs/components-o-z/#time_display">API reference</a></figcaption>
</figure>
