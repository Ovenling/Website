---
title: "Components API A–F"
description: "Set up a shared theme and look up options for components from activity feeds to funnel charts."
order: 11
navigation:
  section: reference
  label: "Components A–F"
---

## Attach and theme a component

Call a component’s constructor on the parent’s `add` table. Charts, diagrams, and math each have their own table under `add`. The constructor returns a handle. Use `root` to move the whole component and `parts` to reach individual layers. The handle’s type lists any methods for updating or animating it.

```lua
local ui = scene.add:with_theme {
  accent = "#84dfc0",
  radius = 12,
}

local window = ui:app_window {
  x = 60,
  y = 40,
  width = 580,
  height = 320,
  title = "Tasks",
}

window.parts.content.add:button {
  x = 24,
  y = 24,
  text = "Save changes",
}

ui.charts:bar_chart {
  x = 680,
  y = 40,
  values = {3, 5, 2},
}
```

When the reference lists a `Layercake.components` function, you can also call it with the parent as its first argument. See the [component demos](/layercake/docs/demo-components/) for examples of windows, buttons, and other controls.

## Common options and methods

<details id="api-Component"><summary><code>Component&lt;C, P&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>root</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>parts</code></th><td><code>P</code></td></tr>
<tr><th scope="row"><code>children</code></th><td><code>C</code></td></tr>
<tr><th scope="row"><code>add</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-Add">Add</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ComponentOptions"><summary><code>ComponentOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
</details>

<details id="api-ComponentProps"><summary><code>ComponentProps</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-ContentSlots">ContentSlots</a></code>.</p>
</details>

<details id="api-ComponentSpec"><summary><code>ComponentSpec&lt;P, R&gt;</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>defaults?</code></th><td><code>P</code></td><td>Defaults are copied for each instance.</td></tr>
<tr><th scope="row"><code>build</code></th><td><code>fun(props: P): R</code></td><td>Builds a new layout each time you attach the component.</td></tr>
</tbody></table>
</details>

<details id="api-CustomComponent"><summary><code>CustomComponent&lt;P, R&gt;</code></summary>
<p><code>fun(props?: P): R</code></p>
</details>

<details id="api-Parts"><summary><code>Parts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[string]</code></th><td><code>any</code></td></tr>
</tbody></table>
</details>

<details id="api-ThemeOptions"><summary><code>ThemeOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>background?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>surface?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>surface_alt?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>foreground?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>muted?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>border?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>shadow?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>success?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>warning?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>error?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>info?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>mono_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ComponentDimensions"><summary><code>ComponentDimensions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ComponentBuilders"><summary><code>ComponentBuilders</code></summary>
<p>Pass the parent node or component first, then the options table. Look up each constructor by its component name.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>pretty_json</code></th><td><code>fun(value: table|string): string</code></td></tr>
</tbody></table>
</details>

<details id="api-Components"><summary><code>Components</code></summary>
<p>Extends <code><a href="#api-ComponentBuilders">ComponentBuilders</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code>fun(): string[]</code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(overrides?: <a href="#api-ThemeOptions">ThemeOptions</a>): <a href="#api-ThemedComponents">ThemedComponents</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ThemedComponents"><summary><code>ThemedComponents</code></summary>
<p>Extends <code><a href="#api-ComponentBuilders">ComponentBuilders</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>theme</code></th><td><code><a href="#api-ThemeOptions">ThemeOptions</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MathAdd"><summary><code>MathAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>): string[]</code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, overrides: <a href="#api-ThemeOptions">ThemeOptions</a>): <a href="#api-MathAdd">MathAdd</a></code></td></tr>
<tr><th scope="row"><code>formula_block</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, options?: <a href="#api-FormulaBlockOptions">FormulaBlockOptions</a>): <a href="#api-FormulaBlock">FormulaBlock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>geometry_board</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-GeometryBoardOptions">GeometryBoardOptions</a>): <a href="/layercake/docs/components-g-n/#api-GeometryBoard">GeometryBoard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>math_derivation</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-MathDerivationOptions">MathDerivationOptions</a>): <a href="/layercake/docs/components-g-n/#api-MathDerivation">MathDerivation</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>math_transform</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-MathTransformOptions">MathTransformOptions</a>): <a href="/layercake/docs/components-g-n/#api-MathTransform">MathTransform</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>number_line</code></th><td><code>fun(self: <a href="#api-MathAdd">MathAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-NumberLineOptions">NumberLineOptions</a>): <a href="/layercake/docs/components-g-n/#api-NumberLine">NumberLine</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ChartsAdd"><summary><code>ChartsAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>): string[]</code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, overrides: <a href="#api-ThemeOptions">ThemeOptions</a>): <a href="#api-ChartsAdd">ChartsAdd</a></code></td></tr>
<tr><th scope="row"><code>area_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-AreaChartOptions">AreaChartOptions</a>): <a href="#api-AreaChart">AreaChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>bar_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-BarChartOptions">BarChartOptions</a>): <a href="#api-BarChart">BarChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>box_plot</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-BoxPlotOptions">BoxPlotOptions</a>): <a href="#api-BoxPlot">BoxPlot</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>bump_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-BumpChartOptions">BumpChartOptions</a>): <a href="#api-BumpChart">BumpChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>calendar_heatmap</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-CalendarHeatmapOptions">CalendarHeatmapOptions</a>): <a href="#api-CalendarHeatmap">CalendarHeatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>candlestick_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-CandlestickChartOptions">CandlestickChartOptions</a>): <a href="#api-CandlestickChart">CandlestickChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>chord</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-ChordOptions">ChordOptions</a>): <a href="#api-Chord">Chord</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>comparison_bars</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-ComparisonBarsOptions">ComparisonBarsOptions</a>): <a href="#api-ComparisonBars">ComparisonBars</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>correlogram</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-CorrelogramOptions">CorrelogramOptions</a>): <a href="#api-Correlogram">Correlogram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>donut_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-DonutChartOptions">DonutChartOptions</a>): <a href="#api-DonutChart">DonutChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>dumbbell_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-DumbbellChartOptions">DumbbellChartOptions</a>): <a href="#api-DumbbellChart">DumbbellChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>flame_graph</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-FlameGraphOptions">FlameGraphOptions</a>): <a href="#api-FlameGraph">FlameGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>funnel_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="#api-FunnelChartOptions">FunnelChartOptions</a>): <a href="#api-FunnelChart">FunnelChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>gantt_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-GanttChartOptions">GanttChartOptions</a>): <a href="/layercake/docs/components-g-n/#api-GanttChart">GanttChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>gauge</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-GaugeOptions">GaugeOptions</a>): <a href="/layercake/docs/components-g-n/#api-Gauge">Gauge</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>heatmap</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-HeatmapOptions">HeatmapOptions</a>): <a href="/layercake/docs/components-g-n/#api-Heatmap">Heatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>histogram</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-HistogramOptions">HistogramOptions</a>): <a href="/layercake/docs/components-g-n/#api-Histogram">Histogram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>line_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-LineChartOptions">LineChartOptions</a>): <a href="/layercake/docs/components-g-n/#api-LineChart">LineChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>lollipop_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-LollipopChartOptions">LollipopChartOptions</a>): <a href="/layercake/docs/components-g-n/#api-LollipopChart">LollipopChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>marimekko_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-MarimekkoChartOptions">MarimekkoChartOptions</a>): <a href="/layercake/docs/components-g-n/#api-MarimekkoChart">MarimekkoChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>parallel_coordinates</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-ParallelCoordinatesOptions">ParallelCoordinatesOptions</a>): <a href="/layercake/docs/components-o-z/#api-ParallelCoordinates">ParallelCoordinates</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>polar_area_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-PolarAreaChartOptions">PolarAreaChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-PolarAreaChart">PolarAreaChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>population_pyramid</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-PopulationPyramidOptions">PopulationPyramidOptions</a>): <a href="/layercake/docs/components-o-z/#api-PopulationPyramid">PopulationPyramid</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>proportion_bar</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-ProportionBarOptions">ProportionBarOptions</a>): <a href="/layercake/docs/components-o-z/#api-ProportionBar">ProportionBar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>quadrant_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-QuadrantChartOptions">QuadrantChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-QuadrantChart">QuadrantChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>radar_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-RadarChartOptions">RadarChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-RadarChart">RadarChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>radial_bar_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-RadialBarChartOptions">RadialBarChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-RadialBarChart">RadialBarChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sankey</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SankeyOptions">SankeyOptions</a>): <a href="/layercake/docs/components-o-z/#api-Sankey">Sankey</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>scatter_plot</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-ScatterPlotOptions">ScatterPlotOptions</a>): <a href="/layercake/docs/components-o-z/#api-ScatterPlot">ScatterPlot</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>slope_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SlopeChartOptions">SlopeChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-SlopeChart">SlopeChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sparkline</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SparklineOptions">SparklineOptions</a>): <a href="/layercake/docs/components-o-z/#api-Sparkline">Sparkline</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>stacked_area_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-StackedAreaChartOptions">StackedAreaChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-StackedAreaChart">StackedAreaChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>streamgraph</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-StreamgraphOptions">StreamgraphOptions</a>): <a href="/layercake/docs/components-o-z/#api-Streamgraph">Streamgraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sunburst_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SunburstChartOptions">SunburstChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-SunburstChart">SunburstChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>target_meter</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TargetMeterOptions">TargetMeterOptions</a>): <a href="/layercake/docs/components-o-z/#api-TargetMeter">TargetMeter</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>ternary_plot</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TernaryPlotOptions">TernaryPlotOptions</a>): <a href="/layercake/docs/components-o-z/#api-TernaryPlot">TernaryPlot</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>treemap</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TreemapOptions">TreemapOptions</a>): <a href="/layercake/docs/components-o-z/#api-Treemap">Treemap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>unit_grid</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-UnitGridOptions">UnitGridOptions</a>): <a href="/layercake/docs/components-o-z/#api-UnitGrid">UnitGrid</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>waterfall_chart</code></th><td><code>fun(self: <a href="#api-ChartsAdd">ChartsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-WaterfallChartOptions">WaterfallChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-WaterfallChart">WaterfallChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DiagramsAdd"><summary><code>DiagramsAdd</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>names</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>): string[]</code></td></tr>
<tr><th scope="row"><code>with_theme</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, overrides: <a href="#api-ThemeOptions">ThemeOptions</a>): <a href="#api-DiagramsAdd">DiagramsAdd</a></code></td></tr>
<tr><th scope="row"><code>connector</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-ConnectorComponentOptions">ConnectorComponentOptions</a>): <a href="#api-Connector">Connector</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>database_schema</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-DatabaseSchemaOptions">DatabaseSchemaOptions</a>): <a href="#api-DatabaseSchema">DatabaseSchema</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>decision_tree</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-DecisionTreeOptions">DecisionTreeOptions</a>): <a href="#api-DecisionTree">DecisionTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>dependency_graph</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-DependencyGraphOptions">DependencyGraphOptions</a>): <a href="#api-DependencyGraph">DependencyGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>diagram_node</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-DiagramNodeOptions">DiagramNodeOptions</a>): <a href="#api-DiagramNode">DiagramNode</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>fishbone</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-FishboneOptions">FishboneOptions</a>): <a href="#api-Fishbone">Fishbone</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>flow_diagram</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="#api-FlowDiagramOptions">FlowDiagramOptions</a>): <a href="#api-FlowDiagram">FlowDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>genealogical_tree</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-GenealogicalTreeOptions">GenealogicalTreeOptions</a>): <a href="/layercake/docs/components-g-n/#api-GenealogicalTree">GenealogicalTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mind_map</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-g-n/#api-MindMapOptions">MindMapOptions</a>): <a href="/layercake/docs/components-g-n/#api-MindMap">MindMap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>organization_chart</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-OrganizationChartOptions">OrganizationChartOptions</a>): <a href="/layercake/docs/components-o-z/#api-OrganizationChart">OrganizationChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sequence_diagram</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SequenceDiagramOptions">SequenceDiagramOptions</a>): <a href="/layercake/docs/components-o-z/#api-SequenceDiagram">SequenceDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>step_path</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-StepPathOptions">StepPathOptions</a>): <a href="/layercake/docs/components-o-z/#api-StepPath">StepPath</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>swimlane_diagram</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-SwimlaneDiagramOptions">SwimlaneDiagramOptions</a>): <a href="/layercake/docs/components-o-z/#api-SwimlaneDiagram">SwimlaneDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>timeline</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TimelineOptions">TimelineOptions</a>): <a href="/layercake/docs/components-o-z/#api-Timeline">Timeline</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>tournament_bracket</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TournamentBracketOptions">TournamentBracketOptions</a>): <a href="/layercake/docs/components-o-z/#api-TournamentBracket">TournamentBracket</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>tree_diagram</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-TreeDiagramOptions">TreeDiagramOptions</a>): <a href="/layercake/docs/components-o-z/#api-TreeDiagram">TreeDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
<tr><th scope="row"><code>venn_diagram</code></th><td><code>fun(self: <a href="#api-DiagramsAdd">DiagramsAdd</a>, options?: <a href="/layercake/docs/components-o-z/#api-VennDiagramOptions">VennDiagramOptions</a>): <a href="/layercake/docs/components-o-z/#api-VennDiagram">VennDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code></td></tr>
</tbody></table>
</details>

## Constructors beginning with A

### `activity_feed`

`parent.add:activity_feed`

<code>fun(options?: <a href="#api-ActivityFeedOptions">ActivityFeedOptions</a>): <a href="#api-ActivityFeed">ActivityFeed</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.activity_feed` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ActivityFeedOptions">ActivityFeedOptions</a>): <a href="#api-ActivityFeed">ActivityFeed</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#activity_feed)

### `analog_clock`

`parent.add:analog_clock`

<code>fun(options?: <a href="#api-AnalogClockOptions">AnalogClockOptions</a>): <a href="#api-AnalogClock">AnalogClock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.analog_clock` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnalogClockOptions">AnalogClockOptions</a>): <a href="#api-AnalogClock">AnalogClock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#analog_clock)

### `app_dock`

`parent.add:app_dock`

<code>fun(options?: <a href="#api-AppDockOptions">AppDockOptions</a>): <a href="#api-AppDock">AppDock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.app_dock` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AppDockOptions">AppDockOptions</a>): <a href="#api-AppDock">AppDock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#app_dock)

### `app_window`

`parent.add:app_window`

<code>fun(options?: <a href="#api-AppWindowOptions">AppWindowOptions</a>): <a href="#api-AppWindow">AppWindow</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.app_window` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AppWindowOptions">AppWindowOptions</a>): <a href="#api-AppWindow">AppWindow</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#app_window)

### `area_chart`

`parent.add.charts:area_chart`

<code>fun(options?: <a href="#api-AreaChartOptions">AreaChartOptions</a>): <a href="#api-AreaChart">AreaChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.area_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AreaChartOptions">AreaChartOptions</a>): <a href="#api-AreaChart">AreaChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#area_chart)

### `audience_breakdown`

`parent.add:audience_breakdown`

<code>fun(options?: <a href="#api-AudienceBreakdownOptions">AudienceBreakdownOptions</a>): <a href="#api-AudienceBreakdown">AudienceBreakdown</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.audience_breakdown` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AudienceBreakdownOptions">AudienceBreakdownOptions</a>): <a href="#api-AudienceBreakdown">AudienceBreakdown</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#audience_breakdown)

### `audio_visualizer`

`parent.add:audio_visualizer`

<code>fun(options?: <a href="#api-AudioVisualizerOptions">AudioVisualizerOptions</a>): <a href="#api-AudioVisualizer">AudioVisualizer</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.audio_visualizer` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AudioVisualizerOptions">AudioVisualizerOptions</a>): <a href="#api-AudioVisualizer">AudioVisualizer</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#audio_visualizer)

### `avatar`

`parent.add:avatar`

<code>fun(options?: <a href="#api-AvatarOptions">AvatarOptions</a>): <a href="#api-Avatar">Avatar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.avatar` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AvatarOptions">AvatarOptions</a>): <a href="#api-Avatar">Avatar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#avatar)

### `avatar_stack`

`parent.add:avatar_stack`

<code>fun(options?: <a href="#api-AvatarStackOptions">AvatarStackOptions</a>): <a href="#api-AvatarStack">AvatarStack</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.avatar_stack` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AvatarStackOptions">AvatarStackOptions</a>): <a href="#api-AvatarStack">AvatarStack</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#avatar_stack)

### `award_rosette`

`parent.add:award_rosette`

<code>fun(options?: <a href="#api-AwardRosetteOptions">AwardRosetteOptions</a>): <a href="#api-AwardRosette">AwardRosette</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.award_rosette` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AwardRosetteOptions">AwardRosetteOptions</a>): <a href="#api-AwardRosette">AwardRosette</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#award_rosette)

## Constructors beginning with B

### `badge`

`parent.add:badge`

<code>fun(options?: <a href="#api-BadgeOptions">BadgeOptions</a>): <a href="#api-Badge">Badge</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.badge` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BadgeOptions">BadgeOptions</a>): <a href="#api-Badge">Badge</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#badge)

