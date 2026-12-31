---
title: "Lua composition and edit API"
description: "Set up a scene, read the current frame and time, and add transitions between shots."
order: 5
navigation:
  section: reference
  label: "Composition and editing"
---

## Composition files

Each `.motion.lua` file returns a composition or an edit. Layercake passes the root scene, input values, and render settings to `setup`. To animate a layer, return a function that updates it on each frame. Its context includes `frame` and `time` for the current scene as well as the composition’s global clock.

```lua
return Layercake.composition {
  width = 640,
  height = 360,
  fps = 30,
  duration_in_frames = 90,
  setup = function(scene)
    local dot = scene.add:ellipse {
      x = 32,
      y = 160,
      width = 40,
      height = 40,
      fill = "#f6be68",
    }
    return function(ctx)
      dot:set {x = 32 + 180 * ctx.time}
    end
  end,
}
```

A question mark means an input is optional. Follow a type link to see its fields, return values, and inherited methods. If a method lists `self`, call it with Lua’s colon syntax.

## Get suggestions in your editor

If your editor uses the Lua language server (LuaLS), copy the entire `addons/luals/layercake` directory from a Layercake checkout to `.layercake/luals` in your composition project. Add these settings to the project’s `.luarc.json`.

```json
{
  "runtime.version": "Lua 5.4",
  "completion.maxSuggestCount": 512,
  "workspace.library": [".layercake/luals/library"],
  "runtime.plugin": ".layercake/luals/plugin.lua"
}
```

