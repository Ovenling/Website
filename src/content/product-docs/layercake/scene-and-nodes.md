---
title: "Scene graph and node API"
description: "Position layers, apply masks, and put a 3D scene inside a 2D composition."
order: 6
navigation:
  section: reference
  label: "Scene graph and nodes"
anchorRedirects:
  api-LegacyConstructors: "/layercake/docs/scene-and-nodes/#api-NodeConstructors"
---

## Attach and position layers

Use `scene.add:text { ... }` to add a text layer immediately. Groups and sequences also have an `add` table. When you’re building a list of `children` for a parent, use `Layercake.add:text { ... }` to define the layer before attaching it. Give it a `ref` to find it later in the parent’s `children` table. Use `name` for its label in Preview.

```lua
local panel = scene.add:group {
  x = 40,
  y = 28,
  width = 420,
  height = 120,
  children = {
    Layercake.add:text {
      ref = "heading",
      text = "Field notes",
      font_size = 48,
    },
  },
}
panel.children.heading:set {color = "#f4c477"}
```

Set positions in canvas pixels. Moving, scaling, or rotating a parent also affects its children. A blend mode controls how a layer mixes with the pixels beneath it. For a track matte, specify the layer ID and choose alpha or luma. Use `node:set` to change properties and `node:unset` to clear them.

## Draw a primitive

