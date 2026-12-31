---
title: "Media, sound, and particle API"
description: "Use animated assets, trim footage, mix sound, and render particle fields."
order: 9
navigation:
  section: reference
  label: "Media and particles"
anchorRedirects:
  api-LegacyParticleOptions: "/layercake/docs/media-and-particles/#api-ParticleEmitterOptions"
---

## Place assets on the timeline

Set `src` to the image, video, animation, or audio file you want to use. Local paths start in the composition’s folder. Declare remote files as assets. The tables below tell you whether each trim setting counts frames in the source or on the timeline. Use the edit builder to arrange shots in seconds.

Use `scene:image` for stills, including AVIF and JPEG XL. Layercake respects the photo’s display orientation and reads AVIF alpha when present. All packages include the JPEG XL decoder. For GIF, animated WebP, APNG, or animated JPEG XL, use `scene:animated_image`. Playback follows the frame delays in the file.

Use `scene:lottie` for Lottie JSON. Keep external images beside the animation at their original relative paths. The Velato renderer samples at the file’s frame rate and doesn’t run After Effects expressions or plugins. Extract the JSON and assets from a `.lottie` archive before loading it.

For either animation type, `from`, `duration`, `trim_before`, and `trim_after` count composition frames. The trim end is exclusive. To scrub manually, declare `source_time = 0` in setup and update it in **seconds** in the frame callback. Reload after replacing an asset if its size, duration, or frame rate changed.

Call `scene.sfx:click {0.4, 0.9}` in `setup` to play a mouse click 0.4 and 0.9 seconds into the scene. Add `volume` or `pan` to the same table to adjust loudness or stereo position. For sounds with several recordings, choose one with `variant`.

## Draw a field of particles

Set `width` and `height` to define the area where particles appear. Choose a style from `Layercake.particles` or write your own function to set each particle’s pose. Particles can start at a point or along a line, box, circle, or path.

```lua
scene.add:particles {
  x = 48,
  y = 40,
  width = 540,
  height = 300,
  style = Layercake.particles.confetti {},
}
```