Restart the language server if needed. Type `Layercake.fx.` to browse effects. The higher suggestion limit lets you see the full list. The plugin can also suggest child names from `ref` fields in [nested layouts](/layercake/docs/scene-and-nodes/#attach-and-position-layers).

## Arrange an edit

In `Layercake.edit`, give each scene a duration in seconds. Use `build` to draw its layers or `src` to play a video. To cover a cut with a short animation, insert a stinger between the shots. Set `cut_at` to the point in the stinger that should line up with the cut. The rest overlaps the two shots. You can also use a built-in transition at the cut.

## Composition lifecycle

<details id="api-Module"><summary><code>Module</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>add</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-Definitions">Definitions</a></code></td><td>Static constructors return definitions. Attach the layer before calling its methods.</td></tr>
<tr><th scope="row"><code>state</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-State">State</a></code></td><td></td></tr>
<tr><th scope="row"><code>component</code></th><td><code>fun&lt;P, R&gt;(definition: <a href="/layercake/docs/components-api/#api-ComponentSpec">ComponentSpec</a>&lt;P, R&gt;): <a href="/layercake/docs/components-api/#api-CustomComponent">CustomComponent</a>&lt;P, R&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>composition</code></th><td><code>fun(options: <a href="#api-CompositionOptions">CompositionOptions</a>): <a href="#api-Composition">Composition</a></code></td><td></td></tr>
<tr><th scope="row"><code>edit</code></th><td><code>fun(options: <a href="#api-EditOptions">EditOptions</a>): <a href="#api-Edit">Edit</a></code></td><td></td></tr>
<tr><th scope="row"><code>seconds</code></th><td><code>fun(seconds: number): <a href="/layercake/docs/animation-and-layout/#api-Seconds">Seconds</a></code></td><td></td></tr>
<tr><th scope="row"><code>style</code></th><td><code>fun&lt;T&gt;(base: T, ...: table): T</code></td><td></td></tr>
<tr><th scope="row"><code>animation</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Animation">Animation</a></code></td><td></td></tr>
<tr><th scope="row"><code>math</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Math">Math</a></code></td><td></td></tr>
<tr><th scope="row"><code>bg</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-Backgrounds">Backgrounds</a></code></td><td></td></tr>
<tr><th scope="row"><code>fx</code></th><td><code><a href="/layercake/docs/effects-api/#api-Effects">Effects</a></code></td><td></td></tr>
<tr><th scope="row"><code>graphics</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-Graphics">Graphics</a></code></td><td></td></tr>
<tr><th scope="row"><code>color_ramp</code></th><td><code>fun(stops: <a href="/layercake/docs/filters-and-shaders/#api-ColorStop">ColorStop</a>[]): <a href="/layercake/docs/filters-and-shaders/#api-ColorRamp">ColorRamp</a></code></td><td></td></tr>
<tr><th scope="row"><code>transitions</code></th><td><code><a href="#api-Transitions">Transitions</a></code></td><td></td></tr>
<tr><th scope="row"><code>text_entrance</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-TextEntranceStyles">TextEntranceStyles</a></code></td><td></td></tr>
<tr><th scope="row"><code>text</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-TextHelpers">TextHelpers</a></code></td><td></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Layout">Layout</a></code></td><td></td></tr>
<tr><th scope="row"><code>geometry</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-Geometry">Geometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>fun(): <a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>inputs</code></th><td><code><a href="/layercake/docs/data-and-inputs/#api-Inputs">Inputs</a></code></td><td></td></tr>
<tr><th scope="row"><code>assets</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-Assets">Assets</a></code></td><td></td></tr>
<tr><th scope="row"><code>data</code></th><td><code><a href="/layercake/docs/data-and-inputs/#api-Data">Data</a></code></td><td></td></tr>
<tr><th scope="row"><code>http</code></th><td><code><a href="/layercake/docs/data-and-inputs/#api-Http">Http</a></code></td><td></td></tr>
<tr><th scope="row"><code>components</code></th><td><code><a href="/layercake/docs/components-api/#api-Components">Components</a></code></td><td></td></tr>
<tr><th scope="row"><code>captions</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-CaptionHelpers">CaptionHelpers</a></code></td><td></td></tr>
<tr><th scope="row"><code>particles</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-Particles">Particles</a></code></td><td></td></tr>
<tr><th scope="row"><code>emitter</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-Emitter">Emitter</a></code></td><td></td></tr>
<tr><th scope="row"><code>motion</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Motion">Motion</a></code></td><td></td></tr>
<tr><th scope="row"><code>media</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-Media">Media</a></code></td><td></td></tr>
<tr><th scope="row"><code>utils</code></th><td><code><a href="/layercake/docs/data-and-inputs/#api-Utilities">Utilities</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Composition"><summary><code>Composition</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>render</code></th><td><code>fun(frame: number, props: table&lt;string, unknown&gt;, composition: <a href="#api-RenderSettings">RenderSettings</a>): <a href="/layercake/docs/scene-and-nodes/#api-Scene">Scene</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>resolve_metadata</code></th><td><code>fun(props: table&lt;string, unknown&gt;): <a href="#api-CompositionMetadata">CompositionMetadata</a></code></td></tr>
<tr><th scope="row"><code>cue_markers</code></th><td><code>fun(fps: number): <a href="#api-CueMarker">CueMarker</a>[]</code></td></tr>
<tr><th scope="row"><code>prepare_audio</code></th><td><code>fun(composition: <a href="#api-RenderSettings">RenderSettings</a>, props: table&lt;string, unknown&gt;)</code></td></tr>
</tbody></table>
</details>

<details id="api-CompositionOptions"><summary><code>CompositionOptions</code></summary>
<p>Extends <code><a href="#api-CompositionSettings">CompositionSettings</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>duration_in_frames?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>setup</code></th><td><code>fun(scene: <a href="/layercake/docs/scene-and-nodes/#api-Scene">Scene</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, inputs: table&lt;string, unknown&gt;, composition: <a href="#api-RenderSettings">RenderSettings</a>): <a href="#api-FrameCallback">FrameCallback</a>?</code></td></tr>
<tr><th scope="row"><code>calculate_metadata?</code></th><td><code>fun(inputs: table&lt;string, unknown&gt;): <a href="#api-CompositionMetadata">CompositionMetadata</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CompositionSettings"><summary><code>CompositionSettings</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>incremental?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>fps?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>audio?</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-AudioTrack">AudioTrack</a>|<a href="/layercake/docs/media-and-particles/#api-AudioTrack">AudioTrack</a>[]</code></td></tr>
<tr><th scope="row"><code>inputs?</code></th><td><code>table&lt;string, <a href="/layercake/docs/data-and-inputs/#api-InputDescriptor">InputDescriptor</a>&gt;</code></td></tr>
<tr><th scope="row"><code>assets?</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-AssetDeclaration">AssetDeclaration</a>[]</code></td></tr>
<tr><th scope="row"><code>stillRanges?</code></th><td><code><a href="#api-StillRange">StillRange</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-CompositionMetadata"><summary><code>CompositionMetadata</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>duration_in_frames?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-Context"><summary><code>Context</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>time</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>frame</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fps</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>global_time</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>global_frame</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>props</code></th><td><code>table&lt;string, unknown&gt;</code></td></tr>
<tr><th scope="row"><code>inputs?</code></th><td><code>table&lt;string, unknown&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-RenderSettings"><summary><code>RenderSettings</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>fps</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>durationInFrames?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-FrameCallback"><summary><code>FrameCallback</code></summary>
<p><code>fun(ctx: <a href="#api-Context">Context</a>)</code></p>
</details>

<details id="api-CueMarker"><summary><code>CueMarker</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>frame</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-StillRange"><summary><code>StillRange</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>to</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

## Timeline edits and property tracks

<details id="api-EditFrameContext"><summary><code>EditFrameContext</code></summary>
<p>Extends <code><a href="#api-Context">Context</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>edit_scene?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>edit_scene_time?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EditBuilder"><summary><code>EditBuilder</code></summary>
<p><code>fun(stage: <a href="/layercake/docs/scene-and-nodes/#api-Sequence">Sequence</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, inputs: table&lt;string, unknown&gt;): <a href="#api-FrameCallback">FrameCallback</a>?</code></p>
</details>

<details id="api-EditAuthoredScene"><summary><code>EditAuthoredScene</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td><td>Seconds.</td></tr>
<tr><th scope="row"><code>build</code></th><td><code><a href="#api-EditBuilder">EditBuilder</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-EditVideoPlacement"><summary><code>EditVideoPlacement</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>trim_before?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>trim_after?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>playback_rate?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>loop?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>volume?</code></th><td><code>number|fun(ctx: <a href="#api-Context">Context</a>): number</code></td></tr>
<tr><th scope="row"><code>muted?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fade_out?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EditVideoScene"><summary><code>EditVideoScene</code></summary>
<p>Extends <code><a href="#api-EditVideoPlacement">EditVideoPlacement</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td><td>Seconds.</td></tr>
</tbody></table>
</details>

<details id="api-EditAuthoredStinger"><summary><code>EditAuthoredStinger</code></summary>
<p>Extends <code><a href="#api-EditAuthoredScene">EditAuthoredScene</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>kind</code></th><td><code>&#x27;stinger&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>cut_at</code></th><td><code>number</code></td><td>Seconds into the transition.</td></tr>
</tbody></table>
</details>

<details id="api-EditVideoStinger"><summary><code>EditVideoStinger</code></summary>
<p>Extends <code><a href="#api-EditVideoPlacement">EditVideoPlacement</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>kind</code></th><td><code>&#x27;stinger&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Seconds, inferred from the playable range by default.</td></tr>
<tr><th scope="row"><code>cut_at</code></th><td><code>number</code></td><td>Seconds into the transition.</td></tr>
</tbody></table>
</details>

<details id="api-EditEntry"><summary><code>EditEntry</code></summary>
<p><code><a href="#api-EditAuthoredScene">EditAuthoredScene</a>|<a href="#api-EditVideoScene">EditVideoScene</a>|<a href="#api-EditAuthoredStinger">EditAuthoredStinger</a>|<a href="#api-EditVideoStinger">EditVideoStinger</a>|<a href="#api-Transition">Transition</a></code></p>
</details>

<details id="api-EditOptions"><summary><code>EditOptions</code></summary>
<p>Extends <code><a href="#api-CompositionSettings">CompositionSettings</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fps</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scenes</code></th><td><code><a href="#api-EditEntry">EditEntry</a>[]</code></td></tr>
<tr><th scope="row"><code>setup?</code></th><td><code>fun(root: <a href="/layercake/docs/scene-and-nodes/#api-Scene">Scene</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, inputs: table&lt;string, unknown&gt;): <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;?, <a href="#api-FrameCallback">FrameCallback</a>?</code></td></tr>
<tr><th scope="row"><code>overlay?</code></th><td><code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, inputs: table&lt;string, unknown&gt;)</code></td></tr>
<tr><th scope="row"><code>on_frame?</code></th><td><code>fun(ctx: <a href="#api-EditFrameContext">EditFrameContext</a>)</code></td></tr>
</tbody></table>
</details>

