---
title: "Preview and export"
description: "Inspect frames, choose output ranges, and export video, images, or audio."
order: 3
navigation:
  section: guides
  label: "Preview and export"
---

## Open a composition

Start **Layercake Preview** to choose a Lua file. To switch files, drop one onto Preview or press **Ctrl+O**. Click **Layercake Preview** in the top left and open **Project** to search the other Lua files in the same folder.

For a project with subfolders, put an empty `.layercake-project` file at the root. Preview searches from the nearest parent containing that marker or `CMakeLists.txt`. Put a `.layercake-library` file in a subfolder to exclude its helper modules. Use **Refresh compositions** after adding files.

## Inspect the timeline

Click the timeline to jump to a frame or drag to scrub through the scene. The counter starts at **Frame 1**. Export ranges and command-line frame numbers start at **0**.

| Key | Action |
| --- | --- |
| Space | Play or pause |
| Left or Right | Step one frame backward or forward |
| J or K | Jump one second backward or forward in the canvas |
| Home or End | Go to the first or last frame in the canvas |
| Alt+Left or Alt+Right | Jump to the previous or next audio suggestion |
| F or 1 | Fit the canvas or view it at actual size |
| F11 | Toggle full-screen canvas |
| F5 | Reload the composition after saving changes |

Select **Audio suggestions** to see beats and the start of sounds on the timeline. Right-click a suggestion to copy its time in seconds or its progress through the current scene, from 0 to 1. At a cut, progress starts at 0 for the incoming scene. Switch back to **Cues** to see your own markers.

**Preview resolution** starts at 50%. Each frame is half its full width and height. Pick 100% to check fine detail or 25% for smoother playback. **View** controls how the frame fits the window. Neither setting changes your Lua coordinates or export resolution.

## Inspect layers and inputs

In the **Layercake Preview** menu, open **Inspector**. Choose **Layers** and select a layer to check its properties and resources. **Stats** shows frame timings and **Log** shows session messages. Use **Layout** to dock the inspector on either side or float it. **Guides** adds center lines, thirds, or safe areas to the canvas.

**Inputs** opens automatically for compositions with [editable values](/layercake/docs/reusable-compositions/#give-a-composition-an-input). Change a value and wait a moment or press **Ctrl+Enter** to apply it immediately. Preview passes those values to the exporter.

## Review an export

1. Click **Export…** to pause playback and open **Export Review**. Choose a **Format** and **Output**. Relative paths start in the composition’s folder. For a PNG sequence, choose a new or empty folder.
2. Set **Range (frames)**, including both endpoints. For one PNG, choose **PNG image sequence** and enter the same frame twice. For a single named file, use `--frame` and `--output` below.
3. Check the pixel dimensions beside **Resolution**. The default is 100%. **Additional export settings** lets you adjust parallelism, encoding, transparency, and motion blur for supported formats. Audio formats hide the video controls.
4. Click **Export**. If the file already exists, check the full destination before choosing **Replace file**. Choose **Cancel** to pick a different path.

Preview reports the current phase and elapsed time. Use **Cancel export** to stop a running job before closing Preview. Once it finishes, open the video, audio, or output directory from the dialog.

## Choose a frame range

The renderer counts frames from zero and includes both ends of a `START:END` range. For example, `0:119` exports 120 frames. Use `all` for the entire composition. Match `--width`, `--height`, and `--fps` to your scene.

~~~sh
layercake-render --lua lagoon.motion.lua \
  --width 1280 --height 720 --fps 30 \
  --frame 45 --output lagoon.png

layercake-render --lua lagoon.motion.lua \
  --width 1280 --height 720 --fps 30 \
  --frames 0:119 --video-output lagoon.mp4

layercake-render --lua lagoon.motion.lua \
  --width 1280 --height 720 --fps 30 \
  --frames all --frames-dir frames
~~~

Use `--render-scale 50` to halve the output width and height without changing the positions or sizes in your Lua file. Run `layercake-render --help` for the full list of export options.

## Choose a format

| Output | When to choose it |
| --- | --- |
| H.264 video | Use MP4 for everyday playback. The CLI also accepts MOV and MKV. |
| H.265 (HEVC) video | Choose MP4 for a player that supports HEVC. The CLI also accepts MOV and MKV with `--codec h265`. |
| VP9 video | Use WebM for transparent video. The CLI also accepts MKV. |
| ProRes video | Choose MOV for editing. Layercake uses ProRes HQ for opaque video and ProRes 4444 for transparency. |
| Animated GIF | Use GIF for a silent loop. Each pixel is either transparent or opaque. Choose 25 or 50 fps for even frame timing. |
| PNG sequence | Save a numbered file for each frame to use in another editor. |
| Audio file | Export WAV, FLAC, MP3, M4A (AAC), or Opus (`.opus`). The CLI also accepts `.ogg` for Opus. |

Layercake encodes through its linked FFmpeg libraries. **Automatic hardware encoder** tries available hardware and can fall back to software. For CPU encoding, choose **Software encoding** or pass `--hardware-encoder none`. Software H.264 uses OpenH264 and H.265 uses Kvazaar. Both need even pixel dimensions after scaling.

To export an overlay, hide or remove any opaque background that fills the canvas. Select **Preserve transparent background** under **Additional export settings** or pass `--transparent` to the renderer. PNG, VP9, and ProRes 4444 preserve partial opacity. GIF supports only transparent or opaque pixels. H.264 and H.265 require an opaque output.

Video soundtracks use AAC with H.264 or H.265, Opus with VP9, and 24-bit PCM with ProRes. For GIF, Preview shows separate progress for building the palette and encoding the animation.

## Set the video bitrate

For H.264, H.265, or VP9, open **Additional export settings** in **Export Review**. Set **Video bitrate** in megabits per second, or enter zero to return to **Auto**. On the [command line](/layercake/docs/command-line/), add `--video-bitrate 3M` to request 3 Mbps. The final file size also depends on motion, audio, and the encoder.

## Save just the soundtrack

Combine `--frames` with `--audio-output`. Leave out `--video-output`, `--frames-dir`, and `--transparent`. The filename extension sets the format. Layercake mixes the selected audio without rendering video frames.

For a quick test, save a copy of the [chapter title example](/layercake/docs/reusable-compositions/#give-a-composition-an-input) as `edit.motion.lua`. Add `scene.sfx:click {0.4, 0.9}` inside `setup`. Then export the two clicks and [analyze the WAV file](/layercake/docs/command-line/#analyze-audio).

~~~sh
layercake-render --lua edit.motion.lua \
  --fps 30 --frames all --audio-output edit.wav
layercake-analyze-audio edit.wav --output edit.analysis.json --fps 30
~~~

If you see **No audio track to export**, check that your composition contains sound or supply a file with `--audio` to replace the mix.
