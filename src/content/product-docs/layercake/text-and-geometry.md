---
title: "Text, captions, and geometry API"
description: "Shape and measure text, animate captions, build paths, and connect diagrams."
order: 8
navigation:
  section: reference
  label: "Text and geometry"
anchorRedirects:
  api-LegacyTextEntranceOptions: "/layercake/docs/text-and-geometry/#api-TextEntranceOptions"
---

## Text, paths, and captions

Use a Text node for a label and RichText for a formatted document. The Text helpers measure, fit, and shape text. Choose a style from `Layercake.text_entrance` to bring in a title one character, word, or line at a time, or all at once.

Put the settings for a particular entrance inside its `style` constructor. `Layercake.text_entrance.styles` lists the available names. The animation follows the scene clock automatically.

```lua
scene:text_entrance {
  text = "Field notes",
  x = 40, y = 80,
  font_size = 64,
  style = Layercake.text_entrance.line_led_reveal {
    mark_width = 5, gap = 16,
  },
}
```

Start a path with `Layercake.path()`. Add straight lines, quadratic curves, or cubic curves, then draw the path as a shape or sample a point along it using a value from 0 to 1.

```lua
local curve = Layercake.path()
  :move_to(40, 100)
  :cubic_to(140, 10, 240, 190, 340, 100)

scene.add:path {
  data = curve,
  stroke = "#f0aa68",
  stroke_width = 4,
}
```

Give each caption a start and end time. It appears at the start and disappears at the end. You can also time individual words. Use CaptionTrack for a reusable caption layer, or read the current captions with `Layercake.captions` and place them in your own layout.

## Path operations

<details id="api-PathGeometry"><summary><code>PathGeometry</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>clear</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>move_to</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, x: number, y: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>line_to</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, x: number, y: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>quad_to</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, cx: number, cy: number, x: number, y: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>cubic_to</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>close</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>length</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>): number</code></td><td></td></tr>
<tr><th scope="row"><code>clone</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td></td></tr>
<tr><th scope="row"><code>bounds</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathBounds">PathBounds</a></code></td><td></td></tr>
<tr><th scope="row"><code>contains_rect</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, x: number, y: number, width: number, height: number): boolean</code></td><td>Tests the entire filled rectangle, including holes.</td></tr>
<tr><th scope="row"><code>united</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, other: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td>New path. Sources unchanged.</td></tr>
<tr><th scope="row"><code>subtracted</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, other: <a href="#api-PathGeometry">PathGeometry</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td>New path. Sources unchanged.</td></tr>
<tr><th scope="row"><code>clip_rect</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, x: number, y: number, width: number, height: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td>New path containing the rectangular intersection.</td></tr>
<tr><th scope="row"><code>transformed</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, transform: <a href="#api-PathTransform">PathTransform</a>): <a href="#api-PathGeometry">PathGeometry</a></code></td><td>New path with the scene transform applied.</td></tr>
<tr><th scope="row"><code>rotate_x</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, angle: number, cx: number, cy: number, perspective?: number, plane_depth?: number, hinge_depth?: number): <a href="#api-PathGeometry">PathGeometry</a></code></td><td>Project a face around its horizontal hinge. Returns new geometry.</td></tr>
<tr><th scope="row"><code>sample</code></th><td><code>fun(self: <a href="#api-PathGeometry">PathGeometry</a>, progress: number, options?: <a href="#api-PathSampleOptions">PathSampleOptions</a>): <a href="#api-PathSample">PathSample</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-PathBounds"><summary><code>PathBounds</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-PathTransform"><summary><code>PathTransform</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>scale_x?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>scale_y?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td><td>Degrees around the anchor.</td></tr>
<tr><th scope="row"><code>anchor_x?</code></th><td><code>number</code></td><td>Anchor in local pixels.</td></tr>
<tr><th scope="row"><code>anchor_y?</code></th><td><code>number</code></td><td>Anchor in local pixels.</td></tr>
</tbody></table>
</details>

## Geometry helpers

