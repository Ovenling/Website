---
title: "Render your first composition"
description: "Write a short Lava Lagoon scene, open it in Preview, and export a still or clip."
order: 1
navigation:
  section: guides
  label: "First composition"
---

## Write a scene

Save this example as `lagoon.motion.lua`. The built-in Lava Lagoon shader needs Vulkan or desktop OpenGL. For a scene you can render with `--backend software`, start with the [animated title](/layercake/docs/animation-and-media/) instead.

~~~lua
return Layercake.composition {
  width = 1280,
  height = 720,
  fps = 30,
  duration_in_frames = 120,

  setup = function(scene)
    scene:shader {
      width = 1280,
      height = 720,
      source = Layercake.bg.lava_lagoon {},
    }
  end,
}
~~~

The shader fills a 1280 × 720 canvas. At 30 frames per second, the 120 frames give you four seconds of animation.

## Inspect frame 73

Run this command in the folder where you saved the scene.

~~~sh
layercake-preview lagoon.motion.lua \
  --fps 30 --duration 120 --frame 73
~~~

On Windows, use PowerShell to run the installed program directly.

~~~powershell
$bin = Join-Path $env:LOCALAPPDATA 'Programs\Layercake'
& "$bin\layercake-preview.exe" '.\lagoon.motion.lua' --fps 30 --duration 120 --frame 73
~~~

The command line counts from zero. Frame 73 is about 2.43 seconds into the animation, where Preview shows **Frame 074 / 120**. The timecode **00:02.13** means two seconds plus 13 frames at 30 fps. Drag along the timeline to see the shader change. Press **Space** to play or pause.

![Layercake Preview at frame 73 of the Lava Lagoon composition from this example](/images/products/layercake/lagoon-preview-docs.webp)

Save any edits to your Lua file and click **Reload** or press **F5**. To try a different length, change `duration_in_frames`. Keep `--fps` in sync with the composition’s frame rate.

## Export a still or a clip

In Preview, click **Export…**. In [Export Review](/layercake/docs/preview-and-export/#review-an-export), choose **H.264 video (.mp4)**, set **Range (frames)** to **0** through **119**, and choose where to save the clip. Click **Export**.

From the terminal, the first command saves frame 73 as a PNG. The second saves all 120 frames as a four-second MP4. In PowerShell, replace `layercake-render` with `& "$bin\layercake-render.exe"` and run each command on one line without the trailing backslashes.

~~~sh
layercake-render --lua lagoon.motion.lua \
  --width 1280 --height 720 --fps 30 \
  --frame 73 --output lagoon.png

layercake-render --lua lagoon.motion.lua \
  --width 1280 --height 720 --fps 30 \
  --frames all --video-output lagoon.mp4
~~~

To put a title over the shader, add `scene:text` after `scene:shader` in `setup`. The `x` and `y` values position it in pixels. See the [animated text example](/layercake/docs/animation-and-media/) for the next step.