Use `scene.add:line` for a straight line and `scene.add:polygon` for a regular polygon. Set the line’s endpoints in local coordinates and give it a stroke so it’s visible. The line constructor returns a `Path` node. Use `Layercake.add` to define [shapes for Fireworks and Confetti Burst](/layercake/docs/effects-api/#api-BurstShape) or fill a parent’s `children` array.

```lua
local line = scene.add:line {
  x1 = 0,
  y1 = 0,
  x2 = 160,
  y2 = 80,
  stroke = "#f4c477",
  stroke_width = 4,
}
```

## Build a 3D viewport

Call `add.three_d:scene` on a 2D container to create a viewport. Use the viewport’s `add.three_d` table to add cameras, lights, meshes, models, groups, and sequences. Set 3D positions, rotations, and scales with vectors. You can place and blend the whole viewport like a 2D layer.

Use Vulkan or desktop OpenGL for 3D. Set `supersampling = 2` to draw the viewport at twice the resolution on each axis before compositing. The range is 1–4. To process the finished viewport on the GPU, [add it to a shader](/layercake/docs/filters-and-shaders/#apply-a-shader-to-a-3d-scene) as a child.

Import OBJ, glTF 2, or GLB files with `world.add.three_d:model {src = "assets/model.glb"}`. Keep textures, materials, and external buffers with the file. To play an embedded glTF clip, keep the returned node and call `model:set {animation = {clip = 1, time = ctx.time, loop = true}}` in the frame callback. Use the exact clip name or a one-based index. Set `animation = false` to return to the rest pose.

For shortcuts such as `scene:text`, see [NodeConstructors](#api-NodeConstructors). To apply a theme or build a layout from data, see the [component constructors](/layercake/docs/components-api/).

## Scene graph and constructor namespaces

<details id="api-AttachmentOptions"><summary><code>AttachmentOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>ref?</code></th><td><code>string</code></td><td>Name in the parent&#x27;s children table. Scoped to that parent.</td></tr>
<tr><th scope="row"><code>children?</code></th><td><code>(<a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;|<a href="/layercake/docs/components-api/#api-Component">Component</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;)[]</code></td><td>Ordered static definitions. Each attaches once.</td></tr>
</tbody></table>
</details>

<details id="api-NodePlacement"><summary><code>NodePlacement</code></summary>
<p>Extends <code><a href="#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td>Preview layer name. Independent of ref.</td></tr>
<tr><th scope="row"><code>layer_id?</code></th><td><code>string</code></td><td>Stable native layer identifier.</td></tr>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>anchor_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>anchor_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>scale_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>scale_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>skew_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>skew_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>z_index?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>visible?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>blend_mode?</code></th><td><code><a href="#api-BlendMode">BlendMode</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>track_matte?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>matte_mode?</code></th><td><code>&#x27;alpha&#x27;|&#x27;alpha-invert&#x27;|&#x27;luma&#x27;|&#x27;luma-invert&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>matte_visible?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>motion_blur?</code></th><td><code>boolean</code></td><td></td></tr>
<tr><th scope="row"><code>effects?</code></th><td><code><a href="/layercake/docs/effects-api/#api-EffectDescriptor">EffectDescriptor</a>[]</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-FlatNodeOptions"><summary><code>FlatNodeOptions</code></summary>
<p>Extends <code><a href="#api-NodePlacement">NodePlacement</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-NodeOptions"><summary><code>NodeOptions</code></summary>
<p>Extends <code><a href="#api-NodePlacement">NodePlacement</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code><a href="#api-Paint">Paint</a></code></td><td></td></tr>
<tr><th scope="row"><code>label_background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Connector-label background color. Transparent by default.</td></tr>
<tr><th scope="row"><code>label_background_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Connector-label background radius in pixels. Defaults to 0 and must be nonnegative.</td></tr>
<tr><th scope="row"><code>position?</code></th><td><code><a href="#api-Vector3">Vector3</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-Vector3">Vector3</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number|<a href="#api-Vector3">Vector3</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a></code></td><td></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number|<a href="#api-Vector3">Vector3</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a></code></td><td></td></tr>
<tr><th scope="row"><code>geometry?</code></th><td><code><a href="#api-MeshShape">MeshShape</a></code></td><td></td></tr>
<tr><th scope="row"><code>look_at?</code></th><td><code><a href="#api-Vector3">Vector3</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-Vector3">Vector3</a>&gt;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Children"><summary><code>Children</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[integer]</code></th><td><code><a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ContentSlots"><summary><code>ContentSlots</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>slots?</code></th><td><code>table&lt;string, (<a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;|<a href="/layercake/docs/components-api/#api-Component">Component</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;)[]&gt;</code></td><td>Named component content areas.</td></tr>
</tbody></table>
</details>

<details id="api-Node"><summary><code>Node&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-NodeConstructors">NodeConstructors</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>props</code></th><td><code>table&lt;string, any&gt;</code></td></tr>
<tr><th scope="row"><code>children</code></th><td><code>C</code></td></tr>
<tr><th scope="row"><code>add</code></th><td><code><a href="#api-Add">Add</a></code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, properties: <a href="#api-NodeOptions">NodeOptions</a>|<a href="/layercake/docs/text-and-geometry/#api-Point">Point</a>): self</code></td></tr>
<tr><th scope="row"><code>set_effect_params</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, index: integer, params: table&lt;string, <a href="/layercake/docs/filters-and-shaders/#api-ShaderParameter">ShaderParameter</a>|<a href="/layercake/docs/effects-api/#api-BurstShape">BurstShape</a>|false&gt;): self</code></td></tr>
<tr><th scope="row"><code>show</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, visible: boolean): self</code></td></tr>
<tr><th scope="row"><code>unset</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, ...: string): self</code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, kind: <a href="/layercake/docs/animation-and-layout/#api-LayoutKind">LayoutKind</a>, options?: <a href="/layercake/docs/animation-and-layout/#api-LayoutOptions">LayoutOptions</a>): self, <a href="/layercake/docs/animation-and-layout/#api-LayoutBounds">LayoutBounds</a>?</code></td></tr>
<tr><th scope="row"><code>import</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, tree: <a href="#api-NodeTree">NodeTree</a>): <a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>motion</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, animations: <a href="/layercake/docs/animation-and-layout/#api-MotionTrack">MotionTrack</a>|<a href="/layercake/docs/animation-and-layout/#api-MotionTrack">MotionTrack</a>[]): self</code></td></tr>
<tr><th scope="row"><code>cue</code></th><td><code>(fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/animation-and-layout/#api-CueOptions">CueOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-Cue">Cue</a>)|(fun(self: <a href="#api-Node">Node</a>, name: string): <a href="/layercake/docs/animation-and-layout/#api-Cue">Cue</a>)</code></td></tr>
<tr><th scope="row"><code>setup</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, callback: fun(stage: <a href="#api-Sequence">Sequence</a>)): self</code></td></tr>
<tr><th scope="row"><code>on_frame</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, callback: fun(ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>)): self</code></td></tr>
<tr><th scope="row"><code>animate</code></th><td><code>fun&lt;T&gt;(self: <a href="#api-Node">Node</a>, target: T, tracks: table&lt;string, <a href="/layercake/docs/lua-api/#api-PropertyTrack">PropertyTrack</a>&gt;): T</code></td></tr>
<tr><th scope="row"><code>enter</code></th><td><code>fun&lt;T&gt;(self: <a href="#api-Node">Node</a>, target: T, options: <a href="/layercake/docs/lua-api/#api-EnterOptions">EnterOptions</a>): T</code></td></tr>
<tr><th scope="row"><code>entrance</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, time: number, options?: <a href="/layercake/docs/animation-and-layout/#api-FrameTransitionOptions">FrameTransitionOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>exit</code></th><td><code>(fun&lt;T&gt;(self: <a href="#api-Node">Node</a>, target: T, options: <a href="/layercake/docs/lua-api/#api-ExitOptions">ExitOptions</a>): T)|(fun(self: <a href="#api-Node">Node</a>, time: number, options?: <a href="/layercake/docs/animation-and-layout/#api-FrameTransitionOptions">FrameTransitionOptions</a>): self)</code></td></tr>
<tr><th scope="row"><code>chain</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, steps: <a href="/layercake/docs/lua-api/#api-ChainStep">ChainStep</a>[], options?: <a href="/layercake/docs/lua-api/#api-ChainOptions">ChainOptions</a>): <a href="/layercake/docs/animation-and-layout/#api-AnimationTimeline">AnimationTimeline</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SpatialNode"><summary><code>SpatialNode&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>add</code></th><td><code><a href="#api-SpatialAdd">SpatialAdd</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Scene"><summary><code>Scene&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>sfx</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-SceneSfx">SceneSfx</a></code></td><td>Built-in SFX declared during setup, using scene-local seconds.</td></tr>
</tbody></table>
</details>