<details id="api-Point"><summary><code>Point</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Size"><summary><code>Size</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Box"><summary><code>Box</code></summary>
<p>Extends <code><a href="#api-Size">Size</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ConnectorAnchor"><summary><code>ConnectorAnchor</code></summary>
<p>Extends <code><a href="#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>anchor_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>anchor_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ConnectorOptions"><summary><code>ConnectorOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;straight&#x27;|&#x27;elbow&#x27;|&#x27;curve&#x27;</code></td></tr>
<tr><th scope="row"><code>axis?</code></th><td><code>&#x27;horizontal&#x27;|&#x27;vertical&#x27;</code></td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>arrowheads?</code></th><td><code>&#x27;none&#x27;|&#x27;start&#x27;|&#x27;end&#x27;|&#x27;both&#x27;</code></td></tr>
<tr><th scope="row"><code>head_length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>head_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>animation?</code></th><td><code>&#x27;none&#x27;|&#x27;dashes&#x27;|&#x27;circle&#x27;|&#x27;rectangle&#x27;|&#x27;rhombus&#x27;</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;forward&#x27;|&#x27;reverse&#x27;|&#x27;center-out&#x27;|&#x27;center-in&#x27;</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>period?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>dash_length?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-DiagramShape"><summary><code>DiagramShape</code></summary>
<p><code>&#x27;rounded_rectangle&#x27;|&#x27;capsule&#x27;|&#x27;diamond&#x27;|&#x27;parallelogram&#x27;|&#x27;trapezoid&#x27;|&#x27;hexagon&#x27;|&#x27;cylinder&#x27;|&#x27;document&#x27;|&#x27;cloud&#x27;|&#x27;callout&#x27;|&#x27;arrow&#x27;|&#x27;chevron&#x27;</code></p>
</details>

<details id="api-DiagramShapeOptions"><summary><code>DiagramShapeOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>inset?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>shaft?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>tail?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-GeometryMorphOptions"><summary><code>GeometryMorphOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-MorphLayer"><summary><code>MorphLayer</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>data</code></th><td><code><a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>fill</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-GeometryMorph"><summary><code>GeometryMorph</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>sample</code></th><td><code>fun(self: <a href="#api-GeometryMorph">GeometryMorph</a>, progress: number): <a href="#api-MorphLayer">MorphLayer</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-MorphSource"><summary><code>MorphSource</code></summary>
<p><code><a href="#api-PathGeometry">PathGeometry</a>|string|<a href="#api-MorphLayer">MorphLayer</a>[]</code></p>
</details>

<details id="api-Geometry"><summary><code>Geometry</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>polyline</code></th><td><code>fun(points: number[], closed?: boolean): <a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>connector</code></th><td><code>fun(from: <a href="#api-ConnectorAnchor">ConnectorAnchor</a>, to: <a href="#api-ConnectorAnchor">ConnectorAnchor</a>, options?: <a href="#api-ConnectorOptions">ConnectorOptions</a>): <a href="#api-PathGeometry">PathGeometry</a>, <a href="#api-PathGeometry">PathGeometry</a>, <a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>diagram_shape</code></th><td><code>fun(kind: <a href="#api-DiagramShape">DiagramShape</a>, options?: <a href="#api-DiagramShapeOptions">DiagramShapeOptions</a>): <a href="#api-PathGeometry">PathGeometry</a>, <a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>morph</code></th><td><code>fun(from: <a href="#api-MorphSource">MorphSource</a>, to: <a href="#api-MorphSource">MorphSource</a>, options?: <a href="#api-GeometryMorphOptions">GeometryMorphOptions</a>): <a href="#api-GeometryMorph">GeometryMorph</a></code></td></tr>
</tbody></table>
</details>

<details id="api-PathSampleOptions"><summary><code>PathSampleOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>constant_speed?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>rotate?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>rotation_offset?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-PathSample"><summary><code>PathSample</code></summary>
<p>Extends <code><a href="#api-Point">Point</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

## Text and typography helpers

<details id="api-TextRevealMode"><summary><code>TextRevealMode</code></summary>
<p><code>&#x27;character&#x27;|&#x27;word&#x27;</code></p>
</details>

<details id="api-TypewriterOptions"><summary><code>TypewriterOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>mode?</code></th><td><code><a href="#api-TextRevealMode">TextRevealMode</a></code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cursor?</code></th><td><code>boolean|string</code></td></tr>
<tr><th scope="row"><code>cursor_period?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cursor_duty?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-TextFontOptions"><summary><code>TextFontOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_style?</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;</code></td></tr>
<tr><th scope="row"><code>font_ligatures?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>letter_spacing?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-TextShapeOptions"><summary><code>TextShapeOptions</code></summary>
<p>Extends <code><a href="#api-TextFontOptions">TextFontOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_stretch?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-TextMeasureOptions"><summary><code>TextMeasureOptions</code></summary>
<p>Extends <code><a href="#api-TextFontOptions">TextFontOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>wrap?</code></th><td><code>&#x27;word&#x27;|&#x27;none&#x27;</code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max_lines?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-TextFitOptions"><summary><code>TextFitOptions</code></summary>
<p>Extends <code><a href="#api-TextMeasureOptions">TextMeasureOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>min_font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>ellipsis?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-RichTextMeasureOptions"><summary><code>RichTextMeasureOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-RichTextMetrics"><summary><code>RichTextMetrics</code></summary>
<p>Extends <code><a href="#api-Size">Size</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_size</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>line_height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fits</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TextMetrics"><summary><code>TextMetrics</code></summary>
<p>Extends <code><a href="#api-RichTextMetrics">RichTextMetrics</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>truncated</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>lines</code></th><td><code>string[]</code></td></tr>
</tbody></table>
</details>

