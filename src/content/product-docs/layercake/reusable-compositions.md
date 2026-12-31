---
title: "Reuse layouts and expose inputs"
description: "Change text from Preview, share styles, and reuse the same layout in several scenes."
order: 4
navigation:
  section: guides
  label: "Reusable layouts"
---

## Give a composition an input

With an input, you can change the chapter number in Preview or from the terminal without editing the Lua file. Give it a type, a default, and any limits in `inputs`. Read the result in `setup(scene, props)`.

~~~lua
return Layercake.composition {
  width = 640,
  height = 360,
  fps = 30,
  duration_in_frames = 60,

  inputs = {
    count = Layercake.inputs.integer {
      default = 2,
      min = 1,
      max = 10,
    },
  },

  setup = function(scene, props)
    scene:rectangle {
      width = 640,
      height = 360,
      fill = "#181c2e",
    }
    scene:text {
      text = ("Chapter %d"):format(props.count),
      x = 48,
      y = 150,
      font_size = 48,
      color = "#ffffff",
    }
  end,
}
~~~

Save this as `chapter.motion.lua`. In Preview, change **Count** in the **Inputs** panel. The title updates automatically. To add another input, declare it in Lua, save the file, and click **Reload**. To render Chapter 3 from the terminal, pass the new value as JSON.

~~~sh
layercake-render --lua chapter.motion.lua \
  --width 640 --height 360 --fps 30 \
  --props '{"count":3}' --frame 0 --output chapter-3.png
~~~

![The text Chapter 3 on a dark blue canvas, rendered with count set to 3](/images/products/layercake/demos/typed-input.webp)

If an input changes the length of the scene, calculate `duration_in_frames` in `calculate_metadata` and return it with the other settings. Preview updates the timeline. The renderer uses that length for `--frames all` unless you pass `--duration`.

## Try variations in Preview

Open **Layercake Preview → Inspector → Inputs**. Edits apply after a short pause, or press **Ctrl+Enter** to see them immediately.

- Click a color swatch to choose a color and opacity. Hex values use `#RRGGBB` or `#AARRGGBB`, with alpha first.
- For file inputs, click **Browse…**. Check a thumbnail, play a video, or inspect an audio waveform before exporting.
- Use **Edit fields…** for an object or **Edit items** for an array. Choose **Apply** to keep those edits or **Cancel** to discard them.
- Choose **Filter inputs → Overrides only** in the application menu to find changed values. Reset an individual input with **Reset to default**, or choose **Reset all** to return to the Lua defaults.

## Reuse styling

Use `Layercake.style` to share a font, color, or size across layers. In this example, both labels use the same font size and color. If two tables set the same field, the later one wins.

~~~lua
local label = {
  font_size = 32,
  color = "#ffffff",
}

scene:text(Layercake.style(label, {
  text = "Opening",
  x = 48,
  y = 48,
}))

scene:text(Layercake.style(label, {
  text = "Closing",
  x = 48,
  y = 108,
}))
~~~

## Make a reusable layout

This component builds a new group of layers each time you add it. It uses defaults for any values you leave out. Give a child a `ref` so you can change it later by name.

~~~lua
local Card = Layercake.component {
  defaults = {
    title = "Untitled",
    width = 480,
  },

  build = function(props)
    return Layercake.add:group {
      width = props.width,
      height = 180,
      children = {
        Layercake.add:rectangle {
          width = props.width,
          height = 180,
          radius = 16,
          fill = "#202e40",
        },
        Layercake.add:text {
          ref = "title",
          text = props.title,
          x = 24,
          y = 24,
          font_size = 32,
          color = "#ffffff",
        },
      },
    }
  end,
}
~~~

Inside `setup`, pass `Card` first to `scene.add:component`. The remaining fields set the card’s title and position.

~~~lua
local card = scene.add:component {
  Card,
  title = "Welcome",
  x = 80,
  y = 120,
}

card.children.title:set { text = "Welcome back" }
~~~

The last line changes the title on this card to “Welcome back”. Call `scene.add:component` again to make a second card with its own settings. To share the layout between files, put `Card` in a Lua module and return it. Load the module with `require` in each scene, where you can choose the text, position, and animation.