For particles that can fly beyond a fixed rectangle, call `scene:particle_emitter(options, attributes)`. The [emitter options](#api-ParticleEmitterOptions) control how particles move. The optional second table positions the group. To sample particle positions yourself, use `Layercake.particles.particle_emitter(options)`.

## Sound and audio tracks

<details id="api-SceneSfx"><summary><code>SceneSfx</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>whoosh</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>Bundled airy transition sweep (B), 0.154 seconds.</td></tr>
<tr><th scope="row"><code>click</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A single recorded Raspberry mouse click. 0.189 seconds.</td></tr>
<tr><th scope="row"><code>key_press</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-KeyPressCue">KeyPressCue</a>): self</code></td><td>Clicky 0.156s (A, default), linear 0.180s (B), light 0.174s (C).</td></tr>
<tr><th scope="row"><code>pop</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>Rounded confirmation pop, 0.12 seconds.</td></tr>
<tr><th scope="row"><code>impact</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>Low transition thump, 0.3 seconds.</td></tr>
<tr><th scope="row"><code>notification</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A soft message notification. 0.382 seconds.</td></tr>
<tr><th scope="row"><code>success</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SuccessCue">SuccessCue</a>): self</code></td><td>Confirmation 0.561s, blip 2.443s, piano 0.380s.</td></tr>
<tr><th scope="row"><code>error</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-ErrorCue">ErrorCue</a>): self</code></td><td>Tone 0.848s (A, default), buzz 0.302s (B).</td></tr>
<tr><th scope="row"><code>warning</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-WarningCue">WarningCue</a>): self</code></td><td>Chime 0.522s (B, default), beep 0.361s (C).</td></tr>
<tr><th scope="row"><code>toggle</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A small switch flicking. 0.108 seconds.</td></tr>
<tr><th scope="row"><code>snap</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A finger snap recorded up close. 0.097 seconds.</td></tr>
<tr><th scope="row"><code>tick</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A wooden button click (C). 0.085 seconds.</td></tr>
<tr><th scope="row"><code>typewriter</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A typewriter key striking and releasing. 0.275 seconds.</td></tr>
<tr><th scope="row"><code>shutter</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A recorded camera shutter and its mechanical release. 0.355 seconds.</td></tr>
<tr><th scope="row"><code>page_turn</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A sheet of paper turning. 0.589 seconds.</td></tr>
<tr><th scope="row"><code>stamp</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>One plastic stamp pressed down and released. 0.761 seconds.</td></tr>
<tr><th scope="row"><code>lock</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A lock clicking shut. 0.398 seconds.</td></tr>
<tr><th scope="row"><code>unlock</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-UnlockCue">UnlockCue</a>): self</code></td><td>Tumbler 0.587s (A, default), padlock 0.280s (B).</td></tr>
<tr><th scope="row"><code>coin</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A single small coin landing on a surface. 0.352 seconds.</td></tr>
<tr><th scope="row"><code>sparkle</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A delicate shimmer of recorded chimes. 1.900 seconds.</td></tr>
<tr><th scope="row"><code>suspense</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SuspenseCue">SuspenseCue</a>): self</code></td><td>Cymbal 2.903s (default), cinematic 4.713s, harp 2.617s.</td></tr>
<tr><th scope="row"><code>rewind</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A quick vinyl backspin. 1.302 seconds.</td></tr>
<tr><th scope="row"><code>modem</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A recorded 56k dial-up connection on an iBook G4. 17.297 seconds.</td></tr>
<tr><th scope="row"><code>tape_stop</code></th><td><code>fun(self: <a href="#api-SceneSfx">SceneSfx</a>, cue: <a href="#api-SfxCue">SfxCue</a>): self</code></td><td>A short tonal cue slowing down to a stop. 2.000 seconds.</td></tr>
</tbody></table>
</details>

<details id="api-SfxCue"><summary><code>SfxCue</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>[integer]</code></th><td><code>number</code></td><td>List the times in seconds from the start of the scene, with no gaps in the array.</td></tr>
<tr><th scope="row"><code>volume?</code></th><td><code>number</code></td><td>Volume multiplier, default 1. Range 0 to 16.</td></tr>
<tr><th scope="row"><code>pan?</code></th><td><code>number</code></td><td>Stereo pan -1 (left) to 1 (right), default 0.</td></tr>
</tbody></table>
</details>

<details id="api-AudioTrack"><summary><code>AudioTrack</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td><td>Audio file path.</td></tr>
<tr><th scope="row"><code>from?</code></th><td><code>number</code></td><td>Timeline start in frames.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Timeline length in frames.</td></tr>
<tr><th scope="row"><code>trim_before?</code></th><td><code>number</code></td><td>Source frames discarded.</td></tr>
<tr><th scope="row"><code>trim_after?</code></th><td><code>number</code></td><td>Exclusive source end in frames.</td></tr>
<tr><th scope="row"><code>playback_rate?</code></th><td><code>number</code></td><td>Playback speed. Must be positive. The pitch stays the same.</td></tr>
<tr><th scope="row"><code>loop?</code></th><td><code>boolean</code></td><td></td></tr>
<tr><th scope="row"><code>volume?</code></th><td><code>number|fun(ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>): number</code></td><td></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code>number</code></td><td>Timeline frames.</td></tr>
<tr><th scope="row"><code>fade_out?</code></th><td><code>number</code></td><td>Timeline frames. Requires duration.</td></tr>
<tr><th scope="row"><code>muted?</code></th><td><code>boolean</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-KeyPressCue"><summary><code>KeyPressCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-KeyPressVariant">KeyPressVariant</a></code></td><td>Clicky (A, default), linear (B), light (C).</td></tr>
</tbody></table>
</details>

<details id="api-ErrorCue"><summary><code>ErrorCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-ErrorVariant">ErrorVariant</a></code></td><td>Tone (A, default), buzz (B).</td></tr>
</tbody></table>
</details>

<details id="api-WarningCue"><summary><code>WarningCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-WarningVariant">WarningVariant</a></code></td><td>Chime (B, default, first half), beep (C, first third).</td></tr>
</tbody></table>
</details>

<details id="api-UnlockCue"><summary><code>UnlockCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-UnlockVariant">UnlockVariant</a></code></td><td>Tumbler (A, default), padlock (B).</td></tr>
</tbody></table>
</details>

<details id="api-SuccessCue"><summary><code>SuccessCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-SuccessVariant">SuccessVariant</a></code></td><td>Confirmation (B, default), blip (C), piano (E).</td></tr>
</tbody></table>
</details>

<details id="api-SuspenseCue"><summary><code>SuspenseCue</code></summary>
<p>Extends <code><a href="#api-SfxCue">SfxCue</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>variant?</code></th><td><code><a href="#api-SuspenseVariant">SuspenseVariant</a></code></td><td>Cymbal (round 6 E, default), cinematic (round 3 C), harp (round 7 A).</td></tr>
</tbody></table>
</details>

<details id="api-KeyPressVariant"><summary><code>KeyPressVariant</code></summary>
<p><code>&#x27;clicky&#x27;|&#x27;linear&#x27;|&#x27;light&#x27;</code></p>
</details>

<details id="api-ErrorVariant"><summary><code>ErrorVariant</code></summary>
<p><code>&#x27;tone&#x27;|&#x27;buzz&#x27;</code></p>
</details>

<details id="api-WarningVariant"><summary><code>WarningVariant</code></summary>
<p><code>&#x27;chime&#x27;|&#x27;beep&#x27;</code></p>
</details>

<details id="api-UnlockVariant"><summary><code>UnlockVariant</code></summary>
<p><code>&#x27;tumbler&#x27;|&#x27;padlock&#x27;</code></p>
</details>

<details id="api-SuccessVariant"><summary><code>SuccessVariant</code></summary>
<p><code>&#x27;confirmation&#x27;|&#x27;blip&#x27;|&#x27;piano&#x27;</code></p>
</details>

<details id="api-SuspenseVariant"><summary><code>SuspenseVariant</code></summary>
<p><code>&#x27;cymbal&#x27;|&#x27;cinematic&#x27;|&#x27;harp&#x27;</code></p>
</details>

## Image and video sources

<details id="api-Media"><summary><code>Media</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animation_info</code></th><td><code>fun(source: string, kind?: &#x27;lottie&#x27;|&#x27;image&#x27;): <a href="#api-AnimationInfo">AnimationInfo</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AnimationInfo"><summary><code>AnimationInfo</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fps</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-AssetDeclaration"><summary><code>AssetDeclaration</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;font&#x27;|&#x27;image&#x27;|&#x27;video&#x27;|&#x27;file&#x27;|&#x27;audio&#x27;</code></td></tr>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Assets"><summary><code>Assets</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>path</code></th><td><code>fun(source: string): string</code></td><td>Resolves a source declared in composition assets.</td></tr>
</tbody></table>
</details>

<details id="api-AnimatedAssetOptions"><summary><code>AnimatedAssetOptions</code></summary>
<p>Extends <code><a href="#api-ImageOptions">ImageOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-PlaybackOptions">PlaybackOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-ImageOptions"><summary><code>ImageOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>image_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>image_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>source_time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-VideoOptions"><summary><code>VideoOptions</code></summary>
<p>Extends <code><a href="#api-ImageOptions">ImageOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-VideoPlaybackOptions">VideoPlaybackOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-MediaOptions"><summary><code>MediaOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-ClipOptions">ClipOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;image&#x27;|&#x27;video&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>fit?</code></th><td><code>&#x27;cover&#x27;|&#x27;contain&#x27;|&#x27;width&#x27;|&#x27;height&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>playback?</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-VideoPlaybackOptions">VideoPlaybackOptions</a></code></td><td>Video timing only.</td></tr>
</tbody></table>
</details>

## Particles and emitters

<details id="api-EmitterPointOptions"><summary><code>EmitterPointOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmitterLineOptions"><summary><code>EmitterLineOptions</code></summary>
<p>Extends <code><a href="#api-EmitterPointOptions">EmitterPointOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x2?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y2?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmitterBoxOptions"><summary><code>EmitterBoxOptions</code></summary>
<p>Extends <code><a href="#api-EmitterPointOptions">EmitterPointOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmitterCircleOptions"><summary><code>EmitterCircleOptions</code></summary>
<p>Extends <code><a href="#api-EmitterPointOptions">EmitterPointOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>edge?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-EmitterPathOptions"><summary><code>EmitterPathOptions</code></summary>
<p>Extends <code><a href="#api-EmitterPointOptions">EmitterPointOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>path</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmitterSource"><summary><code>EmitterSource</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_type</code></th><td><code>&#x27;particle-emitter&#x27;</code></td></tr>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;point&#x27;|&#x27;line&#x27;|&#x27;box&#x27;|&#x27;circle&#x27;|&#x27;path&#x27;</code></td></tr>
<tr><th scope="row"><code>params</code></th><td><code><a href="#api-EmitterPointOptions">EmitterPointOptions</a>|<a href="#api-EmitterLineOptions">EmitterLineOptions</a>|<a href="#api-EmitterBoxOptions">EmitterBoxOptions</a>|<a href="#api-EmitterCircleOptions">EmitterCircleOptions</a>|<a href="#api-EmitterPathOptions">EmitterPathOptions</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Emitter"><summary><code>Emitter</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>point</code></th><td><code>fun(options?: <a href="#api-EmitterPointOptions">EmitterPointOptions</a>): <a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
<tr><th scope="row"><code>line</code></th><td><code>fun(options?: <a href="#api-EmitterLineOptions">EmitterLineOptions</a>): <a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
<tr><th scope="row"><code>box</code></th><td><code>fun(options?: <a href="#api-EmitterBoxOptions">EmitterBoxOptions</a>): <a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
<tr><th scope="row"><code>circle</code></th><td><code>fun(options?: <a href="#api-EmitterCircleOptions">EmitterCircleOptions</a>): <a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>fun(options: <a href="#api-EmitterPathOptions">EmitterPathOptions</a>): <a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleEmitterOptions"><summary><code>ParticleEmitterOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seed?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rate?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>lifetime?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>capacity?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spread_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spread_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gravity_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gravity_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code>number|number[]</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number|number[]</code></td></tr>
<tr><th scope="row"><code>spin?</code></th><td><code>number|number[]</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number|number[]</code></td></tr>
<tr><th scope="row"><code>end_scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number|number[]</code></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fade_out?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleSample"><summary><code>ParticleSample</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>active</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>rotation</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fill</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleEmitter"><summary><code>ParticleEmitter</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>capacity</code></th><td><code>fun(self: <a href="#api-ParticleEmitter">ParticleEmitter</a>): integer</code></td></tr>
<tr><th scope="row"><code>size</code></th><td><code>fun(self: <a href="#api-ParticleEmitter">ParticleEmitter</a>): number</code></td></tr>
<tr><th scope="row"><code>sample</code></th><td><code>fun(self: <a href="#api-ParticleEmitter">ParticleEmitter</a>, time: number): <a href="#api-ParticleSample">ParticleSample</a>[]</code></td></tr>
<tr><th scope="row"><code>update</code></th><td><code>fun(self: <a href="#api-ParticleEmitter">ParticleEmitter</a>, time: number, pool: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;[]): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleStyleOptions"><summary><code>ParticleStyleOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>count?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>number|string</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>lifetime?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleSpeedOptions"><summary><code>ParticleSpeedOptions</code></summary>
<p>Extends <code><a href="#api-ParticleStyleOptions">ParticleStyleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleSpreadOptions"><summary><code>ParticleSpreadOptions</code></summary>
<p>Extends <code><a href="#api-ParticleSpeedOptions">ParticleSpeedOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleGravityOptions"><summary><code>ParticleGravityOptions</code></summary>
<p>Extends <code><a href="#api-ParticleSpreadOptions">ParticleSpreadOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>gravity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleTrailsOptions"><summary><code>ParticleTrailsOptions</code></summary>
<p>Extends <code><a href="#api-ParticleStyleOptions">ParticleStyleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>path?</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleSmokeOptions"><summary><code>ParticleSmokeOptions</code></summary>
<p>Extends <code><a href="#api-ParticleSpreadOptions">ParticleSpreadOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleImage"><summary><code>ParticleImage</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>probability?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CustomParticleSample"><summary><code>CustomParticleSample</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>index</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>cycle</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>count</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>age</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>lifetime</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>birth</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>elapsed</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>origin_x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>origin_y</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>velocity_x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>velocity_y</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>size</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rotation</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale_x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale_y</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fill</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>image_index?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>image?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>random</code></th><td><code>fun(key: string|number, minimum?: number, maximum?: number): number</code></td></tr>
</tbody></table>
</details>

<details id="api-CustomParticlePose"><summary><code>CustomParticlePose</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>image_index?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CustomParticleOptions"><summary><code>CustomParticleOptions</code></summary>
<p>Extends <code><a href="#api-ParticleStyleOptions">ParticleStyleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>emitter?</code></th><td><code><a href="#api-EmitterSource">EmitterSource</a></code></td></tr>
<tr><th scope="row"><code>emission?</code></th><td><code>&#x27;continuous&#x27;|&#x27;burst&#x27;</code></td></tr>
<tr><th scope="row"><code>rate?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>images?</code></th><td><code>(string|<a href="#api-ParticleImage">ParticleImage</a>)[]</code></td></tr>
<tr><th scope="row"><code>create?</code></th><td><code>fun(slot: <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, index: integer)</code></td></tr>
<tr><th scope="row"><code>sample?</code></th><td><code>fun(particle: <a href="#api-CustomParticleSample">CustomParticleSample</a>): <a href="#api-CustomParticlePose">CustomParticlePose</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gravity_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gravity_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td></tr>
<tr><th scope="row"><code>spin?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td></tr>
<tr><th scope="row"><code>end_scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>fade_out?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Particles"><summary><code>Particles</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;confetti&#x27;|&#x27;sparks&#x27;|&#x27;dust&#x27;|&#x27;snow&#x27;|&#x27;trails&#x27;|&#x27;burst&#x27;|&#x27;smoke&#x27;|&#x27;custom&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>particle_emitter</code></th><td><code>fun(options: <a href="#api-ParticleEmitterOptions">ParticleEmitterOptions</a>): <a href="#api-ParticleEmitter">ParticleEmitter</a></code></td></tr>
<tr><th scope="row"><code>confetti</code></th><td><code>fun(options?: <a href="#api-ParticleGravityOptions">ParticleGravityOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>sparks</code></th><td><code>fun(options?: <a href="#api-ParticleGravityOptions">ParticleGravityOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>dust</code></th><td><code>fun(options?: <a href="#api-ParticleSpeedOptions">ParticleSpeedOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>snow</code></th><td><code>fun(options?: <a href="#api-ParticleSpreadOptions">ParticleSpreadOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>trails</code></th><td><code>fun(options?: <a href="#api-ParticleTrailsOptions">ParticleTrailsOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>burst</code></th><td><code>fun(options?: <a href="#api-ParticleSpeedOptions">ParticleSpeedOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>smoke</code></th><td><code>fun(options?: <a href="#api-ParticleSmokeOptions">ParticleSmokeOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>custom</code></th><td><code>fun(options?: <a href="#api-CustomParticleOptions">CustomParticleOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
</tbody></table>
</details>