<details id="api-FittedText"><summary><code>FittedText</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-TextOptions">TextOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_family</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_weight</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_style</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;</code></td></tr>
<tr><th scope="row"><code>font_ligatures</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>letter_spacing</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>line_height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>wrap</code></th><td><code>&#x27;none&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-TextShapeUnit"><summary><code>TextShapeUnit</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cursor_start</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cursor_end</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code><a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TextShapes"><summary><code>TextShapes</code></summary>
<p>Extends <code><a href="#api-Size">Size</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>ascent</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>line_ascent</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>ink_bounds</code></th><td><code><a href="#api-PathBounds">PathBounds</a></code></td></tr>
<tr><th scope="row"><code>font_family</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code><a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>glyphs</code></th><td><code><a href="#api-TextShapeUnit">TextShapeUnit</a>[]</code></td></tr>
<tr><th scope="row"><code>words</code></th><td><code><a href="#api-TextShapeUnit">TextShapeUnit</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-NumberFormatOptions"><summary><code>NumberFormatOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>decimals?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>grouping?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>percent?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>decimal_separator?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>group_separator?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>prefix?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>suffix?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-NumberFormat"><summary><code>NumberFormat</code></summary>
<p><code><a href="#api-NumberFormatOptions">NumberFormatOptions</a></code></p>
</details>

<details id="api-CounterOptions"><summary><code>CounterOptions</code></summary>
<p>Extends <code><a href="#api-NumberFormatOptions">NumberFormatOptions</a></code>, <code><a href="/layercake/docs/animation-and-layout/#api-FadeOptions">FadeOptions</a></code>.</p>
</details>

<details id="api-CodeHighlightOptions"><summary><code>CodeHighlightOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>language?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>theme?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>tab_size?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-CodeHighlightToken"><summary><code>CodeHighlightToken</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>offset</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>type</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>length</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>color</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>bold</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>italic</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>underline</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>strike</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-CodeHighlightLine"><summary><code>CodeHighlightLine</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>html</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>tokens</code></th><td><code><a href="#api-CodeHighlightToken">CodeHighlightToken</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-CodeHighlighting"><summary><code>CodeHighlighting</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>language</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>theme</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>foreground</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>background</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>lines</code></th><td><code><a href="#api-CodeHighlightLine">CodeHighlightLine</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaOptions"><summary><code>FormulaOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>display?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>separate_terms?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>textcolors?</code></th><td><code>table&lt;string, string|false&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaPath"><summary><code>FormulaPath</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>path</code></th><td><code><a href="#api-PathGeometry">PathGeometry</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaSegment"><summary><code>FormulaSegment</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>bounds</code></th><td><code><a href="#api-PathBounds">PathBounds</a></code></td></tr>
<tr><th scope="row"><code>paths</code></th><td><code><a href="#api-FormulaPath">FormulaPath</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaGeometry"><summary><code>FormulaGeometry</code></summary>
<p>Extends <code><a href="#api-Size">Size</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>baseline</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>paths</code></th><td><code><a href="#api-FormulaPath">FormulaPath</a>[]</code></td></tr>
<tr><th scope="row"><code>by_id</code></th><td><code>table&lt;string, <a href="#api-PathBounds">PathBounds</a>&gt;</code></td></tr>
<tr><th scope="row"><code>segments?</code></th><td><code><a href="#api-FormulaSegment">FormulaSegment</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-TextHelpers"><summary><code>TextHelpers</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text_reveal</code></th><td><code>fun(text: string, progress: number, mode?: <a href="#api-TextRevealMode">TextRevealMode</a>): string</code></td></tr>
<tr><th scope="row"><code>typewriter</code></th><td><code>fun(text: string, time: number, options?: <a href="#api-TypewriterOptions">TypewriterOptions</a>): string</code></td></tr>
<tr><th scope="row"><code>cursor_blink</code></th><td><code>fun(time: number, period?: number, duty?: number): boolean</code></td></tr>
<tr><th scope="row"><code>fit_text</code></th><td><code>fun(text: string, options: <a href="#api-TextFitOptions">TextFitOptions</a>): <a href="#api-FittedText">FittedText</a>, <a href="#api-TextMetrics">TextMetrics</a></code></td></tr>
<tr><th scope="row"><code>measure_text</code></th><td><code>fun(text: string, options: <a href="#api-TextMeasureOptions">TextMeasureOptions</a>): <a href="#api-TextMetrics">TextMetrics</a></code></td></tr>
<tr><th scope="row"><code>measure_rich_text</code></th><td><code>fun(text: string, options: <a href="#api-RichTextMeasureOptions">RichTextMeasureOptions</a>): <a href="#api-RichTextMetrics">RichTextMetrics</a></code></td></tr>
<tr><th scope="row"><code>shapes</code></th><td><code>fun(text: string, options?: <a href="#api-TextShapeOptions">TextShapeOptions</a>): <a href="#api-TextShapes">TextShapes</a></code></td></tr>
<tr><th scope="row"><code>format_number</code></th><td><code>fun(value: number, options?: <a href="#api-NumberFormatOptions">NumberFormatOptions</a>): string</code></td></tr>
<tr><th scope="row"><code>counter</code></th><td><code>fun(time: number, options?: <a href="#api-CounterOptions">CounterOptions</a>): string</code></td></tr>
<tr><th scope="row"><code>highlight_code</code></th><td><code>fun(code: string, options?: <a href="#api-CodeHighlightOptions">CodeHighlightOptions</a>): <a href="#api-CodeHighlighting">CodeHighlighting</a></code></td></tr>
<tr><th scope="row"><code>code_languages</code></th><td><code>fun(): string[]</code></td></tr>
<tr><th scope="row"><code>code_themes</code></th><td><code>fun(): string[]</code></td></tr>
<tr><th scope="row"><code>latex</code></th><td><code>fun(source: string, options?: <a href="#api-FormulaOptions">FormulaOptions</a>): <a href="#api-FormulaGeometry">FormulaGeometry</a></code></td></tr>
</tbody></table>
</details>