### `balloon_cluster`

`parent.add:balloon_cluster`

<code>fun(options?: <a href="#api-BalloonClusterOptions">BalloonClusterOptions</a>): <a href="#api-BalloonCluster">BalloonCluster</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.balloon_cluster` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BalloonClusterOptions">BalloonClusterOptions</a>): <a href="#api-BalloonCluster">BalloonCluster</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#balloon_cluster)

### `banner`

`parent.add:banner`

<code>fun(options?: <a href="#api-BannerOptions">BannerOptions</a>): <a href="#api-Banner">Banner</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.banner` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BannerOptions">BannerOptions</a>): <a href="#api-Banner">Banner</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#banner)

### `bar_chart`

`parent.add.charts:bar_chart`

<code>fun(options?: <a href="#api-BarChartOptions">BarChartOptions</a>): <a href="#api-BarChart">BarChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.bar_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BarChartOptions">BarChartOptions</a>): <a href="#api-BarChart">BarChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#bar_chart)

### `barcode`

`parent.add:barcode`

<code>fun(options?: <a href="#api-BarcodeOptions">BarcodeOptions</a>): <a href="#api-Barcode">Barcode</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.barcode` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BarcodeOptions">BarcodeOptions</a>): <a href="#api-Barcode">Barcode</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#barcode)

### `battery_indicator`

`parent.add:battery_indicator`

<code>fun(options?: <a href="#api-BatteryIndicatorOptions">BatteryIndicatorOptions</a>): <a href="#api-BatteryIndicator">BatteryIndicator</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.battery_indicator` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BatteryIndicatorOptions">BatteryIndicatorOptions</a>): <a href="#api-BatteryIndicator">BatteryIndicator</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#battery_indicator)

### `beat_replace`

`parent.add:beat_replace`

<code>fun(options?: <a href="#api-BeatReplaceOptions">BeatReplaceOptions</a>): <a href="#api-BeatReplace">BeatReplace</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.beat_replace` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BeatReplaceOptions">BeatReplaceOptions</a>): <a href="#api-BeatReplace">BeatReplace</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#beat_replace)

### `before_after`

`parent.add:before_after`

<code>fun(options?: <a href="#api-BeforeAfterOptions">BeforeAfterOptions</a>): <a href="#api-BeforeAfter">BeforeAfter</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.before_after` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BeforeAfterOptions">BeforeAfterOptions</a>): <a href="#api-BeforeAfter">BeforeAfter</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#before_after)

### `bezier_editor`

`parent.add:bezier_editor`

<code>fun(options?: <a href="#api-BezierEditorOptions">BezierEditorOptions</a>): <a href="#api-BezierEditor">BezierEditor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.bezier_editor` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BezierEditorOptions">BezierEditorOptions</a>): <a href="#api-BezierEditor">BezierEditor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#bezier_editor)

### `bokeh_drift`

`parent.add:bokeh_drift`

<code>fun(options?: <a href="#api-BokehDriftOptions">BokehDriftOptions</a>): <a href="#api-BokehDrift">BokehDrift</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.bokeh_drift` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BokehDriftOptions">BokehDriftOptions</a>): <a href="#api-BokehDrift">BokehDrift</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#bokeh_drift)

### `box_plot`

`parent.add.charts:box_plot`

<code>fun(options?: <a href="#api-BoxPlotOptions">BoxPlotOptions</a>): <a href="#api-BoxPlot">BoxPlot</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.box_plot` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BoxPlotOptions">BoxPlotOptions</a>): <a href="#api-BoxPlot">BoxPlot</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#box_plot)

### `breadcrumb`

`parent.add:breadcrumb`

<code>fun(options?: <a href="#api-BreadcrumbOptions">BreadcrumbOptions</a>): <a href="#api-Breadcrumb">Breadcrumb</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.breadcrumb` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BreadcrumbOptions">BreadcrumbOptions</a>): <a href="#api-Breadcrumb">Breadcrumb</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#breadcrumb)

### `browser_window`

`parent.add:browser_window`

<code>fun(options?: <a href="#api-BrowserWindowOptions">BrowserWindowOptions</a>): <a href="#api-BrowserWindow">BrowserWindow</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.browser_window` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BrowserWindowOptions">BrowserWindowOptions</a>): <a href="#api-BrowserWindow">BrowserWindow</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#browser_window)

### `bullet_list`

`parent.add:bullet_list`

<code>fun(options?: <a href="#api-BulletListOptions">BulletListOptions</a>): <a href="#api-BulletList">BulletList</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.bullet_list` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BulletListOptions">BulletListOptions</a>): <a href="#api-BulletList">BulletList</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#bullet_list)

### `bump_chart`

`parent.add.charts:bump_chart`

<code>fun(options?: <a href="#api-BumpChartOptions">BumpChartOptions</a>): <a href="#api-BumpChart">BumpChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.bump_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BumpChartOptions">BumpChartOptions</a>): <a href="#api-BumpChart">BumpChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#bump_chart)

### `burning_fuse`

`parent.add:burning_fuse`

<code>fun(options?: <a href="#api-BurningFuseOptions">BurningFuseOptions</a>): <a href="#api-BurningFuse">BurningFuse</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.burning_fuse` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BurningFuseOptions">BurningFuseOptions</a>): <a href="#api-BurningFuse">BurningFuse</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#burning_fuse)

### `burst_callout`

`parent.add:burst_callout`

<code>fun(options?: <a href="#api-BurstCalloutOptions">BurstCalloutOptions</a>): <a href="#api-BurstCallout">BurstCallout</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.burst_callout` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-BurstCalloutOptions">BurstCalloutOptions</a>): <a href="#api-BurstCallout">BurstCallout</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#burst_callout)

### `button`

`parent.add:button`

<code>fun(options?: <a href="#api-ButtonOptions">ButtonOptions</a>): <a href="#api-Button">Button</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.button` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ButtonOptions">ButtonOptions</a>): <a href="#api-Button">Button</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#button)

### `button_group`

`parent.add:button_group`

<code>fun(options?: <a href="#api-ButtonGroupOptions">ButtonGroupOptions</a>): <a href="#api-ButtonGroup">ButtonGroup</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.button_group` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ButtonGroupOptions">ButtonGroupOptions</a>): <a href="#api-ButtonGroup">ButtonGroup</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#button_group)

## Constructors beginning with C

### `calendar`

`parent.add:calendar`

<code>fun(options?: <a href="#api-CalendarOptions">CalendarOptions</a>): <a href="#api-Calendar">Calendar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.calendar` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CalendarOptions">CalendarOptions</a>): <a href="#api-Calendar">Calendar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#calendar)

### `calendar_heatmap`

`parent.add.charts:calendar_heatmap`

<code>fun(options?: <a href="#api-CalendarHeatmapOptions">CalendarHeatmapOptions</a>): <a href="#api-CalendarHeatmap">CalendarHeatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.calendar_heatmap` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CalendarHeatmapOptions">CalendarHeatmapOptions</a>): <a href="#api-CalendarHeatmap">CalendarHeatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#calendar_heatmap)

### `call_screen`

`parent.add:call_screen`

<code>fun(options?: <a href="#api-CallScreenOptions">CallScreenOptions</a>): <a href="#api-CallScreen">CallScreen</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.call_screen` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CallScreenOptions">CallScreenOptions</a>): <a href="#api-CallScreen">CallScreen</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#call_screen)

### `callout`

`parent.add:callout`

<code>fun(options?: <a href="#api-CalloutOptions">CalloutOptions</a>): <a href="#api-Callout">Callout</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.callout` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CalloutOptions">CalloutOptions</a>): <a href="#api-Callout">Callout</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#callout)

### `camera_aperture`

`parent.add:camera_aperture`

<code>fun(options?: <a href="#api-CameraApertureOptions">CameraApertureOptions</a>): <a href="#api-CameraAperture">CameraAperture</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.camera_aperture` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CameraApertureOptions">CameraApertureOptions</a>): <a href="#api-CameraAperture">CameraAperture</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#camera_aperture)

### `candlestick_chart`

`parent.add.charts:candlestick_chart`

<code>fun(options?: <a href="#api-CandlestickChartOptions">CandlestickChartOptions</a>): <a href="#api-CandlestickChart">CandlestickChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.candlestick_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CandlestickChartOptions">CandlestickChartOptions</a>): <a href="#api-CandlestickChart">CandlestickChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#candlestick_chart)

### `caption_relay`

`parent.add:caption_relay`

<code>fun(options?: <a href="#api-CaptionRelayOptions">CaptionRelayOptions</a>): <a href="#api-CaptionRelay">CaptionRelay</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.caption_relay` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CaptionRelayOptions">CaptionRelayOptions</a>): <a href="#api-CaptionRelay">CaptionRelay</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#caption_relay)

### `caption_track`

`parent.add:caption_track`

<code>fun(options?: <a href="/layercake/docs/text-and-geometry/#api-CaptionTrackOptions">CaptionTrackOptions</a>): <a href="#api-CaptionTrack">CaptionTrack</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.caption_track` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="/layercake/docs/text-and-geometry/#api-CaptionTrackOptions">CaptionTrackOptions</a>): <a href="#api-CaptionTrack">CaptionTrack</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#caption_track)

### `cassette_deck`

`parent.add:cassette_deck`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-CassetteDeck">CassetteDeck</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.cassette_deck` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-CassetteDeck">CassetteDeck</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#cassette_deck)

### `chapter_card`

`parent.add:chapter_card`

<code>fun(options?: <a href="#api-ChapterCardOptions">ChapterCardOptions</a>): <a href="#api-ChapterCard">ChapterCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.chapter_card` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ChapterCardOptions">ChapterCardOptions</a>): <a href="#api-ChapterCard">ChapterCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#chapter_card)

### `chat_thread`

`parent.add:chat_thread`

<code>fun(options?: <a href="#api-ChatThreadOptions">ChatThreadOptions</a>): <a href="#api-ChatThread">ChatThread</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.chat_thread` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ChatThreadOptions">ChatThreadOptions</a>): <a href="#api-ChatThread">ChatThread</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#chat_thread)

### `checkbox`

`parent.add:checkbox`

<code>fun(options?: <a href="#api-CheckboxOptions">CheckboxOptions</a>): <a href="#api-Checkbox">Checkbox</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.checkbox` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CheckboxOptions">CheckboxOptions</a>): <a href="#api-Checkbox">Checkbox</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#checkbox)

### `chord`

`parent.add.charts:chord`

<code>fun(options?: <a href="#api-ChordOptions">ChordOptions</a>): <a href="#api-Chord">Chord</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.chord` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ChordOptions">ChordOptions</a>): <a href="#api-Chord">Chord</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#chord)

### `chrome_insignia`

`parent.add:chrome_insignia`

<code>fun(options?: <a href="#api-ChromeInsigniaOptions">ChromeInsigniaOptions</a>): <a href="#api-ChromeInsignia">ChromeInsignia</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.chrome_insignia` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ChromeInsigniaOptions">ChromeInsigniaOptions</a>): <a href="#api-ChromeInsignia">ChromeInsignia</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#chrome_insignia)

### `clapperboard`

`parent.add:clapperboard`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-Clapperboard">Clapperboard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.clapperboard` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-Clapperboard">Clapperboard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#clapperboard)

### `click_indicator`

`parent.add:click_indicator`

<code>fun(options?: <a href="#api-ClickIndicatorOptions">ClickIndicatorOptions</a>): <a href="#api-ClickIndicator">ClickIndicator</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.click_indicator` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ClickIndicatorOptions">ClickIndicatorOptions</a>): <a href="#api-ClickIndicator">ClickIndicator</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#click_indicator)

### `code_diff`

`parent.add:code_diff`

<code>fun(options?: <a href="#api-CodeDiffOptions">CodeDiffOptions</a>): <a href="#api-CodeDiff">CodeDiff</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.code_diff` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CodeDiffOptions">CodeDiffOptions</a>): <a href="#api-CodeDiff">CodeDiff</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#code_diff)

### `code_editor`

`parent.add:code_editor`

<code>fun(options?: <a href="#api-CodeEditorOptions">CodeEditorOptions</a>): <a href="#api-CodeEditor">CodeEditor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.code_editor` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CodeEditorOptions">CodeEditorOptions</a>): <a href="#api-CodeEditor">CodeEditor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#code_editor)

### `coin_flip`

`parent.add:coin_flip`

<code>fun(options?: <a href="#api-CoinFlipOptions">CoinFlipOptions</a>): <a href="#api-CoinFlip">CoinFlip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.coin_flip` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CoinFlipOptions">CoinFlipOptions</a>): <a href="#api-CoinFlip">CoinFlip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#coin_flip)

### `collaborative_cursors`

`parent.add:collaborative_cursors`

<code>fun(options?: <a href="#api-CollaborativeCursorsOptions">CollaborativeCursorsOptions</a>): <a href="#api-CollaborativeCursors">CollaborativeCursors</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.collaborative_cursors` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CollaborativeCursorsOptions">CollaborativeCursorsOptions</a>): <a href="#api-CollaborativeCursors">CollaborativeCursors</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#collaborative_cursors)

### `color_wheel`

`parent.add:color_wheel`

<code>fun(options?: <a href="#api-ColorWheelOptions">ColorWheelOptions</a>): <a href="#api-ColorWheel">ColorWheel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.color_wheel` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ColorWheelOptions">ColorWheelOptions</a>): <a href="#api-ColorWheel">ColorWheel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#color_wheel)

### `command_palette`

`parent.add:command_palette`

<code>fun(options?: <a href="#api-CommandPaletteOptions">CommandPaletteOptions</a>): <a href="#api-CommandPalette">CommandPalette</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.command_palette` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CommandPaletteOptions">CommandPaletteOptions</a>): <a href="#api-CommandPalette">CommandPalette</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#command_palette)

### `comment_thread`

`parent.add:comment_thread`

<code>fun(options?: <a href="#api-CommentThreadOptions">CommentThreadOptions</a>): <a href="#api-CommentThread">CommentThread</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.comment_thread` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CommentThreadOptions">CommentThreadOptions</a>): <a href="#api-CommentThread">CommentThread</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#comment_thread)

### `comparison_bars`

`parent.add.charts:comparison_bars`

<code>fun(options?: <a href="#api-ComparisonBarsOptions">ComparisonBarsOptions</a>): <a href="#api-ComparisonBars">ComparisonBars</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.comparison_bars` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ComparisonBarsOptions">ComparisonBarsOptions</a>): <a href="#api-ComparisonBars">ComparisonBars</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#comparison_bars)

### `comparison_card`

`parent.add:comparison_card`

<code>fun(options?: <a href="#api-ComparisonCardOptions">ComparisonCardOptions</a>): <a href="#api-ComparisonCard">ComparisonCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.comparison_card` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ComparisonCardOptions">ComparisonCardOptions</a>): <a href="#api-ComparisonCard">ComparisonCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#comparison_card)

### `compass`

`parent.add:compass`

<code>fun(options?: <a href="#api-CompassOptions">CompassOptions</a>): <a href="#api-Compass">Compass</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.compass` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CompassOptions">CompassOptions</a>): <a href="#api-Compass">Compass</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#compass)

### `connector`

`parent.add.diagrams:connector`

<code>fun(options?: <a href="#api-ConnectorComponentOptions">ConnectorComponentOptions</a>): <a href="#api-Connector">Connector</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.connector` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ConnectorComponentOptions">ConnectorComponentOptions</a>): <a href="#api-Connector">Connector</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#connector)

### `correlogram`

`parent.add.charts:correlogram`

<code>fun(options?: <a href="#api-CorrelogramOptions">CorrelogramOptions</a>): <a href="#api-Correlogram">Correlogram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.correlogram` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CorrelogramOptions">CorrelogramOptions</a>): <a href="#api-Correlogram">Correlogram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#correlogram)

### `countdown_sticker`

`parent.add:countdown_sticker`

<code>fun(options?: <a href="#api-CountdownStickerOptions">CountdownStickerOptions</a>): <a href="#api-CountdownSticker">CountdownSticker</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.countdown_sticker` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CountdownStickerOptions">CountdownStickerOptions</a>): <a href="#api-CountdownSticker">CountdownSticker</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#countdown_sticker)

### `counterpoint_type`

`parent.add:counterpoint_type`

<code>fun(options?: <a href="#api-CounterpointTypeOptions">CounterpointTypeOptions</a>): <a href="#api-CounterpointType">CounterpointType</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.counterpoint_type` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CounterpointTypeOptions">CounterpointTypeOptions</a>): <a href="#api-CounterpointType">CounterpointType</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#counterpoint_type)

### `creator_list`

`parent.add:creator_list`

<code>fun(options?: <a href="#api-CreatorListOptions">CreatorListOptions</a>): <a href="#api-CreatorList">CreatorList</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.creator_list` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CreatorListOptions">CreatorListOptions</a>): <a href="#api-CreatorList">CreatorList</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#creator_list)

### `credit_lockup`

`parent.add:credit_lockup`

