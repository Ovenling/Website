---
title: "Animation and layout API"
description: "Animate layer properties, schedule cues, and arrange layers in grids or stacks."
order: 7
navigation:
  section: reference
  label: "Animation and layout"
---

## Choose a time source

To calculate a property on each frame, use `ctx.time` for the elapsed seconds. You can also bind a reactive value to a property and schedule its changes in `setup` with `at` or `cue`. A plain number gives a fraction of the scene’s duration. Use `Layercake.seconds(n)` for a fixed time in seconds. Omit the duration to change the value instantly.

```lua
local reveal = scene:cue {name = "Reveal", at = Layercake.seconds(0.2)}
local progress = Layercake.state(0)
progress:set {
  1,
  cue = reveal,
  duration = Layercake.seconds(0.8),
  easing = "out_cubic",
}

local label = scene.add:text {text = "Field notes", y = 20}
label:motion {
  style = Layercake.motion.entrance.fade {},
  cue = reveal,
  duration = Layercake.seconds(0.8),
}

scene.add:rectangle {
  width = progress * 480,
  height = 12,
  fill = "#e99070",
}
```

The label fades in as the bar grows. Change the time of `reveal` to move both animations together. The cue’s name also appears as a marker in Preview. To start another animation when the fade ends, use `cue = label:cue("entrance:end")` after you declare the motion.

A sequence can declare a cue the same way. Its property tracks can use the cue by name. On property tracks and in `sequence:enter`, bare times and durations are in seconds.

Apply a reusable animation to a layer with `node:motion`. Layout helpers can calculate positions for layers from their dimensions. Use `node:layout` to arrange children you’ve already added.

Layercake can animate between numbers or between nested tables of numbers with matching keys. An instant change can replace a string, boolean, number, or table. You get the same value at a given frame whether you play through it or jump straight there.

## Automatic layout

