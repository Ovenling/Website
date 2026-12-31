---
title: "Shaders and graphics API"
description: "Add a background, draw a texture, or write your own shader."
order: 14
navigation:
  section: reference
  label: "Shaders and graphics"
---

## Use a built-in shader

Use a `Layercake.bg` function to set the `source` of a shader layer. Add the shader first so titles and artwork appear on top. This example puts the moon on the right and softens the waves.

```lua
local night = scene.add:shader {
  width = 640,
  height = 360,
  source = Layercake.bg.moonlit_tide { moon_x = 0.75, waves = 0.6 },
}
```

Call `night:set_params { shimmer = 1.5 }` to brighten the reflection without changing the moon or waves. Use `Layercake.graphics` for procedural graphics and supply a color ramp where supported.

Watch [Moonlit Tide](/layercake/docs/demo-shaders/#moonlit_tide) or browse all [43 background shaders](/layercake/docs/demo-shaders/).

## Write shader code

Use `scene:shadertoy` for a ShaderToy **Image** pass. Supply `mainImage` in `code` or point `code_file` to a UTF-8 GLSL file relative to the composition. Use `common` or `common_file` for shared definitions. Omit `#version`. Layercake adds the wrapper, checks the source with Naga, and renders it with Vulkan or desktop OpenGL.

Read `iTime`, `iFrame`, and `iResolution` in the shader. For a custom parameter, declare `uniforms = {speed = 1.0}` when creating the layer, use `iParams.speed` in GLSL, and call `node:set {uniforms = {speed = 2.0}}` to change its value. Names and types stay fixed.

The four local image paths in `channels` map from Lua indices 1–4 to `iChannel0`–`iChannel3`. Leave the first slot empty to use the shader’s children as the image. The Image pass doesn’t support feedback buffers, cubemaps, keyboard, audio, or video channels.

## Apply a shader to a 3D scene

Add a [3D viewport](/layercake/docs/scene-and-nodes/#build-a-3d-viewport) inside the shader. This example darkens the edges around a cube. Flip the vertical coordinate so the bottom-left origin of ShaderToy lines up with the top-left origin of the captured layer.

~~~lua
local vignette = scene:shadertoy {
  width = 640, height = 360,
  code = [=[
void mainImage(out vec4 color, in vec2 coord) {
    vec2 uv = coord / iResolution.xy;
    uv.y = 1.0 - uv.y;
    color = texture(iChannel0, uv);
    vec2 offset = uv - 0.5;
    color.rgb *= 1.0 - dot(offset, offset);
}
]=],
}
local world = vignette.add.three_d:scene {
  width = 640, height = 360, background = "#485279",
}
world.add.three_d:mesh {
  geometry = "box", rotation = {20, 35, 0},
  material = {color = "#ffc276"},
}
~~~

Add titles to `scene` after `vignette` to keep them outside the effect. Preview and export both apply the shader to the viewport before drawing those titles.

## Shader and graphics factories

<details id="api-ShaderNumber"><summary><code>ShaderNumber</code></summary>
<p><code>number|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number&gt;</code></p>
</details>

<details id="api-ShaderColor"><summary><code>ShaderColor</code></summary>
<p><code>string|<a href="#api-ShaderNumber">ShaderNumber</a>[]|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;number[]&gt;</code></p>
</details>

<details id="api-ShaderParameter"><summary><code>ShaderParameter</code></summary>
<p><code><a href="#api-ShaderNumber">ShaderNumber</a>|<a href="#api-ShaderColor">ShaderColor</a></code></p>
</details>

<details id="api-ColorStop"><summary><code>ColorStop</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>stop</code></th><td><code>number</code></td><td>Normalized position from 0 to 1.</td></tr>
<tr><th scope="row"><code>color</code></th><td><code>string</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-ColorRamp"><summary><code>ColorRamp</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_type</code></th><td><code>&#x27;color-ramp&#x27;</code></td></tr>
<tr><th scope="row"><code>stops</code></th><td><code><a href="#api-ColorStop">ColorStop</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-Backgrounds"><summary><code>Backgrounds</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>alpine_glow</code></th><td><code>fun(options?: <a href="#api-AlpineGlowBackgroundOptions">AlpineGlowBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>aurora</code></th><td><code>fun(options?: <a href="#api-AuroraBackgroundOptions">AuroraBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>bauhaus_mobile</code></th><td><code>fun(options?: <a href="#api-BauhausMobileBackgroundOptions">BauhausMobileBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>boreal_night</code></th><td><code>fun(options?: <a href="#api-BorealNightBackgroundOptions">BorealNightBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>chromatic_weave</code></th><td><code>fun(options?: <a href="#api-ChromaticWeaveBackgroundOptions">ChromaticWeaveBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>city_rain</code></th><td><code>fun(options?: <a href="#api-CityRainBackgroundOptions">CityRainBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>clock_tower</code></th><td><code>fun(options?: <a href="#api-ClockTowerBackgroundOptions">ClockTowerBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>cloud_sea</code></th><td><code>fun(options?: <a href="#api-CloudSeaBackgroundOptions">CloudSeaBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>coral_reef</code></th><td><code>fun(options?: <a href="#api-CoralReefBackgroundOptions">CoralReefBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>dotted_wave</code></th><td><code>fun(options?: <a href="#api-DottedWaveBackgroundOptions">DottedWaveBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>dune_light</code></th><td><code>fun(options?: <a href="#api-DuneLightBackgroundOptions">DuneLightBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>eclipse_halo</code></th><td><code>fun(options?: <a href="#api-EclipseHaloBackgroundOptions">EclipseHaloBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>firefly_garden</code></th><td><code>fun(options?: <a href="#api-FireflyGardenBackgroundOptions">FireflyGardenBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>ink_weather</code></th><td><code>fun(options?: <a href="#api-InkWeatherBackgroundOptions">InkWeatherBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>jellyfish_bloom</code></th><td><code>fun(options?: <a href="#api-JellyfishBloomBackgroundOptions">JellyfishBloomBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>lava_lagoon</code></th><td><code>fun(options?: <a href="#api-LavaLagoonBackgroundOptions">LavaLagoonBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>light_tracks</code></th><td><code>fun(options?: <a href="#api-LightTracksBackgroundOptions">LightTracksBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>maple_grove</code></th><td><code>fun(options?: <a href="#api-MapleGroveBackgroundOptions">MapleGroveBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>moonlit_tide</code></th><td><code>fun(options?: <a href="#api-MoonlitTideBackgroundOptions">MoonlitTideBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>night_train</code></th><td><code>fun(options?: <a href="#api-NightTrainBackgroundOptions">NightTrainBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>orbiting_arcs</code></th><td><code>fun(options?: <a href="#api-OrbitingArcsBackgroundOptions">OrbitingArcsBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>paper_fold</code></th><td><code>fun(options?: <a href="#api-PaperFoldBackgroundOptions">PaperFoldBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>pendulum_wave</code></th><td><code>fun(options?: <a href="#api-PendulumWaveBackgroundOptions">PendulumWaveBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>pentagon_tunnel</code></th><td><code>fun(options?: <a href="#api-PentagonTunnelBackgroundOptions">PentagonTunnelBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>porcelain_pulse</code></th><td><code>fun(options?: <a href="#api-PorcelainPulseBackgroundOptions">PorcelainPulseBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>prism_drift</code></th><td><code>fun(options?: <a href="#api-PrismDriftBackgroundOptions">PrismDriftBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>ribbon_canyon</code></th><td><code>fun(options?: <a href="#api-RibbonCanyonBackgroundOptions">RibbonCanyonBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>ringed_planet</code></th><td><code>fun(options?: <a href="#api-RingedPlanetBackgroundOptions">RingedPlanetBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>rose_window</code></th><td><code>fun(options?: <a href="#api-RoseWindowBackgroundOptions">RoseWindowBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>silk_current</code></th><td><code>fun(options?: <a href="#api-SilkCurrentBackgroundOptions">SilkCurrentBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>snow_cabin</code></th><td><code>fun(options?: <a href="#api-SnowCabinBackgroundOptions">SnowCabinBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>soap_bubbles</code></th><td><code>fun(options?: <a href="#api-SoapBubblesBackgroundOptions">SoapBubblesBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>solar_flares</code></th><td><code>fun(options?: <a href="#api-SolarFlaresBackgroundOptions">SolarFlaresBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>spiral_galaxy</code></th><td><code>fun(options?: <a href="#api-SpiralGalaxyBackgroundOptions">SpiralGalaxyBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>star_nursery</code></th><td><code>fun(options?: <a href="#api-StarNurseryBackgroundOptions">StarNurseryBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>swirly_tunnel</code></th><td><code>fun(options?: <a href="#api-SwirlyTunnelBackgroundOptions">SwirlyTunnelBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>synthwave</code></th><td><code>fun(options?: <a href="#api-SynthwaveBackgroundOptions">SynthwaveBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>topographic_drift</code></th><td><code>fun(options?: <a href="#api-TopographicDriftBackgroundOptions">TopographicDriftBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>truchet_paths</code></th><td><code>fun(options?: <a href="#api-TruchetPathsBackgroundOptions">TruchetPathsBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>velvet_light</code></th><td><code>fun(options?: <a href="#api-VelvetLightBackgroundOptions">VelvetLightBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>volcanic_island</code></th><td><code>fun(options?: <a href="#api-VolcanicIslandBackgroundOptions">VolcanicIslandBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>wheat_field</code></th><td><code>fun(options?: <a href="#api-WheatFieldBackgroundOptions">WheatFieldBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
<tr><th scope="row"><code>wildflower_hills</code></th><td><code>fun(options?: <a href="#api-WildflowerHillsBackgroundOptions">WildflowerHillsBackgroundOptions</a>): <a href="#api-ShaderBackground">ShaderBackground</a></code></td></tr>
</tbody></table>
</details>

<details id="api-Graphics"><summary><code>Graphics</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>noise</code></th><td><code>fun(options?: <a href="#api-NoiseGraphicOptions">NoiseGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>dots</code></th><td><code>fun(options?: <a href="#api-DotsGraphicOptions">DotsGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>rings</code></th><td><code>fun(options?: <a href="#api-RingsGraphicOptions">RingsGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>hex_grid</code></th><td><code>fun(options?: <a href="#api-HexGridGraphicOptions">HexGridGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>brick</code></th><td><code>fun(options?: <a href="#api-BrickGraphicOptions">BrickGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>warped_rings</code></th><td><code>fun(options?: <a href="#api-WarpedRingsGraphicOptions">WarpedRingsGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>flow_bands</code></th><td><code>fun(options?: <a href="#api-FlowBandsGraphicOptions">FlowBandsGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>plasma</code></th><td><code>fun(options?: <a href="#api-PlasmaGraphicOptions">PlasmaGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>checker</code></th><td><code>fun(options?: <a href="#api-CheckerGraphicOptions">CheckerGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>stripes</code></th><td><code>fun(options?: <a href="#api-StripesGraphicOptions">StripesGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>caustics</code></th><td><code>fun(options?: <a href="#api-CausticsGraphicOptions">CausticsGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>voronoi</code></th><td><code>fun(options?: <a href="#api-VoronoiGraphicOptions">VoronoiGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
<tr><th scope="row"><code>gradient</code></th><td><code>fun(options?: <a href="#api-GradientGraphicOptions">GradientGraphicOptions</a>): <a href="#api-GeneratedGraphic">GeneratedGraphic</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ShaderBackground"><summary><code>ShaderBackground</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_type</code></th><td><code>&#x27;builtin-shader&#x27;</code></td></tr>
<tr><th scope="row"><code>shader</code></th><td><code>&#x27;alpine_glow&#x27;|&#x27;aurora&#x27;|&#x27;bauhaus_mobile&#x27;|&#x27;boreal_night&#x27;|&#x27;chromatic_weave&#x27;|&#x27;city_rain&#x27;|&#x27;clock_tower&#x27;|&#x27;cloud_sea&#x27;|&#x27;coral_reef&#x27;|&#x27;dotted_wave&#x27;|&#x27;dune_light&#x27;|&#x27;eclipse_halo&#x27;|&#x27;firefly_garden&#x27;|&#x27;ink_weather&#x27;|&#x27;jellyfish_bloom&#x27;|&#x27;lava_lagoon&#x27;|&#x27;light_tracks&#x27;|&#x27;maple_grove&#x27;|&#x27;moonlit_tide&#x27;|&#x27;night_train&#x27;|&#x27;orbiting_arcs&#x27;|&#x27;paper_fold&#x27;|&#x27;pendulum_wave&#x27;|&#x27;pentagon_tunnel&#x27;|&#x27;porcelain_pulse&#x27;|&#x27;prism_drift&#x27;|&#x27;ribbon_canyon&#x27;|&#x27;ringed_planet&#x27;|&#x27;rose_window&#x27;|&#x27;silk_current&#x27;|&#x27;snow_cabin&#x27;|&#x27;soap_bubbles&#x27;|&#x27;solar_flares&#x27;|&#x27;spiral_galaxy&#x27;|&#x27;star_nursery&#x27;|&#x27;swirly_tunnel&#x27;|&#x27;synthwave&#x27;|&#x27;topographic_drift&#x27;|&#x27;truchet_paths&#x27;|&#x27;velvet_light&#x27;|&#x27;volcanic_island&#x27;|&#x27;wheat_field&#x27;|&#x27;wildflower_hills&#x27;</code></td></tr>
<tr><th scope="row"><code>params</code></th><td><code>table&lt;string, <a href="#api-ShaderParameter">ShaderParameter</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-GeneratedGraphic"><summary><code>GeneratedGraphic</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_type</code></th><td><code>&#x27;generated-graphics&#x27;</code></td></tr>
<tr><th scope="row"><code>generator</code></th><td><code>&#x27;brick&#x27;|&#x27;caustics&#x27;|&#x27;checker&#x27;|&#x27;dots&#x27;|&#x27;flow_bands&#x27;|&#x27;gradient&#x27;|&#x27;hex_grid&#x27;|&#x27;noise&#x27;|&#x27;plasma&#x27;|&#x27;rings&#x27;|&#x27;stripes&#x27;|&#x27;voronoi&#x27;|&#x27;warped_rings&#x27;</code></td></tr>
<tr><th scope="row"><code>scale</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>strength</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ShaderToyOptions"><summary><code>ShaderToyOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>code?</code></th><td><code>string</code></td><td>GLSL Image shader. Supply code or code_file.</td></tr>
<tr><th scope="row"><code>code_file?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>common?</code></th><td><code>string</code></td><td>GLSL Common pass source.</td></tr>
<tr><th scope="row"><code>common_file?</code></th><td><code>string</code></td><td></td></tr>
<tr><th scope="row"><code>channels?</code></th><td><code>table&lt;integer, string&gt;</code></td><td>Up to four image paths.</td></tr>
<tr><th scope="row"><code>uniforms?</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-ShaderParams">ShaderParams</a></code></td><td></td></tr>
<tr><th scope="row"><code>mouse?</code></th><td><code>number[]</code></td><td></td></tr>
<tr><th scope="row"><code>date?</code></th><td><code>number[]</code></td><td></td></tr>
</tbody></table>
</details>

<details id="api-ShaderOptions"><summary><code>ShaderOptions</code></summary>
<p>Extends <code><a href="/layercake/docs/scene-and-nodes/#api-FlatNodeOptions">FlatNodeOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>source?</code></th><td><code><a href="#api-ShaderBackground">ShaderBackground</a>|<a href="#api-GeneratedGraphic">GeneratedGraphic</a>|string</code></td></tr>
<tr><th scope="row"><code>uniforms?</code></th><td><code><a href="/layercake/docs/scene-and-nodes/#api-ShaderParams">ShaderParams</a></code></td></tr>
<tr><th scope="row"><code>src?</code></th><td><code><a href="/layercake/docs/animation-and-layout/#api-StringValue">StringValue</a></code></td></tr>
</tbody></table>
</details>

## Background and generator parameters

<details id="api-AlpineGlowBackgroundOptions"><summary><code>AlpineGlowBackgroundOptions</code></summary>
<p>Move <code>sun_x</code> to position the sun and the valley below it. Increase <code>mist</code> for denser fog between the ridges. <a href="/layercake/docs/demo-shaders/#alpine_glow">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>sun_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.67.</td></tr>
<tr><th scope="row"><code>sun_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>sun_radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.094.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>mist?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 67.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.42, 0.32, 0.63}.</td></tr>
<tr><th scope="row"><code>haze?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.55, 0.43}.</td></tr>
<tr><th scope="row"><code>sun?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.94, 0.72}.</td></tr>
<tr><th scope="row"><code>ridge?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.10, 0.07, 0.23}.</td></tr>
</tbody></table>
</details>

<details id="api-AuroraBackgroundOptions"><summary><code>AuroraBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#aurora">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>wave_amplitude?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>wave_detail?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.04.</td></tr>
<tr><th scope="row"><code>ribbon_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.74.</td></tr>
<tr><th scope="row"><code>ribbon_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 16.0.</td></tr>
<tr><th scope="row"><code>filament_density?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 170.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.045, 0.054, 0.057}.</td></tr>
<tr><th scope="row"><code>gold?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.68, 0.47, 0.17}.</td></tr>
<tr><th scope="row"><code>teal?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08, 0.4, 0.34}.</td></tr>
</tbody></table>
</details>

<details id="api-BauhausMobileBackgroundOptions"><summary><code>BauhausMobileBackgroundOptions</code></summary>
<p>Set <code>rows</code> to the number of tile rows and <code>swing</code> to the amplitude of the swinging shapes. <a href="/layercake/docs/demo-shaders/#bauhaus_mobile">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rows?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.06.</td></tr>
<tr><th scope="row"><code>swing?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.045.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.42.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 97.0.</td></tr>
<tr><th scope="row"><code>paper?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.97, 0.91, 0.79}.</td></tr>
<tr><th scope="row"><code>ink?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.045, 0.13, 0.19}.</td></tr>
<tr><th scope="row"><code>rust?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.92, 0.24, 0.13}.</td></tr>
<tr><th scope="row"><code>ochre?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.98, 0.68, 0.11}.</td></tr>
<tr><th scope="row"><code>jade?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.07, 0.54, 0.51}.</td></tr>
</tbody></table>
</details>

<details id="api-BorealNightBackgroundOptions"><summary><code>BorealNightBackgroundOptions</code></summary>
<p>Lower <code>trees</code> to reveal more sky above the pines. Use <code>aurora</code> to adjust the brightness of the northern lights. <a href="/layercake/docs/demo-shaders/#boreal_night">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>aurora?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>trees?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>stars?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.012.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.28.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 127.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.025, 0.018, 0.13}.</td></tr>
<tr><th scope="row"><code>pine?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.003, 0.048, 0.09}.</td></tr>
<tr><th scope="row"><code>mint?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.1, 1.0, 0.68}.</td></tr>
<tr><th scope="row"><code>violet?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.44, 0.16, 0.85}.</td></tr>
</tbody></table>
</details>