## Captions

<details id="api-CaptionWordAnimation"><summary><code>CaptionWordAnimation</code></summary>
<p><code>&#x27;none&#x27;|&#x27;rise&#x27;</code></p>
</details>

<details id="api-CaptionWord"><summary><code>CaptionWord</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>start</code></th><td><code>number</code></td><td>Inclusive start in seconds.</td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]</code></th><td><code>number</code></td><td>Exclusive finish in seconds.</td></tr>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>Literal UTF-8 text, including its spaces.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionCue"><summary><code>CaptionCue</code></summary>
<p>Extends <code><a href="#api-CaptionWord">CaptionWord</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>words?</code></th><td><code><a href="#api-CaptionWord">CaptionWord</a>[]</code></td><td>When joined, the timed strings must exactly match the cue text.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionComponentWord"><summary><code>CaptionComponentWord</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>start</code></th><td><code>number</code></td><td>Inclusive start in seconds.</td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]?</code></th><td><code>number</code></td><td>Exclusive finish. Use this, finish, or duration.</td></tr>
<tr><th scope="row"><code>finish?</code></th><td><code>number</code></td><td>Exclusive finish in seconds.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Positive duration in seconds.</td></tr>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>Literal UTF-8 text, including its spaces.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionComponentCue"><summary><code>CaptionComponentCue</code></summary>
<p>Extends <code><a href="#api-CaptionComponentWord">CaptionComponentWord</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>words?</code></th><td><code><a href="#api-CaptionComponentWord">CaptionComponentWord</a>[]</code></td><td>When joined, the timed strings must exactly match the cue text.</td></tr>
<tr><th scope="row"><code>speaker?</code></th><td><code>string</code></td><td>Optional speaker label.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionStyle"><summary><code>CaptionStyle</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>highlight_color?</code></th><td><code>string</code></td><td>Active word color. Defaults to #ffd166.</td></tr>
<tr><th scope="row"><code>active_word_scale?</code></th><td><code>number</code></td><td>Positive active word font-size multiplier. Defaults to 1.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td><td>Positive base text size in logical pixels.</td></tr>
<tr><th scope="row"><code>word_animation?</code></th><td><code><a href="#api-CaptionWordAnimation">CaptionWordAnimation</a></code></td><td>Defaults to none. Rise lifts each word when it starts.</td></tr>
<tr><th scope="row"><code>rise_distance?</code></th><td><code>number</code></td><td>Nonnegative initial offset below the baseline. Defaults to 16 logical pixels.</td></tr>
<tr><th scope="row"><code>rise_duration?</code></th><td><code>number</code></td><td>Nonnegative rise duration in seconds. Defaults to 0.18, capped to the word&#x27;s duration. Zero snaps.</td></tr>
<tr><th scope="row"><code>unspoken_opacity?</code></th><td><code>number</code></td><td>Opacity of future words from 0 to 1. Defaults to 0.6.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionOptions"><summary><code>CaptionOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-NodeOptions">NodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>highlight_color?</code></th><td><code>string</code></td><td>Active word color. Defaults to #ffd166.</td></tr>
<tr><th scope="row"><code>active_word_scale?</code></th><td><code>number</code></td><td>Positive active word size multiplier. Defaults to 1.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td><td>Positive base text size in logical pixels.</td></tr>
<tr><th scope="row"><code>word_animation?</code></th><td><code><a href="#api-CaptionWordAnimation">CaptionWordAnimation</a></code></td><td>Defaults to none.</td></tr>
<tr><th scope="row"><code>rise_distance?</code></th><td><code>number</code></td><td>Defaults to 16 logical pixels.</td></tr>
<tr><th scope="row"><code>rise_duration?</code></th><td><code>number</code></td><td>Defaults to 0.18 seconds, capped to the word&#x27;s duration.</td></tr>
<tr><th scope="row"><code>unspoken_opacity?</code></th><td><code>number</code></td><td>Defaults to 0.6. Must be from 0 to 1.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Base text color.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>vertical_align?</code></th><td><code>&#x27;top&#x27;|&#x27;center&#x27;|&#x27;bottom&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-CaptionTrackState"><summary><code>CaptionTrackState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>cues?</code></th><td><code><a href="#api-CaptionComponentCue">CaptionComponentCue</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-CaptionComponentCue">CaptionComponentCue</a>[]&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>word_animation?</code></th><td><code><a href="#api-CaptionWordAnimation">CaptionWordAnimation</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-CaptionWordAnimation">CaptionWordAnimation</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>rise_distance?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Defaults to 16 logical pixels.</td></tr>
<tr><th scope="row"><code>rise_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Defaults to 0.18 seconds, capped to each word&#x27;s duration.</td></tr>
<tr><th scope="row"><code>unspoken_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Defaults to 0.6.</td></tr>
<tr><th scope="row"><code>highlight_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>active_word_scale?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>highlight_words?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td>Disable active word color and scaling. Word motion is independent.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>show_speaker?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>speaker_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>speaker_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>speaker_font_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>speaker_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>padding_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>padding_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>background_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-CaptionTrackOptions"><summary><code>CaptionTrackOptions</code></summary>
<p>Extends <code><a href="#api-CaptionTrackState">CaptionTrackState</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionTrackParts"><summary><code>CaptionTrackParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="/layercake/docs/components-api/#api-Clip">Clip</a></code></td></tr>
<tr><th scope="row"><code>background</code></th><td><code><a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a></code></td></tr>
<tr><th scope="row"><code>speaker</code></th><td><code><a href="/layercake/docs/components-api/#api-Text">Text</a></code></td></tr>
<tr><th scope="row"><code>text</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-RichText">RichText</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionWordSpan"><summary><code>CaptionWordSpan</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>start</code></th><td><code>integer</code></td><td>Zero-based UTF-16 offset into the rendered RichText&#x27;s plain text.</td></tr>
<tr><th scope="row"><code>length</code></th><td><code>integer</code></td><td>UTF-16 length.</td></tr>
<tr><th scope="row"><code>offset_y</code></th><td><code>number</code></td><td>Current offset below the baseline in logical pixels.</td></tr>
<tr><th scope="row"><code>opacity</code></th><td><code>number</code></td><td>Current word opacity from 0 to 1.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionSample"><summary><code>CaptionSample</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>Current caption text. Each overlapping cue starts on a new line.</td></tr>
<tr><th scope="row"><code>rich_text</code></th><td><code>string</code></td><td>Escaped markup for a RichText node.</td></tr>
<tr><th scope="row"><code>active</code></th><td><code>boolean</code></td><td></td></tr>
<tr><th scope="row"><code>word_index</code></th><td><code>integer</code></td><td>Active index within the last active cue. Zero during gaps.</td></tr>
<tr><th scope="row"><code>word_spans</code></th><td><code><a href="#api-CaptionWordSpan">CaptionWordSpan</a>[]</code></td><td>Empty when word_animation is none.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionPlayback"><summary><code>CaptionPlayback</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at</code></th><td><code>fun(self: <a href="#api-CaptionPlayback">CaptionPlayback</a>, time: number): <a href="#api-CaptionSample">CaptionSample</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionHelpers"><summary><code>CaptionHelpers</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>track</code></th><td><code>fun(cues: <a href="#api-CaptionCue">CaptionCue</a>[], options?: <a href="#api-CaptionStyle">CaptionStyle</a>): <a href="#api-CaptionPlayback">CaptionPlayback</a></code></td></tr>
<tr><th scope="row"><code>load_srt</code></th><td><code>fun(path: string): <a href="#api-CaptionCue">CaptionCue</a>[]</code></td></tr>
<tr><th scope="row"><code>parse_srt</code></th><td><code>fun(text: string): <a href="#api-CaptionCue">CaptionCue</a>[]</code></td></tr>
<tr><th scope="row"><code>to_srt</code></th><td><code>fun(cues: <a href="#api-CaptionCue">CaptionCue</a>[]): string</code></td></tr>
<tr><th scope="row"><code>save_srt</code></th><td><code>fun(cues: <a href="#api-CaptionCue">CaptionCue</a>[], path: string)</code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(cues: <a href="#api-CaptionCue">CaptionCue</a>[], options?: {max_words?: integer, max_duration?: number, max_gap?: number}): <a href="#api-CaptionCue">CaptionCue</a>[]</code></td></tr>
<tr><th scope="row"><code>transcribe</code></th><td><code>fun(path: string, options: {model: string, language?: string, program?: string}): <a href="#api-CaptionCue">CaptionCue</a>[]</code></td></tr>
</tbody></table>
</details>