<details id="api-Layout"><summary><code>Layout</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>grid</code></th><td><code>fun(items: <a href="#api-LayoutItem">LayoutItem</a>[], options?: <a href="#api-LayoutOptions">LayoutOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a>[], <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
<tr><th scope="row"><code>stack</code></th><td><code>fun(items: <a href="#api-LayoutItem">LayoutItem</a>[], options?: <a href="#api-LayoutOptions">LayoutOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a>[], <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
<tr><th scope="row"><code>align</code></th><td><code>fun(items: <a href="#api-LayoutItem">LayoutItem</a>[], options?: <a href="#api-LayoutOptions">LayoutOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a>[], <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
<tr><th scope="row"><code>distribute</code></th><td><code>fun(items: <a href="#api-LayoutItem">LayoutItem</a>[], options?: <a href="#api-LayoutOptions">LayoutOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a>[], <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
<tr><th scope="row"><code>fit</code></th><td><code>fun(source: <a href="/layercake/docs/text-and-geometry/#api-Size">Size</a>, target: <a href="/layercake/docs/text-and-geometry/#api-Box">Box</a>, options?: <a href="#api-FitOptions">FitOptions</a>): <a href="#api-FitPlacement">FitPlacement</a>, <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
<tr><th scope="row"><code>anchor</code></th><td><code>fun(source: <a href="/layercake/docs/text-and-geometry/#api-Size">Size</a>, target: <a href="/layercake/docs/text-and-geometry/#api-Box">Box</a>, options?: <a href="#api-AnchorOptions">AnchorOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AnchorOptions"><summary><code>AnchorOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>align_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>align_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>offset_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>offset_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FitOptions"><summary><code>FitOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>mode?</code></th><td><code>&#x27;contain&#x27;|&#x27;cover&#x27;</code></td></tr>
<tr><th scope="row"><code>align_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>align_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FitPlacement"><summary><code>FitPlacement</code></summary>
<p>Extends <code><a href="#api-LayoutBounds">LayoutBounds</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>anchor_x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>anchor_y</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LayoutBounds"><summary><code>LayoutBounds</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Size">Size</a></code>, <code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code>.</p>
</details>

<details id="api-LayoutItem"><summary><code>LayoutItem</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LayoutOptions"><summary><code>LayoutOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>auto?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;row&#x27;|&#x27;column&#x27;</code></td></tr>
<tr><th scope="row"><code>align?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>align_x?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>align_y?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>justify?</code></th><td><code><a href="#api-LayoutJustification">LayoutJustification</a></code></td></tr>
</tbody></table>
</details>

<details id="api-LayoutKind"><summary><code>LayoutKind</code></summary>
<p><code>&#x27;grid&#x27;|&#x27;stack&#x27;|&#x27;align&#x27;|&#x27;distribute&#x27;</code></p>
</details>

<details id="api-LayoutAlignment"><summary><code>LayoutAlignment</code></summary>
<p><code>&#x27;start&#x27;|&#x27;center&#x27;|&#x27;end&#x27;|&#x27;stretch&#x27;</code></p>
</details>

<details id="api-LayoutJustification"><summary><code>LayoutJustification</code></summary>
<p><code>&#x27;start&#x27;|&#x27;center&#x27;|&#x27;end&#x27;|&#x27;space_between&#x27;|&#x27;space_around&#x27;|&#x27;space_evenly&#x27;</code></p>
</details>

## Animation and math helpers

<details id="api-NoiseOptions"><summary><code>NoiseOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seed?</code></th><td><code>number|string</code></td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>octaves?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>lacunarity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>persistence?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Math"><summary><code>Math</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>clamp</code></th><td><code>fun(value: number, minimum?: number, maximum?: number): number</code></td></tr>
<tr><th scope="row"><code>lerp</code></th><td><code>fun(from: number, to: number, amount: number): number</code></td></tr>
<tr><th scope="row"><code>mix</code></th><td><code>fun(from: number, to: number, amount: number): number</code></td></tr>
<tr><th scope="row"><code>map_range</code></th><td><code>fun(value: number, input_min: number, input_max: number, output_min: number, output_max: number, clamp?: boolean): number</code></td></tr>
<tr><th scope="row"><code>random</code></th><td><code>fun(seed: string|number, key: string|number): number</code></td></tr>
<tr><th scope="row"><code>noise</code></th><td><code>fun(time: number, options?: <a href="#api-NoiseOptions">NoiseOptions</a>): number</code></td></tr>
</tbody></table>
</details>

<details id="api-AnimationTimelineEntry"><summary><code>AnimationTimelineEntry</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-AnimationTimelineOptions"><summary><code>AnimationTimelineOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-AnimationTimelineCue"><summary><code>AnimationTimelineCue</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>start</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>finish</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>active?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-AnimationTimeline"><summary><code>AnimationTimeline</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>finish</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cue</code></th><td><code>fun(self: <a href="#api-AnimationTimeline">AnimationTimeline</a>, name: string, time?: number): <a href="#api-AnimationTimelineCue">AnimationTimelineCue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SpringOptions"><summary><code>SpringOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>mass?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>stiffness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>damping?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ShakeOptions"><summary><code>ShakeOptions</code></summary>
<p>Extends <code><a href="#api-NoiseOptions">NoiseOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ShakePose"><summary><code>ShakePose</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>rotation</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FollowKey"><summary><code>FollowKey&lt;T&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>time</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>value</code></th><td><code>T</code></td></tr>
</tbody></table>
</details>

<details id="api-FollowOptions"><summary><code>FollowOptions&lt;T&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>half_life?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>initial?</code></th><td><code>T</code></td></tr>
</tbody></table>
</details>

<details id="api-Follower"><summary><code>Follower&lt;T&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>sample</code></th><td><code>fun(self: <a href="#api-Follower">Follower</a>&lt;T&gt;, time: number): T</code></td></tr>
</tbody></table>
</details>

<details id="api-FrameTimingOptions"><summary><code>FrameTimingOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="#api-Easing">Easing</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FrameTransitionOptions"><summary><code>FrameTransitionOptions</code></summary>
<p>Extends <code><a href="#api-FrameTimingOptions">FrameTimingOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>preset?</code></th><td><code>&#x27;fade&#x27;|&#x27;slide&#x27;|&#x27;zoom&#x27;|&#x27;soft&#x27;</code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>blur?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>offset_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>offset_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hidden_scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hidden_blur?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FrameTransitionPose"><summary><code>FrameTransitionPose</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>blur</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FadeOptions"><summary><code>FadeOptions</code></summary>
<p>Extends <code><a href="#api-FrameTimingOptions">FrameTimingOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>to?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SlideOptions"><summary><code>SlideOptions</code></summary>
<p>Extends <code><a href="#api-FrameTimingOptions">FrameTimingOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>from_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>to_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>to_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-WipeOptions"><summary><code>WipeOptions</code></summary>
<p>Extends <code><a href="#api-FrameTimingOptions">FrameTimingOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>reverse?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;right&#x27;|&#x27;left&#x27;|&#x27;up&#x27;|&#x27;down&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Animation"><summary><code>Animation</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>easing</code></th><td><code>table&lt;string, <a href="#api-EasingFunction">EasingFunction</a>&gt;</code></td></tr>
<tr><th scope="row"><code>cubic_bezier</code></th><td><code>fun(x1: number, y1: number, x2: number, y2: number): <a href="#api-EasingFunction">EasingFunction</a></code></td></tr>
<tr><th scope="row"><code>between</code></th><td><code>fun(value: number, minimum: number, maximum: number): boolean</code></td></tr>
<tr><th scope="row"><code>progress</code></th><td><code>fun(time: number, start: number, finish: number): number</code></td></tr>
<tr><th scope="row"><code>ease</code></th><td><code>fun(time: number, start: number, finish: number, easing?: <a href="#api-Easing">Easing</a>): number</code></td></tr>
<tr><th scope="row"><code>tween</code></th><td><code>fun(time: number, start: number, duration: number, from: number, to: number, easing?: <a href="#api-Easing">Easing</a>): number</code></td></tr>
<tr><th scope="row"><code>interpolate</code></th><td><code>fun(time: number, keys: number[], values: number[], easing?: <a href="#api-Easing">Easing</a>): number</code></td></tr>
<tr><th scope="row"><code>stagger</code></th><td><code>fun(index: integer, interval: number, start?: number): number</code></td></tr>
<tr><th scope="row"><code>spring</code></th><td><code>fun(time: number, options?: <a href="#api-SpringOptions">SpringOptions</a>|false): number</code></td></tr>
<tr><th scope="row"><code>seconds</code></th><td><code>fun(frames: number, fps: number): number</code></td></tr>
<tr><th scope="row"><code>frames</code></th><td><code>fun(seconds: number, fps: number): number</code></td></tr>
<tr><th scope="row"><code>repeat_progress</code></th><td><code>fun(time: number, period?: number, phase?: number): number</code></td></tr>
<tr><th scope="row"><code>ping_pong</code></th><td><code>fun(time: number, period?: number, phase?: number): number</code></td></tr>
<tr><th scope="row"><code>oscillate</code></th><td><code>fun(time: number, period?: number, minimum?: number, maximum?: number, phase?: number): number</code></td></tr>
<tr><th scope="row"><code>pulse</code></th><td><code>fun(time: number, period?: number, duty?: number, phase?: number): number</code></td></tr>
<tr><th scope="row"><code>entrance</code></th><td><code>fun(time: number, options?: <a href="#api-FrameTransitionOptions">FrameTransitionOptions</a>): <a href="#api-FrameTransitionPose">FrameTransitionPose</a></code></td></tr>
<tr><th scope="row"><code>exit</code></th><td><code>fun(time: number, options?: <a href="#api-FrameTransitionOptions">FrameTransitionOptions</a>): <a href="#api-FrameTransitionPose">FrameTransitionPose</a></code></td></tr>
<tr><th scope="row"><code>fade</code></th><td><code>fun(time: number, options?: <a href="#api-FadeOptions">FadeOptions</a>): number</code></td></tr>
<tr><th scope="row"><code>slide</code></th><td><code>fun(time: number, options?: <a href="#api-SlideOptions">SlideOptions</a>): <a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code></td></tr>
<tr><th scope="row"><code>wipe</code></th><td><code>fun(time: number, options: <a href="#api-WipeOptions">WipeOptions</a>): <a href="#api-LayoutBounds">LayoutBounds</a>, <a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code></td></tr>
<tr><th scope="row"><code>crossfade</code></th><td><code>fun(time: number, options?: <a href="#api-FrameTimingOptions">FrameTimingOptions</a>): number, number</code></td></tr>
<tr><th scope="row"><code>follow</code></th><td><code>fun&lt;T&gt;(keys: <a href="#api-FollowKey">FollowKey</a>&lt;T&gt;[], options?: <a href="#api-FollowOptions">FollowOptions</a>&lt;T&gt;): <a href="#api-Follower">Follower</a>&lt;T&gt;</code></td></tr>
<tr><th scope="row"><code>shake</code></th><td><code>fun(time: number, options?: <a href="#api-ShakeOptions">ShakeOptions</a>): <a href="#api-ShakePose">ShakePose</a></code></td></tr>
<tr><th scope="row"><code>timeline</code></th><td><code>fun(entries: <a href="#api-AnimationTimelineEntry">AnimationTimelineEntry</a>[], options?: <a href="#api-AnimationTimelineOptions">AnimationTimelineOptions</a>): <a href="#api-AnimationTimeline">AnimationTimeline</a></code></td></tr>
</tbody></table>
</details>

## Reactive values

<details id="api-Seconds"><summary><code>Seconds</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seconds</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Cue"><summary><code>Cue</code></summary>
<p>A timing reference you can use within the scene or element that created it.</p>
</details>

<details id="api-ReactiveTime"><summary><code>ReactiveTime</code></summary>
<p><code>number|<a href="#api-Seconds">Seconds</a>|<a href="#api-Cue">Cue</a></code></p>
</details>

<details id="api-CueOptions"><summary><code>CueOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>at</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td>Scene fraction, absolute seconds or cue.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td>Optional name for Preview&#x27;s timeline marker.</td></tr>
</tbody></table>
</details>

<details id="api-EasingFunction"><summary><code>EasingFunction</code></summary>
<p><code>fun(progress: number): number</code></p>
</details>

<details id="api-Easing"><summary><code>Easing</code></summary>
<p><code>string|<a href="#api-EasingFunction">EasingFunction</a></code></p>
</details>

<details id="api-StateChange"><summary><code>StateChange&lt;T&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>value?</code></th><td><code>T</code></td><td>Supply the new value here or in the first position.</td></tr>
<tr><th scope="row"><code>[1]?</code></th><td><code>T</code></td><td></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td>Supply either at or cue.</td></tr>
<tr><th scope="row"><code>cue?</code></th><td><code><a href="#api-Cue">Cue</a></code></td><td></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="#api-Easing">Easing</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Value"><summary><code>Value&lt;T&gt;</code></summary>
<ul>
<li>Callable <code>fun(): T</code></li>
<li>Callable <code>fun(change: <a href="#api-StateChange">StateChange</a>&lt;T&gt;): <a href="#api-Value">Value</a>&lt;T&gt;</code></li>
<li>Operator <code>add(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>sub(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>mul(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>div(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>idiv(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>mod(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>pow(number|<a href="#api-Value">Value</a>&lt;number&gt;): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>unm: <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Operator <code>concat(string|number|<a href="#api-Value">Value</a>): <a href="#api-Value">Value</a>&lt;string&gt;</code></li>
<li>Operator <code>len: <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
</ul>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>get</code></th><td><code>fun(self: <a href="#api-Value">Value</a>&lt;T&gt;): T</code></td><td></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Value">Value</a>&lt;T&gt;, change: <a href="#api-StateChange">StateChange</a>&lt;T&gt;): self</code></td><td></td></tr>
<tr><th scope="row"><code>map</code></th><td><code>fun&lt;R&gt;(self: <a href="#api-Value">Value</a>&lt;T&gt;, callback: fun(value: T, ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>): R): <a href="#api-Value">Value</a>&lt;R&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>[string]</code></th><td><code><a href="#api-ValueField">ValueField</a></code></td><td>Track a named field as the table in this cell changes.</td></tr>
</tbody></table>
</details>

<details id="api-ValueField"><summary><code>ValueField</code></summary>
<p>Reading a field gives you its current value, even if a scheduled change rearranges the table.</p>
<p>Extends <code><a href="#api-Value">Value</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[integer]</code></th><td><code><a href="#api-ValueField">ValueField</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ArrayValue"><summary><code>ArrayValue&lt;T&gt;</code></summary>
<p>Extends <code><a href="#api-Value">Value</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[integer]</code></th><td><code><a href="#api-Value">Value</a>&lt;T&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-NumberValue"><summary><code>NumberValue</code></summary>
<p><code>number|<a href="#api-Value">Value</a>&lt;number&gt;|<a href="#api-ValueField">ValueField</a></code></p>
</details>

<details id="api-StringValue"><summary><code>StringValue</code></summary>
<p><code>string|<a href="#api-Value">Value</a>&lt;string&gt;|<a href="#api-ValueField">ValueField</a></code></p>
</details>

<details id="api-BooleanValue"><summary><code>BooleanValue</code></summary>
<p><code>boolean|<a href="#api-Value">Value</a>&lt;boolean&gt;|<a href="#api-ValueField">ValueField</a></code></p>
</details>

<details id="api-StateProgressOptions"><summary><code>StateProgressOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="#api-Easing">Easing</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StateTweenOptions"><summary><code>StateTweenOptions</code></summary>
<p>Extends <code><a href="#api-StateProgressOptions">StateProgressOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>to?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StateCycleOptions"><summary><code>StateCycleOptions</code></summary>
<p>Extends <code><a href="#api-StateTweenOptions">StateTweenOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>period?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-StateOscillateOptions"><summary><code>StateOscillateOptions</code></summary>
<p>Extends <code><a href="#api-StateCycleOptions">StateCycleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StateNoiseOptions"><summary><code>StateNoiseOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>number|string</code></td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>octaves?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-StateRampOptions"><summary><code>StateRampOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td></tr>
<tr><th scope="row"><code>rate?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StatePulseOptions"><summary><code>StatePulseOptions</code></summary>
<p>Extends <code><a href="#api-StateCycleOptions">StateCycleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>duty?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-StateTween"><summary><code>StateTween</code></summary>
<ul>
<li>Callable <code>fun(options?: <a href="#api-StateTweenOptions">StateTweenOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Callable <code>fun(from: <a href="#api-NumberValue">NumberValue</a>, to?: <a href="#api-NumberValue">NumberValue</a>, duration?: <a href="#api-ReactiveTime">ReactiveTime</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
</ul>
</details>

<details id="api-StateCycle"><summary><code>StateCycle</code></summary>
<ul>
<li>Callable <code>fun(options?: <a href="#api-StateCycleOptions">StateCycleOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
<li>Callable <code>fun(from: <a href="#api-NumberValue">NumberValue</a>, to?: <a href="#api-NumberValue">NumberValue</a>, period?: <a href="#api-ReactiveTime">ReactiveTime</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></li>
</ul>
</details>

<details id="api-StateFactory"><summary><code>StateFactory</code></summary>
<ul>
<li>Callable <code>fun&lt;T&gt;(value: T[]): <a href="#api-ArrayValue">ArrayValue</a>&lt;T&gt;</code></li>
<li>Callable <code>fun&lt;T&gt;(value: T): <a href="#api-Value">Value</a>&lt;T&gt;</code></li>
</ul>
</details>

<details id="api-State"><summary><code>State</code></summary>
<ul>
<li>Callable <code>fun&lt;T&gt;(value: T[]): <a href="#api-ArrayValue">ArrayValue</a>&lt;T&gt;</code></li>
<li>Callable <code>fun&lt;T&gt;(value: T): <a href="#api-Value">Value</a>&lt;T&gt;</code></li>
</ul>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>global</code></th><td><code><a href="#api-StateFactory">StateFactory</a></code></td></tr>
<tr><th scope="row"><code>derived</code></th><td><code>fun&lt;T&gt;(callback: fun(ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>): T): <a href="#api-Value">Value</a>&lt;T&gt;</code></td></tr>
<tr><th scope="row"><code>time</code></th><td><code>fun(): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>progress</code></th><td><code>fun(options?: <a href="#api-StateProgressOptions">StateProgressOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>tween</code></th><td><code><a href="#api-StateTween">StateTween</a></code></td></tr>
<tr><th scope="row"><code>ping_pong</code></th><td><code><a href="#api-StateCycle">StateCycle</a></code></td></tr>
<tr><th scope="row"><code>bounce</code></th><td><code><a href="#api-StateCycle">StateCycle</a></code></td></tr>
<tr><th scope="row"><code>bump</code></th><td><code><a href="#api-StateTween">StateTween</a></code></td></tr>
<tr><th scope="row"><code>noise</code></th><td><code>fun(options?: <a href="#api-StateNoiseOptions">StateNoiseOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>oscillate</code></th><td><code>fun(options?: <a href="#api-StateOscillateOptions">StateOscillateOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>ramp</code></th><td><code>fun(options?: <a href="#api-StateRampOptions">StateRampOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>pulse</code></th><td><code>fun(options?: <a href="#api-StatePulseOptions">StatePulseOptions</a>): <a href="#api-Value">Value</a>&lt;number&gt;</code></td></tr>
</tbody></table>
</details>

## Motion styles

<details id="api-MotionFamily"><summary><code>MotionFamily</code></summary>
<p><code>&#x27;entrance&#x27;|&#x27;exit&#x27;|&#x27;emphasis&#x27;|&#x27;loop&#x27;|&#x27;layout&#x27;|&#x27;media&#x27;|&#x27;annotation&#x27;|&#x27;morph&#x27;|&#x27;assembly&#x27;|&#x27;particles&#x27;</code></p>
</details>

<details id="api-MotionStyle"><summary><code>MotionStyle&lt;F&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_type</code></th><td><code>&#x27;motion-style&#x27;</code></td></tr>
<tr><th scope="row"><code>family</code></th><td><code>F</code></td></tr>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>params</code></th><td><code>table&lt;string, unknown&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionTrack"><summary><code>MotionTrack</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>style</code></th><td><code><a href="#api-MotionStyle">MotionStyle</a>&lt;<a href="#api-MotionFamily">MotionFamily</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td></td></tr>
<tr><th scope="row"><code>cue?</code></th><td><code><a href="#api-Cue">Cue</a></code></td><td></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td></td></tr>
<tr><th scope="row"><code>period?</code></th><td><code><a href="#api-ReactiveTime">ReactiveTime</a></code></td><td>For loop styles.</td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="#api-Easing">Easing</a></code></td><td></td></tr>
<tr><th scope="row"><code>from?</code></th><td><code>table&lt;string, number&gt;</code></td><td>Available for entrance and exit fades.</td></tr>
<tr><th scope="row"><code>to?</code></th><td><code>table&lt;string, number&gt;</code></td><td>Available for entrance and exit fades.</td></tr>
</tbody></table>
</details>

<details id="api-MotionOffset"><summary><code>MotionOffset</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionScale"><summary><code>MotionScale</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionFlip"><summary><code>MotionFlip</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>axis?</code></th><td><code>&#x27;x&#x27;|&#x27;y&#x27;</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionReveal"><summary><code>MotionReveal</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;|&#x27;top&#x27;|&#x27;bottom&#x27;</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionCollapse"><summary><code>MotionCollapse</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>axis?</code></th><td><code>&#x27;x&#x27;|&#x27;y&#x27;|&#x27;both&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionEdgeStyles"><summary><code>MotionEdgeStyles&lt;F&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;fade&#x27;|&#x27;slide&#x27;|&#x27;scale&#x27;|&#x27;flip&#x27;|&#x27;reveal&#x27;|&#x27;collapse&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>fade</code></th><td><code>fun(options?: {}): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
<tr><th scope="row"><code>slide</code></th><td><code>fun(options?: <a href="#api-MotionOffset">MotionOffset</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
<tr><th scope="row"><code>scale</code></th><td><code>fun(options?: <a href="#api-MotionScale">MotionScale</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
<tr><th scope="row"><code>flip</code></th><td><code>fun(options?: <a href="#api-MotionFlip">MotionFlip</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
<tr><th scope="row"><code>reveal</code></th><td><code>fun(options?: <a href="#api-MotionReveal">MotionReveal</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
<tr><th scope="row"><code>collapse</code></th><td><code>fun(options?: <a href="#api-MotionCollapse">MotionCollapse</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;F&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionPulse"><summary><code>MotionPulse</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>cycles?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionShake"><summary><code>MotionShake</code></summary>
<p>Extends <code><a href="#api-MotionOffset">MotionOffset</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>cycles?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionBounce"><summary><code>MotionBounce</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>bounces?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionFlash"><summary><code>MotionFlash</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>cycles?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionSpotlight"><summary><code>MotionSpotlight</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionEmphasis"><summary><code>MotionEmphasis</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;pulse&#x27;|&#x27;shake&#x27;|&#x27;bounce&#x27;|&#x27;flash&#x27;|&#x27;spotlight&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>pulse</code></th><td><code>fun(options?: <a href="#api-MotionPulse">MotionPulse</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;emphasis&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>shake</code></th><td><code>fun(options?: <a href="#api-MotionShake">MotionShake</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;emphasis&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>bounce</code></th><td><code>fun(options?: <a href="#api-MotionBounce">MotionBounce</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;emphasis&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>flash</code></th><td><code>fun(options?: <a href="#api-MotionFlash">MotionFlash</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;emphasis&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>spotlight</code></th><td><code>fun(options?: <a href="#api-MotionSpotlight">MotionSpotlight</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;emphasis&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionPhase"><summary><code>MotionPhase</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionFloat"><summary><code>MotionFloat</code></summary>
<p>Extends <code><a href="#api-MotionPhase">MotionPhase</a></code>, <code><a href="#api-MotionOffset">MotionOffset</a></code>.</p>
</details>

<details id="api-MotionBreathe"><summary><code>MotionBreathe</code></summary>
<p>Extends <code><a href="#api-MotionPhase">MotionPhase</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionOrbit"><summary><code>MotionOrbit</code></summary>
<p>Extends <code><a href="#api-MotionPhase">MotionPhase</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius_x?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>radius_y?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionSway"><summary><code>MotionSway</code></summary>
<p>Extends <code><a href="#api-MotionPhase">MotionPhase</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionLoop"><summary><code>MotionLoop</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;float&#x27;|&#x27;breathe&#x27;|&#x27;orbit&#x27;|&#x27;sway&#x27;|&#x27;scroll&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>float</code></th><td><code>fun(options?: <a href="#api-MotionFloat">MotionFloat</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;loop&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>breathe</code></th><td><code>fun(options?: <a href="#api-MotionBreathe">MotionBreathe</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;loop&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>orbit</code></th><td><code>fun(options?: <a href="#api-MotionOrbit">MotionOrbit</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;loop&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>sway</code></th><td><code>fun(options?: <a href="#api-MotionSway">MotionSway</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;loop&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>scroll</code></th><td><code>fun(options?: <a href="#api-MotionFloat">MotionFloat</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;loop&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionLayoutOptions"><summary><code>MotionLayoutOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gap_x?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gap_y?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;row&#x27;|&#x27;column&#x27;</code></td></tr>
<tr><th scope="row"><code>align?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>align_x?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>align_y?</code></th><td><code><a href="#api-LayoutAlignment">LayoutAlignment</a></code></td></tr>
<tr><th scope="row"><code>justify?</code></th><td><code><a href="#api-LayoutJustification">LayoutJustification</a></code></td></tr>
<tr><th scope="row"><code>order?</code></th><td><code>(string|integer)[]</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionReflow"><summary><code>MotionReflow</code></summary>
<p>Extends <code><a href="#api-MotionLayoutOptions">MotionLayoutOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code><a href="#api-LayoutKind">LayoutKind</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionExpand"><summary><code>MotionExpand</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>anchor?</code></th><td><code>&#x27;top_left&#x27;|&#x27;center&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionMove"><summary><code>MotionMove</code></summary>
<p>Extends <code><a href="#api-MotionOffset">MotionOffset</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionLayout"><summary><code>MotionLayout</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;grid&#x27;|&#x27;reorder&#x27;|&#x27;reflow&#x27;|&#x27;expand&#x27;|&#x27;move&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>grid</code></th><td><code>fun(options?: <a href="#api-MotionLayoutOptions">MotionLayoutOptions</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;layout&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>reorder</code></th><td><code>fun(options?: <a href="#api-MotionLayoutOptions">MotionLayoutOptions</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;layout&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>reflow</code></th><td><code>fun(options?: <a href="#api-MotionReflow">MotionReflow</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;layout&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>expand</code></th><td><code>fun(options?: <a href="#api-MotionExpand">MotionExpand</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;layout&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>move</code></th><td><code>fun(options?: <a href="#api-MotionMove">MotionMove</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;layout&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionPanZoom"><summary><code>MotionPanZoom</code></summary>
<p>Extends <code><a href="#api-MotionOffset">MotionOffset</a></code>, <code><a href="#api-MotionScale">MotionScale</a></code>.</p>
</details>

<details id="api-MotionMediaFrame"><summary><code>MotionMediaFrame</code></summary>
<p>Extends <code><a href="#api-MotionMove">MotionMove</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fit?</code></th><td><code>&#x27;cover&#x27;|&#x27;contain&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionParallax"><summary><code>MotionParallax</code></summary>
<p>Extends <code><a href="#api-MotionOffset">MotionOffset</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>depths?</code></th><td><code>number[]</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionMediaSequence"><summary><code>MotionMediaSequence</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>sources</code></th><td><code>string[]</code></td></tr>
<tr><th scope="row"><code>fps?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>loop?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionMedia"><summary><code>MotionMedia</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;pan_zoom&#x27;|&#x27;scroll&#x27;|&#x27;frame&#x27;|&#x27;parallax&#x27;|&#x27;sequence&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>pan_zoom</code></th><td><code>fun(options?: <a href="#api-MotionPanZoom">MotionPanZoom</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;media&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>scroll</code></th><td><code>fun(options?: <a href="#api-MotionOffset">MotionOffset</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;media&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>frame</code></th><td><code>fun(options?: <a href="#api-MotionMediaFrame">MotionMediaFrame</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;media&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>parallax</code></th><td><code>fun(options?: <a href="#api-MotionParallax">MotionParallax</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;media&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>sequence</code></th><td><code>fun(options: <a href="#api-MotionMediaSequence">MotionMediaSequence</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;media&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionAnnotation"><summary><code>MotionAnnotation</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;draw&#x27;|&#x27;erase&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>draw</code></th><td><code>fun(options?: {}): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;annotation&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>erase</code></th><td><code>fun(options?: {}): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;annotation&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-PathMorphOptions"><summary><code>PathMorphOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>to</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-SvgMorphOptions"><summary><code>SvgMorphOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>to</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionMorph"><summary><code>MotionMorph</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;path&#x27;|&#x27;svg&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>fun(options: <a href="#api-PathMorphOptions">PathMorphOptions</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;morph&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>svg</code></th><td><code>fun(options: <a href="#api-SvgMorphOptions">SvgMorphOptions</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;morph&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-AssemblyTiming"><summary><code>AssemblyTiming</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>stagger?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AssemblyDiagram"><summary><code>AssemblyDiagram</code></summary>
<p>Extends <code><a href="#api-AssemblyTiming">AssemblyTiming</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AssemblyScatter"><summary><code>AssemblyScatter</code></summary>
<p>Extends <code><a href="#api-AssemblyDiagram">AssemblyDiagram</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>distance?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>string|number</code></td></tr>
</tbody></table>
</details>

<details id="api-AssemblyCascade"><summary><code>AssemblyCascade</code></summary>
<p>Extends <code><a href="#api-AssemblyDiagram">AssemblyDiagram</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;|&#x27;top&#x27;|&#x27;bottom&#x27;</code></td></tr>
<tr><th scope="row"><code>distance?</code></th><td><code><a href="#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionAssembly"><summary><code>MotionAssembly</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code>(&#x27;scatter&#x27;|&#x27;cascade&#x27;|&#x27;connect&#x27;|&#x27;diagram&#x27;)[]</code></td></tr>
<tr><th scope="row"><code>scatter</code></th><td><code>fun(options?: <a href="#api-AssemblyScatter">AssemblyScatter</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;assembly&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>cascade</code></th><td><code>fun(options?: <a href="#api-AssemblyCascade">AssemblyCascade</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;assembly&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>connect</code></th><td><code>fun(options?: <a href="#api-AssemblyTiming">AssemblyTiming</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;assembly&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>diagram</code></th><td><code>fun(options?: <a href="#api-AssemblyDiagram">AssemblyDiagram</a>): <a href="#api-MotionStyle">MotionStyle</a>&lt;&#x27;assembly&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Motion"><summary><code>Motion</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>entrance</code></th><td><code><a href="#api-MotionEdgeStyles">MotionEdgeStyles</a>&lt;&#x27;entrance&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>exit</code></th><td><code><a href="#api-MotionEdgeStyles">MotionEdgeStyles</a>&lt;&#x27;exit&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>emphasis</code></th><td><code><a href="#api-MotionEmphasis">MotionEmphasis</a></code></td></tr>
<tr><th scope="row"><code>loop</code></th><td><code><a href="#api-MotionLoop">MotionLoop</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-MotionLayout">MotionLayout</a></code></td></tr>
<tr><th scope="row"><code>media</code></th><td><code><a href="#api-MotionMedia">MotionMedia</a></code></td></tr>
<tr><th scope="row"><code>annotation</code></th><td><code><a href="#api-MotionAnnotation">MotionAnnotation</a></code></td></tr>
<tr><th scope="row"><code>morph</code></th><td><code><a href="#api-MotionMorph">MotionMorph</a></code></td></tr>
<tr><th scope="row"><code>assembly</code></th><td><code><a href="#api-MotionAssembly">MotionAssembly</a></code></td></tr>
</tbody></table>
</details>

## Convenience functions in Lua’s math table

<table><thead><tr><th scope="col">Function</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>math.clamp</code></th><td><code>fun(value: number, minimum?: number, maximum?: number): number</code></td><td>minimum — Default 0. maximum — Default 1.</td></tr>
<tr><th scope="row"><code>math.prog</code></th><td><code>fun(value: number, start: number, finish: number): number</code></td><td>finish — Must be &gt;= start. Equal endpoints form a step.</td></tr>
<tr><th scope="row"><code>math.lerp</code></th><td><code>fun(from: number, to: number, amount: number): number</code></td><td>amount — Allows extrapolation.</td></tr>
<tr><th scope="row"><code>math.expo</code></th><td><code>fun(progress: number): number</code></td><td>progress — Clamped to [0,1].</td></tr>
<tr><th scope="row"><code>math.expin</code></th><td><code>fun(progress: number): number</code></td><td>progress — Clamped to [0,1].</td></tr>
<tr><th scope="row"><code>math.cubic</code></th><td><code>fun(progress: number): number</code></td><td>progress — Clamped to [0,1].</td></tr>
<tr><th scope="row"><code>math.quart</code></th><td><code>fun(progress: number): number</code></td><td>progress — Clamped to [0,1].</td></tr>
<tr><th scope="row"><code>math.spring</code></th><td><code>fun(seconds?: number, stiffness?: number, damping?: number): number</code></td><td>seconds — Default 0. stiffness — Positive. Default 100. damping — Nonnegative. Default 10. Critical approximation when overdamped.</td></tr>
<tr><th scope="row"><code>math.snap</code></th><td><code>fun(beats?: number, beat_duration?: number): number</code></td><td>beats — Default 0. beat_duration — Positive seconds per beat. Default 1.</td></tr>
<tr><th scope="row"><code>math.soft</code></th><td><code>fun(beats?: number, beat_duration?: number): number</code></td><td>beats — Default 0. beat_duration — Positive seconds per beat. Default 1.</td></tr>
<tr><th scope="row"><code>math.pulse</code></th><td><code>fun(beats?: number, decay?: number): number</code></td><td>beats — Default 0. decay — Nonnegative. Default 1.</td></tr>
<tr><th scope="row"><code>math.f32</code></th><td><code>fun(value: number): number</code></td><td></td></tr>
<tr><th scope="row"><code>math.mul</code></th><td><code>fun(a: number, b: number): number</code></td><td></td></tr>
<tr><th scope="row"><code>math.add</code></th><td><code>fun(a: number, b: number): number</code></td><td></td></tr>
<tr><th scope="row"><code>math.hash</code></th><td><code>fun(seed?: number): number</code></td><td>seed — Finite scalar seed. Default 0.</td></tr>
<tr><th scope="row"><code>math.fract</code></th><td><code>fun(value?: number): number</code></td><td>value — Default 0.</td></tr>
<tr><th scope="row"><code>math.beat</code></th><td><code>fun(seconds?: number, beat_duration?: number, downbeat?: number): number</code></td><td>seconds — Default 0. beat_duration — Positive seconds per beat. Default 1. downbeat — Seconds. Default 0.</td></tr>
<tr><th scope="row"><code>math.frame</code></th><td><code>fun(beats?: number, beat_duration?: number, downbeat?: number, fps?: number): number</code></td><td>beats — Default 0. beat_duration — Positive seconds per beat. Default 1. downbeat — Seconds. Default 0. fps — Positive. Default 60.</td></tr>
</tbody></table>