<code>fun(options?: <a href="#api-CreditLockupOptions">CreditLockupOptions</a>): <a href="#api-CreditLockup">CreditLockup</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.credit_lockup` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CreditLockupOptions">CreditLockupOptions</a>): <a href="#api-CreditLockup">CreditLockup</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#credit_lockup)

### `credits_roll`

`parent.add:credits_roll`

<code>fun(options?: <a href="#api-CreditsRollOptions">CreditsRollOptions</a>): <a href="#api-CreditsRoll">CreditsRoll</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.credits_roll` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CreditsRollOptions">CreditsRollOptions</a>): <a href="#api-CreditsRoll">CreditsRoll</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#credits_roll)

### `cursor`

`parent.add:cursor`

<code>fun(options?: <a href="#api-CursorOptions">CursorOptions</a>): <a href="#api-Cursor">Cursor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.cursor` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-CursorOptions">CursorOptions</a>): <a href="#api-Cursor">Cursor</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#cursor)

## Constructors beginning with D

### `dash_indicators`

`parent.add:dash_indicators`

<code>fun(options?: <a href="#api-DashIndicatorsOptions">DashIndicatorsOptions</a>): <a href="#api-DashIndicators">DashIndicators</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dash_indicators` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DashIndicatorsOptions">DashIndicatorsOptions</a>): <a href="#api-DashIndicators">DashIndicators</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#dash_indicators)

### `dashed_outline`

`parent.add:dashed_outline`

<code>fun(options?: <a href="#api-DashedOutlineComponentOptions">DashedOutlineComponentOptions</a>): <a href="#api-DashedOutline">DashedOutline</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dashed_outline` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DashedOutlineComponentOptions">DashedOutlineComponentOptions</a>): <a href="#api-DashedOutline">DashedOutline</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#dashed_outline)

### `data_table`

`parent.add:data_table`

<code>fun(options?: <a href="#api-DataTableOptions">DataTableOptions</a>): <a href="#api-DataTable">DataTable</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.data_table` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DataTableOptions">DataTableOptions</a>): <a href="#api-DataTable">DataTable</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#data_table)

### `database_schema`

`parent.add.diagrams:database_schema`

<code>fun(options?: <a href="#api-DatabaseSchemaOptions">DatabaseSchemaOptions</a>): <a href="#api-DatabaseSchema">DatabaseSchema</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.database_schema` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DatabaseSchemaOptions">DatabaseSchemaOptions</a>): <a href="#api-DatabaseSchema">DatabaseSchema</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#database_schema)

### `date_range_picker`

`parent.add:date_range_picker`

<code>fun(options?: <a href="#api-DateRangePickerOptions">DateRangePickerOptions</a>): <a href="#api-DateRangePicker">DateRangePicker</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.date_range_picker` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DateRangePickerOptions">DateRangePickerOptions</a>): <a href="#api-DateRangePicker">DateRangePicker</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#date_range_picker)

### `decision_tree`

`parent.add.diagrams:decision_tree`

<code>fun(options?: <a href="#api-DecisionTreeOptions">DecisionTreeOptions</a>): <a href="#api-DecisionTree">DecisionTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.decision_tree` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DecisionTreeOptions">DecisionTreeOptions</a>): <a href="#api-DecisionTree">DecisionTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#decision_tree)

### `defocus_exit`

`parent.add:defocus_exit`

<code>fun(options?: <a href="#api-DefocusExitOptions">DefocusExitOptions</a>): <a href="#api-DefocusExit">DefocusExit</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.defocus_exit` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DefocusExitOptions">DefocusExitOptions</a>): <a href="#api-DefocusExit">DefocusExit</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-typography/#defocus_exit)

### `dependency_graph`

`parent.add.diagrams:dependency_graph`

<code>fun(options?: <a href="#api-DependencyGraphOptions">DependencyGraphOptions</a>): <a href="#api-DependencyGraph">DependencyGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dependency_graph` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DependencyGraphOptions">DependencyGraphOptions</a>): <a href="#api-DependencyGraph">DependencyGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#dependency_graph)

### `desk_fan`

`parent.add:desk_fan`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-DeskFan">DeskFan</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.desk_fan` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-DeskFan">DeskFan</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#desk_fan)

### `device_frame`

`parent.add:device_frame`

<code>fun(options?: <a href="#api-DeviceFrameOptions">DeviceFrameOptions</a>): <a href="#api-DeviceFrame">DeviceFrame</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.device_frame` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DeviceFrameOptions">DeviceFrameOptions</a>): <a href="#api-DeviceFrame">DeviceFrame</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#device_frame)

### `diagram_node`

`parent.add.diagrams:diagram_node`

<code>fun(options?: <a href="#api-DiagramNodeOptions">DiagramNodeOptions</a>): <a href="#api-DiagramNode">DiagramNode</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.diagram_node` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DiagramNodeOptions">DiagramNodeOptions</a>): <a href="#api-DiagramNode">DiagramNode</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#diagram_node)

### `dialog`

`parent.add:dialog`

<code>fun(options?: <a href="#api-DialogOptions">DialogOptions</a>): <a href="#api-Dialog">Dialog</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dialog` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DialogOptions">DialogOptions</a>): <a href="#api-Dialog">Dialog</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#dialog)

### `dice_roll`

`parent.add:dice_roll`

<code>fun(options?: <a href="#api-DiceRollOptions">DiceRollOptions</a>): <a href="#api-DiceRoll">DiceRoll</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dice_roll` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DiceRollOptions">DiceRollOptions</a>): <a href="#api-DiceRoll">DiceRoll</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#dice_roll)

### `document_pages`

`parent.add:document_pages`

<code>fun(options?: <a href="#api-DocumentPagesOptions">DocumentPagesOptions</a>): <a href="#api-DocumentPages">DocumentPages</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.document_pages` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DocumentPagesOptions">DocumentPagesOptions</a>): <a href="#api-DocumentPages">DocumentPages</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#document_pages)

### `donation_alert`

`parent.add:donation_alert`

<code>fun(options?: <a href="#api-DonationAlertOptions">DonationAlertOptions</a>): <a href="#api-DonationAlert">DonationAlert</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.donation_alert` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DonationAlertOptions">DonationAlertOptions</a>): <a href="#api-DonationAlert">DonationAlert</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#donation_alert)

### `donut_chart`

`parent.add.charts:donut_chart`

<code>fun(options?: <a href="#api-DonutChartOptions">DonutChartOptions</a>): <a href="#api-DonutChart">DonutChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.donut_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DonutChartOptions">DonutChartOptions</a>): <a href="#api-DonutChart">DonutChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#donut_chart)

### `dot_matrix_printer`

`parent.add:dot_matrix_printer`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-DotMatrixPrinter">DotMatrixPrinter</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dot_matrix_printer` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-DotMatrixPrinter">DotMatrixPrinter</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#dot_matrix_printer)

### `drag_to_schedule`

`parent.add:drag_to_schedule`

<code>fun(options?: <a href="#api-DragToScheduleOptions">DragToScheduleOptions</a>): <a href="#api-DragToSchedule">DragToSchedule</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.drag_to_schedule` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DragToScheduleOptions">DragToScheduleOptions</a>): <a href="#api-DragToSchedule">DragToSchedule</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#drag_to_schedule)

### `dumbbell_chart`

`parent.add.charts:dumbbell_chart`

<code>fun(options?: <a href="#api-DumbbellChartOptions">DumbbellChartOptions</a>): <a href="#api-DumbbellChart">DumbbellChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.dumbbell_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-DumbbellChartOptions">DumbbellChartOptions</a>): <a href="#api-DumbbellChart">DumbbellChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#dumbbell_chart)

## Constructors beginning with E

### `easing_graph`

`parent.add:easing_graph`

<code>fun(options?: <a href="#api-EasingGraphOptions">EasingGraphOptions</a>): <a href="#api-EasingGraph">EasingGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.easing_graph` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-EasingGraphOptions">EasingGraphOptions</a>): <a href="#api-EasingGraph">EasingGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#easing_graph)

### `emoji_slider`

`parent.add:emoji_slider`

<code>fun(options?: <a href="#api-EmojiSliderOptions">EmojiSliderOptions</a>): <a href="#api-EmojiSlider">EmojiSlider</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.emoji_slider` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-EmojiSliderOptions">EmojiSliderOptions</a>): <a href="#api-EmojiSlider">EmojiSlider</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#emoji_slider)

### `empty_state`

`parent.add:empty_state`

<code>fun(options?: <a href="#api-EmptyStateOptions">EmptyStateOptions</a>): <a href="#api-EmptyState">EmptyState</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.empty_state` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-EmptyStateOptions">EmptyStateOptions</a>): <a href="#api-EmptyState">EmptyState</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#empty_state)

### `end_card`

`parent.add:end_card`

<code>fun(options?: <a href="#api-EndCardOptions">EndCardOptions</a>): <a href="#api-EndCard">EndCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.end_card` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-EndCardOptions">EndCardOptions</a>): <a href="#api-EndCard">EndCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#end_card)

### `engagement_heatmap`

`parent.add:engagement_heatmap`

<code>fun(options?: <a href="#api-EngagementHeatmapOptions">EngagementHeatmapOptions</a>): <a href="#api-EngagementHeatmap">EngagementHeatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.engagement_heatmap` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-EngagementHeatmapOptions">EngagementHeatmapOptions</a>): <a href="#api-EngagementHeatmap">EngagementHeatmap</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-social/#engagement_heatmap)

### `espresso_machine`

`parent.add:espresso_machine`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-EspressoMachine">EspressoMachine</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.espresso_machine` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-EspressoMachine">EspressoMachine</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#espresso_machine)

### `exploded_view`

`parent.add:exploded_view`

<code>fun(options?: <a href="#api-ExplodedViewOptions">ExplodedViewOptions</a>): <a href="#api-ExplodedView">ExplodedView</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.exploded_view` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-ExplodedViewOptions">ExplodedViewOptions</a>): <a href="#api-ExplodedView">ExplodedView</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#exploded_view)

## Constructors beginning with F

### `feature_card`

`parent.add:feature_card`

<code>fun(options?: <a href="#api-FeatureCardOptions">FeatureCardOptions</a>): <a href="#api-FeatureCard">FeatureCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.feature_card` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FeatureCardOptions">FeatureCardOptions</a>): <a href="#api-FeatureCard">FeatureCard</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#feature_card)

### `ferris_wheel`

`parent.add:ferris_wheel`

<code>fun(options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-FerrisWheel">FerrisWheel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.ferris_wheel` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-AnimatedObjectOptions">AnimatedObjectOptions</a>): <a href="#api-FerrisWheel">FerrisWheel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-objects/#ferris_wheel)

### `file_tree`

`parent.add:file_tree`

<code>fun(options?: <a href="#api-FileTreeOptions">FileTreeOptions</a>): <a href="#api-FileTree">FileTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.file_tree` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FileTreeOptions">FileTreeOptions</a>): <a href="#api-FileTree">FileTree</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-interface-details/#file_tree)

### `film_countdown`

`parent.add:film_countdown`

<code>fun(options?: <a href="#api-FilmCountdownOptions">FilmCountdownOptions</a>): <a href="#api-FilmCountdown">FilmCountdown</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.film_countdown` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FilmCountdownOptions">FilmCountdownOptions</a>): <a href="#api-FilmCountdown">FilmCountdown</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#film_countdown)

### `filmstrip`

`parent.add:filmstrip`

<code>fun(options?: <a href="#api-FilmstripOptions">FilmstripOptions</a>): <a href="#api-Filmstrip">Filmstrip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.filmstrip` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FilmstripOptions">FilmstripOptions</a>): <a href="#api-Filmstrip">Filmstrip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-story/#filmstrip)

### `fishbone`

`parent.add.diagrams:fishbone`

<code>fun(options?: <a href="#api-FishboneOptions">FishboneOptions</a>): <a href="#api-Fishbone">Fishbone</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.fishbone` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FishboneOptions">FishboneOptions</a>): <a href="#api-Fishbone">Fishbone</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#fishbone)

### `flame_graph`

`parent.add.charts:flame_graph`

<code>fun(options?: <a href="#api-FlameGraphOptions">FlameGraphOptions</a>): <a href="#api-FlameGraph">FlameGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.flame_graph` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FlameGraphOptions">FlameGraphOptions</a>): <a href="#api-FlameGraph">FlameGraph</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#flame_graph)

### `flip_calendar`

`parent.add:flip_calendar`

<code>fun(options?: <a href="#api-FlipCalendarOptions">FlipCalendarOptions</a>): <a href="#api-FlipCalendar">FlipCalendar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.flip_calendar` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FlipCalendarOptions">FlipCalendarOptions</a>): <a href="#api-FlipCalendar">FlipCalendar</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#flip_calendar)

### `flow_diagram`

`parent.add.diagrams:flow_diagram`

<code>fun(options?: <a href="#api-FlowDiagramOptions">FlowDiagramOptions</a>): <a href="#api-FlowDiagram">FlowDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.flow_diagram` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FlowDiagramOptions">FlowDiagramOptions</a>): <a href="#api-FlowDiagram">FlowDiagram</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#flow_diagram)

### `folder_files`

`parent.add:folder_files`

<code>fun(options?: <a href="#api-FolderFilesOptions">FolderFilesOptions</a>): <a href="#api-FolderFiles">FolderFiles</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.folder_files` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FolderFilesOptions">FolderFilesOptions</a>): <a href="#api-FolderFiles">FolderFiles</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-motion/#folder_files)

### `form_panel`

`parent.add:form_panel`

<code>fun(options?: <a href="#api-FormPanelOptions">FormPanelOptions</a>): <a href="#api-FormPanel">FormPanel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.form_panel` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FormPanelOptions">FormPanelOptions</a>): <a href="#api-FormPanel">FormPanel</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-components/#form_panel)

### `formula_block`

Give the block either `latex` or `terms`. RaTeX typesets math offline using bundled fonts. Use a Lua long string to preserve backslashes, as in `latex = [[\frac{1}{2}]]`. Set `display = false` for inline sizing. You can change the expression with `:set_state` while keeping the same input mode.

For custom layouts, `Layercake.text.latex` returns vector paths, dimensions, a baseline, and bounds for named terms. Wrap a term in `\id{name}{math}` to target it. External TeX packages aren’t loaded.

`parent.add.math:formula_block`

<code>fun(options?: <a href="#api-FormulaBlockOptions">FormulaBlockOptions</a>): <a href="#api-FormulaBlock">FormulaBlock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.formula_block` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FormulaBlockOptions">FormulaBlockOptions</a>): <a href="#api-FormulaBlock">FormulaBlock</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-diagrams/#formula_block)

### `funnel_chart`

`parent.add.charts:funnel_chart`

<code>fun(options?: <a href="#api-FunnelChartOptions">FunnelChartOptions</a>): <a href="#api-FunnelChart">FunnelChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

`Layercake.components.funnel_chart` <code>fun(parent: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, options?: <a href="#api-FunnelChartOptions">FunnelChartOptions</a>): <a href="#api-FunnelChart">FunnelChart</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>, <a href="#api-Parts">Parts</a>&gt;</code>