## Text entrance styles

<details id="api-TextEntranceName"><summary><code>TextEntranceName</code></summary>
<p><code>&#x27;quiet_rise&#x27;|&#x27;elastic_pop&#x27;|&#x27;ribbon_reveal&#x27;|&#x27;focus_bloom&#x27;|&#x27;flip_cascade&#x27;|&#x27;echo_slide&#x27;|&#x27;outline_fill&#x27;|&#x27;word_relay&#x27;|&#x27;slice_assemble&#x27;|&#x27;line_led_reveal&#x27;|&#x27;sweep_relay&#x27;|&#x27;hinge_duet&#x27;|&#x27;cursor_conversation&#x27;|&#x27;arc_assembly&#x27;|&#x27;stretch_snap&#x27;|&#x27;type_rush&#x27;|&#x27;tracking_snap&#x27;|&#x27;center_fold&#x27;|&#x27;glyph_swirl&#x27;|&#x27;word_fan&#x27;|&#x27;outline_resolve&#x27;</code></p>
</details>

<details id="api-TextEntranceStyle"><summary><code>TextEntranceStyle</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code><a href="#api-TextEntranceName">TextEntranceName</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceEmptyControls"><summary><code>TextEntranceEmptyControls</code></summary>
<p>Use the fields listed here.</p>
</details>