<details id="api-ChromaticWeaveBackgroundOptions"><summary><code>ChromaticWeaveBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#chromatic_weave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>density?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>warp?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>interference?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.60.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>line_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.035.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.95.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 19.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.003, 0.009, 0.016}.</td></tr>
<tr><th scope="row"><code>teal?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.05, 0.55, 0.70}.</td></tr>
<tr><th scope="row"><code>violet?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.45, 0.08, 0.90}.</td></tr>
<tr><th scope="row"><code>amber?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.63, 0.35}.</td></tr>
</tbody></table>
</details>

<details id="api-CityRainBackgroundOptions"><summary><code>CityRainBackgroundOptions</code></summary>
<p>Control the brightness of falling streaks with <code>rain</code> and the neon lights on the water with <code>reflections</code>. <a href="/layercake/docs/demo-shaders/#city_rain">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>horizon?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.66.</td></tr>
<tr><th scope="row"><code>skyline?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>rain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.72.</td></tr>
<tr><th scope="row"><code>reflections?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 83.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.048, 0.04, 0.13}.</td></tr>
<tr><th scope="row"><code>fog?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.50, 0.18, 0.43}.</td></tr>
<tr><th scope="row"><code>tower?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.027, 0.028, 0.09}.</td></tr>
<tr><th scope="row"><code>neon?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08, 0.88, 1.0}.</td></tr>
<tr><th scope="row"><code>signage?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.27, 0.17}.</td></tr>
</tbody></table>
</details>

