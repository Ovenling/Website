---
title: "Updating older Layercake scenes"
description: "Update export commands, shaders, media, and older Lua calls for the Rust renderer."
order: 17
navigation:
  section: reference
  label: "Updating older scenes"
anchorRedirects:
  manifest-and-primitive-schema: "/layercake/docs/native-plugins/#replace-native-plugins"
  export-the-library-entry-point: "/layercake/docs/native-plugins/#replace-native-plugins"
  render-and-preserve-state: "/layercake/docs/native-plugins/#replace-native-plugins"
---

## Update export commands

Layercake now uses a Rust engine and an egui editor. Keep Preview and its four companion programs together when upgrading. On Windows, close Preview and finish any exports before running setup. If setup can’t remove a previous runtime, uninstall the old version through **Settings → Apps → Installed apps** and rerun setup.

- Remove `--encoder ffmpeg` from old commands. The [renderer](/layercake/docs/command-line/) calls the shared FFmpeg libraries directly. Run `layercake-render --check-ffmpeg` to inspect the libraries it loaded.
- Replace explicit `libx264` or `libx265` requests with `--hardware-encoder none` and `--codec h264` or `--codec h265`. The software encoders are OpenH264 and Kvazaar. For predictable file sizes, [set a bitrate](/layercake/docs/preview-and-export/#set-the-video-bitrate) and check a short sample.
- Keep the original GLSL for [custom shaders](/layercake/docs/filters-and-shaders/#write-shader-code). Layercake can reuse older shader packages that contain desktop GLSL. For a binary-only package, supply the original source.
- Check [formulas](/layercake/docs/components-api/#formula_block) and [Lottie animations](/layercake/docs/media-and-particles/#place-assets-on-the-timeline) in Preview. RaTeX’s supported commands and font spacing can differ from older builds. Velato supports a subset of Lottie features.

## Replace native plugins

Layercake 0.1.0 no longer loads native plugin manifests. Remove `--plugin` and `--layercake-plugin` from Preview and render commands. If a scene depends on a plugin, replace its custom layers before you render it.

For a shape such as a compass dial, draw the rim with an ellipse, add lines for the ticks, and put them in a [reusable Lua component](/layercake/docs/reusable-compositions/#make-a-reusable-layout). Use a child reference to turn the needle without rotating the dial.

## Update Lua calls

Layercake supplies the global `Layercake` in compositions and local modules. Delete `local Layercake = require("layercake")`. Keep `require` calls for your own modules.

- To declare a **cue**, replace `stage:cue("title", 0.5)` with `local title = stage:cue {name = "title", at = Layercake.seconds(0.5)}`. The call returns a [cue](/layercake/docs/animation-and-layout/#choose-a-time-source). A bare `at = 0.5` means halfway through the sequence.
- For **particles**, use `scene:particle_emitter(options, attributes)` for a group of particles. Keep `scene:particles` for a [field with a width and height](/layercake/docs/media-and-particles/#draw-a-field-of-particles).
- To animate a **text entrance**, call `scene:text_entrance` in place of `Layercake.components.text_entrance`. Build the [style](/layercake/docs/text-and-geometry/#text-paths-and-captions) with a constructor such as `Layercake.text_entrance.quiet_rise {}`.
- For **symbols**, use Lucide names such as `x`, `file-text`, `settings`, and `triangle-alert` in place of `close`, `document`, `gear`, and `warning`.

## Keep a row selected while sorting

Give each [data table](/layercake/docs/components-api/#data_table) column a key and each row a unique ID. Use `selected_id` in place of `selected`. The highlight follows the same row when scores change.

```lua
scene.add:data_table {
  columns = {
    {key = "name", title = "Name"},
    {key = "score", title = "Score"},
  },
  rows = {
    {id = "ada", name = "Ada", score = 8},
    {id = "bo", name = "Bo", score = 12},
  },
  sort = {column = "score", descending = true},
  selected_id = "ada",
}
```

If you already have each row’s values in a list, wrap it in a record such as `{id = "ada", cells = {"Ada", 8}}`.

## Update component options

| Component | Change |
| --- | --- |
| [Keyboard visualizer](/layercake/docs/components-g-n/#keyboard_visualizer) | Put key names directly in a press, as in `{at = 0.5, "Control", "plus"}`. Use `NumpadPlus` for the separate keypad key. |
| [Formula block](/layercake/docs/components-api/#formula_block) and [math derivation](/layercake/docs/components-g-n/#math_derivation) | Move `highlight_color` to `highlight_style.background_color`. In a highlight map, use `{x = {}}` to give term `x` the shared style. Omit a term to leave it unhighlighted. |
| [Skeleton group](/layercake/docs/components-o-z/#skeleton_group) | Add a placeholder with `group:add_skeleton(options)`. |
| [Tree diagram](/layercake/docs/components-o-z/#tree_diagram) | Set `level_gap` in the animation options to delay each level. The old `stagger` field has no effect. |
