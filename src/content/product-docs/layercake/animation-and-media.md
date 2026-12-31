---
title: "Animate layers and add media"
description: "Fade in a title, time a video clip, and adjust its sound."
order: 2
navigation:
  section: guides
  label: "Animation and media"
---

## Animate a layer

Create the layers in `setup` and keep a reference to each one you want to animate. The function you return from `setup` updates those layers for each frame. Here, the title rises and fades in over 30 frames.

~~~lua
return Layercake.composition {
  width = 960,
  height = 540,
  fps = 30,
  duration_in_frames = 90,

  setup = function(scene)
    scene:rectangle {
      width = 960,
      height = 540,
      fill = "#181c2e",
    }
    local title = scene:text {
      text = "Field Notes",
      x = 80,
      y = 240,
      font_size = 52,
      color = "#fff1da",
    }

    return function(ctx)
      local progress = Layercake.animation.ease(
        ctx.frame,
        0,
        30,
        "in_out_cubic"
      )
      title:set {
        y = 240 - 32 * progress,
        opacity = progress,
      }
    end
  end,
}
~~~

`ctx.frame` counts frames from zero. `ctx.time` gives the elapsed time in seconds. Pick one unit for your animation and use it throughout. You can also read the frame rate (`ctx.fps`), canvas size (`ctx.width` and `ctx.height`), and composition inputs (`ctx.props`).

Layercake can jump straight to any frame, even if you export only that frame. That’s why this example calculates position and opacity from the frame number. For several animations, give each one its own start and end times and update the layers with `:set { ... }`.

<figure>
  <video controls playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/animated-title.webp" aria-label="Field Notes title moving upward and fading in">
    <source src="/images/products/layercake/demos/animated-title.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/animated-title.webp" width="960" height="540" alt="The Field Notes title partway through its upward motion on a dark blue background">
  </video>
  <figcaption>The title rises 32 pixels and fades in over the first second, then stays in place.</figcaption>
</figure>

## Work with media layers

Add media in `setup` in the order you want to layer it. Use `scene:image { src = "photo.png" }` for a still, `scene:animated_image` for an animated image, and `scene:video` for footage. Set the width and height to leave room for other layers.

~~~lua
scene:video {
  src = "footage.mp4",
  from = 60,
  duration = 300,
  loop = true,
}
~~~

At 30 fps, the video starts two seconds in (frame 60) and plays for ten seconds (300 frames). With `loop` on, the clip repeats to fill that time. To use just part of a clip, set `trim_before` to the first frame to include and `trim_after` to the first frame to leave out. Count both at the composition’s frame rate. Playback ends when the composition ends.

Layercake includes the video’s audio by default. Set `muted = true` to silence it, or use `volume` to balance it with other tracks. For a separate soundtrack, add an `audio` field to the composition.

## Use built-in elements

For a simple title, combine text with shapes or images. For a window, chart, or other built-in component, use `scene.add`. Call `scene.add:names()` to see what’s available. Categories such as `scene.add.charts` have their own `:names()` method.

Use `Layercake.bg` for animated backgrounds. Add text or graphics on top of the shader in the same scene. For ShaderToy code, use `scene:shadertoy` with inline `code` or a local `code_file`.

Compare [examples of still images, video, masks, and shaders](/layercake/docs/demo-primitives/).