<details id="api-ClockTowerBackgroundOptions"><summary><code>ClockTowerBackgroundOptions</code></summary>
<p>Set <code>rate = 0</code> to stop the hands while the fog keeps moving. <a href="/layercake/docs/demo-shaders/#clock_tower">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>face_light?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>tower_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>rate?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>string|boolean|<a href="#api-ShaderNumber">ShaderNumber</a>|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;boolean&gt;</code></td><td>Set a fixed time with <code>"10:10"</code>, <code>"21:15:30"</code> or seconds since midnight. Use <code>true</code> for the rendering machine’s local time. Omit it or use <code>false</code> to animate the hands with <code>rate</code>.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.018.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 257.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.018, 0.098, 0.17}.</td></tr>
<tr><th scope="row"><code>fog?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.21, 0.73, 0.67}.</td></tr>
<tr><th scope="row"><code>stone?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.042, 0.16, 0.2}.</td></tr>
<tr><th scope="row"><code>copper?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.7, 0.42, 0.19}.</td></tr>
<tr><th scope="row"><code>ivory?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.88, 0.53}.</td></tr>
</tbody></table>
</details>

<details id="api-CloudSeaBackgroundOptions"><summary><code>CloudSeaBackgroundOptions</code></summary>
<p>Increase <code>scale</code> for wider clouds or <code>billow</code> for taller ones. <a href="/layercake/docs/demo-shaders/#cloud_sea">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>horizon?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.54.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>billow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>silver_lining?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 79.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.13, 0.43, 0.89}.</td></tr>
<tr><th scope="row"><code>horizon_color?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.80, 0.92, 1.0}.</td></tr>
<tr><th scope="row"><code>shadow?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.42, 0.45, 0.77}.</td></tr>
<tr><th scope="row"><code>sunlight?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.87, 0.77}.</td></tr>
</tbody></table>
</details>