<details id="api-RibbonRevealOptions"><summary><code>RibbonRevealOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>padding?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EchoSlideOptions"><summary><code>EchoSlideOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>echo_color_1?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>echo_color_2?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-OutlineFillOptions"><summary><code>OutlineFillOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SliceAssembleOptions"><summary><code>SliceAssembleOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>slices?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-LineLedRevealOptions"><summary><code>LineLedRevealOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>mark_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>line_thickness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SweepRelayOptions"><summary><code>SweepRelayOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>subtext_delay?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>subtext_duration?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-PairedTextEntranceOptions"><summary><code>PairedTextEntranceOptions</code></summary>
<p>Extends <code><a href="#api-SweepRelayOptions">SweepRelayOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>header_duration?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ArcAssemblyOptions"><summary><code>ArcAssemblyOptions</code></summary>
<p>Extends <code><a href="#api-PairedTextEntranceOptions">PairedTextEntranceOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>subtext_stagger?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>arc_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>arc_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>arc_angle?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-StretchSnapOptions"><summary><code>StretchSnapOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>stretch?</code></th><td><code>number</code></td><td>Initial vertical stretch, 1-6. Defaults to 2.8.</td></tr>
<tr><th scope="row"><code>overshoot?</code></th><td><code>number</code></td><td>Spring overshoot, 0-0.5. Defaults to 0.1.</td></tr>
</tbody></table>
</details>

<details id="api-TypeRushOptions"><summary><code>TypeRushOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>depth?</code></th><td><code>number</code></td><td>Apparent approach depth, 1-12. Defaults to 4.</td></tr>
<tr><th scope="row"><code>blur?</code></th><td><code>number</code></td><td>Initial blur in pixels, 0-64. Defaults to 18.</td></tr>
<tr><th scope="row"><code>overshoot?</code></th><td><code>number</code></td><td>Scale overshoot, 0-0.5. Defaults to 0.08.</td></tr>
</tbody></table>
</details>

