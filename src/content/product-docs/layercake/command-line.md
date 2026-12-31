---
title: Command-line reference
description: "Open Preview, render a range of frames, and analyze a soundtrack from the terminal."
order: 16
navigation:
  section: reference
  label: "Command line"
---

Use Layercake Preview to play a Lua composition and `layercake-render` to export one frame, a range, or the whole timeline. For graphics that follow a soundtrack, run `layercake-analyze-audio` to find cues in an audio file.

## Render a composition

Choose a composition with `--lua` and pass its input values as JSON with `--props`. This command renders [the chapter title example](/layercake/docs/reusable-compositions/#give-a-composition-an-input) as an MP4 with a target bitrate of 3 Mbps.

~~~sh
layercake-render --lua chapter.motion.lua \
  --width 640 --height 360 --fps 30 \
  --props '{"count":3}' \
  --frames all --video-output chapter-3.mp4 --video-bitrate 3M
~~~

| Option | Meaning |
| --- | --- |
| `--lua PATH` | Lua composition to render. |
| `--props JSON` | Match each key to an input name in the composition. |
| `--width PIXELS`, `--height PIXELS` | Canvas width and height. The CLI defaults are 1920 × 1080. |
| `--fps RATE` | Export frame rate as an integer or a ratio such as `30000/1001`. Defaults to 60. |
| `--duration FRAMES` | Set the timeline length. If you omit this option, `--frames all` can use the composition’s duration. The fallback is 300 frames. |
| `--frame INDEX`, `-f INDEX` | Render one zero-based frame. Defaults to 0. |
| `--output PATH`, `-o PATH` | Output path for one image, such as `title.jpg`. Defaults to `frame.png`. |
| `--frames START:END` or `--frames all` | Render an inclusive frame range or the full timeline. |
| `--frames-dir PATH` | With `--frames`, save numbered PNGs here. Image sequences default to `frames`. Specify a folder to keep the images when exporting video, too. |
| `--video-output PATH` | Encode the range selected by `--frames`. The container must match the codec. |
| `--video-bitrate RATE` | Target rate for H.264, H.265, or VP9 with `--video-output`. Use 1,000 to 1,000,000,000 bits per second. `2500000`, `2500k`, and `2.5M` are equivalent. |
| `--audio-output PATH` | Export the mixed soundtrack as WAV, FLAC, MP3, M4A, Opus, or Ogg. Use with `--frames` as an audio-only export. |
| `--audio PATH` | Use an audio file in place of the composition mix. Audio is looped or padded, then trimmed to the export length. |
| `--codec NAME` | `h264` (default), `h265`, `vp9`, `prores`, or `gif`. See [export formats](/layercake/docs/preview-and-export/#choose-a-format) for container and alpha support. |
| `--encoder native` | The only encoding backend. You can omit this option. Layercake calls the FFmpeg libraries directly. |
| `--transparent` | Preserve alpha where supported by PNG, VP9, ProRes 4444, or GIF. |
| `--constant-frame-rate` | Encode every frame instead of using declared still ranges to extend frame durations. |

## Rendering and preflight controls

`--render-scale` changes the output resolution without moving any layers. For example, 50 renders a 1280 × 720 scene at 640 × 360.

Preview and the renderer default to Vulkan on Linux. On Windows they try Vulkan and can fall back to software. Selecting a backend explicitly disables that fallback. Use Vulkan or desktop OpenGL for shaders and 3D. A basic 2D scene such as the [chapter title](/layercake/docs/reusable-compositions/) can use `--backend software`. To encode on the CPU as well, add `--hardware-encoder none`.

Use `--frames` for resource checks and manifests. For example, `--frames 0:0 --frames-dir check --image cover.png --resource-manifest assets.json` checks the image, writes its path and hash to the manifest, and renders one PNG. A single still with `--frame` skips this check.

| Option | Meaning |
| --- | --- |
| `--render-scale PERCENT` | `25`, `50`, `100`, `200`, or `400`. Defaults to `100`. |
| `--backend NAME` | `vulkan`, `egl`, `opengl`, or `software`. Selects how Layercake renders the scene. |
| `--workers COUNT` | How many workers render the range selected by `--frames`. Use `auto` (default) or `1`–`64`. |
| `--readback-depth FRAMES` | Number of frames in the GPU readback buffer, from `0` to `64`. Use `0` to let Layercake choose. |
| `--hardware-encoder NAME` | Use `auto` (default), `none` for software encoding, or a supported encoder name. Direct `h264_vulkan` encoding requires Vulkan Video support, `--workers 1 --backend vulkan --codec h264`, `--frames`, and `--video-output`. Omit `--frames-dir`. |
| `--hardware-decoder NAME` | `none` (default) or `vulkan` for video sources. Vulkan decoding requires the Vulkan render backend. |
| `--motion-blur-samples COUNT` | Temporal samples per frame from `1` to `64`. Without this flag, layers marked `motion_blur = true` use eight samples. Set `1` to disable blur. |
| `--shutter-angle DEGREES` | Centered motion blur shutter from `0` to `360`. Defaults to `180`. |
| `--motion-blur-scope all` or `--motion-blur-scope selected` | Sample every layer or only those marked with `motion_blur = true`. Defaults to `all`. |
| `--profile` | Report performance for each frame of a Lua composition as JSON. |
| `--font PATH` | Check a font before rendering. |
| `--image PATH`, `--video-resource PATH`, `--shader PATH` | Check image, video, and shader files before rendering. Repeat each flag for additional files. |
| `--resource-manifest PATH` | Write the locked resource manifest with SHA-256 hashes during preflight. |
| `--check-ffmpeg` | Run `layercake-render --check-ffmpeg` on its own to check the loaded libraries, licenses, encoders, and filters. This checks registered features without testing the GPU. |
| `--help`, `-h`, `--help-all` | List command-line options. |

## Open Preview

Run `layercake-preview composition.motion.lua` to open the scene with its default inputs. Use the options below to start on a particular frame or try different inputs.

| Option | Meaning |
| --- | --- |
| `COMPOSITION` | Path to an existing `.lua` composition. |
| `--choose-composition` | Open the file chooser. Running `layercake-preview` without arguments also opens it. |
| `--width PIXELS`, `--height PIXELS` | Initial canvas dimensions, defaulting to 1920 × 1080. Preview uses the composition’s dimensions when supplied. |
| `--fps RATE` | Positive integer playback rate. Defaults to 60. Pass the scene’s frame rate for matching playback and export. |
| `--duration FRAMES` | Initial timeline length, defaulting to 300 frames. Preview updates it from the composition’s metadata. |
| `--frame INDEX` | Initial zero-based frame. Defaults to 0. |
| `--props JSON` | Initial input values as a JSON object. |
| `--backend NAME` | Same [rendering backends](#rendering-and-preflight-controls) as `layercake-render`. |
| `--renderer PATH` | Override the renderer used by Preview's Export panel. |
| `--screenshot PATH` | Save a PNG of the Preview window after a frame arrives, then exit. Use the renderer for a still without the editor controls. |
| `--help`, `-h`, `--help-all` | List command-line options. |
| `--version`, `-v`, `-V` | Report the program version. |

## Analyze audio

If your animation uses one audio sample per frame, match the analysis frame rate to the composition. For each frame, the JSON file gives the RMS and peak levels, plus levels for low, mid, and high frequencies. It also includes suggested cues for beats or the start of a sound, timing information, and a hash of the decoded mono audio.

~~~sh
layercake-analyze-audio soundtrack.wav \
  --output soundtrack.analysis.json --fps 30
~~~

| Option | Meaning |
| --- | --- |
| `INPUT` | One source audio file. |
| `--output PATH`, `-o PATH` | Path for the JSON results. Required. |
| `--fps RATE` | Positive number of analysis frames per second. Defaults to 60. |
| `--sample-rate HZ` | Positive integer mono sample rate. Defaults to 48000. |
| `--fft-size SAMPLES` | Power-of-two FFT window from 64 to 32768. Defaults to 2048. |
| `--cache-dir PATH` | Reuse a previous analysis for identical input bytes and settings. |
| `--help`, `-h`, `--help-all` | List command-line options. |