<details id="api-CoralReefBackgroundOptions"><summary><code>CoralReefBackgroundOptions</code></summary>
<p>Adjust <code>shafts</code> for brighter sunbeams and <code>fish</code> for the opacity of the shoal. <a href="/layercake/docs/demo-shaders/#coral_reef">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>shafts?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>coral_height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>fish?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.014.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 131.0.</td></tr>
<tr><th scope="row"><code>deep?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.018, 0.083, 0.25}.</td></tr>
<tr><th scope="row"><code>surface?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.04, 0.8, 0.82}.</td></tr>
<tr><th scope="row"><code>coral?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.24, 0.29}.</td></tr>
<tr><th scope="row"><code>shoal?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.78, 0.14}.</td></tr>
</tbody></table>
</details>

<details id="api-DottedWaveBackgroundOptions"><summary><code>DottedWaveBackgroundOptions</code></summary>
<p>Set <code>rows</code> to control the density of the grid. Use <code>height</code> to change how far the points rise and fall. <a href="/layercake/docs/demo-shaders/#dotted_wave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rows?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.14.</td></tr>
<tr><th scope="row"><code>point_size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 181.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.045, 0.018, 0.105}.</td></tr>
<tr><th scope="row"><code>trough?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.29, 0.19, 0.91}.</td></tr>
<tr><th scope="row"><code>crest?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1, 0.48, 0.67}.</td></tr>
</tbody></table>
</details>