<details id="api-TrackingSnapOptions"><summary><code>TrackingSnapOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>tracking?</code></th><td><code>number</code></td><td>Initial extra spacing in em units, 0-4. Defaults to 0.65.</td></tr>
</tbody></table>
</details>

<details id="api-CenterFoldOptions"><summary><code>CenterFoldOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>fold_angle?</code></th><td><code>number</code></td><td>Initial hinge angle, 1-85 degrees. Defaults to 75.</td></tr>
<tr><th scope="row"><code>perspective?</code></th><td><code>number</code></td><td>Perspective distance as a multiple of ink width, 1-8. Defaults to 2. Minimum distance 1024 pixels.</td></tr>
</tbody></table>
</details>

<details id="api-GlyphSwirlOptions"><summary><code>GlyphSwirlOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td><td>Initial spiral radius, 0-2048 pixels. Defaults to 160.</td></tr>
<tr><th scope="row"><code>turns?</code></th><td><code>number</code></td><td>Spiral revolutions, 0-3. Defaults to 0.75.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code>number</code></td><td>Initial glyph rotation, 0-180 degrees. Defaults to 45.</td></tr>
</tbody></table>
</details>

<details id="api-WordFanOptions"><summary><code>WordFanOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>spread?</code></th><td><code>number</code></td><td>Maximum fan angle, 0-85 degrees. Defaults to 50.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td><td>Fan displacement radius, 0-2048 pixels. Defaults to 180.</td></tr>
</tbody></table>
</details>