<details id="api-SequenceOptions"><summary><code>SequenceOptions</code></summary>
<p>Extends <code><a href="#api-NodeOptions">NodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td><td>Seconds relative to the enclosing sequence.</td></tr>
<tr><th scope="row"><code>setup?</code></th><td><code>fun(stage: <a href="#api-Sequence">Sequence</a>&lt;<a href="#api-Children">Children</a>&gt;): fun(ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>)?</code></td><td></td></tr>
<tr><th scope="row"><code>time_origin?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>hold_start?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>hold_end?</code></th><td><code>number</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Add"><summary><code>Add</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>three_d</code></th><td><code><a href="#api-ViewportAdd">ViewportAdd</a></code></td></tr>
<tr><th scope="row"><code>charts</code></th><td><code><a href="/layercake/docs/components-api/#api-ChartsAdd">ChartsAdd</a></code></td></tr>
<tr><th scope="row"><code>diagrams</code></th><td><code><a href="/layercake/docs/components-api/#api-DiagramsAdd">DiagramsAdd</a></code></td></tr>
<tr><th scope="row"><code>math</code></th><td><code><a href="/layercake/docs/components-api/#api-MathAdd">MathAdd</a></code></td></tr>
<tr><th scope="row"><code>component</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: table): <a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;</code>
<details class="docs-api-options" id="api-AddCustomComponentOptions">
<summary aria-label="Options (component)">Options</summary>
<p>Put the component first in the table. Use the remaining fields for its properties and <a href="#api-NodePlacement">placement options</a>.</p>
<p><a href="/layercake/docs/reusable-compositions/#make-a-reusable-layout">See a custom component example</a></p>
</details></td></tr>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-Add">Add</a>): string[]</code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, overrides: <a href="/layercake/docs/components-api/#api-ThemeOptions">ThemeOptions</a>): <a href="#api-Add">Add</a></code></td></tr>
<tr><th scope="row"><code>animated_image</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="/layercake/docs/media-and-particles/#api-AnimatedAssetOptions">AnimatedAssetOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>annotation</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="#api-AnnotationOptions">AnnotationOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>boolean</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-BooleanOptions">BooleanOptions</a>): <a href="#api-Boolean">Boolean</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>captions</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, cues: <a href="/layercake/docs/text-and-geometry/#api-CaptionCue">CaptionCue</a>[], attributes?: <a href="/layercake/docs/text-and-geometry/#api-CaptionOptions">CaptionOptions</a>): <a href="#api-RichText">RichText</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>clip</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-ClipOptions">ClipOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>code</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-CodeOptions">CodeOptions</a>): <a href="#api-Code">Code</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>ellipse</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-EllipseOptions">EllipseOptions</a>): <a href="/layercake/docs/components-api/#api-Ellipse">Ellipse</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-GroupOptions">GroupOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>image</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="/layercake/docs/media-and-particles/#api-ImageOptions">ImageOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>line</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="#api-LineOptions">LineOptions</a>): <a href="/layercake/docs/components-api/#api-Path">Path</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lottie</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="/layercake/docs/media-and-particles/#api-AnimatedAssetOptions">AnimatedAssetOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mask</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-MaskOptions">MaskOptions</a>): <a href="/layercake/docs/components-api/#api-Mask">Mask</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>media</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="/layercake/docs/media-and-particles/#api-MediaOptions">MediaOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>particle_emitter</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="/layercake/docs/media-and-particles/#api-ParticleEmitterOptions">ParticleEmitterOptions</a>, attributes?: <a href="#api-GroupOptions">GroupOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>particles</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="#api-ParticleFieldOptions">ParticleFieldOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-PathOptions">PathOptions</a>): <a href="/layercake/docs/components-api/#api-Path">Path</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>polygon</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-PolygonOptions">PolygonOptions</a>): <a href="#api-Polygon">Polygon</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rectangle</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-RectangleOptions">RectangleOptions</a>): <a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rich_text</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-RichTextOptions">RichTextOptions</a>): <a href="#api-RichText">RichText</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sequence</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="#api-SequenceOptions">SequenceOptions</a>): <a href="#api-Sequence">Sequence</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>shader</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="/layercake/docs/filters-and-shaders/#api-ShaderOptions">ShaderOptions</a>): <a href="#api-Shader">Shader</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>shadertoy</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="/layercake/docs/filters-and-shaders/#api-ShaderToyOptions">ShaderToyOptions</a>|string): <a href="#api-Shader">Shader</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>star</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-StarOptions">StarOptions</a>): <a href="#api-Star">Star</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>text</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options?: <a href="#api-TextOptions">TextOptions</a>): <a href="/layercake/docs/components-api/#api-Text">Text</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>vector</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="#api-VectorOptions">VectorOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>video</code></th><td><code>fun(self: <a href="#api-Add">Add</a>, options: <a href="/layercake/docs/media-and-particles/#api-VideoOptions">VideoOptions</a>): <a href="#api-Video">Video</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Definitions"><summary><code>Definitions</code></summary>
<p>Extends <code><a href="#api-Add">Add</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>three_d</code></th><td><code><a href="#api-ThreeDAdd">ThreeDAdd</a></code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(self: <a href="#api-Definitions">Definitions</a>, overrides: <a href="/layercake/docs/components-api/#api-ThemeOptions">ThemeOptions</a>): <a href="#api-Definitions">Definitions</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ThreeDAdd"><summary><code>ThreeDAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>): string[]</code></td></tr>
<tr><th scope="row"><code>camera</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options?: <a href="#api-CameraOptions">CameraOptions</a>): <a href="#api-Camera">Camera</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options?: <a href="#api-Group3DOptions">Group3DOptions</a>): <a href="#api-Group3D">Group3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>light</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options?: <a href="#api-LightOptions">LightOptions</a>): <a href="#api-Light">Light</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mesh</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options?: <a href="#api-MeshOptions">MeshOptions</a>): <a href="#api-Mesh">Mesh</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>model</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options: <a href="#api-ModelOptions">ModelOptions</a>): <a href="#api-Model">Model</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>scene</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options?: <a href="#api-Scene3DOptions">Scene3DOptions</a>): <a href="#api-Scene3D">Scene3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sequence</code></th><td><code>fun(self: <a href="#api-ThreeDAdd">ThreeDAdd</a>, options: <a href="#api-Sequence3DOptions">Sequence3DOptions</a>): <a href="#api-Sequence3D">Sequence3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ViewportAdd"><summary><code>ViewportAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scene</code></th><td><code>fun(self: <a href="#api-ViewportAdd">ViewportAdd</a>, options?: <a href="#api-Scene3DOptions">Scene3DOptions</a>): <a href="#api-Scene3D">Scene3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-ViewportAdd">ViewportAdd</a>): string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-SpatialAdd"><summary><code>SpatialAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>three_d</code></th><td><code><a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a></code></td></tr>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-SpatialAdd">SpatialAdd</a>): string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-SpatialChildrenAdd"><summary><code>SpatialChildrenAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>camera</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options?: <a href="#api-CameraOptions">CameraOptions</a>): <a href="#api-Camera">Camera</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options?: <a href="#api-Group3DOptions">Group3DOptions</a>): <a href="#api-Group3D">Group3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>light</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options?: <a href="#api-LightOptions">LightOptions</a>): <a href="#api-Light">Light</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mesh</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options?: <a href="#api-MeshOptions">MeshOptions</a>): <a href="#api-Mesh">Mesh</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>model</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options: <a href="#api-ModelOptions">ModelOptions</a>): <a href="#api-Model">Model</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sequence</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>, options: <a href="#api-Sequence3DOptions">Sequence3DOptions</a>): <a href="#api-Sequence3D">Sequence3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-SpatialChildrenAdd">SpatialChildrenAdd</a>): string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-NodeConstructors"><summary><code>NodeConstructors</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animated_image</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/media-and-particles/#api-AnimatedAssetOptions">AnimatedAssetOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>annotation</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-AnnotationOptions">AnnotationOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>beat_replace</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-BeatReplaceOptions">BeatReplaceOptions</a>): <a href="/layercake/docs/components-api/#api-BeatReplace">BeatReplace</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>bokeh_drift</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-BokehDriftOptions">BokehDriftOptions</a>): <a href="/layercake/docs/components-api/#api-BokehDrift">BokehDrift</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>boolean</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-BooleanOptions">BooleanOptions</a>): <a href="#api-Boolean">Boolean</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>camera</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-CameraOptions">CameraOptions</a>): <a href="#api-Camera">Camera</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>caption_relay</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-CaptionRelayOptions">CaptionRelayOptions</a>): <a href="/layercake/docs/components-api/#api-CaptionRelay">CaptionRelay</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>captions</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, cues: <a href="/layercake/docs/text-and-geometry/#api-CaptionCue">CaptionCue</a>[], attributes?: <a href="/layercake/docs/text-and-geometry/#api-CaptionOptions">CaptionOptions</a>): <a href="#api-RichText">RichText</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>chrome_insignia</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-ChromeInsigniaOptions">ChromeInsigniaOptions</a>): <a href="/layercake/docs/components-api/#api-ChromeInsignia">ChromeInsignia</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>clip</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-ClipOptions">ClipOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>code</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-CodeOptions">CodeOptions</a>): <a href="#api-Code">Code</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>counterpoint_type</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-CounterpointTypeOptions">CounterpointTypeOptions</a>): <a href="/layercake/docs/components-api/#api-CounterpointType">CounterpointType</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>credit_lockup</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-CreditLockupOptions">CreditLockupOptions</a>): <a href="/layercake/docs/components-api/#api-CreditLockup">CreditLockup</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>dash_indicators</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-DashIndicatorsOptions">DashIndicatorsOptions</a>): <a href="/layercake/docs/components-api/#api-DashIndicators">DashIndicators</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>defocus_exit</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-api/#api-DefocusExitOptions">DefocusExitOptions</a>): <a href="/layercake/docs/components-api/#api-DefocusExit">DefocusExit</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>ellipse</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-EllipseOptions">EllipseOptions</a>): <a href="/layercake/docs/components-api/#api-Ellipse">Ellipse</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>glint_text</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-GlintTextOptions">GlintTextOptions</a>): <a href="/layercake/docs/components-g-n/#api-GlintText">GlintText</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-GroupOptions">GroupOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>group3d</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-Group3DOptions">Group3DOptions</a>): <a href="#api-Group3D">Group3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>heart_lamps</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-HeartLampsOptions">HeartLampsOptions</a>): <a href="/layercake/docs/components-g-n/#api-HeartLamps">HeartLamps</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>image</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/media-and-particles/#api-ImageOptions">ImageOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lane_flow</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-LaneFlowOptions">LaneFlowOptions</a>): <a href="/layercake/docs/components-g-n/#api-LaneFlow">LaneFlow</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lens_ghosts</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-LensGhostsOptions">LensGhostsOptions</a>): <a href="/layercake/docs/components-g-n/#api-LensGhosts">LensGhosts</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>light</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-LightOptions">LightOptions</a>): <a href="#api-Light">Light</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>line</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-LineOptions">LineOptions</a>): <a href="/layercake/docs/components-api/#api-Path">Path</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lottie</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/media-and-particles/#api-AnimatedAssetOptions">AnimatedAssetOptions</a>): <a href="#api-Image">Image</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lyric_duet</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-LyricDuetOptions">LyricDuetOptions</a>): <a href="/layercake/docs/components-g-n/#api-LyricDuet">LyricDuet</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lyric_handoff</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-LyricHandoffOptions">LyricHandoffOptions</a>): <a href="/layercake/docs/components-g-n/#api-LyricHandoff">LyricHandoff</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mask</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-MaskOptions">MaskOptions</a>): <a href="/layercake/docs/components-api/#api-Mask">Mask</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>media</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/media-and-particles/#api-MediaOptions">MediaOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mesh</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-MeshOptions">MeshOptions</a>): <a href="#api-Mesh">Mesh</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mirror_title</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-MirrorTitleOptions">MirrorTitleOptions</a>): <a href="/layercake/docs/components-g-n/#api-MirrorTitle">MirrorTitle</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>model</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-ModelOptions">ModelOptions</a>): <a href="#api-Model">Model</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>neon_city</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-g-n/#api-NeonCityOptions">NeonCityOptions</a>): <a href="/layercake/docs/components-g-n/#api-NeonCity">NeonCity</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>orbit_rings</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-OrbitRingsOptions">OrbitRingsOptions</a>): <a href="/layercake/docs/components-o-z/#api-OrbitRings">OrbitRings</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>outline_offset</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-OutlineOffsetOptions">OutlineOffsetOptions</a>): <a href="/layercake/docs/components-o-z/#api-OutlineOffset">OutlineOffset</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>outline_tunnel</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-OutlineTunnelOptions">OutlineTunnelOptions</a>): <a href="/layercake/docs/components-o-z/#api-OutlineTunnel">OutlineTunnel</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>overhead_lanes</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-OverheadLanesOptions">OverheadLanesOptions</a>): <a href="/layercake/docs/components-o-z/#api-OverheadLanes">OverheadLanes</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>particle_emitter</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/media-and-particles/#api-ParticleEmitterOptions">ParticleEmitterOptions</a>, attributes?: <a href="#api-GroupOptions">GroupOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>particles</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-ParticleFieldOptions">ParticleFieldOptions</a>): <a href="/layercake/docs/components-api/#api-Clip">Clip</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-PathOptions">PathOptions</a>): <a href="/layercake/docs/components-api/#api-Path">Path</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>phosphor_title</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-PhosphorTitleOptions">PhosphorTitleOptions</a>): <a href="/layercake/docs/components-o-z/#api-PhosphorTitle">PhosphorTitle</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>pixel_crash</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-PixelCrashOptions">PixelCrashOptions</a>): <a href="/layercake/docs/components-o-z/#api-PixelCrash">PixelCrash</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>polygon</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-PolygonOptions">PolygonOptions</a>): <a href="#api-Polygon">Polygon</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>radar_text</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-RadarTextOptions">RadarTextOptions</a>): <a href="/layercake/docs/components-o-z/#api-RadarText">RadarText</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rearview_mirror</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-RearviewMirrorOptions">RearviewMirrorOptions</a>): <a href="/layercake/docs/components-o-z/#api-RearviewMirror">RearviewMirror</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rectangle</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-RectangleOptions">RectangleOptions</a>): <a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rich_text</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-RichTextOptions">RichTextOptions</a>): <a href="#api-RichText">RichText</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>road_reflections</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-RoadReflectionsOptions">RoadReflectionsOptions</a>): <a href="/layercake/docs/components-o-z/#api-RoadReflections">RoadReflections</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>scene3d</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-Scene3DOptions">Scene3DOptions</a>): <a href="#api-Scene3D">Scene3D</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sequence</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-SequenceOptions">SequenceOptions</a>): <a href="#api-Sequence">Sequence</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>shader</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/filters-and-shaders/#api-ShaderOptions">ShaderOptions</a>): <a href="#api-Shader">Shader</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>shadertoy</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/filters-and-shaders/#api-ShaderToyOptions">ShaderToyOptions</a>|string): <a href="#api-Shader">Shader</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sign_parallax</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SignParallaxOptions">SignParallaxOptions</a>): <a href="/layercake/docs/components-o-z/#api-SignParallax">SignParallax</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>speed_ribbons</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SpeedRibbonsOptions">SpeedRibbonsOptions</a>): <a href="/layercake/docs/components-o-z/#api-SpeedRibbons">SpeedRibbons</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>spiral_text</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SpiralTextOptions">SpiralTextOptions</a>): <a href="/layercake/docs/components-o-z/#api-SpiralText">SpiralText</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>split_caption</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SplitCaptionOptions">SplitCaptionOptions</a>): <a href="/layercake/docs/components-o-z/#api-SplitCaption">SplitCaption</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>split_headline</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SplitHeadlineOptions">SplitHeadlineOptions</a>): <a href="/layercake/docs/components-o-z/#api-SplitHeadline">SplitHeadline</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>star</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-StarOptions">StarOptions</a>): <a href="#api-Star">Star</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>star_punctuation</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-StarPunctuationOptions">StarPunctuationOptions</a>): <a href="/layercake/docs/components-o-z/#api-StarPunctuation">StarPunctuation</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>swing_charm</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SwingCharmOptions">SwingCharmOptions</a>): <a href="/layercake/docs/components-o-z/#api-SwingCharm">SwingCharm</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>syllable_stutter</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-SyllableStutterOptions">SyllableStutterOptions</a>): <a href="/layercake/docs/components-o-z/#api-SyllableStutter">SyllableStutter</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>text</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="#api-TextOptions">TextOptions</a>): <a href="/layercake/docs/components-api/#api-Text">Text</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>text_entrance</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/text-and-geometry/#api-TextEntranceOptions">TextEntranceOptions</a>): <a href="/layercake/docs/components-o-z/#api-TextEntrance">TextEntrance</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>trace_title</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-TraceTitleOptions">TraceTitleOptions</a>): <a href="/layercake/docs/components-o-z/#api-TraceTitle">TraceTitle</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>type_mosaic</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-TypeMosaicOptions">TypeMosaicOptions</a>): <a href="/layercake/docs/components-o-z/#api-TypeMosaic">TypeMosaic</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>type_shuttle</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-TypeShuttleOptions">TypeShuttleOptions</a>): <a href="/layercake/docs/components-o-z/#api-TypeShuttle">TypeShuttle</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>vector</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="#api-VectorOptions">VectorOptions</a>): <a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>video</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options: <a href="/layercake/docs/media-and-particles/#api-VideoOptions">VideoOptions</a>): <a href="#api-Video">Video</a>&lt;<a href="#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>wheel_glint</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-WheelGlintOptions">WheelGlintOptions</a>): <a href="/layercake/docs/components-o-z/#api-WheelGlint">WheelGlint</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>zipper_title</code></th><td><code>fun(self: <a href="#api-Node">Node</a>, options?: <a href="/layercake/docs/components-o-z/#api-ZipperTitleOptions">ZipperTitleOptions</a>): <a href="/layercake/docs/components-o-z/#api-ZipperTitle">ZipperTitle</a>&lt;<a href="#api-Children">Children</a>, <a href="/layercake/docs/components-api/#api-Parts">Parts</a>&gt;</code></td></tr>
</tbody></table>
</details>