<details id="api-DuneLightBackgroundOptions"><summary><code>DuneLightBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#dune_light">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.30.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>ridge_count?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>warp?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.20.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 35.0.</td></tr>
<tr><th scope="row"><code>light_height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.06.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>sand?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.98, 0.82, 0.65}.</td></tr>
<tr><th scope="row"><code>clay?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.62, 0.28, 0.18}.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.87, 0.72}.</td></tr>
</tbody></table>
</details>

<details id="api-EclipseHaloBackgroundOptions"><summary><code>EclipseHaloBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#eclipse_halo">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.515.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.896.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.497.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.80.</td></tr>
<tr><th scope="row"><code>rim_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.020.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -140.0.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.025.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.90.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.010.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 23.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.004, 0.007, 0.012}.</td></tr>
<tr><th scope="row"><code>apricot?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.61, 0.36}.</td></tr>
<tr><th scope="row"><code>ivory?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.98, 0.90}.</td></tr>
</tbody></table>
</details>

<details id="api-FireflyGardenBackgroundOptions"><summary><code>FireflyGardenBackgroundOptions</code></summary>
<p>Lower <code>grass_height</code> to leave room for a title. Use <code>density</code> to adjust the number of fireflies. <a href="/layercake/docs/demo-shaders/#firefly_garden">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>grass_height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>breeze?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.78.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.42.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 73.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.008, 0.072, 0.10}.</td></tr>
<tr><th scope="row"><code>mist?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.14, 0.54, 0.42}.</td></tr>
<tr><th scope="row"><code>grass?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.112, 0.092}.</td></tr>
<tr><th scope="row"><code>light?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.94, 0.29}.</td></tr>
</tbody></table>
</details>

<details id="api-InkWeatherBackgroundOptions"><summary><code>InkWeatherBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#ink_weather">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.28.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.62.</td></tr>
<tr><th scope="row"><code>blue?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.025, 0.115, 0.48}.</td></tr>
<tr><th scope="row"><code>violet?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.30, 0.13, 0.55}.</td></tr>
<tr><th scope="row"><code>rose?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.99, 0.37, 0.52}.</td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08, 0.67, 0.76}.</td></tr>
</tbody></table>
</details>

<details id="api-JellyfishBloomBackgroundOptions"><summary><code>JellyfishBloomBackgroundOptions</code></summary>
<p>Set <code>pulse</code> to control how far the bells contract and <code>tendrils</code> to brighten the trailing strands. <a href="/layercake/docs/demo-shaders/#jellyfish_bloom">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>tendrils?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pulse?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>plankton?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.013.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 269.0.</td></tr>
<tr><th scope="row"><code>abyss?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.024, 0.13}.</td></tr>
<tr><th scope="row"><code>water?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.045, 0.33, 0.46}.</td></tr>
<tr><th scope="row"><code>bell?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.58, 0.39, 1.0}.</td></tr>
<tr><th scope="row"><code>light?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.34, 0.98, 0.94}.</td></tr>
</tbody></table>
</details>

<details id="api-LavaLagoonBackgroundOptions"><summary><code>LavaLagoonBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#lava_lagoon">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>edge_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.014.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.018.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 43.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.082353, 0.054902, 0.094118}.</td></tr>
<tr><th scope="row"><code>plum?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.207843, 0.054902, 0.149020}.</td></tr>
<tr><th scope="row"><code>coral?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.933333, 0.266667, 0.196078}.</td></tr>
<tr><th scope="row"><code>gold?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.815686, 0.470588}.</td></tr>
</tbody></table>
</details>

<details id="api-LightTracksBackgroundOptions"><summary><code>LightTracksBackgroundOptions</code></summary>
<p>Choose the number of light trails with <code>lanes</code> and the distance between them with <code>spread</code>. <a href="/layercake/docs/demo-shaders/#light_tracks">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>lanes?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.014.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 107.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.025, 0.055}.</td></tr>
<tr><th scope="row"><code>cool?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.05, 0.74, 1.0}.</td></tr>
<tr><th scope="row"><code>warm?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.34, 0.07}.</td></tr>
</tbody></table>
</details>

<details id="api-MapleGroveBackgroundOptions"><summary><code>MapleGroveBackgroundOptions</code></summary>
<p>Use <code>leaves</code> to control how many leaves fall and <code>breeze</code> to change how far they drift sideways. <a href="/layercake/docs/demo-shaders/#maple_grove">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>foliage?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>leaves?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>breeze?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.027.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.37.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 109.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.88, 0.61}.</td></tr>
<tr><th scope="row"><code>bark?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.2, 0.08, 0.13}.</td></tr>
<tr><th scope="row"><code>gold?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.63, 0.07}.</td></tr>
<tr><th scope="row"><code>scarlet?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.84, 0.1, 0.07}.</td></tr>
</tbody></table>
</details>

<details id="api-MoonlitTideBackgroundOptions"><summary><code>MoonlitTideBackgroundOptions</code></summary>
<p>Use <code>waves</code> to roughen the water and <code>shimmer</code> to brighten the moon’s reflection. <a href="/layercake/docs/demo-shaders/#moonlit_tide">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>horizon?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.54.</td></tr>
<tr><th scope="row"><code>moon_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.37.</td></tr>
<tr><th scope="row"><code>moon_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.31.</td></tr>
<tr><th scope="row"><code>moon_radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.114.</td></tr>
<tr><th scope="row"><code>waves?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>shimmer?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 71.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.013, 0.026, 0.13}.</td></tr>
<tr><th scope="row"><code>mist?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.23, 0.51, 0.84}.</td></tr>
<tr><th scope="row"><code>ocean?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.04, 0.14}.</td></tr>
<tr><th scope="row"><code>moon?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.79, 0.98, 1.0}.</td></tr>
</tbody></table>
</details>