<details id="api-OutlineResolveOptions"><summary><code>OutlineResolveOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>stretch_x?</code></th><td><code>number</code></td><td>Maximum initial advance-width factor, 1-8. Defaults to 4.</td></tr>
<tr><th scope="row"><code>stretch_y?</code></th><td><code>number</code></td><td>Maximum initial height factor, 1-12. Defaults to 6.</td></tr>
<tr><th scope="row"><code>travel?</code></th><td><code>number</code></td><td>Horizontal travel in layout widths, 0-3. Defaults to 1.</td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number</code></td><td>Constant outline width, 0.25-12 canvas pixels. Defaults to 1.2.</td></tr>
<tr><th scope="row"><code>settle_at?</code></th><td><code>number</code></td><td>Geometry completion fraction, 0.2-1. Defaults to 0.9. Includes stagger.</td></tr>
<tr><th scope="row"><code>fill_start?</code></th><td><code>number</code></td><td>Fill-start fraction, 0-0.99. Defaults to 0.82.</td></tr>
<tr><th scope="row"><code>outline_color?</code></th><td><code>string</code></td><td>Defaults to each line&#x27;s color, preserving alpha.</td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceStyles"><summary><code>TextEntranceStyles</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>styles</code></th><td><code><a href="#api-TextEntranceName">TextEntranceName</a>[]</code></td></tr>
<tr><th scope="row"><code>quiet_rise</code></th><td><code>fun(options?: <a href="#api-TextEntranceEmptyControls">TextEntranceEmptyControls</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>elastic_pop</code></th><td><code>fun(options?: <a href="#api-TextEntranceEmptyControls">TextEntranceEmptyControls</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>ribbon_reveal</code></th><td><code>fun(options?: <a href="#api-RibbonRevealOptions">RibbonRevealOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>focus_bloom</code></th><td><code>fun(options?: <a href="#api-TextEntranceEmptyControls">TextEntranceEmptyControls</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>flip_cascade</code></th><td><code>fun(options?: <a href="#api-TextEntranceEmptyControls">TextEntranceEmptyControls</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>echo_slide</code></th><td><code>fun(options?: <a href="#api-EchoSlideOptions">EchoSlideOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>outline_fill</code></th><td><code>fun(options?: <a href="#api-OutlineFillOptions">OutlineFillOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>word_relay</code></th><td><code>fun(options?: <a href="#api-TextEntranceEmptyControls">TextEntranceEmptyControls</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>slice_assemble</code></th><td><code>fun(options?: <a href="#api-SliceAssembleOptions">SliceAssembleOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>line_led_reveal</code></th><td><code>fun(options?: <a href="#api-LineLedRevealOptions">LineLedRevealOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>sweep_relay</code></th><td><code>fun(options?: <a href="#api-SweepRelayOptions">SweepRelayOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>hinge_duet</code></th><td><code>fun(options?: <a href="#api-PairedTextEntranceOptions">PairedTextEntranceOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>cursor_conversation</code></th><td><code>fun(options?: <a href="#api-PairedTextEntranceOptions">PairedTextEntranceOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>arc_assembly</code></th><td><code>fun(options?: <a href="#api-ArcAssemblyOptions">ArcAssemblyOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>stretch_snap</code></th><td><code>fun(options?: <a href="#api-StretchSnapOptions">StretchSnapOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>type_rush</code></th><td><code>fun(options?: <a href="#api-TypeRushOptions">TypeRushOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>tracking_snap</code></th><td><code>fun(options?: <a href="#api-TrackingSnapOptions">TrackingSnapOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>center_fold</code></th><td><code>fun(options?: <a href="#api-CenterFoldOptions">CenterFoldOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>glyph_swirl</code></th><td><code>fun(options?: <a href="#api-GlyphSwirlOptions">GlyphSwirlOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>word_fan</code></th><td><code>fun(options?: <a href="#api-WordFanOptions">WordFanOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
<tr><th scope="row"><code>outline_resolve</code></th><td><code>fun(options?: <a href="#api-OutlineResolveOptions">OutlineResolveOptions</a>): <a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceFields"><summary><code>TextEntranceFields</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>Explicit newlines. Text is shaped once during setup.</td></tr>
<tr><th scope="row"><code>subtext?</code></th><td><code>string</code></td><td>Supported by the paired headline/subheader styles.</td></tr>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>layer_id?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>font_style?</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>font_stretch?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>letter_spacing?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>line_colors?</code></th><td><code>string[]</code></td><td></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>fit?</code></th><td><code>boolean</code></td><td></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td><td>Scene-local seconds.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Total entrance duration, including stagger.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td><td>Seconds per animated unit.</td></tr>
<tr><th scope="row"><code>exit_at?</code></th><td><code>number</code></td><td>Scene-local exit start, at or after entrance completion.</td></tr>
<tr><th scope="row"><code>exit_duration?</code></th><td><code>number</code></td><td>Defaults to entrance duration.</td></tr>
<tr><th scope="row"><code>exit_mode?</code></th><td><code>&#x27;opposite&#x27;|&#x27;reverse&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_gap?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_font_family?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_font_size?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_font_weight?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_font_stretch?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>subtext_color?</code></th><td><code>string</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceOptions"><summary><code>TextEntranceOptions</code></summary>
<p>Extends <code><a href="#api-TextEntranceFields">TextEntranceFields</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>style?</code></th><td><code><a href="#api-TextEntranceStyle">TextEntranceStyle</a></code></td><td>Defaults to quiet_rise.</td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceTiming"><summary><code>TextEntranceTiming</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>duration</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>exit_at?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>exit_duration?</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>exit_mode</code></th><td><code>&#x27;opposite&#x27;|&#x27;reverse&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>font_size</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td><td>Fitted ink width.</td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td><td></td></tr>
<tr><th scope="row"><code>style</code></th><td><code><a href="#api-TextEntranceName">TextEntranceName</a></code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-TextEntranceParts"><summary><code>TextEntranceParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>lines</code></th><td><code>(<a href="/layercake/docs/components-api/#api-Group">Group</a>|<a href="/layercake/docs/components-api/#api-Path">Path</a>)[]</code></td></tr>
<tr><th scope="row"><code>clips</code></th><td><code><a href="/layercake/docs/components-api/#api-Clip">Clip</a>[]</code></td></tr>
<tr><th scope="row"><code>glyphs</code></th><td><code>(<a href="/layercake/docs/components-api/#api-Group">Group</a>|<a href="/layercake/docs/components-api/#api-Path">Path</a>)[]</code></td></tr>
<tr><th scope="row"><code>ribbons</code></th><td><code><a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a>[]</code></td></tr>
<tr><th scope="row"><code>echoes</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>slices</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>outlines</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>settled</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>words</code></th><td><code><a href="/layercake/docs/components-api/#api-Group">Group</a>[]</code></td></tr>
<tr><th scope="row"><code>carets</code></th><td><code><a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a>[]</code></td></tr>
<tr><th scope="row"><code>folds</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>fills</code></th><td><code><a href="/layercake/docs/components-api/#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>line?</code></th><td><code><a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a></code></td></tr>
<tr><th scope="row"><code>underline?</code></th><td><code><a href="/layercake/docs/components-api/#api-Rectangle">Rectangle</a></code></td></tr>
<tr><th scope="row"><code>subtext?</code></th><td><code><a href="/layercake/docs/components-api/#api-Group">Group</a>|<a href="/layercake/docs/components-api/#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>