[Rendered example](/layercake/docs/demo-charts/#funnel_chart)

## Option and handle types

<details id="api-ActivityFeed"><summary><code>ActivityFeed&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_dashes</code></th><td><code>fun(self: <a href="#api-ActivityFeed">ActivityFeed</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-ActivityFeedAnimateDashesOptions">ActivityFeedAnimateDashesOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>animate_to</code></th><td><code>fun(self: <a href="#api-ActivityFeed">ActivityFeed</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing: <a href="#api-ActivityFeedAnimateToOptions">ActivityFeedAnimateToOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ActivityFeed">ActivityFeed</a>, patch: <a href="#api-ActivityFeedState">ActivityFeedState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ActivityFeedAnimateDashesOptions"><summary><code>ActivityFeedAnimateDashesOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>speed?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ActivityFeedAnimateToOptions"><summary><code>ActivityFeedAnimateToOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>connector_duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>item?</code></th><td><code><a href="#api-ActivityFeedItem">ActivityFeedItem</a></code></td></tr>
<tr><th scope="row"><code>remove?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ActivityFeedItem"><summary><code>ActivityFeedItem</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>icon?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-ActivityFeedOptions"><summary><code>ActivityFeedOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>border_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>circle_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>dash_animated?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>dash_pattern?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>dash_speed?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>dashed?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>max_items?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>stage?</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ActivityFeedState"><summary><code>ActivityFeedState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>dash_offset?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>item?</code></th><td><code><a href="#api-ActivityFeedItem">ActivityFeedItem</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>remove?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-AnalogClock"><summary><code>AnalogClock&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AnalogClock">AnalogClock</a>, patch: <a href="#api-AnalogClockOptions">AnalogClockOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AnalogClockOptions"><summary><code>AnalogClockOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>face_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>hand_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>seconds?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>show_seconds?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AppDock"><summary><code>AppDock&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AppDock">AppDock</a>, patch: <a href="#api-AppDockState">AppDockState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AppDockOptions"><summary><code>AppDockOptions</code></summary>
<p>Extends <code><a href="#api-AppDockState">AppDockState</a></code>, <code><a href="#api-UiSize">UiSize</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>apps?</code></th><td><code><a href="#api-DockApp">DockApp</a>[]</code></td><td>Two to ten apps, set at creation.</td></tr>
</tbody></table>
</details>

<details id="api-AppDockState"><summary><code>AppDockState</code></summary>
<p>Extends <code><a href="#api-UiState">UiState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>hover?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>One-based position between icons. Setting this disables the automatic launch unless you supply <code>launch</code>.</td></tr>
<tr><th scope="row"><code>launch?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>One-based index of the app to launch.</td></tr>
<tr><th scope="row"><code>magnification?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>From 0 to 1. Defaults to 0.7.</td></tr>
</tbody></table>
</details>

<details id="api-DockApp"><summary><code>DockApp</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>label</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>icon</code></th><td><code>string</code></td><td>Bundled Lucide name.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>running?</code></th><td><code>boolean</code></td><td>Show a running indicator. Defaults to false.</td></tr>
<tr><th scope="row"><code>badge?</code></th><td><code>integer</code></td><td>An integer from 0 to 999. Zero hides the badge.</td></tr>
</tbody></table>
</details>

<details id="api-UiSize"><summary><code>UiSize</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed width from 64 to 4096 pixels.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed height from 36 to 4096 pixels.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Typeface for the controls.</td></tr>
</tbody></table>
</details>

<details id="api-UiState"><summary><code>UiState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Horizontal position in pixels. Defaults to zero.</td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Vertical position in pixels. Defaults to zero.</td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>From 0 to 1. Defaults to 1.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Layer name in Preview.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Accent color. Defaults to the theme accent.</td></tr>
<tr><th scope="row"><code>show_cursor?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td>Show the simulated pointer. Defaults to true.</td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Local start time in seconds, from 0 to 86,400. Defaults to 0.2.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Length in seconds, from 0.001 to 86,400. Defaults to 4.6.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Explicit progress from 0 to 1 overrides local timing.</td></tr>
</tbody></table>
</details>

<details id="api-AppWindow"><summary><code>AppWindow&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-AppWindowParts">AppWindowParts</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AppWindowOptions"><summary><code>AppWindowOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-ContentSlots">ContentSlots</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content?</code></th><td><code>fun(parent: <a href="#api-Group">Group</a>, options: table)</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>header_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-AppWindowParts"><summary><code>AppWindowParts</code></summary>
<p>Extends <code><a href="#api-WindowParts">WindowParts</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>title</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Group"><summary><code>Group&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Group&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Path"><summary><code>Path&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Path&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Rectangle"><summary><code>Rectangle&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Rectangle&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Text"><summary><code>Text&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Text&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-WindowParts"><summary><code>WindowParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>surface</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>header</code></th><td><code><a href="#api-Path">Path</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-AreaChart"><summary><code>AreaChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AreaChart">AreaChart</a>, patch: <a href="#api-AreaChartOptions">AreaChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AreaChartOptions"><summary><code>AreaChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>series?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>x_max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>x_min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y_max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>y_min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ComponentID"><summary><code>ComponentID</code></summary>
<p><code>string|number</code></p>
</details>

<details id="api-AudienceBreakdown"><summary><code>AudienceBreakdown&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AudienceBreakdown">AudienceBreakdown</a>, patch: <a href="#api-AudienceBreakdownOptions">AudienceBreakdownOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AudienceBreakdownOptions"><summary><code>AudienceBreakdownOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>error_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>reveal?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>success_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>unit?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AudioAnalysisBand"><summary><code>AudioAnalysisBand</code></summary>
<p><code>&#x27;low&#x27;|&#x27;mid&#x27;|&#x27;high&#x27;|&#x27;rms&#x27;|&#x27;peak&#x27;</code></p>
</details>

<details id="api-AudioFrequencyValue"><summary><code>AudioFrequencyValue</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>frequency</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AudioVisualizer"><summary><code>AudioVisualizer&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AudioVisualizer">AudioVisualizer</a>, patch: <a href="#api-AudioVisualizerState">AudioVisualizerState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AudioVisualizerControls"><summary><code>AudioVisualizerControls</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>channel?</code></th><td><code>&#x27;rms&#x27;|&#x27;peak&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;rms&#x27;|&#x27;peak&#x27;&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Spectrum bar color. Waveform paint is fixed at construction.</td></tr>
<tr><th scope="row"><code>gain?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>labels?</code></th><td><code>(string|number)[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;(string|number)[]&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>max_frequency?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>min_frequency?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>show_labels?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>smoothing?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>source_time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code>(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-AudioFrequencyValue">AudioFrequencyValue</a>)[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-AudioFrequencyValue">AudioFrequencyValue</a>)[]&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>window?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>[]&gt;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-AudioVisualizerOptions"><summary><code>AudioVisualizerOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="#api-AudioVisualizerControls">AudioVisualizerControls</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>analysis?</code></th><td><code>string|<a href="#api-ExtendedAudioAnalysis">ExtendedAudioAnalysis</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string|<a href="#api-ExtendedAudioAnalysis">ExtendedAudioAnalysis</a>&gt;</code></td></tr>
<tr><th scope="row"><code>axis_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>bands?</code></th><td><code><a href="#api-AudioAnalysisBand">AudioAnalysisBand</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-AudioAnalysisBand">AudioAnalysisBand</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>count?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>line_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>mode?</code></th><td><code>&#x27;spectrum&#x27;|&#x27;waveform&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AudioVisualizerState"><summary><code>AudioVisualizerState</code></summary>
<p>Extends <code><a href="#api-AudioVisualizerControls">AudioVisualizerControls</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>analysis?</code></th><td><code>nil</code></td><td>Choose the analysis source when you create the component.</td></tr>
</tbody></table>
</details>

<details id="api-ExtendedAudioAnalysis"><summary><code>ExtendedAudioAnalysis</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>frames</code></th><td><code><a href="#api-ExtendedAudioAnalysisFrame">ExtendedAudioAnalysisFrame</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-ExtendedAudioAnalysisFrame"><summary><code>ExtendedAudioAnalysisFrame</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>time</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>low?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>mid?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>high?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rms?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>peak?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Avatar"><summary><code>Avatar&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-AvatarOptions"><summary><code>AvatarOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>initials?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>src?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-AvatarStack"><summary><code>AvatarStack&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-AvatarStackOptions"><summary><code>AvatarStackOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>avatar_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>people?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-AwardRosette"><summary><code>AwardRosette&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-AwardRosette">AwardRosette</a>, patch: <a href="#api-AwardRosetteOptions">AwardRosetteOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AwardRosetteOptions"><summary><code>AwardRosetteOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>pleats?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>subtitle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Badge"><summary><code>Badge&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-BadgeOptions"><summary><code>BadgeOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>stroke?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>variant?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Balloon"><summary><code>Balloon</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>string</code></td><td>A unique ID. It cannot be empty.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td>Balloon color. Default #ef8295.</td></tr>
<tr><th scope="row"><code>message?</code></th><td><code>string</code></td><td>Fitted text inside balloon. Default empty.</td></tr>
<tr><th scope="row"><code>inflate_at?</code></th><td><code>number</code></td><td>Relative start seconds in 0..duration. Default 0.</td></tr>
<tr><th scope="row"><code>pop_at?</code></th><td><code>number</code></td><td>Optional relative pop time after inflation finishes.</td></tr>
</tbody></table>
</details>

<details id="api-BalloonCluster"><summary><code>BalloonCluster&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-BalloonClusterParts">BalloonClusterParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-BalloonClusterLayout">BalloonClusterLayout</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BalloonCluster">BalloonCluster</a>, patch: <a href="#api-BalloonClusterState">BalloonClusterState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BalloonClusterLayout"><summary><code>BalloonClusterLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>balloon_count</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-BalloonClusterOptions"><summary><code>BalloonClusterOptions</code></summary>
<p>Extends <code><a href="#api-BalloonClusterState">BalloonClusterState</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed 240..4096, default 640.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed 200..4096, default 400.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Fixed 8..128. Responsive default.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Fixed nonblank font family. Default theme family.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Fixed 1..1000, default 600.</td></tr>
<tr><th scope="row"><code>balloons?</code></th><td><code><a href="#api-Balloon">Balloon</a>[]</code></td><td>Fixed 1..8 balloons. Default 3 balloons, one pops.</td></tr>
</tbody></table>
</details>

<details id="api-BalloonClusterParts"><summary><code>BalloonClusterParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Clip">Clip</a></code></td></tr>
<tr><th scope="row"><code>balloons</code></th><td><code><a href="#api-BalloonParts">BalloonParts</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-BalloonClusterState"><summary><code>BalloonClusterState</code></summary>
<p>Extends <code><a href="#api-MotionPropState">MotionPropState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>inflate_duration?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Positive seconds through duration. Inflation must finish before popping.</td></tr>
<tr><th scope="row"><code>bob?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>0..2, default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>0..2147483646, default 17.</td></tr>
<tr><th scope="row"><code>string_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Default #a7b7ca.</td></tr>
<tr><th scope="row"><code>text_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Default #fffaf1.</td></tr>
</tbody></table>
</details>

<details id="api-BalloonParts"><summary><code>BalloonParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>string</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>root</code></th><td><code><a href="#api-Group">Group</a></code></td></tr>
<tr><th scope="row"><code>fragments</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>body</code></th><td><code><a href="#api-Ellipse">Ellipse</a></code></td></tr>
<tr><th scope="row"><code>shine</code></th><td><code><a href="#api-Ellipse">Ellipse</a></code></td></tr>
<tr><th scope="row"><code>knot</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>message</code></th><td><code><a href="#api-Text">Text</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Clip"><summary><code>Clip&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Clip&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Ellipse"><summary><code>Ellipse&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Ellipse&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-MotionPropState"><summary><code>MotionPropState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>From 0 to 1. Defaults to 1.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Preview layer name.</td></tr>
<tr><th scope="row"><code>at?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Local start in seconds, 0 to 86400. Defaults to 0.5.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Positive animation seconds, 0.001 to 86400. Defaults depend on the component.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Optional 0 to 1 override. Completed motion holds its final pose.</td></tr>
</tbody></table>
</details>

<details id="api-Banner"><summary><code>Banner&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-BannerOptions"><summary><code>BannerOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>message?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-BarChart"><summary><code>BarChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BarChart">BarChart</a>, patch: <a href="#api-BarChartOptions">BarChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BarChartOptions"><summary><code>BarChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>axis?</code></th><td><code>&#x27;both&#x27;|&#x27;left&#x27;|&#x27;right&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;both&#x27;|&#x27;left&#x27;|&#x27;right&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>axis_font_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>axis_format?</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>&gt;</code></td></tr>
<tr><th scope="row"><code>bar_styles?</code></th><td><code><a href="#api-ChartBarStyle">ChartBarStyle</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-ChartBarStyle">ChartBarStyle</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>string[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string[]&gt;</code></td></tr>
<tr><th scope="row"><code>decimal_separator?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>decimals?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>format?</code></th><td><code>fun(value: number): string|number</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>group_separator?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>grouping?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>labels?</code></th><td><code>boolean|string[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean|string[]&gt;</code></td></tr>
<tr><th scope="row"><code>legend?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>line_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>number_format?</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>&gt;</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>percent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>prefix?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>series?</code></th><td><code><a href="#api-ChartSeries">ChartSeries</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-ChartSeries">ChartSeries</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>show_points?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_values?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>style?</code></th><td><code>&#x27;clean&#x27;|&#x27;minimal&#x27;|&#x27;grid&#x27;|&#x27;vibrant&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;clean&#x27;|&#x27;minimal&#x27;|&#x27;grid&#x27;|&#x27;vibrant&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>suffix?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>value_axis?</code></th><td><code>&#x27;both&#x27;|&#x27;left&#x27;|&#x27;right&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;both&#x27;|&#x27;left&#x27;|&#x27;right&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>value_font_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code><a href="#api-ChartValue">ChartValue</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-ChartValue">ChartValue</a>[]&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ChartBarStyle"><summary><code>ChartBarStyle</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ChartSeries"><summary><code>ChartSeries</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code><a href="#api-ChartValue">ChartValue</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-ChartValue">ChartValue</a>[]&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ChartValue"><summary><code>ChartValue</code></summary>
<p><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-ChartValueRecord">ChartValueRecord</a></code></p>
</details>

<details id="api-ChartValueRecord"><summary><code>ChartValueRecord</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>avatar?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Barcode"><summary><code>Barcode&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-BarcodeLayout">BarcodeLayout</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Barcode">Barcode</a>, patch: <a href="#api-BarcodeOptions">BarcodeOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BarcodeLayout"><summary><code>BarcodeLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>symbol_width</code></th><td><code>number</code></td><td>Width of the EAN-13 symbol including quiet zones.</td></tr>
</tbody></table>
</details>

<details id="api-BarcodeOptions"><summary><code>BarcodeOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>code?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>paper_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>surface_alt_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BatteryIndicator"><summary><code>BatteryIndicator&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-BatteryIndicatorParts">BatteryIndicatorParts</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BatteryIndicator">BatteryIndicator</a>, patch: <a href="#api-BatteryIndicatorState">BatteryIndicatorState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BatteryIndicatorOptions"><summary><code>BatteryIndicatorOptions</code></summary>
<p>Extends <code><a href="#api-BatteryIndicatorState">BatteryIndicatorState</a></code>, <code><a href="#api-InstrumentPlacementState">InstrumentPlacementState</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed at construction.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed at construction.</td></tr>
<tr><th scope="row"><code>segments?</code></th><td><code>integer</code></td><td>Fixed segment count from 1 to 32.</td></tr>
</tbody></table>
</details>

<details id="api-BatteryIndicatorParts"><summary><code>BatteryIndicatorParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>body</code></th><td><code><a href="#api-Rectangle">Rectangle</a></code></td></tr>
<tr><th scope="row"><code>terminal</code></th><td><code><a href="#api-Rectangle">Rectangle</a></code></td></tr>
<tr><th scope="row"><code>segments</code></th><td><code><a href="#api-Rectangle">Rectangle</a>[]</code></td></tr>
<tr><th scope="row"><code>value</code></th><td><code><a href="#api-Text">Text</a></code></td></tr>
<tr><th scope="row"><code>charging</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BatteryIndicatorState"><summary><code>BatteryIndicatorState</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>charge?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Fraction from 0 to 1.</td></tr>
<tr><th scope="row"><code>charging?</code></th><td><code>boolean|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>inactive_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-InstrumentPlacementState"><summary><code>InstrumentPlacementState</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-BeatReplace"><summary><code>BeatReplace&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-BeatReplaceParts">BeatReplaceParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-BeatReplaceLayout">BeatReplaceLayout</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BeatReplaceCue"><summary><code>BeatReplaceCue</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>at</code></th><td><code>number</code></td><td>Scene-local cue time in seconds.</td></tr>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>Single line with visible glyph outlines.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td>Overrides the component color for this cue.</td></tr>
</tbody></table>
</details>

<details id="api-BeatReplaceLayout"><summary><code>BeatReplaceLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>beat_count</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-BeatReplaceOptions"><summary><code>BeatReplaceOptions</code></summary>
<p>Extends <code><a href="#api-RhythmTitleOptions">RhythmTitleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>beats</code></th><td><code><a href="#api-BeatReplaceCue">BeatReplaceCue</a>[]</code></td><td>Between 1 and 64 cues in strictly increasing time order.</td></tr>
<tr><th scope="row"><code>period?</code></th><td><code>number</code></td><td>Loop length in seconds, greater than the final cue time.</td></tr>
<tr><th scope="row"><code>punch?</code></th><td><code>number</code></td><td>Extra scale from 0 to 1 at a cue, default 0.16.</td></tr>
<tr><th scope="row"><code>punch_duration?</code></th><td><code>number</code></td><td>Seconds to settle after a cue, default 0.2.</td></tr>
</tbody></table>
</details>

<details id="api-BeatReplaceParts"><summary><code>BeatReplaceParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>beats</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-RhythmTitleOptions"><summary><code>RhythmTitleOptions</code></summary>
<p>Extends <code><a href="#api-StudyTitleOptions">StudyTitleOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>font_style?</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>font_stretch?</code></th><td><code>integer</code></td><td>Font stretch from 50 to 200 percent, default 100.</td></tr>
<tr><th scope="row"><code>letter_spacing?</code></th><td><code>number</code></td><td>Letter spacing in pixels from -5 to 50, default 0.</td></tr>
</tbody></table>
</details>

<details id="api-StudyTitleOptions"><summary><code>StudyTitleOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td><td>Left position in pixels.</td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td><td>Top position in pixels.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Layout width in pixels.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Layout height in pixels.</td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number</code></td><td>Root opacity from 0 to 1.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td>Layer name.</td></tr>
<tr><th scope="row"><code>layer_id?</code></th><td><code>string</code></td><td>Explicit layer ID.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Maximum font size in pixels before fitting.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Primary font family.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Primary weight from 1 to 1000.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td>Defaults to the theme foreground.</td></tr>
</tbody></table>
</details>

<details id="api-BeforeAfter"><summary><code>BeforeAfter&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BeforeAfter">BeforeAfter</a>, patch: <a href="#api-BeforeAfterState">BeforeAfterState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BeforeAfterOptions"><summary><code>BeforeAfterOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>after?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>after_label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>before?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>before_label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>split?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-BeforeAfterState"><summary><code>BeforeAfterState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>split?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-BezierEditor"><summary><code>BezierEditor&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BezierEditor">BezierEditor</a>, patch: <a href="#api-BezierEditorOptions">BezierEditorOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BezierEditorOptions"><summary><code>BezierEditorOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>grid_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>points?</code></th><td><code>boolean|table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean|table&gt;</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BokehDrift"><summary><code>BokehDrift&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-BokehDriftParts">BokehDriftParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-BokehDriftLayout">BokehDriftLayout</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BokehDriftLayout"><summary><code>BokehDriftLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>count</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-BokehDriftOptions"><summary><code>BokehDriftOptions</code></summary>
<p>Extends <code><a href="#api-NightOpticsOptions">NightOpticsOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>count?</code></th><td><code>integer</code></td><td>Light count, 1 to 64.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td><td></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code>number</code></td><td>Signed drift speed. Zero freezes motion.</td></tr>
<tr><th scope="row"><code>palette?</code></th><td><code>string[]</code></td><td></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code>number</code></td><td>Defocus from 0 to 1.</td></tr>
</tbody></table>
</details>

<details id="api-BokehDriftParts"><summary><code>BokehDriftParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>lights</code></th><td><code><a href="#api-Ellipse">Ellipse</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-NightEffectPlacement"><summary><code>NightEffectPlacement</code></summary>
<p>Extends <code><a href="#api-NightEffectPosition">NightEffectPosition</a></code>, <code><a href="#api-NightEffectSize">NightEffectSize</a></code>.</p>
</details>

<details id="api-NightEffectPosition"><summary><code>NightEffectPosition</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td><td>Left position in pixels.</td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td><td>Top position in pixels.</td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number</code></td><td>Opacity from 0 to 1.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td>Layer name.</td></tr>
</tbody></table>
</details>

<details id="api-NightEffectSize"><summary><code>NightEffectSize</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Layout width in pixels.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Layout height in pixels.</td></tr>
</tbody></table>
</details>

<details id="api-NightOpticsOptions"><summary><code>NightOpticsOptions</code></summary>
<p>Extends <code><a href="#api-NightEffectPlacement">NightEffectPlacement</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>layer_id?</code></th><td><code>string</code></td><td>Explicit layer ID.</td></tr>
</tbody></table>
</details>

<details id="api-BoxPlot"><summary><code>BoxPlot&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BoxPlot">BoxPlot</a>, patch: <a href="#api-BoxPlotOptions">BoxPlotOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BoxPlotOptions"><summary><code>BoxPlotOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>axis_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>axis_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>box_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>grid?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>grid_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>mean_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>median_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>orientation?</code></th><td><code>&#x27;horizontal&#x27;|&#x27;vertical&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;horizontal&#x27;|&#x27;vertical&#x27;&gt;</code></td></tr>
<tr><th scope="row"><code>outlier_capacity?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>outlier_jitter?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>outlier_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_bottom?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_left?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_right?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_top?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>show_mean?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>whiskers?</code></th><td><code>&#x27;minmax&#x27;|&#x27;tukey&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;&#x27;minmax&#x27;|&#x27;tukey&#x27;&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Breadcrumb"><summary><code>Breadcrumb&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_to</code></th><td><code>fun(self: <a href="#api-Breadcrumb">Breadcrumb</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing: <a href="#api-BreadcrumbAnimateToOptions">BreadcrumbAnimateToOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Breadcrumb">Breadcrumb</a>, patch: <a href="#api-BreadcrumbState">BreadcrumbState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BreadcrumbAnimateToOptions"><summary><code>BreadcrumbAnimateToOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-BreadcrumbOptions"><summary><code>BreadcrumbOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>max_items?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-BreadcrumbState"><summary><code>BreadcrumbState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
</tbody></table>
</details>

<details id="api-BrowserWindow"><summary><code>BrowserWindow&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-BrowserWindowParts">BrowserWindowParts</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BrowserWindowOptions"><summary><code>BrowserWindowOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-ContentSlots">ContentSlots</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>address_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>content?</code></th><td><code>fun(parent: <a href="#api-Group">Group</a>, options: table)</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>header_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>page?</code></th><td><code>function</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>url?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-BrowserWindowParts"><summary><code>BrowserWindowParts</code></summary>
<p>Extends <code><a href="#api-WindowParts">WindowParts</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>address</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>url</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-BulletList"><summary><code>BulletList&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-BulletListOptions"><summary><code>BulletListOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>marker_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-BumpChart"><summary><code>BumpChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BumpChart">BumpChart</a>, patch: <a href="#api-BumpChartOptions">BumpChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BumpChartOptions"><summary><code>BumpChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>columns?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>max_rank?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>series?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-BurningFuse"><summary><code>BurningFuse&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-BurningFuseLayout">BurningFuseLayout</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BurningFuse">BurningFuse</a>, patch: <a href="#api-BurningFuseState">BurningFuseState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BurningFuseLayout"><summary><code>BurningFuseLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>path_length</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code></td></tr>
<tr><th scope="row"><code>finish</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-Point">Point</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BurningFuseOptions"><summary><code>BurningFuseOptions</code></summary>
<p>Extends <code><a href="#api-BurningFuseState">BurningFuseState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed width up to 4096 pixels. The minimum and default depend on the component.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed height up to 4096 pixels. The minimum and default depend on the component.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Fixed text size, 8..128. Fitted by default.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Fixed nonblank font family. Defaults to theme.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Fixed text weight, 1..1000.</td></tr>
<tr><th scope="row"><code>path?</code></th><td><code>string|<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a></code></td><td>Fixed continuous SVG data or native path in canvas coordinates. Copied.</td></tr>
<tr><th scope="row"><code>spark_count?</code></th><td><code>integer</code></td><td>Fixed 0..96, default 24.</td></tr>
</tbody></table>
</details>

<details id="api-BurningFuseState"><summary><code>BurningFuseState</code></summary>
<p>Extends <code><a href="#api-MotionPropState">MotionPropState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>thickness?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>1..40. Default min(40,max(4,min(width,height)*.018)).</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>0..2147483646, default 17.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>0..3. Default 1. Zero hides the flame and sparks.</td></tr>
<tr><th scope="row"><code>burn_duration?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>.001..duration. Default .78*duration seconds.</td></tr>
<tr><th scope="row"><code>burst_duration?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>0..duration. Default remaining duration. Zero disables burst.</td></tr>
<tr><th scope="row"><code>burst_size?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>0..min(width,height)*.45. Default min(width,height)*.22.</td></tr>
<tr><th scope="row"><code>rope_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>char_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>flame_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>core_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>spark_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>text_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Default BURNING FUSE.</td></tr>
<tr><th scope="row"><code>show_label?</code></th><td><code>boolean|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean&gt;</code></td><td>Default true.</td></tr>
</tbody></table>
</details>

<details id="api-BurstCallout"><summary><code>BurstCallout&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-BurstCallout">BurstCallout</a>, patch: <a href="#api-BurstCalloutOptions">BurstCalloutOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-BurstCalloutOptions"><summary><code>BurstCalloutOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>inner_ratio?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>spikes?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>subtitle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Button"><summary><code>Button&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-ButtonParts">ButtonParts</a></code></td></tr>
<tr><th scope="row"><code>click</code></th><td><code>fun(self: <a href="#api-Button">Button</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-ButtonClickOptions">ButtonClickOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Button">Button</a>, patch: <a href="#api-ButtonState">ButtonState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ButtonClickOptions"><summary><code>ButtonClickOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
<tr><th scope="row"><code>hold_duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>press_duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>release_duration?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ButtonOptions"><summary><code>ButtonOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>edge_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>icon?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>press?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>pressed?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string|number</code></td></tr>
<tr><th scope="row"><code>variant?</code></th><td><code>&#x27;primary&#x27;|&#x27;secondary&#x27;|&#x27;destructive&#x27;|&#x27;icon&#x27;|&#x27;raised&#x27;|&#x27;flat&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-ButtonParts"><summary><code>ButtonParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>face</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>face_group</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>bottom?</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>Raised button edge.</td></tr>
<tr><th scope="row"><code>right?</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>Alias of bottom for raised buttons.</td></tr>
<tr><th scope="row"><code>icon?</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>Icon variant.</td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>All variants except icon.</td></tr>
</tbody></table>
</details>

<details id="api-ButtonState"><summary><code>ButtonState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>press?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>pressed?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string|number</code></td></tr>
</tbody></table>
</details>

<details id="api-ButtonGroup"><summary><code>ButtonGroup&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-ButtonGroupOptions"><summary><code>ButtonGroupOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>(string|<a href="#api-ButtonItem">ButtonItem</a>)[]</code></td></tr>
<tr><th scope="row"><code>variant?</code></th><td><code>&#x27;primary&#x27;|&#x27;secondary&#x27;|&#x27;destructive&#x27;|&#x27;icon&#x27;|&#x27;raised&#x27;|&#x27;flat&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-ButtonItem"><summary><code>ButtonItem</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text?</code></th><td><code>string|number</code></td></tr>
<tr><th scope="row"><code>variant?</code></th><td><code>&#x27;primary&#x27;|&#x27;secondary&#x27;|&#x27;destructive&#x27;|&#x27;icon&#x27;|&#x27;raised&#x27;|&#x27;flat&#x27;</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Calendar"><summary><code>Calendar&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Calendar">Calendar</a>, patch: <a href="#api-CalendarState">CalendarState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CalendarOptions"><summary><code>CalendarOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>compact_time_labels?</code></th><td><code>boolean|table</code></td></tr>
<tr><th scope="row"><code>date_range?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>day_header_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>days?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>end_hour?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>event_detail_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>event_time_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>event_title_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>events?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>gutter_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>highlight_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>min_event_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>selected_day?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start_hour?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>surface_gradient?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title_height?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CalendarState"><summary><code>CalendarState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>selected_day?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CalendarHeatmap"><summary><code>CalendarHeatmap&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CalendarHeatmap">CalendarHeatmap</a>, patch: <a href="#api-CalendarHeatmapOptions">CalendarHeatmapOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CalendarHeatmapOptions"><summary><code>CalendarHeatmapOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>cell_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>day_labels?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>empty_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>end_date?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>missing_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>missing_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_date?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selection_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>show_legend?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_months?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_weekdays?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>start_date?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>value_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>week_start?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreen"><summary><code>CallScreen&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-CallScreenParts">CallScreenParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CallScreen">CallScreen</a>, patch: <a href="#api-CallScreenOptions">CallScreenOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreenAvatarParts"><summary><code>CallScreenAvatarParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>root</code></th><td><code><a href="#api-Clip">Clip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreenControlParts"><summary><code>CallScreenControlParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>background</code></th><td><code><a href="#api-Ellipse">Ellipse</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>icon</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code><a href="#api-Path">Path</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>slash</code></th><td><code><a href="#api-Path">Path</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreenOptions"><summary><code>CallScreenOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>avatar?</code></th><td><code><a href="#api-ComponentSlotCallback">ComponentSlotCallback</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>elapsed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>initials?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>muted?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>speaker?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>state?</code></th><td><code><a href="#api-CallScreenStatus">CallScreenStatus</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-CallScreenStatus">CallScreenStatus</a>&gt;</code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreenParts"><summary><code>CallScreenParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Clip">Clip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>background</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>ring</code></th><td><code><a href="#api-Ellipse">Ellipse</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>avatar_background</code></th><td><code><a href="#api-Ellipse">Ellipse</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>avatar_content</code></th><td><code><a href="#api-CallScreenAvatarParts">CallScreenAvatarParts</a></code></td></tr>
<tr><th scope="row"><code>initials</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>name</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>status</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>timer</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mute_label</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>speaker_label</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>action_label</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>mute</code></th><td><code><a href="#api-CallScreenControlParts">CallScreenControlParts</a></code></td></tr>
<tr><th scope="row"><code>speaker</code></th><td><code><a href="#api-CallScreenControlParts">CallScreenControlParts</a></code></td></tr>
<tr><th scope="row"><code>action</code></th><td><code><a href="#api-CallScreenControlParts">CallScreenControlParts</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CallScreenStatus"><summary><code>CallScreenStatus</code></summary>
<p><code>&#x27;incoming&#x27;|&#x27;connecting&#x27;|&#x27;active&#x27;|&#x27;ended&#x27;</code></p>
</details>

<details id="api-ComponentSlotCallback"><summary><code>ComponentSlotCallback</code></summary>
<p><code>fun(content: <a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, width: number, height: number)</code></p>
</details>

<details id="api-Callout"><summary><code>Callout&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-CalloutOptions"><summary><code>CalloutOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>target_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>target_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CameraAperture"><summary><code>CameraAperture&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CameraAperture">CameraAperture</a>, patch: <a href="#api-CameraApertureOptions">CameraApertureOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CameraApertureOptions"><summary><code>CameraApertureOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>aperture_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>blade_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>blades?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>edge_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>opening?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>rim_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>show_outline?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CandlestickChart"><summary><code>CandlestickChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CandlestickChart">CandlestickChart</a>, patch: <a href="#api-CandlestickChartOptions">CandlestickChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CandlestickChartOptions"><summary><code>CandlestickChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>axis_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>axis_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>body_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>candles?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>down_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>grid?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>hollow?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>indicators?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min_body_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_bottom?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_left?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_right?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_top?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>range_padding?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scroll_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selection_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>show_legend?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_readout?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_volume?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>tick_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>tick_count?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>time_axis_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>time_format?</code></th><td><code>function</code></td></tr>
<tr><th scope="row"><code>time_max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time_min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>up_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>value_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>visible_count?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>volume_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>volume_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>volume_max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>x_mode?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionRelay"><summary><code>CaptionRelay&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-CaptionRelayParts">CaptionRelayParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-CaptionRelayLayout">CaptionRelayLayout</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionRelayChunk"><summary><code>CaptionRelayChunk</code></summary>
<p>Extends <code><a href="#api-NightTypeStyle">NightTypeStyle</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td><td>Seconds after the component start.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Entrance duration in seconds.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionRelayLayout"><summary><code>CaptionRelayLayout</code></summary>
<p>Extends <code><a href="#api-InkComponentLayout">InkComponentLayout</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>baseline</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionRelayOptions"><summary><code>CaptionRelayOptions</code></summary>
<p>Extends <code><a href="#api-NightTypeOptions">NightTypeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>chunks?</code></th><td><code>(string|<a href="#api-CaptionRelayChunk">CaptionRelayChunk</a>)[]</code></td><td></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td><td>Default cue interval in seconds.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Default entrance duration in seconds.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td><td>Spacing in pixels before fitting.</td></tr>
</tbody></table>
</details>

<details id="api-CaptionRelayParts"><summary><code>CaptionRelayParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>chunks</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-InkComponentLayout"><summary><code>InkComponentLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>ink_width</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-NightTypeOptions"><summary><code>NightTypeOptions</code></summary>
<p>Extends <code><a href="#api-NightEffectPlacement">NightEffectPlacement</a></code>, <code><a href="#api-NightTypeStyle">NightTypeStyle</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>layer_id?</code></th><td><code>string</code></td><td>Explicit layer ID.</td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td><td>Scene-local start in seconds.</td></tr>
</tbody></table>
</details>

<details id="api-NightTypeStyle"><summary><code>NightTypeStyle</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_style?</code></th><td><code>&#x27;normal&#x27;|&#x27;italic&#x27;|&#x27;oblique&#x27;</code></td></tr>
<tr><th scope="row"><code>font_stretch?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>letter_spacing?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CaptionTrack"><summary><code>CaptionTrack&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-CaptionTrackParts">CaptionTrackParts</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CaptionTrack">CaptionTrack</a>, patch: <a href="/layercake/docs/text-and-geometry/#api-CaptionTrackState">CaptionTrackState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-AnimatedObjectOptions"><summary><code>AnimatedObjectOptions</code></summary>
<p>Extends <code><a href="#api-AnimatedObjectState">AnimatedObjectState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed width (64–4096, default 640).</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed height (36–4096, default 360).</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Fixed typeface for labels.</td></tr>
<tr><th scope="row"><code>ref?</code></th><td><code>string</code></td><td>Key in the parent’s children table.</td></tr>
<tr><th scope="row"><code>children?</code></th><td><code>(<a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;|<a href="#api-Component">Component</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>,<a href="#api-Parts">Parts</a>&gt;)[]</code></td><td>Child definitions in attachment order.</td></tr>
</tbody></table>
</details>

<details id="api-AnimatedObjectState"><summary><code>AnimatedObjectState</code></summary>
<p>The position in the animation is <code>phase + (time + time_offset) * speed</code> cycles. Time starts at the beginning of the scene or sequence.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Horizontal position in pixels. Defaults to zero.</td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Vertical position in pixels. Defaults to zero.</td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>From 0 to 1. Defaults to 1.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Layer name in Preview.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Accent color. Defaults to the theme accent.</td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Object-specific control from 0 to 1.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Cycles per second from −100 to 100. Use zero to hold a chosen phase or a negative speed to reverse playback.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Offset in seconds from −100,000 to 100,000. Defaults to zero.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Offset in cycles from −10,000 to 10,000. Defaults to zero.</td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Up to 64 characters on objects that display text.</td></tr>
</tbody></table>
</details>

<details id="api-CassetteDeck"><summary><code>CassetteDeck&lt;C, P&gt;</code></summary>
<p><code>value</code> controls how much tape winds onto the right spool. The default settings are <code>{ speed = 0.45, value = 0.36, label = &quot;MIXTAPE&quot; }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CassetteDeck">CassetteDeck</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ChapterCard"><summary><code>ChapterCard&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-ChapterCardOptions"><summary><code>ChapterCardOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>number?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-ChatThread"><summary><code>ChatThread&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_to</code></th><td><code>fun(self: <a href="#api-ChatThread">ChatThread</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing: <a href="#api-ChatThreadAnimateToOptions">ChatThreadAnimateToOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight</code></th><td><code>fun(self: <a href="#api-ChatThread">ChatThread</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-ChatThreadHighlightOptions">ChatThreadHighlightOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ChatThread">ChatThread</a>, patch: <a href="#api-ChatThreadState">ChatThreadState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ChatThreadAnimateToOptions"><summary><code>ChatThreadAnimateToOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>distance?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>message?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>messages?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>remove?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ChatThreadHighlightOptions"><summary><code>ChatThreadHighlightOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bounds?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>target?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-ChatThreadOptions"><summary><code>ChatThreadOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>avatar_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>avatar_position?</code></th><td><code>&#x27;top&#x27;|&#x27;center&#x27;|&#x27;bottom&#x27;</code></td></tr>
<tr><th scope="row"><code>avatar_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>border_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bubble_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bubble_tail?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>bubble_tail_rise?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bubble_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bubbles?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>fit_bubble_width?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max_bubble_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max_messages?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max_reactions?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>messages?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>metadata_outside?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>mine_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>name_font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>other_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>reaction_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>reaction_padding?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ChatThreadState"><summary><code>ChatThreadState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>messages?</code></th><td><code>table</code></td></tr>
</tbody></table>
</details>

<details id="api-Checkbox"><summary><code>Checkbox&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_to</code></th><td><code>fun(self: <a href="#api-Checkbox">Checkbox</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing: <a href="#api-CheckboxAnimateToOptions">CheckboxAnimateToOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Checkbox">Checkbox</a>, patch: <a href="#api-CheckboxState">CheckboxState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CheckboxAnimateToOptions"><summary><code>CheckboxAnimateToOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>checked?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-CheckboxOptions"><summary><code>CheckboxOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>checked?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CheckboxState"><summary><code>CheckboxState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>checked?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Chord"><summary><code>Chord&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Chord">Chord</a>, patch: <a href="#api-ChordOptions">ChordOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ChordOptions"><summary><code>ChordOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>angle_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>animate?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>label_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>label_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>links?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>min_label_angle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>ribbon_opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>ring_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>show_labels?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>start_angle?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ChromeInsignia"><summary><code>ChromeInsignia&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-ChromeInsigniaParts">ChromeInsigniaParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ChromeInsignia">ChromeInsignia</a>, patch: <a href="#api-ChromeInsigniaState">ChromeInsigniaState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ChromeInsigniaOptions"><summary><code>ChromeInsigniaOptions</code></summary>
<p>Extends <code><a href="#api-RetainedNightEffectSize">RetainedNightEffectSize</a></code>, <code><a href="#api-ChromeInsigniaState">ChromeInsigniaState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td>Fixed font family.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Fixed font size.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Fixed font weight.</td></tr>
</tbody></table>
</details>

<details id="api-ChromeInsigniaParts"><summary><code>ChromeInsigniaParts</code></summary>
<p>Extends <code><a href="#api-RetainedNightEffectParts">RetainedNightEffectParts</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>side</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>bevel</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>face</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>reflection</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ChromeInsigniaState"><summary><code>ChromeInsigniaState</code></summary>
<p>Extends <code><a href="#api-DashboardEffectState">DashboardEffectState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>highlight_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Extrusion relative to fitted ink height.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Bevel relative to fitted ink height.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Reflection angle in degrees.</td></tr>
<tr><th scope="row"><code>period?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Reflection cycle in seconds.</td></tr>
</tbody></table>
</details>

<details id="api-DashboardEffectState"><summary><code>DashboardEffectState</code></summary>
<p>Extends <code><a href="#api-RetainedNightEffectPosition">RetainedNightEffectPosition</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>start?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Scene-local start in seconds.</td></tr>
</tbody></table>
</details>

<details id="api-RetainedNightEffectParts"><summary><code>RetainedNightEffectParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Clip">Clip</a></code></td></tr>
</tbody></table>
</details>

<details id="api-RetainedNightEffectPosition"><summary><code>RetainedNightEffectPosition</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-RetainedNightEffectSize"><summary><code>RetainedNightEffectSize</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-AttachmentOptions">AttachmentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Set when the component is added and fixed from then on.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Set when the component is added and fixed from then on.</td></tr>
</tbody></table>
</details>

<details id="api-Clapperboard"><summary><code>Clapperboard&lt;C, P&gt;</code></summary>
<p><code>value</code> controls the opening angle of the top bar, up to 13°. The default settings are <code>{ speed = 0.53, value = 0.9, label = &quot;SCENE 01&quot; }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Clapperboard">Clapperboard</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ClickIndicator"><summary><code>ClickIndicator&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-ClickIndicatorOptions"><summary><code>ClickIndicatorOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CodeDiff"><summary><code>CodeDiff&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-CodeDiffOptions"><summary><code>CodeDiffOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>language?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>lines?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>theme?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CodeEditor"><summary><code>CodeEditor&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-CodeEditorOptions"><summary><code>CodeEditorOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>active_line?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>code?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>language?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>line_numbers?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>theme?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>visible_lines?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CoinFlip"><summary><code>CoinFlip&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CoinFlip">CoinFlip</a>, patch: <a href="#api-CoinFlipState">CoinFlipState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CoinFlipOptions"><summary><code>CoinFlipOptions</code></summary>
<p>Extends <code><a href="#api-CoinFlipState">CoinFlipState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed canvas width, 240 to 4096. Defaults to 640.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed canvas height, 200 to 4096. Defaults to 400.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Fixed text size, 8 to 128. Fitted by default.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Fixed font family. Defaults to the theme.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Fixed font weight, 1 to 1000. Defaults to 600.</td></tr>
<tr><th scope="row"><code>coin_size?</code></th><td><code>number</code></td><td>Fixed diameter, at least 24 and at most min(width * 0.72, height * 0.6). Fitted by default.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code>number</code></td><td>Fixed edge thickness, 0.25 to coin_size * 0.16. Defaults to coin_size * 0.055.</td></tr>
<tr><th scope="row"><code>heads_content?</code></th><td><code><a href="#api-MotionPropContent">MotionPropContent</a></code></td><td>Fixed callback, once in a circular mask of diameter coin_size * 0.68. Replaces the heads emblem and label.</td></tr>
<tr><th scope="row"><code>tails_content?</code></th><td><code><a href="#api-MotionPropContent">MotionPropContent</a></code></td><td>Fixed callback, once in a circular mask of diameter coin_size * 0.68. Replaces the tails emblem and label.</td></tr>
</tbody></table>
</details>

<details id="api-CoinFlipState"><summary><code>CoinFlipState</code></summary>
<p>Extends <code><a href="#api-MotionPropState">MotionPropState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>heads_icon?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Bundled Lucide icon name. Defaults to user-round. Hidden by nonempty heads_symbol or custom heads content.</td></tr>
<tr><th scope="row"><code>tails_icon?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Bundled Lucide icon name. Defaults to bird. Hidden by nonempty tails_symbol or custom tails content.</td></tr>
<tr><th scope="row"><code>heads_symbol?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Optional center lettering overriding the icon. Empty or omitted uses heads_icon. Custom content replaces both.</td></tr>
<tr><th scope="row"><code>tails_symbol?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Optional center lettering overriding the icon. Empty or omitted uses tails_icon. Custom content replaces both.</td></tr>
<tr><th scope="row"><code>result?</code></th><td><code><a href="#api-CoinSide">CoinSide</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-CoinSide">CoinSide</a>&gt;</code></td><td>Settled visible face. Defaults to heads.</td></tr>
<tr><th scope="row"><code>turns?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Full turns, 0 to 20. Defaults to 5. Tails adds the required half turn.</td></tr>
<tr><th scope="row"><code>arc_height?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Toss height. Defaults to height * 0.24, bounded by the canvas and coin size.</td></tr>
<tr><th scope="row"><code>heads_label?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to HEADS. Shrinks to fit, then ellipsizes if necessary.</td></tr>
<tr><th scope="row"><code>tails_label?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to TAILS. Shrinks to fit, then ellipsizes if necessary.</td></tr>
<tr><th scope="row"><code>coin_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #e8bd58.</td></tr>
<tr><th scope="row"><code>edge_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #8d6228.</td></tr>
<tr><th scope="row"><code>ink_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #6e4820.</td></tr>
<tr><th scope="row"><code>shadow_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to theme shadow.</td></tr>
</tbody></table>
</details>

<details id="api-CoinSide"><summary><code>CoinSide</code></summary>
<p><code>&#x27;heads&#x27;|&#x27;tails&#x27;</code></p>
</details>

<details id="api-MotionPropContent"><summary><code>MotionPropContent</code></summary>
<p><code>fun(slot: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;, width: number, height: number)</code></p>
</details>

<details id="api-CollaborativeCursors"><summary><code>CollaborativeCursors&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CollaborativeCursors">CollaborativeCursors</a>, patch: <a href="#api-CollaborativeCursorsState">CollaborativeCursorsState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CollaborativeCursorsOptions"><summary><code>CollaborativeCursorsOptions</code></summary>
<p>Extends <code><a href="#api-CollaborativeCursorsState">CollaborativeCursorsState</a></code>, <code><a href="#api-UiSize">UiSize</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>overlay?</code></th><td><code>boolean</code></td><td>Show cursors over your own artwork by hiding the sample artboard.</td></tr>
</tbody></table>
</details>

<details id="api-CollaborativeCursorsState"><summary><code>CollaborativeCursorsState</code></summary>
<p>Extends <code><a href="#api-UiState">UiState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>cursors?</code></th><td><code><a href="#api-Collaborator">Collaborator</a>[]</code></td><td>One to six cursors. Set the count at creation.</td></tr>
</tbody></table>
</details>

<details id="api-Collaborator"><summary><code>Collaborator</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>from</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td><td>Normalized x and y.</td></tr>
<tr><th scope="row"><code>to</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td><td>Normalized x and y.</td></tr>
<tr><th scope="row"><code>selection?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>[]</code></td><td>Normalized left, top, width and height.</td></tr>
<tr><th scope="row"><code>comment?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Start as a fraction of the interaction. Defaults to zero.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Fraction of the interaction, up to the time remaining after <code>at</code>.</td></tr>
</tbody></table>
</details>

<details id="api-ColorWheel"><summary><code>ColorWheel&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ColorWheel">ColorWheel</a>, patch: <a href="#api-ColorWheelOptions">ColorWheelOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ColorWheelOptions"><summary><code>ColorWheelOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>hue?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>saturation?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CommandPalette"><summary><code>CommandPalette&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_to</code></th><td><code>fun(self: <a href="#api-CommandPalette">CommandPalette</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing: <a href="#api-ResultListAnimateToOptions">ResultListAnimateToOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CommandPalette">CommandPalette</a>, patch: <a href="#api-ResultListState">ResultListState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CommandPaletteOptions"><summary><code>CommandPaletteOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>focused?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>footer?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>placeholder?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>query?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>visible_rows?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ResultListAnimateToOptions"><summary><code>ResultListAnimateToOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>selected?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ResultListState"><summary><code>ResultListState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scroll_offset?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CommentThread"><summary><code>CommentThread&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CommentThread">CommentThread</a>, patch: <a href="#api-CommentThreadOptions">CommentThreadOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CommentThreadOptions"><summary><code>CommentThreadOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>comments?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>reveal?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ComparisonBars"><summary><code>ComparisonBars&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ComparisonBars">ComparisonBars</a>, patch: <a href="#api-ComparisonBarsOptions">ComparisonBarsOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ComparisonBarsOptions"><summary><code>ComparisonBarsOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]&gt;</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>track_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DataItem"><summary><code>DataItem</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string|number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string|number&gt;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ComparisonCard"><summary><code>ComparisonCard&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-ComparisonCardOptions"><summary><code>ComparisonCardOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>after?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>after_title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>before?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>before_title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Compass"><summary><code>Compass&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Compass">Compass</a>, patch: <a href="#api-CompassOptions">CompassOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CompassOptions"><summary><code>CompassOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>face_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>heading?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>needle_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>tail_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Connector"><summary><code>Connector&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-ConnectorComponentOptions"><summary><code>ConnectorComponentOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>arrow_length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>arrow_style?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>corner_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>elbow_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label_background_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label_background_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>label_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label_padding?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>route?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>x1?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>x2?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y1?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y2?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Correlogram"><summary><code>Correlogram&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Correlogram">Correlogram</a>, patch: <a href="#api-CorrelogramOptions">CorrelogramOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CorrelogramOptions"><summary><code>CorrelogramOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>matrix?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>negative_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>positive_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>show_values?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>variables?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-CountdownSticker"><summary><code>CountdownSticker&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CountdownSticker">CountdownSticker</a>, patch: <a href="#api-CountdownStickerOptions">CountdownStickerOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CountdownStickerOptions"><summary><code>CountdownStickerOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>active_label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>error_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>expired_label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>remaining_seconds?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>success_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CounterpointType"><summary><code>CounterpointType&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-CounterpointTypeParts">CounterpointTypeParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-CounterpointTypeLayout">CounterpointTypeLayout</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CounterpointTypeLayout"><summary><code>CounterpointTypeLayout</code></summary>
<p>Extends <code><a href="#api-InkComponentLayout">InkComponentLayout</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>baseline</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-CounterpointTypeOptions"><summary><code>CounterpointTypeOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-NodeOptions">NodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td><td>A single line with 1 to 64 words with visible outlines.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Layout width from 1 to 100000 pixels, default 960.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Primary size from 1 to 512 pixels, default 96.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Theme font family by default.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Primary weight from 1 to 1000, default 700.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td><td>Theme foreground by default.</td></tr>
<tr><th scope="row"><code>alternate_font_family?</code></th><td><code>string</code></td><td>Defaults to the system Serif family.</td></tr>
<tr><th scope="row"><code>alternate_font_weight?</code></th><td><code>integer</code></td><td>Alternate weight from 1 to 1000, default 500.</td></tr>
<tr><th scope="row"><code>alternate_scale?</code></th><td><code>number</code></td><td>Alternate size multiplier from 0.5 to 2, default 1.25.</td></tr>
<tr><th scope="row"><code>alternate_color?</code></th><td><code>string</code></td><td>Defaults to the primary color.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td><td>Word gap in pixels before fitting, default 24.</td></tr>
<tr><th scope="row"><code>blur?</code></th><td><code>number</code></td><td>Maximum blur in pixels from 0 to 64, default 14.</td></tr>
<tr><th scope="row"><code>lift?</code></th><td><code>number</code></td><td>Vertical travel in pixels from 0 to 300, default 28.</td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td><td>Scene-local start in seconds, default 0.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Total arrival in seconds including stagger, default 0.72.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td><td>Word delay in seconds, default 0.06.</td></tr>
<tr><th scope="row"><code>exit_at?</code></th><td><code>number</code></td><td>Scene-local exit start at or after arrival.</td></tr>
<tr><th scope="row"><code>exit_duration?</code></th><td><code>number</code></td><td>Exit in seconds, defaults to duration.</td></tr>
<tr><th scope="row"><code>exit_mode?</code></th><td><code>&#x27;opposite&#x27;|&#x27;reverse&#x27;</code></td><td>Defaults to opposite.</td></tr>
<tr><th scope="row"><code>fit?</code></th><td><code>boolean</code></td><td>Fit the visible lettering within the available width. Defaults to true.</td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></td><td>Defaults to center.</td></tr>
</tbody></table>
</details>

<details id="api-CounterpointTypeParts"><summary><code>CounterpointTypeParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>words</code></th><td><code><a href="#api-Group">Group</a>[]</code></td></tr>
<tr><th scope="row"><code>ink</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-CreatorList"><summary><code>CreatorList&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CreatorList">CreatorList</a>, patch: <a href="#api-CreatorListOptions">CreatorListOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CreatorListOptions"><summary><code>CreatorListOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>error_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>reveal?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>success_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CreditLockup"><summary><code>CreditLockup&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-CreditLockupParts">CreditLockupParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CreditLockupLine"><summary><code>CreditLockupLine</code></summary>
<p>Extends <code><a href="#api-NightTypeStyle">NightTypeStyle</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-CreditLockupOptions"><summary><code>CreditLockupOptions</code></summary>
<p>Extends <code><a href="#api-NightTypeOptions">NightTypeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>lines?</code></th><td><code>(string|<a href="#api-CreditLockupLine">CreditLockupLine</a>)[]</code></td><td>Exactly three title lines.</td></tr>
<tr><th scope="row"><code>upper_credit?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>lower_credit?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>credit_style?</code></th><td><code><a href="#api-NightTypeStyle">NightTypeStyle</a></code></td><td></td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code>number</code></td><td>Seconds between entrances.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Seconds for each entrance.</td></tr>
</tbody></table>
</details>

<details id="api-CreditLockupParts"><summary><code>CreditLockupParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>upper_credit</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>lines</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>lower_credit</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CreditsRoll"><summary><code>CreditsRoll&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-CreditsRoll">CreditsRoll</a>, patch: <a href="#api-CreditsRollOptions">CreditsRollOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-CreditsRollOptions"><summary><code>CreditsRollOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>column_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>entry_spacing?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>role_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>role_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>section_spacing?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>sections?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>start_time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>title_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>title_spacing?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-Cursor"><summary><code>Cursor&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-CursorOptions"><summary><code>CursorOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-DashIndicatorSegmentParts"><summary><code>DashIndicatorSegmentParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seat</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>key</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>spill</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>lamp</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>mark</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DashIndicators"><summary><code>DashIndicators&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DashIndicatorsParts">DashIndicatorsParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DashIndicators">DashIndicators</a>, patch: <a href="#api-DashIndicatorsState">DashIndicatorsState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DashIndicatorsOptions"><summary><code>DashIndicatorsOptions</code></summary>
<p>Extends <code><a href="#api-RetainedNightEffectSize">RetainedNightEffectSize</a></code>, <code><a href="#api-DashIndicatorsState">DashIndicatorsState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>segments?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Fixed segment count, 3 to 12.</td></tr>
</tbody></table>
</details>

<details id="api-DashIndicatorsParts"><summary><code>DashIndicatorsParts</code></summary>
<p>Extends <code><a href="#api-RetainedNightEffectParts">RetainedNightEffectParts</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>bank</code></th><td><code><a href="#api-Group">Group</a></code></td></tr>
<tr><th scope="row"><code>shell</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>panel</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>edge</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>trim</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
<tr><th scope="row"><code>segments</code></th><td><code><a href="#api-DashIndicatorSegmentParts">DashIndicatorSegmentParts</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-DashIndicatorsState"><summary><code>DashIndicatorsState</code></summary>
<p>Extends <code><a href="#api-DashboardEffectState">DashboardEffectState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rate?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Segments per second.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Angle in degrees.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>housing_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-DashedOutline"><summary><code>DashedOutline&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DashedOutlineParts">DashedOutlineParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DashedOutline">DashedOutline</a>, patch: <a href="#api-DashedOutlineState">DashedOutlineState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DashedOutlineComponentOptions"><summary><code>DashedOutlineComponentOptions</code></summary>
<p>Extends <code><a href="#api-DashedOutlineState">DashedOutlineState</a></code>.</p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>ref?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>children?</code></th><td><code>(<a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;|<a href="#api-Component">Component</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>,<a href="#api-Parts">Parts</a>&gt;)[]</code></td><td>The outline of the combined shapes. For a single open stroke, Layercake follows its centerline.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed capture width 1..4096, default 640.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed capture height 1..4096, default 360.</td></tr>
</tbody></table>
</details>

<details id="api-DashedOutlineParts"><summary><code>DashedOutlineParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Clip">Clip</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DashedOutlineState"><summary><code>DashedOutlineState</code></summary>
<p>Extends <code><a href="#api-InstrumentPlacementState">InstrumentPlacementState</a></code>.</p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Continuous band color. Default theme accent.</td></tr>
<tr><th scope="row"><code>dash_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Inner dash color. Automatically light or dark for contrast by default.</td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Continuous band width, 1..24 pixels, default 10.</td></tr>
<tr><th scope="row"><code>dash_width?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>0 selects min(3, 40% of the band). Otherwise .25..stroke_width-.5 pixels.</td></tr>
<tr><th scope="row"><code>dash_length?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Fixed dash length 1..256 pixels, default 12. Unaffected by perimeter changes.</td></tr>
<tr><th scope="row"><code>gap_length?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Fixed inner-mark gap 0..256 pixels, default 8. Zero is a solid inner stripe.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Signed pixels per local second, -100..100, default 36.</td></tr>
<tr><th scope="row"><code>dash_offset?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Signed phase offset in pixels, -1000000..1000000, default 0.</td></tr>
</tbody></table>
</details>

<details id="api-ComponentNumberFormatting"><summary><code>ComponentNumberFormatting</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>decimals?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>grouping?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>percent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>decimal_separator?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>group_separator?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>prefix?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>suffix?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>number_format?</code></th><td><code><a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/text-and-geometry/#api-NumberFormatOptions">NumberFormatOptions</a>&gt;</code></td></tr>
<tr><th scope="row"><code>format?</code></th><td><code>fun(value: number): string|number</code></td></tr>
</tbody></table>
</details>

<details id="api-DataTable"><summary><code>DataTable&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DataTable">DataTable</a>, patch: <a href="#api-DataTableOptions">DataTableOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DataTableColumn"><summary><code>DataTableColumn</code></summary>
<p>Extends <code><a href="#api-ComponentNumberFormatting">ComponentNumberFormatting</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>key?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>align?</code></th><td><code><a href="#api-TextAlignment">TextAlignment</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-DataTableOptions"><summary><code>DataTableOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate_sort?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>change_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code><a href="#api-DataTableColumn">DataTableColumn</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-DataTableColumn">DataTableColumn</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>header_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>header_fill?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>highlight_changes?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>highlight_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>reorder_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rows?</code></th><td><code><a href="#api-DataTableRow">DataTableRow</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-DataTableRow">DataTableRow</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>scroll_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-ComponentID">ComponentID</a>&gt;</code></td></tr>
<tr><th scope="row"><code>sort?</code></th><td><code><a href="#api-DataTableSort">DataTableSort</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-DataTableSort">DataTableSort</a>&gt;</code></td></tr>
<tr><th scope="row"><code>visible_rows?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-DataTableRow"><summary><code>DataTableRow</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>cells?</code></th><td><code><a href="#api-TableCellMap">TableCellMap</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-TableCellMap">TableCellMap</a>&gt;</code></td></tr>
<tr><th scope="row"><code>[string]</code></th><td><code><a href="#api-TableCell">TableCell</a>|<a href="#api-TableCellMap">TableCellMap</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-TableCellMap">TableCellMap</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DataTableSort"><summary><code>DataTableSort</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>column?</code></th><td><code>integer|string</code></td></tr>
<tr><th scope="row"><code>descending?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TableCell"><summary><code>TableCell</code></summary>
<p><code><a href="#api-TableCellValue">TableCellValue</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-TableCellValue">TableCellValue</a>&gt;</code></p>
</details>

<details id="api-TableCellMap"><summary><code>TableCellMap</code></summary>
<p><code>table&lt;string|integer, <a href="#api-TableCell">TableCell</a>&gt;</code></p>
</details>

<details id="api-TableCellValue"><summary><code>TableCellValue</code></summary>
<p><code>string|number|boolean</code></p>
</details>

<details id="api-TextAlignment"><summary><code>TextAlignment</code></summary>
<p><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></p>
</details>

<details id="api-DatabaseSchema"><summary><code>DatabaseSchema&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate</code></th><td><code>fun(self: <a href="#api-DatabaseSchema">DatabaseSchema</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-DiagramMotionOptions">DiagramMotionOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight</code></th><td><code>fun(self: <a href="#api-DatabaseSchema">DatabaseSchema</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, ids: string[], timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DatabaseSchemaOptions"><summary><code>DatabaseSchemaOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>border_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>columns?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>field_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>header_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>line_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>relationships?</code></th><td><code><a href="#api-SchemaRelationship">SchemaRelationship</a>[]</code></td></tr>
<tr><th scope="row"><code>row_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>table_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>tables?</code></th><td><code><a href="#api-SchemaTable">SchemaTable</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-DiagramHighlightOptions"><summary><code>DiagramHighlightOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-DiagramMotionOptions"><summary><code>DiagramMotionOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>at?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>easing?</code></th><td><code>&#x27;linear&#x27;|&#x27;ease_out&#x27;|&#x27;ease_in_out&#x27;</code></td></tr>
<tr><th scope="row"><code>connector_duration?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>level_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>animate?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SchemaField"><summary><code>SchemaField</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code>string</code></td><td>Defaults to the field name.</td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>type?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>key?</code></th><td><code>&#x27;primary&#x27;|&#x27;foreign&#x27;|&#x27;unique&#x27;</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-SchemaRelationship"><summary><code>SchemaRelationship</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>to</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>from_field</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>to_field</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;one_to_one&#x27;|&#x27;one_to_many&#x27;|&#x27;many_to_one&#x27;|&#x27;many_to_many&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-SchemaTable"><summary><code>SchemaTable</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>name?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fields</code></th><td><code><a href="#api-SchemaField">SchemaField</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-DateRangePicker"><summary><code>DateRangePicker&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DateRangePicker">DateRangePicker</a>, patch: <a href="#api-DateRangePickerState">DateRangePickerState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DateRangePickerOptions"><summary><code>DateRangePickerOptions</code></summary>
<p>Extends <code><a href="#api-DateRangePickerState">DateRangePickerState</a></code>, <code><a href="#api-UiSize">UiSize</a></code>.</p>
</details>

<details id="api-DateRangePickerState"><summary><code>DateRangePickerState</code></summary>
<p>Extends <code><a href="#api-UiState">UiState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>month?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Month from 1 through 12.</td></tr>
<tr><th scope="row"><code>year?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Year from 1 through 9999.</td></tr>
<tr><th scope="row"><code>first_day?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>First selected day within the displayed month.</td></tr>
<tr><th scope="row"><code>last_day?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Last selected day, inclusive.</td></tr>
</tbody></table>
</details>

<details id="api-DecisionTree"><summary><code>DecisionTree&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate</code></th><td><code>fun(self: <a href="#api-DecisionTree">DecisionTree</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-DiagramMotionOptions">DiagramMotionOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight</code></th><td><code>fun(self: <a href="#api-DecisionTree">DecisionTree</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, ids: string[], timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>select_path</code></th><td><code>fun(self: <a href="#api-DecisionTree">DecisionTree</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, ids: string[], timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DecisionTreeOptions"><summary><code>DecisionTreeOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>nodes?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>selected_path?</code></th><td><code>table</code></td></tr>
</tbody></table>
</details>

<details id="api-DefocusExit"><summary><code>DefocusExit&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DefocusExitParts">DefocusExitParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-InkComponentLayout">InkComponentLayout</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DefocusExitOptions"><summary><code>DefocusExitOptions</code></summary>
<p>Extends <code><a href="#api-NightTypeOptions">NightTypeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>text?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;</code></td><td></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td><td>Maximum travel in pixels.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code>number</code></td><td>Exit duration in seconds.</td></tr>
<tr><th scope="row"><code>ghosts?</code></th><td><code>integer</code></td><td>Number of exposures.</td></tr>
<tr><th scope="row"><code>ghost_color?</code></th><td><code>string</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-DefocusExitParts"><summary><code>DefocusExitParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>ghosts</code></th><td><code><a href="#api-Path">Path</a>[]</code></td></tr>
<tr><th scope="row"><code>title</code></th><td><code><a href="#api-Path">Path</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DependencyGraph"><summary><code>DependencyGraph&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate</code></th><td><code>fun(self: <a href="#api-DependencyGraph">DependencyGraph</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-DiagramMotionOptions">DiagramMotionOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight</code></th><td><code>fun(self: <a href="#api-DependencyGraph">DependencyGraph</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, ids: string[], timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight_dependencies</code></th><td><code>fun(self: <a href="#api-DependencyGraph">DependencyGraph</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, id: string, timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DependencyGraphOptions"><summary><code>DependencyGraphOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>edges?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>line_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>nodes?</code></th><td><code>table</code></td></tr>
</tbody></table>
</details>

<details id="api-DeskFan"><summary><code>DeskFan&lt;C, P&gt;</code></summary>
<p><code>value</code> controls the rotor speed, airflow and switch position. The default settings are <code>{ speed = 1.36, value = 0.72 }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DeskFan">DeskFan</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DeviceFrame"><summary><code>DeviceFrame&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DeviceFrameParts">DeviceFrameParts</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DeviceFrameOptions"><summary><code>DeviceFrameOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-ContentSlots">ContentSlots</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>base_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>bezel?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>content?</code></th><td><code>fun(parent: <a href="#api-Group">Group</a>, options: table)</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>notch?</code></th><td><code>boolean|table</code></td></tr>
<tr><th scope="row"><code>notch_position?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>screen_fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>screen_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>side_buttons?</code></th><td><code>boolean|table</code></td></tr>
</tbody></table>
</details>

<details id="api-DeviceFrameParts"><summary><code>DeviceFrameParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>shell</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>screen</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Mask">Mask</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>stand?</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>Monitor and television stand.</td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td>Laptop base.</td></tr>
<tr><th scope="row"><code>notch?</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td><td></td></tr>
<tr><th scope="row"><code>buttons</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;[]</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-Mask"><summary><code>Mask&lt;C&gt;</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;Mask&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-DiagramNode"><summary><code>DiagramNode&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-DiagramNodeOptions"><summary><code>DiagramNodeOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>subtitle?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-Dialog"><summary><code>Dialog&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DialogParts">DialogParts</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DialogOptions"><summary><code>DialogOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="/layercake/docs/scene-and-nodes/#api-ContentSlots">ContentSlots</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>message?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-DialogParts"><summary><code>DialogParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>surface</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>title</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>message</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ComponentBounds"><summary><code>ComponentBounds</code></summary>
<p>Extends <code><a href="/layercake/docs/text-and-geometry/#api-Size">Size</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-DiceRoll"><summary><code>DiceRoll&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-DiceRollLayout">DiceRollLayout</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DiceRoll">DiceRoll</a>, patch: <a href="#api-DiceRollState">DiceRollState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DiceRollLayout"><summary><code>DiceRollLayout</code></summary>
<p>Extends <code><a href="#api-ComponentDimensions">ComponentDimensions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>table_bounds</code></th><td><code><a href="#api-ComponentBounds">ComponentBounds</a></code></td></tr>
<tr><th scope="row"><code>die_count</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_die_size</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-DiceRollOptions"><summary><code>DiceRollOptions</code></summary>
<p>Extends <code><a href="#api-DiceRollState">DiceRollState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td><td>Fixed canvas width. At most 4096 pixels. The minimum and default depend on the component.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td><td>Fixed canvas height. At most 4096 pixels. The minimum and default depend on the component.</td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td><td>Fixed base text size from 8 to 128. Defaults to 16.</td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td><td>Fixed font family. Defaults to the theme family.</td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td><td>Fixed font weight from 1 to 1000.</td></tr>
</tbody></table>
</details>

<details id="api-DiceRollState"><summary><code>DiceRollState</code></summary>
<p>Extends <code><a href="#api-MotionPropState">MotionPropState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>camera_angle?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Tabletop camera elevation in degrees, 50 to 80. Defaults to 66.</td></tr>
<tr><th scope="row"><code>throw_strength?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Launch height multiplier, 0.25 to 1.5. Defaults to 1.</td></tr>
<tr><th scope="row"><code>results?</code></th><td><code><a href="#api-DieResult">DieResult</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-DieResult">DieResult</a>[]&gt;</code></td><td>Dense array of 1 to 6 results. Values are reactive but its length is fixed. Defaults to {2, 5, 3}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Seed from 0 to 2147483646. Defaults to 17.</td></tr>
<tr><th scope="row"><code>die_size?</code></th><td><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></td><td>Cube edge from 8 pixels to the fitted maximum. Fitted by default.</td></tr>
<tr><th scope="row"><code>die_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #f3e7cf.</td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>string[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string[]&gt;</code></td><td>Exactly one color per die when supplied. Overrides die_color.</td></tr>
<tr><th scope="row"><code>pip_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #172234.</td></tr>
<tr><th scope="row"><code>edge_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to #b7aa91.</td></tr>
<tr><th scope="row"><code>shadow_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to theme shadow.</td></tr>
<tr><th scope="row"><code>background_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Table surface. Defaults to theme surface.</td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to theme border.</td></tr>
<tr><th scope="row"><code>text_color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Defaults to theme foreground.</td></tr>
<tr><th scope="row"><code>show_results?</code></th><td><code>boolean|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean&gt;</code></td><td>Opt in to settled values and roll/total readout. Defaults to false.</td></tr>
</tbody></table>
</details>

<details id="api-DieResult"><summary><code>DieResult</code></summary>
<p><code>1|2|3|4|5|6</code></p>
</details>

<details id="api-DocumentPages"><summary><code>DocumentPages&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DocumentPages">DocumentPages</a>, patch: <a href="#api-DocumentPagesOptions">DocumentPagesOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DocumentPagesOptions"><summary><code>DocumentPagesOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>block_spacing?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>curl_radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>flip?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>flip_corner?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>flip_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>flip_easing?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>flip_shadow?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>flip_thickness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>flip_translucency?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>footer_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>heading_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>highlight?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>highlight_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>page?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>page_duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>page_transition?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>pages?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>paper_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scroll?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scroll_speed?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CreatorAlertOptions"><summary><code>CreatorAlertOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>message?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CreatorAlertParts"><summary><code>CreatorAlertParts</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code><a href="#api-Clip">Clip</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>background</code></th><td><code><a href="#api-Rectangle">Rectangle</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>body</code></th><td><code><a href="#api-Group">Group</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DonationAlert"><summary><code>DonationAlert&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>parts</code></th><td><code><a href="#api-DonationAlertParts">DonationAlertParts</a></code></td></tr>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DonationAlert">DonationAlert</a>, patch: <a href="#api-DonationAlertOptions">DonationAlertOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DonationAlertOptions"><summary><code>DonationAlertOptions</code></summary>
<p>Extends <code><a href="#api-CreatorAlertOptions">CreatorAlertOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>currency?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>decimals?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>donor?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DonationAlertParts"><summary><code>DonationAlertParts</code></summary>
<p>Extends <code><a href="#api-CreatorAlertParts">CreatorAlertParts</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>donor</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>amount</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>message</code></th><td><code><a href="#api-Text">Text</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>icon</code></th><td><code><a href="#api-Path">Path</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
<tr><th scope="row"><code>rule</code></th><td><code><a href="#api-Path">Path</a>&lt;<a href="/layercake/docs/scene-and-nodes/#api-Children">Children</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DonutChart"><summary><code>DonutChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DonutChart">DonutChart</a>, patch: <a href="#api-DonutChartOptions">DonutChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DonutChartOptions"><summary><code>DonutChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>decimals?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>format?</code></th><td><code>fun(value: number): string|number</code></td></tr>
<tr><th scope="row"><code>legend?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>legend_mode?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>number_format?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>style?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>track_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DotMatrixPrinter"><summary><code>DotMatrixPrinter&lt;C, P&gt;</code></summary>
<p><code>value</code> controls the width of the printed area. The default settings are <code>{ speed = 0.48, value = 1, label = &quot;MATRIX 24&quot; }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DotMatrixPrinter">DotMatrixPrinter</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DragToSchedule"><summary><code>DragToSchedule&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DragToSchedule">DragToSchedule</a>, patch: <a href="#api-DragToScheduleState">DragToScheduleState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DragToScheduleOptions"><summary><code>DragToScheduleOptions</code></summary>
<p>Extends <code><a href="#api-DragToScheduleState">DragToScheduleState</a></code>, <code><a href="#api-UiSize">UiSize</a></code>.</p>
</details>

<details id="api-DragToScheduleState"><summary><code>DragToScheduleState</code></summary>
<p>Extends <code><a href="#api-UiState">UiState</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>task?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td><td></td></tr>
<tr><th scope="row"><code>day?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Monday through Wednesday, numbered 1–3.</td></tr>
<tr><th scope="row"><code>hour?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Start in half-hour steps from 9 through 13.</td></tr>
<tr><th scope="row"><code>hours?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td><td>Final length in half-hour steps, at least 1 hour and ending by 14.</td></tr>
</tbody></table>
</details>

<details id="api-DumbbellChart"><summary><code>DumbbellChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-DumbbellChart">DumbbellChart</a>, patch: <a href="#api-DumbbellChartOptions">DumbbellChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-DumbbellChartOptions"><summary><code>DumbbellChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>from_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>show_values?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>to_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EasingGraph"><summary><code>EasingGraph&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-EasingGraph">EasingGraph</a>, patch: <a href="#api-EasingGraphOptions">EasingGraphOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-EasingGraphOptions"><summary><code>EasingGraphOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>curve?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>grid_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmojiSlider"><summary><code>EmojiSlider&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-EmojiSlider">EmojiSlider</a>, patch: <a href="#api-EmojiSliderOptions">EmojiSliderOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-EmojiSliderOptions"><summary><code>EmojiSliderOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>average?</code></th><td><code>boolean|number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean|number&gt;</code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>error_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>prompt?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>success_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmptyState"><summary><code>EmptyState&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-EmptyStateOptions"><summary><code>EmptyStateOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>message?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title_size?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EndCard"><summary><code>EndCard&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-EndCardOptions"><summary><code>EndCardOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>link?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>logo?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>qr?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>subtitle?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-EngagementHeatmap"><summary><code>EngagementHeatmap&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-EngagementHeatmap">EngagementHeatmap</a>, patch: <a href="#api-EngagementHeatmapOptions">EngagementHeatmapOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-EngagementHeatmapOptions"><summary><code>EngagementHeatmapOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>error_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>hours?</code></th><td><code>number|table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number|table&gt;</code></td></tr>
<tr><th scope="row"><code>max_value?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>muted_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>reveal?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>secondary_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>selected_day?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>selected_hour?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>success_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>surface_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-EspressoMachine"><summary><code>EspressoMachine&lt;C, P&gt;</code></summary>
<p><code>value</code> controls coffee flow, steam and pressure readings. The default settings are <code>{ speed = 0.31, value = 0.85, label = &quot;ARABICA&quot; }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-EspressoMachine">EspressoMachine</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ExplodedView"><summary><code>ExplodedView&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-ExplodedView">ExplodedView</a>, patch: <a href="#api-ExplodedViewOptions">ExplodedViewOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-ExplodedViewOptions"><summary><code>ExplodedViewOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>caption?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>caption_font_size?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>caption_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>label_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>label_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>leader_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>parts?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FeatureCard"><summary><code>FeatureCard&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-FeatureCardOptions"><summary><code>FeatureCardOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>description?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>icon?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FerrisWheel"><summary><code>FerrisWheel&lt;C, P&gt;</code></summary>
<p><code>value</code> controls how far the cabins sway as the wheel turns. The default settings are <code>{ speed = 0.072, value = 0.65 }</code>.</p>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>layout</code></th><td><code><a href="#api-ComponentDimensions">ComponentDimensions</a></code></td></tr>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FerrisWheel">FerrisWheel</a>, patch: <a href="#api-AnimatedObjectState">AnimatedObjectState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FileTree"><summary><code>FileTree&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-FileTreeOptions"><summary><code>FileTreeOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>disclosure_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>guide_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>icon_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>icon_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>indent?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>row_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>selected?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>selected_fill?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FilmCountdown"><summary><code>FilmCountdown&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FilmCountdown">FilmCountdown</a>, patch: <a href="#api-FilmCountdownOptions">FilmCountdownOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FilmCountdownOptions"><summary><code>FilmCountdownOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>face_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>from?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Filmstrip"><summary><code>Filmstrip&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-Filmstrip">Filmstrip</a>, patch: <a href="#api-FilmstripOptions">FilmstripOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FilmstripOptions"><summary><code>FilmstripOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>fit?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>frame_height?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>frame_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>index?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>playhead?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>playhead_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>scroll_offset?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>selection_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>show_timestamps?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>src?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>time_decimals?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>times?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-Fishbone"><summary><code>Fishbone&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>animate</code></th><td><code>fun(self: <a href="#api-Fishbone">Fishbone</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, timing?: <a href="#api-DiagramMotionOptions">DiagramMotionOptions</a>): self</code></td></tr>
<tr><th scope="row"><code>highlight</code></th><td><code>fun(self: <a href="#api-Fishbone">Fishbone</a>, stage: <a href="/layercake/docs/scene-and-nodes/#api-Node">Node</a>|<a href="#api-Component">Component</a>, ids: string[], timing?: <a href="#api-DiagramHighlightOptions">DiagramHighlightOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FishboneOptions"><summary><code>FishboneOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>categories?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>category_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cause_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>cause_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>column_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>effect?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>effect_fill?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FlameGraph"><summary><code>FlameGraph&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FlameGraph">FlameGraph</a>, patch: <a href="#api-FlameGraphOptions">FlameGraphOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FlameGraphOptions"><summary><code>FlameGraphOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>selected_id?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>spans?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-FlipCalendar"><summary><code>FlipCalendar&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FlipCalendar">FlipCalendar</a>, patch: <a href="#api-FlipCalendarOptions">FlipCalendarOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FlipCalendarOptions"><summary><code>FlipCalendarOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>from_day?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>month?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>to_day?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>year?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FlowDiagram"><summary><code>FlowDiagram&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
</details>

<details id="api-FlowDiagramOptions"><summary><code>FlowDiagramOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>node_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>node_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>nodes?</code></th><td><code>table</code></td></tr>
</tbody></table>
</details>

<details id="api-FolderFiles"><summary><code>FolderFiles&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FolderFiles">FolderFiles</a>, patch: <a href="#api-FolderFilesOptions">FolderFilesOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FolderFilesOptions"><summary><code>FolderFilesOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>files?</code></th><td><code>table|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&gt;</code></td></tr>
<tr><th scope="row"><code>label?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>paper_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormPanel"><summary><code>FormPanel&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FormPanel">FormPanel</a>, patch: <a href="#api-FormPanelState">FormPanelState</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FormPanelOptions"><summary><code>FormPanelOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>border_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>description?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>description_height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>description_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>field_gap?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>fields?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>fill?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>loading_text?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>padding?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>submit_icon?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>submit_state?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>submit_text?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>success_text?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>title_size?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-FormPanelState"><summary><code>FormPanelState</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fields?</code></th><td><code>table</code></td></tr>
<tr><th scope="row"><code>submit_state?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaBlock"><summary><code>FormulaBlock&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FormulaBlock">FormulaBlock</a>, patch: <a href="#api-FormulaBlockOptions">FormulaBlockOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaBlockOptions"><summary><code>FormulaBlockOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>alignment?</code></th><td><code><a href="#api-TextAlignment">TextAlignment</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-TextAlignment">TextAlignment</a>&gt;</code></td></tr>
<tr><th scope="row"><code>cancel?</code></th><td><code><a href="#api-FormulaCancel">FormulaCancel</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-FormulaCancel">FormulaCancel</a>&gt;</code></td></tr>
<tr><th scope="row"><code>cancel_progress?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>cancellation_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>display?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>fit?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>font_family?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>font_size?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td></tr>
<tr><th scope="row"><code>font_weight?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>fraction_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>highlight?</code></th><td><code><a href="#api-FormulaHighlight">FormulaHighlight</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-FormulaHighlight">FormulaHighlight</a>&gt;</code></td></tr>
<tr><th scope="row"><code>highlight_style?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>|<a href="#api-FormulaHighlightStyle">FormulaHighlightStyle</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-FormulaHighlightStyle">FormulaHighlightStyle</a>&gt;</code></td></tr>
<tr><th scope="row"><code>latex?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>substitutions?</code></th><td><code>table&lt;<a href="#api-ComponentID">ComponentID</a>, <a href="#api-FormulaTextValue">FormulaTextValue</a>&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;table&lt;<a href="#api-ComponentID">ComponentID</a>, <a href="#api-FormulaTextValue">FormulaTextValue</a>&gt;&gt;</code></td></tr>
<tr><th scope="row"><code>terms?</code></th><td><code><a href="#api-FormulaTerm">FormulaTerm</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="#api-FormulaTerm">FormulaTerm</a>[]&gt;</code></td></tr>
<tr><th scope="row"><code>text_align?</code></th><td><code>&#x27;left&#x27;|&#x27;center&#x27;|&#x27;right&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaCancel"><summary><code>FormulaCancel</code></summary>
<p><code><a href="#api-ComponentID">ComponentID</a>|table&lt;<a href="#api-ComponentID">ComponentID</a>, <a href="#api-ComponentID">ComponentID</a>|boolean&gt;</code></p>
</details>

<details id="api-FormulaFractionTerm"><summary><code>FormulaFractionTerm</code></summary>
<p>Extends <code><a href="#api-FormulaTermColor">FormulaTermColor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;fraction&#x27;</code></td></tr>
<tr><th scope="row"><code>numerator?</code></th><td><code><a href="#api-FormulaTermSequence">FormulaTermSequence</a></code></td></tr>
<tr><th scope="row"><code>denominator?</code></th><td><code><a href="#api-FormulaTermSequence">FormulaTermSequence</a></code></td></tr>
<tr><th scope="row"><code>fraction_gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaGroupTerm"><summary><code>FormulaGroupTerm</code></summary>
<p>Extends <code><a href="#api-FormulaTermColor">FormulaTermColor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;group&#x27;</code></td></tr>
<tr><th scope="row"><code>terms?</code></th><td><code><a href="#api-FormulaTerm">FormulaTerm</a>[]</code></td></tr>
<tr><th scope="row"><code>left?</code></th><td><code><a href="#api-FormulaTextValue">FormulaTextValue</a></code></td></tr>
<tr><th scope="row"><code>right?</code></th><td><code><a href="#api-FormulaTextValue">FormulaTextValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaHighlight"><summary><code>FormulaHighlight</code></summary>
<p><code><a href="#api-ComponentID">ComponentID</a>|table&lt;<a href="#api-ComponentID">ComponentID</a>, <a href="#api-ComponentID">ComponentID</a>|<a href="#api-FormulaHighlightStyle">FormulaHighlightStyle</a>&gt;</code></p>
</details>

<details id="api-FormulaHighlightStyle"><summary><code>FormulaHighlightStyle</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>text_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>|false</code></td></tr>
<tr><th scope="row"><code>background_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>|false</code></td></tr>
<tr><th scope="row"><code>border_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>|false</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_x?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>padding_y?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>border_width?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaRootTerm"><summary><code>FormulaRootTerm</code></summary>
<p>Extends <code><a href="#api-FormulaTermColor">FormulaTermColor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;root&#x27;</code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="#api-FormulaTermSequence">FormulaTermSequence</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaScriptTerm"><summary><code>FormulaScriptTerm</code></summary>
<p>Extends <code><a href="#api-FormulaTermColor">FormulaTermColor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;script&#x27;</code></td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="#api-FormulaTerm">FormulaTerm</a></code></td></tr>
<tr><th scope="row"><code>sup?</code></th><td><code><a href="#api-FormulaTermSequence">FormulaTermSequence</a></code></td></tr>
<tr><th scope="row"><code>sub?</code></th><td><code><a href="#api-FormulaTermSequence">FormulaTermSequence</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaTerm"><summary><code>FormulaTerm</code></summary>
<p><code><a href="#api-FormulaTextValue">FormulaTextValue</a>|<a href="#api-FormulaTextTerm">FormulaTextTerm</a>|<a href="#api-FormulaFractionTerm">FormulaFractionTerm</a>|<a href="#api-FormulaScriptTerm">FormulaScriptTerm</a>|<a href="#api-FormulaRootTerm">FormulaRootTerm</a>|<a href="#api-FormulaGroupTerm">FormulaGroupTerm</a></code></p>
</details>

<details id="api-FormulaTermColor"><summary><code>FormulaTermColor</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>id?</code></th><td><code><a href="#api-ComponentID">ComponentID</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaTermSequence"><summary><code>FormulaTermSequence</code></summary>
<p><code><a href="#api-FormulaTerm">FormulaTerm</a>|<a href="#api-FormulaTerm">FormulaTerm</a>[]</code></p>
</details>

<details id="api-FormulaTextTerm"><summary><code>FormulaTextTerm</code></summary>
<p>Extends <code><a href="#api-FormulaTermColor">FormulaTermColor</a></code>, <code><a href="#api-ComponentNumberFormatting">ComponentNumberFormatting</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type?</code></th><td><code>&#x27;text&#x27;</code></td></tr>
<tr><th scope="row"><code>text?</code></th><td><code><a href="#api-FormulaTextValue">FormulaTextValue</a></code></td></tr>
<tr><th scope="row"><code>value?</code></th><td><code><a href="#api-FormulaTextValue">FormulaTextValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FormulaTextValue"><summary><code>FormulaTextValue</code></summary>
<p><code>string|number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string|number&gt;</code></p>
</details>

<details id="api-FunnelChart"><summary><code>FunnelChart&lt;C, P&gt;</code></summary>
<p>Extends <code><a href="#api-Component">Component</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>set_state</code></th><td><code>fun(self: <a href="#api-FunnelChart">FunnelChart</a>, patch: <a href="#api-FunnelChartOptions">FunnelChartOptions</a>): self</code></td></tr>
</tbody></table>
</details>

<details id="api-FunnelChartOptions"><summary><code>FunnelChartOptions</code></summary>
<p>Extends <code><a href="#api-ComponentOptions">ComponentOptions</a></code>, <code><a href="#api-ComponentNumberFormatting">ComponentNumberFormatting</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code>(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]&gt;</code></td></tr>
<tr><th scope="row"><code>label_color?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a></code></td></tr>
<tr><th scope="row"><code>show_dropoff?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>show_percent?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-BooleanValue">BooleanValue</a></code></td></tr>
<tr><th scope="row"><code>values?</code></th><td><code>(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;(<a href="/layercake/docs/animation-and-layout/#api-NumberValue">NumberValue</a>|<a href="#api-DataItem">DataItem</a>)[]&gt;</code></td></tr>
<tr><th scope="row"><code>colors?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;<a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a>[]&gt;</code></td></tr>
</tbody></table>
</details>