<details id="api-NightTrainBackgroundOptions"><summary><code>NightTrainBackgroundOptions</code></summary>
<p>Adjust <code>travel</code> to change the pace of the train and camera while keeping the sky in motion. <a href="/layercake/docs/demo-shaders/#night_train">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>windows?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>travel?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>moon_size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.098.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.016.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.54.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 239.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.034, 0.055, 0.18}.</td></tr>
<tr><th scope="row"><code>mist?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.29, 0.7, 0.85}.</td></tr>
<tr><th scope="row"><code>iron?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.031, 0.044, 0.095}.</td></tr>
<tr><th scope="row"><code>enamel?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.72, 0.13, 0.18}.</td></tr>
<tr><th scope="row"><code>lamp?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.81, 0.43}.</td></tr>
</tbody></table>
</details>

<details id="api-OrbitingArcsBackgroundOptions"><summary><code>OrbitingArcsBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#orbiting_arcs">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>band_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.02.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.10.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 47.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.062745, 0.074510, 0.082353}.</td></tr>
<tr><th scope="row"><code>petrol?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.090196, 0.188235, 0.250980}.</td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.137255, 0.721569, 0.937255}.</td></tr>
<tr><th scope="row"><code>amber?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.874510, 0.694118, 0.478431}.</td></tr>
</tbody></table>
</details>

<details id="api-PaperFoldBackgroundOptions"><summary><code>PaperFoldBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#paper_fold">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>folds?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 30.0.</td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 21.0.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.06.</td></tr>
<tr><th scope="row"><code>anchor_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.40.</td></tr>
<tr><th scope="row"><code>anchor_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.81.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.04.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.80.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.06.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 17.0.</td></tr>
<tr><th scope="row"><code>ivory?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.99, 0.96, 0.90}.</td></tr>
<tr><th scope="row"><code>peach?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.83, 0.69}.</td></tr>
<tr><th scope="row"><code>shadow?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.66, 0.61, 0.69}.</td></tr>
</tbody></table>
</details>

<details id="api-PendulumWaveBackgroundOptions"><summary><code>PendulumWaveBackgroundOptions</code></summary>
<p>Set <code>swing</code> in radians to limit each dot’s travel along its arc. Use <code>trail</code> to brighten the fading tails. <a href="/layercake/docs/demo-shaders/#pendulum_wave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>count?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>swing?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.56.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 173.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.019, 0.046}.</td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.05, 0.99, 0.86}.</td></tr>
<tr><th scope="row"><code>magenta?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1, 0.14, 0.52}.</td></tr>
</tbody></table>
</details>

<details id="api-PentagonTunnelBackgroundOptions"><summary><code>PentagonTunnelBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#pentagon_tunnel">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.48.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.24.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>vignette?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.06, 0.062, 0.065}.</td></tr>
<tr><th scope="row"><code>band?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.16, 0.165, 0.17}.</td></tr>
<tr><th scope="row"><code>blue?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.03, 0.19, 0.27}.</td></tr>
</tbody></table>
</details>

<details id="api-PorcelainPulseBackgroundOptions"><summary><code>PorcelainPulseBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#porcelain_pulse">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>ridges?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.70.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.06.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.36.</td></tr>
<tr><th scope="row"><code>oval?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.58.</td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.90.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.004.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 37.0.</td></tr>
<tr><th scope="row"><code>ivory?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.96, 0.935, 0.90}.</td></tr>
<tr><th scope="row"><code>mist?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.64, 0.69, 0.73}.</td></tr>
<tr><th scope="row"><code>rose?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.79, 0.66}.</td></tr>
</tbody></table>
</details>

<details id="api-PrismDriftBackgroundOptions"><summary><code>PrismDriftBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#prism_drift">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rib_count?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -8.0.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>dispersion?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.95.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 21.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.018, 0.052}.</td></tr>
<tr><th scope="row"><code>indigo?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.055, 0.10, 0.40}.</td></tr>
<tr><th scope="row"><code>violet?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.40, 0.12, 0.66}.</td></tr>
<tr><th scope="row"><code>apricot?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.52, 0.24}.</td></tr>
</tbody></table>
</details>

<details id="api-RibbonCanyonBackgroundOptions"><summary><code>RibbonCanyonBackgroundOptions</code></summary>
<p>Set <code>layers</code> to the number of paper sheets on each side of the canyon. Adjust <code>shadow</code> to give the cut edges more depth. <a href="/layercake/docs/demo-shaders/#ribbon_canyon">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>layers?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.0.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -24.0.</td></tr>
<tr><th scope="row"><code>shadow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.032.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 89.0.</td></tr>
<tr><th scope="row"><code>ink?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.055, 0.045, 0.16}.</td></tr>
<tr><th scope="row"><code>plum?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.47, 0.10, 0.36}.</td></tr>
<tr><th scope="row"><code>coral?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.3, 0.25}.</td></tr>
<tr><th scope="row"><code>peach?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.86, 0.62}.</td></tr>
</tbody></table>
</details>

<details id="api-RingedPlanetBackgroundOptions"><summary><code>RingedPlanetBackgroundOptions</code></summary>
<p>Set <code>tilt</code> in degrees to rotate the planet and its rings together. The radius is a fraction of the shader’s height. <a href="/layercake/docs/demo-shaders/#ringed_planet">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rings?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.28.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -18.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.012.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 167.0.</td></tr>
<tr><th scope="row"><code>space?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.023, 0.019, 0.063}.</td></tr>
<tr><th scope="row"><code>gas?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.18, 0.39, 0.63}.</td></tr>
<tr><th scope="row"><code>sand?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.62, 0.33}.</td></tr>
<tr><th scope="row"><code>ice?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.91, 0.72}.</td></tr>
</tbody></table>
</details>

<details id="api-RoseWindowBackgroundOptions"><summary><code>RoseWindowBackgroundOptions</code></summary>
<p>Choose 5–24 radial sections with <code>petals</code>. Adjust <code>lead</code> for thicker or thinner seams between the panes. <a href="/layercake/docs/demo-shaders/#rose_window">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>petals?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>lead?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.007.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.023.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 167.0.</td></tr>
<tr><th scope="row"><code>frame?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.045, 0.025, 0.11}.</td></tr>
<tr><th scope="row"><code>cobalt?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.12, 0.38, 0.92}.</td></tr>
<tr><th scope="row"><code>ruby?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.95, 0.13, 0.38}.</td></tr>
<tr><th scope="row"><code>amber?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1, 0.65, 0.15}.</td></tr>
</tbody></table>
</details>