## Layer contents and compositing

<details id="api-NodeTree"><summary><code>NodeTree</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>string</code></td><td>Built-in primitive name.</td></tr>
<tr><th scope="row"><code>props?</code></th><td><code>table&lt;string, unknown&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>children?</code></th><td><code><a href="#api-NodeTree">NodeTree</a>[]</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-BlendMode"><summary><code>BlendMode</code></summary>
<p><code>&#x27;normal&#x27;|&#x27;multiply&#x27;|&#x27;screen&#x27;|&#x27;overlay&#x27;|&#x27;darken&#x27;|&#x27;lighten&#x27;|&#x27;color-dodge&#x27;|&#x27;color-burn&#x27;|&#x27;hard-light&#x27;|&#x27;soft-light&#x27;|&#x27;difference&#x27;|&#x27;exclusion&#x27;|&#x27;add&#x27;|&#x27;plus&#x27;|&#x27;subtract&#x27;</code></p>
</details>

<details id="api-Paint"><summary><code>Paint</code></summary>
<p><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></p>
</details>

<details id="api-ShaderUniform"><summary><code>ShaderUniform</code></summary>
<p><code>number|string|boolean|number[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number[]&gt;</code></p>
</details>

<details id="api-ShaderParams"><summary><code>ShaderParams</code></summary>
<p><code>table&lt;string, <a href="#api-ShaderUniform">ShaderUniform</a>&gt;</code></p>
</details>

## Layer types and their options

<details id="api-MeshShape"><summary><code>MeshShape</code></summary>
<p><code>&#x27;box&#x27;|&#x27;sphere&#x27;|&#x27;cylinder&#x27;|&#x27;cone&#x27;|&#x27;plane&#x27;</code></p>
</details>

<details id="api-GroupOptions"><summary><code>GroupOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
</details>

<details id="api-ShapeOptions"><summary><code>ShapeOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fill?</code></th><td><code><a href="#api-Paint">Paint</a></code></td></tr>
<tr><th scope="row"><code>stroke?</code></th><td><code><a href="#api-Paint">Paint</a></code></td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>stroke_cap?</code></th><td><code>&#x27;flat&#x27;|&#x27;square&#x27;|&#x27;round&#x27;|&#x27;butt&#x27;</code></td></tr>
<tr><th scope="row"><code>stroke_join?</code></th><td><code>&#x27;miter&#x27;|&#x27;bevel&#x27;|&#x27;round&#x27;</code></td></tr>
<tr><th scope="row"><code>trim_start?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>trim_end?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>trim_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_start_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_start_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_end_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_end_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_center_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_center_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gradient_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>shadow_color?</code></th><td><code><a href="#api-Paint">Paint</a></code></td></tr>
<tr><th scope="row"><code>shadow_blur?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>shadow_offset_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>shadow_offset_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>stroke_dash_array?</code></th><td><code>string|number[]</code></td></tr>
<tr><th scope="row"><code>stroke_dash_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-RectangleOptions"><summary><code>RectangleOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="#api-Paint">Paint</a></code></td></tr>
<tr><th scope="row"><code>border_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EllipseOptions"><summary><code>EllipseOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
</details>

<details id="api-LineOptions"><summary><code>LineOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x1</code></th><td><code>number</code></td><td>Start x coordinate.</td></tr>
<tr><th scope="row"><code>y1</code></th><td><code>number</code></td><td>Start y coordinate.</td></tr>
<tr><th scope="row"><code>x2</code></th><td><code>number</code></td><td>End x coordinate.</td></tr>
<tr><th scope="row"><code>y2</code></th><td><code>number</code></td><td>End y coordinate.</td></tr>
</tbody></table>
</details>

<details id="api-PathOptions"><summary><code>PathOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>data?</code></th><td><code>string|<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a>&gt;</code></td></tr>
<tr><th scope="row"><code>fill_rule?</code></th><td><code>&#x27;nonzero&#x27;|&#x27;evenodd&#x27;|&#x27;winding&#x27;|&#x27;odd-even&#x27;</code></td></tr>
<tr><th scope="row"><code>stroke_miter_limit?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-PolygonOptions"><summary><code>PolygonOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>points?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Number of vertices.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Distance from the center to a vertex, in pixels.</td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Corner rounding.</td></tr>
<tr><th scope="row"><code>shape_rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>The polygon’s orientation in degrees.</td></tr>
</tbody></table>
</details>

<details id="api-StarOptions"><summary><code>StarOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>points?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>inner_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>outer_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>inner_roundness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>outer_roundness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TextOptions"><summary><code>TextOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_style?</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>font_stretch?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_ligatures?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>letter_spacing?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>max_lines?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;|&#x27;justify&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>vertical_align?</code></th><td><code>&#x27;top&#x27;|&#x27;center&#x27;|&#x27;bottom&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>wrap?</code></th><td><code>&#x27;none&#x27;|&#x27;word&#x27;|&#x27;anywhere&#x27;|&#x27;word_or_anywhere&#x27;|&#x27;word-or-anywhere&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>selector?</code></th><td><code><a href="#api-TextSelector">TextSelector</a></code></td></tr>
<tr><th scope="row"><code>selector_unit?</code></th><td><code>&#x27;character&#x27;|&#x27;word&#x27;|&#x27;line&#x27;</code></td></tr>
<tr><th scope="row"><code>selector_start?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selector_end?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selector_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selector_smoothness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selector_background_transition?</code></th><td><code>&#x27;fade&#x27;|&#x27;move&#x27;</code></td></tr>
<tr><th scope="row"><code>selector_background_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_tracking?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>animate_background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>animate_background_padding_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_background_padding_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate_background_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>outline_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>outline_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>background_padding_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>background_padding_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>background_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SelectorTimestamp"><summary><code>SelectorTimestamp</code></summary>
<p><code>number|<a href="/layercake/docs/animation-and-layout/#api-Seconds">Seconds</a></code></p>
</details>

<details id="api-TextSelector"><summary><code>TextSelector</code></summary>
<p><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|table&lt;integer, <a href="#api-SelectorTimestamp">SelectorTimestamp</a>|<a href="#api-SelectorTimestamp">SelectorTimestamp</a>[]&gt;</code></p>
</details>

<details id="api-RichTextOptions"><summary><code>RichTextOptions</code></summary>
<p>Extends <code><a href="#api-TextOptions">TextOptions</a></code>.</p>
</details>

<details id="api-MaskOptions"><summary><code>MaskOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>mode?</code></th><td><code>&#x27;intersect&#x27;|&#x27;add&#x27;|&#x27;subtract&#x27;|&#x27;exclude&#x27;</code></td></tr>
<tr><th scope="row"><code>shape?</code></th><td><code>&#x27;Rectangle&#x27;|&#x27;Ellipse&#x27;|&#x27;Path&#x27;</code></td></tr>
<tr><th scope="row"><code>data?</code></th><td><code>string|<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>mask_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>expansion?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BooleanOptions"><summary><code>BooleanOptions</code></summary>
<p>Extends <code><a href="#api-ShapeOptions">ShapeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>operation?</code></th><td><code>&#x27;union&#x27;|&#x27;subtract&#x27;|&#x27;intersect&#x27;|&#x27;xor&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipOptions"><summary><code>ClipOptions</code></summary>
<p>Extends <code><a href="#api-GroupOptions">GroupOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>shape?</code></th><td><code>&#x27;Rectangle&#x27;|&#x27;Ellipse&#x27;|&#x27;Path&#x27;</code></td></tr>
<tr><th scope="row"><code>data?</code></th><td><code>string|<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CodeOptions"><summary><code>CodeOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>code?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>language?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>theme?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>tab_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>padding_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>padding_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>background_opacity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-PlaybackOptions"><summary><code>PlaybackOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>trim_before?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>trim_after?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>playback_rate?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>loop?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-VideoPlaybackOptions"><summary><code>VideoPlaybackOptions</code></summary>
<p>Extends <code><a href="#api-PlaybackOptions">PlaybackOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>volume?</code></th><td><code>number|fun(ctx: <a href="/layercake/docs/lua-api/#api-Context">Context</a>): number</code></td></tr>
<tr><th scope="row"><code>muted?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>fade_in?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fade_out?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-VectorOptions"><summary><code>VectorOptions</code></summary>
<p>Extends <code><a href="#api-GroupOptions">GroupOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>capacity?</code></th><td><code>integer</code></td><td>Maximum number of retained SVG layers.</td></tr>
</tbody></table>
</details>

<details id="api-AnnotationOptions"><summary><code>AnnotationOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;arrow&#x27;|&#x27;circle&#x27;|&#x27;ellipse&#x27;|&#x27;highlight&#x27;|&#x27;callout&#x27;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hand_drawn?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>string|number</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>text_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>label_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>label_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>head_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fill_opacity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>reveal_content_after_draw?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>animate?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ParticleFieldOptions"><summary><code>ParticleFieldOptions</code></summary>
<p>Extends <code><a href="#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>effects?</code></th><td><code><a href="/layercake/docs/effects-api/#api-EffectDescriptor">EffectDescriptor</a>[]</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scale_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>anchor_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>anchor_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>capacity?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>style?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-MotionStyle">MotionStyle</a>&lt;&#x27;particles&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-ReactiveTime">ReactiveTime</a></code></td></tr>
<tr><th scope="row"><code>cue?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-Cue">Cue</a></code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-ReactiveTime">ReactiveTime</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Vector3XYZ"><summary><code>Vector3XYZ</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>z</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Vector3Tuple"><summary><code>Vector3Tuple</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[1]</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>[2]</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>[3]</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Vector3"><summary><code>Vector3</code></summary>
<p><code><a href="#api-Vector3XYZ">Vector3XYZ</a>|<a href="#api-Vector3Tuple">Vector3Tuple</a></code></p>
</details>

<details id="api-Vector3Value"><summary><code>Vector3Value</code></summary>
<p><code><a href="#api-Vector3">Vector3</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-Vector3">Vector3</a>&gt;</code></p>
</details>

<details id="api-Scene3DOptions"><summary><code>Scene3DOptions</code></summary>
<p>Extends <code><a href="#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>background?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>transparent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>supersampling?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>light_probe?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>probe_exposure?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>specular_aa?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>antialiasing?</code></th><td><code>&#x27;msaa&#x27;|&#x27;ssaa&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Group3DOptions"><summary><code>Group3DOptions</code></summary>
<p>Extends <code><a href="#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>position?</code></th><td><code><a href="#api-Vector3Value">Vector3Value</a></code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="#api-Vector3Value">Vector3Value</a></code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number|<a href="#api-Vector3Value">Vector3Value</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>visible?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Sequence3DOptions"><summary><code>Sequence3DOptions</code></summary>
<p>Extends <code><a href="#api-Group3DOptions">Group3DOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>setup?</code></th><td><code>fun(stage: <a href="#api-Sequence3D">Sequence3D</a>&lt;<a href="#api-Children">Children</a>&gt;): <a href="/layercake/docs/lua-api/#api-FrameCallback">FrameCallback</a>?</code></td></tr>
<tr><th scope="row"><code>time_origin?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hold_start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hold_end?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CameraOptions"><summary><code>CameraOptions</code></summary>
<p>Extends <code><a href="#api-Group3DOptions">Group3DOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>projection?</code></th><td><code>&#x27;perspective&#x27;|&#x27;orthographic&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>look_at?</code></th><td><code><a href="#api-Vector3Value">Vector3Value</a></code></td></tr>
<tr><th scope="row"><code>fov?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>near?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>far?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>zoom?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>active?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MeshMaterial"><summary><code>MeshMaterial</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>metalness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>emissive?</code></th><td><code><a href="#api-Vector3Value">Vector3Value</a></code></td></tr>
<tr><th scope="row"><code>unlit?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>double_sided?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>texture?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>normal_map?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>roughness_map?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>metalness_map?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MeshOptions"><summary><code>MeshOptions</code></summary>
<p>Extends <code><a href="#api-Group3DOptions">Group3DOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>geometry?</code></th><td><code><a href="#api-MeshShape">MeshShape</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>material?</code></th><td><code><a href="#api-MeshMaterial">MeshMaterial</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-MeshMaterial">MeshMaterial</a>&gt;</code></td></tr>
<tr><th scope="row"><code>cast_shadow?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>receive_shadow?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ModelAnimation"><summary><code>ModelAnimation</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>clip?</code></th><td><code>string|integer</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>loop?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ModelPatch"><summary><code>ModelPatch</code></summary>
<p>Extends <code><a href="#api-Group3DOptions">Group3DOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>animation?</code></th><td><code><a href="#api-ModelAnimation">ModelAnimation</a>|false</code></td></tr>
</tbody></table>
</details>

<details id="api-ModelOptions"><summary><code>ModelOptions</code></summary>
<p>Extends <code><a href="#api-ModelPatch">ModelPatch</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-LightOptions"><summary><code>LightOptions</code></summary>
<p>Extends <code><a href="#api-Group3DOptions">Group3DOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;directional&#x27;|&#x27;point&#x27;|&#x27;spot&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>ambient?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>shadows?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>shadow_strength?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>inner_angle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

## Native layer handles

<details id="api-Boolean"><summary><code>Boolean&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Boolean&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Camera"><summary><code>Camera&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Camera3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Camera">Camera</a>, properties: <a href="#api-CameraOptions">CameraOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Code"><summary><code>Code&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Group&#x27;</code></td></tr>
<tr><th scope="row"><code>lines</code></th><td><code><a href="/layercake/docs/components-api/#api-Group">Group</a>&lt;<a href="#api-Children">Children</a>&gt;[]</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Code">Code</a>, properties: <a href="#api-CodeOptions">CodeOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Group3D"><summary><code>Group3D&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Group3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Group3D">Group3D</a>, properties: <a href="#api-Group3DOptions">Group3DOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Image"><summary><code>Image&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Image&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Light"><summary><code>Light&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Light3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Light">Light</a>, properties: <a href="#api-LightOptions">LightOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Mesh"><summary><code>Mesh&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Mesh3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Mesh">Mesh</a>, properties: <a href="#api-MeshOptions">MeshOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Model"><summary><code>Model&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Model3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Model">Model</a>, properties: <a href="#api-ModelPatch">ModelPatch</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-RichText"><summary><code>RichText&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;RichText&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Scene3D"><summary><code>Scene3D&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Scene3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Scene3D">Scene3D</a>, properties: <a href="#api-Scene3DOptions">Scene3DOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Sequence"><summary><code>Sequence&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Group&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>sfx</code></th><td><code><a href="/layercake/docs/media-and-particles/#api-SceneSfx">SceneSfx</a></code></td><td>Built-in SFX declared during setup, using sequence-local seconds.</td></tr>
</tbody></table>
</details>

<details id="api-Sequence3D"><summary><code>Sequence3D&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-SpatialNode">SpatialNode</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Group3D&#x27;</code></td></tr>
<tr><th scope="row"><code>set</code></th><td><code>fun(self: <a href="#api-Sequence3D">Sequence3D</a>, properties: <a href="#api-Group3DOptions">Group3DOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Shader"><summary><code>Shader&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Shader&#x27;</code></td></tr>
<tr><th scope="row"><code>set_params</code></th><td><code>fun(self: <a href="#api-Shader">Shader</a>, params: <a href="#api-ShaderParams">ShaderParams</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-Polygon"><summary><code>Polygon&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Polygon&#x27;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Star"><summary><code>Star&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Star&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Video"><summary><code>Video&lt;C&gt;</code></summary>
<p>Extends <code><a href="#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Video&#x27;</code></td></tr>
</tbody></table>
</details>

## Scene graph fields and values

<details id="api-PuzzleTileContent"><summary><code>PuzzleTileContent</code></summary>
<p><code>fun(slot: <a href="#api-Node">Node</a>&lt;<a href="#api-Children">Children</a>&gt;, width: number, height: number, tile_id: integer)</code></p>
</details>

<details id="api-ScopeWave"><summary><code>ScopeWave</code></summary>
<p><code>&#x27;sine&#x27;|&#x27;square&#x27;|&#x27;triangle&#x27;|&#x27;saw&#x27;</code></p>
</details>