<details id="api-Edit"><summary><code>Edit</code></summary>
<p>Extends <code><a href="#api-Composition">Composition</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>arrange</code></th><td><code>fun(self: <a href="#api-Edit">Edit</a>, entries: (<a href="#api-EditEntry">EditEntry</a>|string)[]): self</code></td></tr>
<tr><th scope="row"><code>move</code></th><td><code>fun(self: <a href="#api-Edit">Edit</a>, entry: <a href="#api-EditEntry">EditEntry</a>|string, index: integer): self</code></td></tr>
<tr><th scope="row"><code>composition</code></th><td><code>fun(self: <a href="#api-Edit">Edit</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CueOffset"><summary><code>CueOffset</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>cue</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>offset?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-TrackTime"><summary><code>TrackTime</code></summary>
<p><code>number|string|<a href="/layercake/docs/animation-and-layout/#api-Seconds">Seconds</a>|<a href="/layercake/docs/animation-and-layout/#api-Cue">Cue</a>|<a href="#api-CueOffset">CueOffset</a></code></p>
</details>

<details id="api-Keyframe"><summary><code>Keyframe</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at</code></th><td><code><a href="#api-TrackTime">TrackTime</a></code></td></tr>
<tr><th scope="row"><code>value</code></th><td><code>number|string|boolean</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Easing">Easing</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SampleTrack"><summary><code>SampleTrack</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>sample</code></th><td><code>fun(time: number, ctx: <a href="#api-Context">Context</a>): unknown</code></td></tr>
</tbody></table>
</details>

<details id="api-PropertyTrack"><summary><code>PropertyTrack</code></summary>
<p><code><a href="#api-Keyframe">Keyframe</a>[]|<a href="#api-SampleTrack">SampleTrack</a></code></p>
</details>

<details id="api-TransitionTrackOptions"><summary><code>TransitionTrackOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-TrackTime">TrackTime</a></code></td></tr>
<tr><th scope="row"><code>cue?</code></th><td><code><a href="#api-TrackTime">TrackTime</a></code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Seconds">Seconds</a></code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Easing">Easing</a></code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EnterOptions"><summary><code>EnterOptions</code></summary>
<p>Extends <code><a href="#api-TransitionTrackOptions">TransitionTrackOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from</code></th><td><code>table&lt;string, number&gt;</code></td></tr>
<tr><th scope="row"><code>to?</code></th><td><code>table&lt;string, number&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ExitOptions"><summary><code>ExitOptions</code></summary>
<p>Extends <code><a href="#api-TransitionTrackOptions">TransitionTrackOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code>table&lt;string, number&gt;</code></td></tr>
<tr><th scope="row"><code>to</code></th><td><code>table&lt;string, number&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ChainStep"><summary><code>ChainStep</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>delay?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>action?</code></th><td><code>fun(cue: <a href="/layercake/docs/animation-and-layout/#api-AnimationTimelineCue">AnimationTimelineCue</a>)</code></td></tr>
</tbody></table>
</details>

<details id="api-ChainOptions"><summary><code>ChainOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code><a href="#api-TrackTime">TrackTime</a></code></td></tr>
</tbody></table>
</details>

## Edit transition presets

<details id="api-TransitionOptions"><summary><code>TransitionOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Seconds. Defaults vary by preset. Tail Light Wipe uses 0.85 and Tunnel Rush and Magenta Flame use 1.</td></tr>
<tr><th scope="row"><code>cut_at?</code></th><td><code>number</code></td><td>Seconds from the transition start. Defaults to its midpoint.</td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>string|fun(progress: number): number</code></td><td></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;|&#x27;up&#x27;|&#x27;down&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>corner?</code></th><td><code>&#x27;top_left&#x27;|&#x27;top_right&#x27;|&#x27;bottom_left&#x27;|&#x27;bottom_right&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>axis?</code></th><td><code>&#x27;vertical&#x27;|&#x27;horizontal&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>blind_count?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>blur_radius?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td>Stinger, material or optical highlight color.</td></tr>
<tr><th scope="row"><code>core_color?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>burn_width?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td><td>Procedural transitions accept 0 to 65535. Default 1.</td></tr>
<tr><th scope="row"><code>edge_smoothness?</code></th><td><code>number</code></td><td>Edge feathering from 0 to 1. Enables the soft wipe.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td><td>Normalized origin from 0 to 1. Defaults to 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td><td>Normalized origin from 0 to 1. Defaults to 0.5.</td></tr>
<tr><th scope="row"><code>stripe_count?</code></th><td><code>integer</code></td><td>Between 1 and 64. Defaults to 10.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td><td>Degrees for angled/rotating patterns, shutters and camera frames.</td></tr>
<tr><th scope="row"><code>cell_size?</code></th><td><code>number</code></td><td>Cell scale relative to canvas height. Procedural transitions require 0.01 to 1.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code>number</code></td><td>Pattern/ripple frequency from 1 to 80. Defaults to 8.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td><td>Distortion, fragment/grain travel or rotation from 0 to 2. Defaults to 1.</td></tr>
<tr><th scope="row"><code>reverse?</code></th><td><code>boolean</code></td><td>Reveal the darkest areas first. Defaults to false.</td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code>integer</code></td><td>Tile columns or ribbon/fold/shred/flute/panel count from 1 to 64. Mirror Shards uses 3 to 24. Defaults to 8.</td></tr>
<tr><th scope="row"><code>rows?</code></th><td><code>integer</code></td><td>Tile/facet/weave rows or brush stroke count from 1 to 64. Defaults to 6.</td></tr>
<tr><th scope="row"><code>blade_count?</code></th><td><code>integer</code></td><td>Aperture blades from 3 to 12. Defaults to 6.</td></tr>
<tr><th scope="row"><code>curl_radius?</code></th><td><code>number</code></td><td>Page/ribbon/roller curl radius, 0.01 to 0.5. Defaults to 0.12.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td><td>Piece, grain, stroke, panel or reveal-cell delay from 0 to 0.8. Defaults to 0.35.</td></tr>
<tr><th scope="row"><code>perspective?</code></th><td><code>number</code></td><td>Cube, card or fold perspective from 0 to 1. Defaults to 0.6.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code>number</code></td><td>Material edge, fibre or fluid texture from 0 to 1. Defaults to 0.5.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code>number</code></td><td>Ember, beam and edge glow from 0 to 2. Defaults to 1.</td></tr>
<tr><th scope="row"><code>border_width?</code></th><td><code>number</code></td><td>Film-strip/frame border from 0 to 0.2 of its cross dimension. Defaults to 0.06.</td></tr>
<tr><th scope="row"><code>tab_size?</code></th><td><code>number</code></td><td>Jigsaw tab radius from 0 to 0.3 of a cell. Defaults to 0.18.</td></tr>
</tbody></table>
</details>

<details id="api-TransitionName"><summary><code>TransitionName</code></summary>
<p><code>&#x27;fade_in&#x27;|&#x27;crossfade&#x27;|&#x27;fade_through_black&#x27;|&#x27;slide_in&#x27;|&#x27;push&#x27;|&#x27;wipe&#x27;|&#x27;split_reveal&#x27;|&#x27;zoom_through&#x27;|&#x27;blur_dissolve&#x27;|&#x27;cut_on_flash&#x27;|&#x27;slide_away&#x27;|&#x27;diagonal_wipe&#x27;|&#x27;iris_reveal&#x27;|&#x27;radial_wipe&#x27;|&#x27;squeeze&#x27;|&#x27;blinds&#x27;|&#x27;luna_wipe&#x27;|&#x27;corner_push&#x27;|&#x27;blur_crossfade&#x27;|&#x27;film_burn&#x27;|&#x27;fade&#x27;|&#x27;disc&#x27;|&#x27;stripes&#x27;|&#x27;zoom&#x27;|&#x27;honeycomb&#x27;|&#x27;vortex&#x27;|&#x27;pixel&#x27;|&#x27;diamond&#x27;|&#x27;golden&#x27;|&#x27;melt&#x27;|&#x27;ink&#x27;|&#x27;ripple&#x27;|&#x27;aperture&#x27;|&#x27;voronoi&#x27;|&#x27;contour&#x27;|&#x27;dots&#x27;|&#x27;noise&#x27;|&#x27;luma&#x27;|&#x27;wind&#x27;|&#x27;grid_flip&#x27;|&#x27;page_curl&#x27;|&#x27;glitch&#x27;|&#x27;shatter&#x27;|&#x27;sand&#x27;|&#x27;ribbons&#x27;|&#x27;weave&#x27;|&#x27;zipper&#x27;|&#x27;brush&#x27;|&#x27;cube&#x27;|&#x27;tear&#x27;|&#x27;curtain&#x27;|&#x27;frost&#x27;|&#x27;waterline&#x27;|&#x27;crt&#x27;|&#x27;shuffle&#x27;|&#x27;film_strip&#x27;|&#x27;jigsaw&#x27;|&#x27;pinwheel&#x27;|&#x27;accordion&#x27;|&#x27;raindrop&#x27;|&#x27;smoke&#x27;|&#x27;cross_zoom&#x27;|&#x27;scanline&#x27;|&#x27;hex_flip&#x27;|&#x27;roller&#x27;|&#x27;burn_away&#x27;|&#x27;lightning&#x27;|&#x27;radar&#x27;|&#x27;shred&#x27;|&#x27;chevron&#x27;|&#x27;liquid&#x27;|&#x27;halftone&#x27;|&#x27;petals&#x27;|&#x27;shutter_dive&#x27;|&#x27;frame_pullback&#x27;|&#x27;whip_pan&#x27;|&#x27;lens_focus&#x27;|&#x27;chrome_sweep&#x27;|&#x27;prism_panels&#x27;|&#x27;satin_curtain&#x27;|&#x27;mirror_shards&#x27;|&#x27;triangle_tunnel&#x27;|&#x27;blink_cut&#x27;|&#x27;ribbon_thread&#x27;|&#x27;slash_split&#x27;|&#x27;paper_bloom&#x27;|&#x27;fluted_wipe&#x27;|&#x27;panel_cascade&#x27;|&#x27;cross_push&#x27;|&#x27;step_wipe&#x27;|&#x27;tail_light_wipe&#x27;|&#x27;tunnel_rush&#x27;|&#x27;magenta_flame&#x27;</code></p>
</details>

<details id="api-Transition"><summary><code>Transition</code></summary>
<p>Extends <code><a href="#api-TransitionOptions">TransitionOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind</code></th><td><code>&#x27;stinger&#x27;</code></td></tr>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cut_at</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>transition_style</code></th><td><code><a href="#api-TransitionName">TransitionName</a></code></td></tr>
<tr><th scope="row"><code>isolated_transition</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>build</code></th><td><code>fun(stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>)</code></td></tr>
</tbody></table>
</details>

<details id="api-TransitionPreset"><summary><code>TransitionPreset&lt;S&gt;</code></summary>
<p>Extends <code><a href="#api-Transition">Transition</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>transition_style</code></th><td><code>S</code></td></tr>
</tbody></table>
</details>

<details id="api-Transitions"><summary><code>Transitions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code><a href="#api-TransitionName">TransitionName</a>[]</code></td></tr>
<tr><th scope="row"><code>make</code></th><td><code>fun(name: <a href="#api-TransitionName">TransitionName</a>, options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-Transition">Transition</a></code></td></tr>
<tr><th scope="row"><code>fade_in</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;fade_in&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>crossfade</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;crossfade&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>fade_through_black</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;fade_through_black&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>slide_in</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;slide_in&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>push</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;push&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>split_reveal</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;split_reveal&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>zoom_through</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;zoom_through&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>blur_dissolve</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;blur_dissolve&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>cut_on_flash</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;cut_on_flash&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>slide_away</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;slide_away&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>diagonal_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;diagonal_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>iris_reveal</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;iris_reveal&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>radial_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;radial_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>squeeze</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;squeeze&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>blinds</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;blinds&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>luna_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;luna_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>corner_push</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;corner_push&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>blur_crossfade</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;blur_crossfade&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>film_burn</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;film_burn&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>fade</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;fade&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>disc</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;disc&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>stripes</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;stripes&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>zoom</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;zoom&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>honeycomb</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;honeycomb&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>vortex</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;vortex&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>pixel</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;pixel&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>diamond</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;diamond&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>golden</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;golden&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>melt</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;melt&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>ink</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;ink&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>ripple</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;ripple&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>aperture</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;aperture&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>voronoi</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;voronoi&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>contour</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;contour&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>dots</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;dots&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>noise</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;noise&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>luma</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;luma&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>wind</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;wind&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>grid_flip</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;grid_flip&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>page_curl</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;page_curl&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>glitch</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;glitch&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>shatter</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;shatter&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>sand</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;sand&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>ribbons</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;ribbons&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>weave</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;weave&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>zipper</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;zipper&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>brush</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;brush&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>cube</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;cube&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>tear</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;tear&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>curtain</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;curtain&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>frost</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;frost&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>waterline</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;waterline&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>crt</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;crt&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>shuffle</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;shuffle&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>film_strip</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;film_strip&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>jigsaw</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;jigsaw&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>pinwheel</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;pinwheel&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>accordion</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;accordion&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>raindrop</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;raindrop&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>smoke</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;smoke&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>cross_zoom</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;cross_zoom&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>scanline</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;scanline&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>hex_flip</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;hex_flip&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>roller</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;roller&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>burn_away</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;burn_away&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>lightning</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;lightning&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>radar</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;radar&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>shred</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;shred&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>chevron</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;chevron&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>liquid</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;liquid&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>halftone</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;halftone&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>petals</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;petals&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>shutter_dive</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;shutter_dive&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>frame_pullback</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;frame_pullback&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>whip_pan</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;whip_pan&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>lens_focus</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;lens_focus&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>chrome_sweep</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;chrome_sweep&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>prism_panels</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;prism_panels&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>satin_curtain</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;satin_curtain&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>mirror_shards</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;mirror_shards&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>triangle_tunnel</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;triangle_tunnel&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>blink_cut</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;blink_cut&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>ribbon_thread</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;ribbon_thread&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>slash_split</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;slash_split&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>paper_bloom</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;paper_bloom&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>fluted_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;fluted_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>panel_cascade</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;panel_cascade&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>cross_push</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;cross_push&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>step_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;step_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>tail_light_wipe</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;tail_light_wipe&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>tunnel_rush</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;tunnel_rush&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>magenta_flame</code></th><td><code>fun(options?: <a href="#api-TransitionOptions">TransitionOptions</a>): <a href="#api-TransitionPreset">TransitionPreset</a>&lt;&#x27;magenta_flame&#x27;&gt;</code></td></tr>
</tbody></table>
</details>