<details id="api-SilkCurrentBackgroundOptions"><summary><code>SilkCurrentBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#silk_current">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>fold_scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.40.</td></tr>
<tr><th scope="row"><code>flow_angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -25.0.</td></tr>
<tr><th scope="row"><code>warp?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>sheen?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>sharpness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 135.0.</td></tr>
<tr><th scope="row"><code>quiet_area?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.012.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.20.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.008, 0.023, 0.043}.</td></tr>
<tr><th scope="row"><code>petrol?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.035, 0.20, 0.31}.</td></tr>
<tr><th scope="row"><code>sea_glass?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.65, 0.91, 0.87}.</td></tr>
</tbody></table>
</details>

<details id="api-SnowCabinBackgroundOptions"><summary><code>SnowCabinBackgroundOptions</code></summary>
<p>Use <code>cabin_x = 0.75</code> to place the cabin three quarters of the way across the scene. Adjust <code>windows</code> to brighten the interior. <a href="/layercake/docs/demo-shaders/#snow_cabin">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>snow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>windows?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>cabin_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.62.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.017.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 113.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.12, 0.16, 0.42}.</td></tr>
<tr><th scope="row"><code>ice?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.84, 0.91, 1.0}.</td></tr>
<tr><th scope="row"><code>wood?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.32, 0.12, 0.18}.</td></tr>
<tr><th scope="row"><code>fire?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.6, 0.12}.</td></tr>
</tbody></table>
</details>

<details id="api-SoapBubblesBackgroundOptions"><summary><code>SoapBubblesBackgroundOptions</code></summary>
<p>Set <code>size</code> to scale all three layers of bubbles. Adjust <code>iridescence</code> to change the strength of the rainbow colors. <a href="/layercake/docs/demo-shaders/#soap_bubbles">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>iridescence?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.01.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 103.0.</td></tr>
<tr><th scope="row"><code>deep?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.025, 0.065, 0.24}.</td></tr>
<tr><th scope="row"><code>shallow?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.16, 0.78, 0.78}.</td></tr>
<tr><th scope="row"><code>light?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.94, 0.99}.</td></tr>
</tbody></table>
</details>

<details id="api-SolarFlaresBackgroundOptions"><summary><code>SolarFlaresBackgroundOptions</code></summary>
<p>Use <code>prominences</code> to brighten the loops above the sun’s surface and <code>corona</code> to adjust the surrounding glow. <a href="/layercake/docs/demo-shaders/#solar_flares">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>prominences?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>granulation?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.84.</td></tr>
<tr><th scope="row"><code>corona?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.76.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.009.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.29.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 293.0.</td></tr>
<tr><th scope="row"><code>night?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.041, 0.012, 0.072}.</td></tr>
<tr><th scope="row"><code>ember?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.72, 0.05, 0.021}.</td></tr>
<tr><th scope="row"><code>plasma?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.37, 0.045}.</td></tr>
<tr><th scope="row"><code>gold?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.96, 0.51}.</td></tr>
</tbody></table>
</details>

<details id="api-SpiralGalaxyBackgroundOptions"><summary><code>SpiralGalaxyBackgroundOptions</code></summary>
<p>Tilt the disk with <code>inclination</code> in degrees. Use <code>arms</code> to brighten the two spirals and <code>dust</code> to darken the lanes between them. <a href="/layercake/docs/demo-shaders/#spiral_galaxy">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>arms?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>dust?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.82.</td></tr>
<tr><th scope="row"><code>inclination?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 47.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.013.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 283.0.</td></tr>
<tr><th scope="row"><code>void_color?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.01, 0.055}.</td></tr>
<tr><th scope="row"><code>halo?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.24, 0.33, 1.0}.</td></tr>
<tr><th scope="row"><code>nebula?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.17, 0.4}.</td></tr>
<tr><th scope="row"><code>core?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.77, 0.46}.</td></tr>
</tbody></table>
</details>

<details id="api-StarNurseryBackgroundOptions"><summary><code>StarNurseryBackgroundOptions</code></summary>
<p>Increase <code>stars</code> for a denser star field and <code>dust</code> for darker lanes of gas. <a href="/layercake/docs/demo-shaders/#star_nursery">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>stars?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.78.</td></tr>
<tr><th scope="row"><code>dust?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.015.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 101.0.</td></tr>
<tr><th scope="row"><code>space?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.012, 0.055}.</td></tr>
<tr><th scope="row"><code>gas?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.18, 0.44, 1.0}.</td></tr>
<tr><th scope="row"><code>ember?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.24, 0.43}.</td></tr>
<tr><th scope="row"><code>starlight?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.94, 0.78}.</td></tr>
</tbody></table>
</details>

<details id="api-SwirlyTunnelBackgroundOptions"><summary><code>SwirlyTunnelBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#swirly_tunnel">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.48.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.32.</td></tr>
<tr><th scope="row"><code>swirl?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>vignette?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.008.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.04, 0.042, 0.045}.</td></tr>
<tr><th scope="row"><code>band?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.14, 0.145, 0.15}.</td></tr>
<tr><th scope="row"><code>blue?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.005, 0.19, 0.30}.</td></tr>
</tbody></table>
</details>

<details id="api-SynthwaveBackgroundOptions"><summary><code>SynthwaveBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#synthwave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>horizon?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.59.</td></tr>
<tr><th scope="row"><code>sun_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>sun_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.38.</td></tr>
<tr><th scope="row"><code>sun_radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.273.</td></tr>
<tr><th scope="row"><code>stripe_count?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>mountain_height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.115.</td></tr>
<tr><th scope="row"><code>grid_scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grid_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.1.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 17.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.028, 0.008, 0.095}.</td></tr>
<tr><th scope="row"><code>haze?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.82, 0.008, 0.48}.</td></tr>
<tr><th scope="row"><code>sun_top?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.91, 0.16}.</td></tr>
<tr><th scope="row"><code>sun_bottom?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.025, 0.42}.</td></tr>
<tr><th scope="row"><code>mountain?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08, 0.022, 0.15}.</td></tr>
<tr><th scope="row"><code>grid_pink?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.95, 0.025, 0.80}.</td></tr>
<tr><th scope="row"><code>grid_blue?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.30, 0.12, 1.0}.</td></tr>
</tbody></table>
</details>

<details id="api-TopographicDriftBackgroundOptions"><summary><code>TopographicDriftBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#topographic_drift">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>density?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.0.</td></tr>
<tr><th scope="row"><code>line_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.10.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 41.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.015.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.035, 0.047, 0.055}.</td></tr>
<tr><th scope="row"><code>teal?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.14, 0.28, 0.32}.</td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.19, 0.65, 0.80}.</td></tr>
</tbody></table>
</details>

<details id="api-TruchetPathsBackgroundOptions"><summary><code>TruchetPathsBackgroundOptions</code></summary>
<p>Set <code>dashes = 0</code> to hide the moving marks while keeping the edge stripes. <a href="/layercake/docs/demo-shaders/#truchet_paths">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rows?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.17.</td></tr>
<tr><th scope="row"><code>dashes?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.018.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 191.0.</td></tr>
<tr><th scope="row"><code>ground?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.95, 0.65, 0.82}.</td></tr>
<tr><th scope="row"><code>track?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.27, 0.13, 0.53}.</td></tr>
<tr><th scope="row"><code>stripe?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1, 0.93, 0.45}.</td></tr>
</tbody></table>
</details>

<details id="api-VelvetLightBackgroundOptions"><summary><code>VelvetLightBackgroundOptions</code></summary>
<p><a href="/layercake/docs/demo-shaders/#velvet_light">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>position_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.70.</td></tr>
<tr><th scope="row"><code>position_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.62.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.90.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -24.0.</td></tr>
<tr><th scope="row"><code>stretch?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.8.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.035.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.012, 0.015, 0.032}.</td></tr>
<tr><th scope="row"><code>warm?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.96, 0.74, 0.52}.</td></tr>
<tr><th scope="row"><code>cool?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.32, 0.25, 0.62}.</td></tr>
<tr><th scope="row"><code>blue?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08, 0.18, 0.48}.</td></tr>
</tbody></table>
</details>

<details id="api-VolcanicIslandBackgroundOptions"><summary><code>VolcanicIslandBackgroundOptions</code></summary>
<p>Brighten the crater and molten streams with <code>lava</code>. Use <code>smoke</code> for plume opacity and <code>sparks</code> for ember brightness. <a href="/layercake/docs/demo-shaders/#volcanic_island">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>lava?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>smoke?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>sparks?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.017.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.41.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 229.0.</td></tr>
<tr><th scope="row"><code>night?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.065, 0.048, 0.19}.</td></tr>
<tr><th scope="row"><code>horizon?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.91, 0.21, 0.32}.</td></tr>
<tr><th scope="row"><code>basalt?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.039, 0.027, 0.095}.</td></tr>
<tr><th scope="row"><code>molten?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.28, 0.032}.</td></tr>
</tbody></table>
</details>

<details id="api-WheatFieldBackgroundOptions"><summary><code>WheatFieldBackgroundOptions</code></summary>
<p>Use <code>gusts</code> to control how far the stalks sway. Adjust <code>ears</code> to fade the heads of wheat. <a href="/layercake/docs/demo-shaders/#wheat_field">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>ears?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>gusts?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>sun_radius?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.093.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.022.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.41.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 227.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.22, 0.38, 0.67}.</td></tr>
<tr><th scope="row"><code>haze?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.61, 0.34}.</td></tr>
<tr><th scope="row"><code>straw?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.78, 0.29}.</td></tr>
<tr><th scope="row"><code>earth?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.35, 0.14, 0.095}.</td></tr>
</tbody></table>
</details>

<details id="api-WildflowerHillsBackgroundOptions"><summary><code>WildflowerHillsBackgroundOptions</code></summary>
<p>Adjust <code>rolling</code> to raise or flatten the hills and <code>breeze</code> to change how far the flowers sway. <a href="/layercake/docs/demo-shaders/#wildflower_hills">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>flowers?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>breeze?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>rolling?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.022.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.33.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 149.0.</td></tr>
<tr><th scope="row"><code>sky?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.23, 0.72, 0.94}.</td></tr>
<tr><th scope="row"><code>grass?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.48, 0.74, 0.21}.</td></tr>
<tr><th scope="row"><code>shadow?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.037, 0.25, 0.24}.</td></tr>
<tr><th scope="row"><code>poppy?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.16, 0.18}.</td></tr>
<tr><th scope="row"><code>cream?</code></th><td><code><a href="#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.98, 0.82}.</td></tr>
</tbody></table>
</details>

<details id="api-NoiseGraphicOptions"><summary><code>NoiseGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>octaves?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DotsGraphicOptions"><summary><code>DotsGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-RingsGraphicOptions"><summary><code>RingsGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-HexGridGraphicOptions"><summary><code>HexGridGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>line_width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BrickGraphicOptions"><summary><code>BrickGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>width?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>mortar?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>offset?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-WarpedRingsGraphicOptions"><summary><code>WarpedRingsGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>rings?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FlowBandsGraphicOptions"><summary><code>FlowBandsGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>veins?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-PlasmaGraphicOptions"><summary><code>PlasmaGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CheckerGraphicOptions"><summary><code>CheckerGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StripesGraphicOptions"><summary><code>StripesGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CausticsGraphicOptions"><summary><code>CausticsGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>

<details id="api-VoronoiGraphicOptions"><summary><code>VoronoiGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-GradientGraphicOptions"><summary><code>GradientGraphicOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>ramp?</code></th><td><code><a href="#api-ColorRamp">ColorRamp</a></code></td></tr>
</tbody></table>
</details>
