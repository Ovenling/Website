---
title: "Effects API"
description: "Look up the built-in layer effects and their parameters."
order: 15
navigation:
  section: reference
  label: "Effects"
---

Add effects to a layer or group in the order you want them to run. On a group, each effect works on the combined image of its layers. Use `node:set_effect_params(index, params)` to update an effect by its position in the `effects` array, starting at 1.

```lua
local card = scene.add:rectangle {
  width = 460,
  height = 210,
  fill = "#76a0b4",
  effects = { Layercake.fx.terrazzo { size = 18 } },
}
```

Call `card:set_effect_params(1, { polish = 0 })` to turn off the moving highlight while keeping the stone chips.

Compare the results in the demos for [materials and optics](/layercake/docs/demo-effects-materials/), [motion and displays](/layercake/docs/demo-effects-motion/), [patterns and themes](/layercake/docs/demo-effects-patterns/), [edges and contours](/layercake/docs/demo-effects-edges/), and [one-shot effects](/layercake/docs/demo-effects-one-shot/).

The options tables list the names you pass to each `Layercake.fx` function. The descriptor tables show the values Layercake keeps after it creates the effect.

## Apply effects to a layer

<details id="api-Effects"><summary><code>Effects</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>frayed_fabric</code></th><td><code>fun(options?: <a href="#api-FrayedFabricOptions">FrayedFabricOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#frayed_fabric">Rendered example</a></td></tr>
<tr><th scope="row"><code>shoreline</code></th><td><code>fun(options?: <a href="#api-ShorelineOptions">ShorelineOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#shoreline">Rendered example</a></td></tr>
<tr><th scope="row"><code>arc_weld</code></th><td><code>fun(options?: <a href="#api-ArcWeldOptions">ArcWeldOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#arc_weld">Rendered example</a></td></tr>
<tr><th scope="row"><code>chase_lights</code></th><td><code>fun(options?: <a href="#api-ChaseLightsOptions">ChaseLightsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#chase_lights">Rendered example</a></td></tr>
<tr><th scope="row"><code>chain_drive</code></th><td><code>fun(options?: <a href="#api-ChainDriveOptions">ChainDriveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#chain_drive">Rendered example</a></td></tr>
<tr><th scope="row"><code>chains</code></th><td><code>fun(options?: <a href="#api-ChainsOptions">ChainsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#chains">Rendered example</a></td></tr>
<tr><th scope="row"><code>contour_sonar</code></th><td><code>fun(options?: <a href="#api-ContourSonarOptions">ContourSonarOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#contour_sonar">Rendered example</a></td></tr>
<tr><th scope="row"><code>sand_erosion</code></th><td><code>fun(options?: <a href="#api-SandErosionOptions">SandErosionOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#sand_erosion">Rendered example</a></td></tr>
<tr><th scope="row"><code>water_stream</code></th><td><code>fun(options?: <a href="#api-WaterStreamOptions">WaterStreamOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#water_stream">Rendered example</a></td></tr>
<tr><th scope="row"><code>money_flow</code></th><td><code>fun(options?: <a href="#api-MoneyFlowOptions">MoneyFlowOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#money_flow">Rendered example</a></td></tr>
<tr><th scope="row"><code>lava_stream</code></th><td><code>fun(options?: <a href="#api-LavaStreamOptions">LavaStreamOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#lava_stream">Rendered example</a></td></tr>
<tr><th scope="row"><code>sketched_border</code></th><td><code>fun(options?: <a href="#api-SketchedBorderOptions">SketchedBorderOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#sketched_border">Rendered example</a></td></tr>
<tr><th scope="row"><code>marker_outline</code></th><td><code>fun(options?: <a href="#api-MarkerOutlineOptions">MarkerOutlineOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#marker_outline">Rendered example</a></td></tr>
<tr><th scope="row"><code>dashed_outline</code></th><td><code>fun(options?: <a href="#api-DashedOutlineOptions">DashedOutlineOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#dashed_outline">Rendered example</a></td></tr>
<tr><th scope="row"><code>god_rays</code></th><td><code>fun(options?: <a href="#api-GodRaysOptions">GodRaysOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#god_rays">Rendered example</a></td></tr>
<tr><th scope="row"><code>speed_lines</code></th><td><code>fun(options?: <a href="#api-SpeedLinesOptions">SpeedLinesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#speed_lines">Rendered example</a></td></tr>
<tr><th scope="row"><code>glitch_border</code></th><td><code>fun(options?: <a href="#api-GlitchBorderOptions">GlitchBorderOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#glitch_border">Rendered example</a></td></tr>
<tr><th scope="row"><code>police_tape</code></th><td><code>fun(options?: <a href="#api-PoliceTapeOptions">PoliceTapeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#police_tape">Rendered example</a></td></tr>
<tr><th scope="row"><code>neon_tube</code></th><td><code>fun(options?: <a href="#api-NeonTubeOptions">NeonTubeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#neon_tube">Rendered example</a></td></tr>
<tr><th scope="row"><code>growing_vines</code></th><td><code>fun(options?: <a href="#api-GrowingVinesOptions">GrowingVinesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#growing_vines">Rendered example</a></td></tr>
<tr><th scope="row"><code>burning_fire</code></th><td><code>fun(options?: <a href="#api-BurningFireOptions">BurningFireOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#burning_fire">Rendered example</a></td></tr>
<tr><th scope="row"><code>smoke</code></th><td><code>fun(options?: <a href="#api-SmokeOptions">SmokeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#smoke">Rendered example</a></td></tr>
<tr><th scope="row"><code>lightning</code></th><td><code>fun(options?: <a href="#api-LightningOptions">LightningOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#lightning">Rendered example</a></td></tr>
<tr><th scope="row"><code>candy_stripes</code></th><td><code>fun(options?: <a href="#api-CandyStripesOptions">CandyStripesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#candy_stripes">Rendered example</a></td></tr>
<tr><th scope="row"><code>braided_stream</code></th><td><code>fun(options?: <a href="#api-BraidedStreamOptions">BraidedStreamOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#braided_stream">Rendered example</a></td></tr>
<tr><th scope="row"><code>voxel_relief</code></th><td><code>fun(options?: <a href="#api-VoxelReliefOptions">VoxelReliefOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#voxel_relief">Rendered example</a></td></tr>
<tr><th scope="row"><code>speed_boost</code></th><td><code>fun(options?: <a href="#api-SpeedBoostOptions">SpeedBoostOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#speed_boost">Rendered example</a></td></tr>
<tr><th scope="row"><code>respawn_dither</code></th><td><code>fun(options?: <a href="#api-RespawnDitherOptions">RespawnDitherOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#respawn_dither">Rendered example</a></td></tr>
<tr><th scope="row"><code>neural_paths</code></th><td><code>fun(options?: <a href="#api-NeuralPathsOptions">NeuralPathsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#neural_paths">Rendered example</a></td></tr>
<tr><th scope="row"><code>tensor_planes</code></th><td><code>fun(options?: <a href="#api-TensorPlanesOptions">TensorPlanesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#tensor_planes">Rendered example</a></td></tr>
<tr><th scope="row"><code>op_checker</code></th><td><code>fun(options?: <a href="#api-OpCheckerOptions">OpCheckerOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#op_checker">Rendered example</a></td></tr>
<tr><th scope="row"><code>chromatic_rings</code></th><td><code>fun(options?: <a href="#api-ChromaticRingsOptions">ChromaticRingsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#chromatic_rings">Rendered example</a></td></tr>
<tr><th scope="row"><code>microchip</code></th><td><code>fun(options?: <a href="#api-MicrochipOptions">MicrochipOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#microchip">Rendered example</a></td></tr>
<tr><th scope="row"><code>fiber_optics</code></th><td><code>fun(options?: <a href="#api-FiberOpticsOptions">FiberOpticsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#fiber_optics">Rendered example</a></td></tr>
<tr><th scope="row"><code>logic_gates</code></th><td><code>fun(options?: <a href="#api-LogicGatesOptions">LogicGatesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#logic_gates">Rendered example</a></td></tr>
<tr><th scope="row"><code>spell_circle</code></th><td><code>fun(options?: <a href="#api-SpellCircleOptions">SpellCircleOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#spell_circle">Rendered example</a></td></tr>
<tr><th scope="row"><code>dragon_embers</code></th><td><code>fun(options?: <a href="#api-DragonEmbersOptions">DragonEmbersOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#dragon_embers">Rendered example</a></td></tr>
<tr><th scope="row"><code>steam_veil</code></th><td><code>fun(options?: <a href="#api-SteamVeilOptions">SteamVeilOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#steam_veil">Rendered example</a></td></tr>
<tr><th scope="row"><code>knife_cuts</code></th><td><code>fun(options?: <a href="#api-KnifeCutsOptions">KnifeCutsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#knife_cuts">Rendered example</a></td></tr>
<tr><th scope="row"><code>luggage_tags</code></th><td><code>fun(options?: <a href="#api-LuggageTagsOptions">LuggageTagsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#luggage_tags">Rendered example</a></td></tr>
<tr><th scope="row"><code>heartbeat</code></th><td><code>fun(options?: <a href="#api-HeartbeatOptions">HeartbeatOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#heartbeat">Rendered example</a></td></tr>
<tr><th scope="row"><code>sonogram</code></th><td><code>fun(options?: <a href="#api-SonogramOptions">SonogramOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#sonogram">Rendered example</a></td></tr>
<tr><th scope="row"><code>handheld</code></th><td><code>fun(options?: <a href="#api-HandheldOptions">HandheldOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#handheld">Rendered example</a></td></tr>
<tr><th scope="row"><code>damage_flash</code></th><td><code>fun(options?: <a href="#api-DamageFlashOptions">DamageFlashOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#damage_flash">Rendered example</a></td></tr>
<tr><th scope="row"><code>binary_stream</code></th><td><code>fun(options?: <a href="#api-BinaryStreamOptions">BinaryStreamOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#binary_stream">Rendered example</a></td></tr>
<tr><th scope="row"><code>syntax_highlight</code></th><td><code>fun(options?: <a href="#api-SyntaxHighlightOptions">SyntaxHighlightOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#syntax_highlight">Rendered example</a></td></tr>
<tr><th scope="row"><code>byte_blocks</code></th><td><code>fun(options?: <a href="#api-ByteBlocksOptions">ByteBlocksOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#byte_blocks">Rendered example</a></td></tr>
<tr><th scope="row"><code>data_packets</code></th><td><code>fun(options?: <a href="#api-DataPacketsOptions">DataPacketsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#data_packets">Rendered example</a></td></tr>
<tr><th scope="row"><code>flag_wave</code></th><td><code>fun(options?: <a href="#api-FlagWaveOptions">FlagWaveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#flag_wave">Rendered example</a></td></tr>
<tr><th scope="row"><code>page_curl</code></th><td><code>fun(options?: <a href="#api-PageCurlOptions">PageCurlOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#page_curl">Rendered example</a></td></tr>
<tr><th scope="row"><code>cushion</code></th><td><code>fun(options?: <a href="#api-CushionOptions">CushionOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cushion">Rendered example</a></td></tr>
<tr><th scope="row"><code>triangular_facets</code></th><td><code>fun(options?: <a href="#api-TriangularFacetsOptions">TriangularFacetsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#triangular_facets">Rendered example</a></td></tr>
<tr><th scope="row"><code>hex_relief</code></th><td><code>fun(options?: <a href="#api-HexReliefOptions">HexReliefOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#hex_relief">Rendered example</a></td></tr>
<tr><th scope="row"><code>wood_rings</code></th><td><code>fun(options?: <a href="#api-WoodRingsOptions">WoodRingsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#wood_rings">Rendered example</a></td></tr>
<tr><th scope="row"><code>crosshatch</code></th><td><code>fun(options?: <a href="#api-CrosshatchOptions">CrosshatchOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#crosshatch">Rendered example</a></td></tr>
<tr><th scope="row"><code>scratchboard</code></th><td><code>fun(options?: <a href="#api-ScratchboardOptions">ScratchboardOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#scratchboard">Rendered example</a></td></tr>
<tr><th scope="row"><code>plotter_paths</code></th><td><code>fun(options?: <a href="#api-PlotterPathsOptions">PlotterPathsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#plotter_paths">Rendered example</a></td></tr>
<tr><th scope="row"><code>constellation</code></th><td><code>fun(options?: <a href="#api-ConstellationOptions">ConstellationOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#constellation">Rendered example</a></td></tr>
<tr><th scope="row"><code>pinwheel_tiles</code></th><td><code>fun(options?: <a href="#api-PinwheelTilesOptions">PinwheelTilesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#pinwheel_tiles">Rendered example</a></td></tr>
<tr><th scope="row"><code>flip_discs</code></th><td><code>fun(options?: <a href="#api-FlipDiscsOptions">FlipDiscsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#flip_discs">Rendered example</a></td></tr>
<tr><th scope="row"><code>aperture_tiles</code></th><td><code>fun(options?: <a href="#api-ApertureTilesOptions">ApertureTilesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#aperture_tiles">Rendered example</a></td></tr>
<tr><th scope="row"><code>lcd_cells</code></th><td><code>fun(options?: <a href="#api-LcdCellsOptions">LcdCellsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#lcd_cells">Rendered example</a></td></tr>
<tr><th scope="row"><code>zipper_rows</code></th><td><code>fun(options?: <a href="#api-ZipperRowsOptions">ZipperRowsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#zipper_rows">Rendered example</a></td></tr>
<tr><th scope="row"><code>focus_reveal</code></th><td><code>fun(options?: <a href="#api-FocusRevealOptions">FocusRevealOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#focus_reveal">Rendered example</a></td></tr>
<tr><th scope="row"><code>holographic_foil</code></th><td><code>fun(options?: <a href="#api-HolographicFoilOptions">HolographicFoilOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#holographic_foil">Rendered example</a></td></tr>
<tr><th scope="row"><code>frosted_glass</code></th><td><code>fun(options?: <a href="#api-FrostedGlassOptions">FrostedGlassOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#frosted_glass">Rendered example</a></td></tr>
<tr><th scope="row"><code>woven_fabric</code></th><td><code>fun(options?: <a href="#api-WovenFabricOptions">WovenFabricOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#woven_fabric">Rendered example</a></td></tr>
<tr><th scope="row"><code>risograph_ink</code></th><td><code>fun(options?: <a href="#api-RisographInkOptions">RisographInkOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#risograph_ink">Rendered example</a></td></tr>
<tr><th scope="row"><code>fluted_glass</code></th><td><code>fun(options?: <a href="#api-FlutedGlassOptions">FlutedGlassOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#fluted_glass">Rendered example</a></td></tr>
<tr><th scope="row"><code>foil_glide</code></th><td><code>fun(options?: <a href="#api-FoilGlideOptions">FoilGlideOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#foil_glide">Rendered example</a></td></tr>
<tr><th scope="row"><code>jelly</code></th><td><code>fun(options?: <a href="#api-JellyOptions">JellyOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#jelly">Rendered example</a></td></tr>
<tr><th scope="row"><code>bevel_light</code></th><td><code>fun(options?: <a href="#api-BevelLightOptions">BevelLightOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#bevel_light">Rendered example</a></td></tr>
<tr><th scope="row"><code>edge_current</code></th><td><code>fun(options?: <a href="#api-EdgeCurrentOptions">EdgeCurrentOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-edges/#edge_current">Rendered example</a></td></tr>
<tr><th scope="row"><code>rain_lens</code></th><td><code>fun(options?: <a href="#api-RainLensOptions">RainLensOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#rain_lens">Rendered example</a></td></tr>
<tr><th scope="row"><code>heat_haze</code></th><td><code>fun(options?: <a href="#api-HeatHazeOptions">HeatHazeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#heat_haze">Rendered example</a></td></tr>
<tr><th scope="row"><code>engraving</code></th><td><code>fun(options?: <a href="#api-EngravingOptions">EngravingOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#engraving">Rendered example</a></td></tr>
<tr><th scope="row"><code>sequin_flip</code></th><td><code>fun(options?: <a href="#api-SequinFlipOptions">SequinFlipOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#sequin_flip">Rendered example</a></td></tr>
<tr><th scope="row"><code>cracked_glaze</code></th><td><code>fun(options?: <a href="#api-CrackedGlazeOptions">CrackedGlazeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cracked_glaze">Rendered example</a></td></tr>
<tr><th scope="row"><code>liquid_chrome</code></th><td><code>fun(options?: <a href="#api-LiquidChromeOptions">LiquidChromeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#liquid_chrome">Rendered example</a></td></tr>
<tr><th scope="row"><code>oil_slick</code></th><td><code>fun(options?: <a href="#api-OilSlickOptions">OilSlickOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#oil_slick">Rendered example</a></td></tr>
<tr><th scope="row"><code>caustic_light</code></th><td><code>fun(options?: <a href="#api-CausticLightOptions">CausticLightOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#caustic_light">Rendered example</a></td></tr>
<tr><th scope="row"><code>ripple_lens</code></th><td><code>fun(options?: <a href="#api-RippleLensOptions">RippleLensOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#ripple_lens">Rendered example</a></td></tr>
<tr><th scope="row"><code>glass_tiles</code></th><td><code>fun(options?: <a href="#api-GlassTilesOptions">GlassTilesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#glass_tiles">Rendered example</a></td></tr>
<tr><th scope="row"><code>led_matrix</code></th><td><code>fun(options?: <a href="#api-LedMatrixOptions">LedMatrixOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#led_matrix">Rendered example</a></td></tr>
<tr><th scope="row"><code>embroidered_stitch</code></th><td><code>fun(options?: <a href="#api-EmbroideredStitchOptions">EmbroideredStitchOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#embroidered_stitch">Rendered example</a></td></tr>
<tr><th scope="row"><code>vinyl_groove</code></th><td><code>fun(options?: <a href="#api-VinylGrooveOptions">VinylGrooveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#vinyl_groove">Rendered example</a></td></tr>
<tr><th scope="row"><code>cmyk_press</code></th><td><code>fun(options?: <a href="#api-CmykPressOptions">CmykPressOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cmyk_press">Rendered example</a></td></tr>
<tr><th scope="row"><code>pin_art</code></th><td><code>fun(options?: <a href="#api-PinArtOptions">PinArtOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#pin_art">Rendered example</a></td></tr>
<tr><th scope="row"><code>sliding_tiles</code></th><td><code>fun(options?: <a href="#api-SlidingTilesOptions">SlidingTilesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#sliding_tiles">Rendered example</a></td></tr>
<tr><th scope="row"><code>wave_ribbons</code></th><td><code>fun(options?: <a href="#api-WaveRibbonsOptions">WaveRibbonsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#wave_ribbons">Rendered example</a></td></tr>
<tr><th scope="row"><code>vhs_tracking</code></th><td><code>fun(options?: <a href="#api-VhsTrackingOptions">VhsTrackingOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#vhs_tracking">Rendered example</a></td></tr>
<tr><th scope="row"><code>lacquer</code></th><td><code>fun(options?: <a href="#api-LacquerOptions">LacquerOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#lacquer">Rendered example</a></td></tr>
<tr><th scope="row"><code>circuit_trace</code></th><td><code>fun(options?: <a href="#api-CircuitTraceOptions">CircuitTraceOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#circuit_trace">Rendered example</a></td></tr>
<tr><th scope="row"><code>cut_crystal</code></th><td><code>fun(options?: <a href="#api-CutCrystalOptions">CutCrystalOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cut_crystal">Rendered example</a></td></tr>
<tr><th scope="row"><code>anamorphic_flare</code></th><td><code>fun(options?: <a href="#api-AnamorphicFlareOptions">AnamorphicFlareOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#anamorphic_flare">Rendered example</a></td></tr>
<tr><th scope="row"><code>diffraction_spikes</code></th><td><code>fun(options?: <a href="#api-DiffractionSpikesOptions">DiffractionSpikesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#diffraction_spikes">Rendered example</a></td></tr>
<tr><th scope="row"><code>glitter_coat</code></th><td><code>fun(options?: <a href="#api-GlitterCoatOptions">GlitterCoatOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#glitter_coat">Rendered example</a></td></tr>
<tr><th scope="row"><code>lenticular_tilt</code></th><td><code>fun(options?: <a href="#api-LenticularTiltOptions">LenticularTiltOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#lenticular_tilt">Rendered example</a></td></tr>
<tr><th scope="row"><code>parallax_relief</code></th><td><code>fun(options?: <a href="#api-ParallaxReliefOptions">ParallaxReliefOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#parallax_relief">Rendered example</a></td></tr>
<tr><th scope="row"><code>radial_slats</code></th><td><code>fun(options?: <a href="#api-RadialSlatsOptions">RadialSlatsOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#radial_slats">Rendered example</a></td></tr>
<tr><th scope="row"><code>polar_wrap</code></th><td><code>fun(options?: <a href="#api-PolarWrapOptions">PolarWrapOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#polar_wrap">Rendered example</a></td></tr>
<tr><th scope="row"><code>recursive_zoom</code></th><td><code>fun(options?: <a href="#api-RecursiveZoomOptions">RecursiveZoomOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#recursive_zoom">Rendered example</a></td></tr>
<tr><th scope="row"><code>spectral_echo</code></th><td><code>fun(options?: <a href="#api-SpectralEchoOptions">SpectralEchoOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#spectral_echo">Rendered example</a></td></tr>
<tr><th scope="row"><code>halation</code></th><td><code>fun(options?: <a href="#api-HalationOptions">HalationOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#halation">Rendered example</a></td></tr>
<tr><th scope="row"><code>crt_display</code></th><td><code>fun(options?: <a href="#api-CrtDisplayOptions">CrtDisplayOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#crt_display">Rendered example</a></td></tr>
<tr><th scope="row"><code>laser_raster</code></th><td><code>fun(options?: <a href="#api-LaserRasterOptions">LaserRasterOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#laser_raster">Rendered example</a></td></tr>
<tr><th scope="row"><code>pencil_wobble</code></th><td><code>fun(options?: <a href="#api-PencilWobbleOptions">PencilWobbleOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#pencil_wobble">Rendered example</a></td></tr>
<tr><th scope="row"><code>ascii_mosaic</code></th><td><code>fun(options?: <a href="#api-AsciiMosaicOptions">AsciiMosaicOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#ascii_mosaic">Rendered example</a></td></tr>
<tr><th scope="row"><code>liquid_warp</code></th><td><code>fun(options?: <a href="#api-LiquidWarpOptions">LiquidWarpOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#liquid_warp">Rendered example</a></td></tr>
<tr><th scope="row"><code>dot_orbit</code></th><td><code>fun(options?: <a href="#api-DotOrbitOptions">DotOrbitOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#dot_orbit">Rendered example</a></td></tr>
<tr><th scope="row"><code>chromatic_breath</code></th><td><code>fun(options?: <a href="#api-ChromaticBreathOptions">ChromaticBreathOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#chromatic_breath">Rendered example</a></td></tr>
<tr><th scope="row"><code>focus_orbit</code></th><td><code>fun(options?: <a href="#api-FocusOrbitOptions">FocusOrbitOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#focus_orbit">Rendered example</a></td></tr>
<tr><th scope="row"><code>spherical_wrap</code></th><td><code>fun(options?: <a href="#api-SphericalWrapOptions">SphericalWrapOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#spherical_wrap">Rendered example</a></td></tr>
<tr><th scope="row"><code>cylindrical_wrap</code></th><td><code>fun(options?: <a href="#api-CylindricalWrapOptions">CylindricalWrapOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#cylindrical_wrap">Rendered example</a></td></tr>
<tr><th scope="row"><code>glass_orb</code></th><td><code>fun(options?: <a href="#api-GlassOrbOptions">GlassOrbOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#glass_orb">Rendered example</a></td></tr>
<tr><th scope="row"><code>xray_scan</code></th><td><code>fun(options?: <a href="#api-XrayScanOptions">XrayScanOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#xray_scan">Rendered example</a></td></tr>
<tr><th scope="row"><code>blueprint_scan</code></th><td><code>fun(options?: <a href="#api-BlueprintScanOptions">BlueprintScanOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#blueprint_scan">Rendered example</a></td></tr>
<tr><th scope="row"><code>cyanotype</code></th><td><code>fun(options?: <a href="#api-CyanotypeOptions">CyanotypeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cyanotype">Rendered example</a></td></tr>
<tr><th scope="row"><code>echo_zoom</code></th><td><code>fun(options?: <a href="#api-EchoZoomOptions">EchoZoomOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#echo_zoom">Rendered example</a></td></tr>
<tr><th scope="row"><code>echo_rotate</code></th><td><code>fun(options?: <a href="#api-EchoRotateOptions">EchoRotateOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#echo_rotate">Rendered example</a></td></tr>
<tr><th scope="row"><code>radar_sweep</code></th><td><code>fun(options?: <a href="#api-RadarSweepOptions">RadarSweepOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#radar_sweep">Rendered example</a></td></tr>
<tr><th scope="row"><code>signal_blocks</code></th><td><code>fun(options?: <a href="#api-SignalBlocksOptions">SignalBlocksOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#signal_blocks">Rendered example</a></td></tr>
<tr><th scope="row"><code>seven_segment</code></th><td><code>fun(options?: <a href="#api-SevenSegmentOptions">SevenSegmentOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#seven_segment">Rendered example</a></td></tr>
<tr><th scope="row"><code>glyph_rain</code></th><td><code>fun(options?: <a href="#api-GlyphRainOptions">GlyphRainOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#glyph_rain">Rendered example</a></td></tr>
<tr><th scope="row"><code>shape_mosaic</code></th><td><code>fun(options?: <a href="#api-ShapeMosaicOptions">ShapeMosaicOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#shape_mosaic">Rendered example</a></td></tr>
<tr><th scope="row"><code>polar_twist</code></th><td><code>fun(options?: <a href="#api-PolarTwistOptions">PolarTwistOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#polar_twist">Rendered example</a></td></tr>
<tr><th scope="row"><code>brushed_steel</code></th><td><code>fun(options?: <a href="#api-BrushedSteelOptions">BrushedSteelOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#brushed_steel">Rendered example</a></td></tr>
<tr><th scope="row"><code>mosaic_grout</code></th><td><code>fun(options?: <a href="#api-MosaicGroutOptions">MosaicGroutOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#mosaic_grout">Rendered example</a></td></tr>
<tr><th scope="row"><code>chain_mail</code></th><td><code>fun(options?: <a href="#api-ChainMailOptions">ChainMailOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#chain_mail">Rendered example</a></td></tr>
<tr><th scope="row"><code>carbon_fiber</code></th><td><code>fun(options?: <a href="#api-CarbonFiberOptions">CarbonFiberOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#carbon_fiber">Rendered example</a></td></tr>
<tr><th scope="row"><code>herringbone</code></th><td><code>fun(options?: <a href="#api-HerringboneOptions">HerringboneOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#herringbone">Rendered example</a></td></tr>
<tr><th scope="row"><code>stipple</code></th><td><code>fun(options?: <a href="#api-StippleOptions">StippleOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#stipple">Rendered example</a></td></tr>
<tr><th scope="row"><code>line_wave</code></th><td><code>fun(options?: <a href="#api-LineWaveOptions">LineWaveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#line_wave">Rendered example</a></td></tr>
<tr><th scope="row"><code>rosette_tiles</code></th><td><code>fun(options?: <a href="#api-RosetteTilesOptions">RosetteTilesOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#rosette_tiles">Rendered example</a></td></tr>
<tr><th scope="row"><code>ascii_mono</code></th><td><code>fun(options?: <a href="#api-AsciiMonoOptions">AsciiMonoOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-patterns/#ascii_mono">Rendered example</a></td></tr>
<tr><th scope="row"><code>alpha_dilate</code></th><td><code>fun(options?: <a href="#api-AlphaDilateEffectOptions">AlphaDilateEffectOptions</a>): <a href="#api-AlphaDilateEffect">AlphaDilateEffect</a></code></td></tr>
<tr><th scope="row"><code>alpha_erode</code></th><td><code>fun(options?: <a href="#api-AlphaErodeEffectOptions">AlphaErodeEffectOptions</a>): <a href="#api-AlphaErodeEffect">AlphaErodeEffect</a></code></td></tr>
<tr><th scope="row"><code>anaglyph</code></th><td><code>fun(options?: <a href="#api-AnaglyphEffectOptions">AnaglyphEffectOptions</a>): <a href="#api-AnaglyphEffect">AnaglyphEffect</a></code></td></tr>
<tr><th scope="row"><code>blur</code></th><td><code>fun(options?: <a href="#api-BlurEffectOptions">BlurEffectOptions</a>): <a href="#api-BlurEffect">BlurEffect</a></code></td></tr>
<tr><th scope="row"><code>clip_circle</code></th><td><code>fun(options?: <a href="#api-ClipCircleEffectOptions">ClipCircleEffectOptions</a>): <a href="#api-ClipCircleEffect">ClipCircleEffect</a></code></td></tr>
<tr><th scope="row"><code>clip_rectangle</code></th><td><code>fun(options?: <a href="#api-ClipRectangleEffectOptions">ClipRectangleEffectOptions</a>): <a href="#api-ClipRectangleEffect">ClipRectangleEffect</a></code></td></tr>
<tr><th scope="row"><code>clip_shape</code></th><td><code>fun(options: <a href="#api-ClipShapeEffectOptions">ClipShapeEffectOptions</a>): <a href="#api-ClipShapeEffect">ClipShapeEffect</a></code></td></tr>
<tr><th scope="row"><code>color</code></th><td><code>fun(options?: <a href="#api-ColorEffectOptions">ColorEffectOptions</a>): <a href="#api-ColorEffect">ColorEffect</a></code></td></tr>
<tr><th scope="row"><code>color_key</code></th><td><code>fun(options?: <a href="#api-ColorKeyEffectOptions">ColorKeyEffectOptions</a>): <a href="#api-ColorKeyEffect">ColorKeyEffect</a></code></td></tr>
<tr><th scope="row"><code>crt</code></th><td><code>fun(options?: <a href="#api-CrtEffectOptions">CrtEffectOptions</a>): <a href="#api-CrtEffect">CrtEffect</a></code></td></tr>
<tr><th scope="row"><code>displacement</code></th><td><code>fun(options?: <a href="#api-DisplacementEffectOptions">DisplacementEffectOptions</a>): <a href="#api-DisplacementEffect">DisplacementEffect</a></code></td></tr>
<tr><th scope="row"><code>drop_shadow</code></th><td><code>fun(options?: <a href="#api-DropShadowEffectOptions">DropShadowEffectOptions</a>): <a href="#api-DropShadowEffect">DropShadowEffect</a></code></td></tr>
<tr><th scope="row"><code>duotone</code></th><td><code>fun(options?: <a href="#api-DuotoneEffectOptions">DuotoneEffectOptions</a>): <a href="#api-DuotoneEffect">DuotoneEffect</a></code></td></tr>
<tr><th scope="row"><code>echo</code></th><td><code>fun(options?: <a href="#api-EchoEffectOptions">EchoEffectOptions</a>): <a href="#api-EchoEffect">EchoEffect</a></code></td></tr>
<tr><th scope="row"><code>edge_detect</code></th><td><code>fun(options?: <a href="#api-EdgeDetectEffectOptions">EdgeDetectEffectOptions</a>): <a href="#api-EdgeDetectEffect">EdgeDetectEffect</a></code></td></tr>
<tr><th scope="row"><code>emboss</code></th><td><code>fun(options?: <a href="#api-EmbossEffectOptions">EmbossEffectOptions</a>): <a href="#api-EmbossEffect">EmbossEffect</a></code></td></tr>
<tr><th scope="row"><code>exposure</code></th><td><code>fun(options?: <a href="#api-ExposureEffectOptions">ExposureEffectOptions</a>): <a href="#api-ExposureEffect">ExposureEffect</a></code></td></tr>
<tr><th scope="row"><code>film_burn</code></th><td><code>fun(options?: <a href="#api-FilmBurnEffectOptions">FilmBurnEffectOptions</a>): <a href="#api-FilmBurnEffect">FilmBurnEffect</a></code></td></tr>
<tr><th scope="row"><code>fisheye</code></th><td><code>fun(options?: <a href="#api-FisheyeEffectOptions">FisheyeEffectOptions</a>): <a href="#api-FisheyeEffect">FisheyeEffect</a></code></td></tr>
<tr><th scope="row"><code>frame_blend</code></th><td><code>fun(options?: <a href="#api-FrameBlendEffectOptions">FrameBlendEffectOptions</a>): <a href="#api-FrameBlendEffect">FrameBlendEffect</a></code></td></tr>
<tr><th scope="row"><code>freeze</code></th><td><code>fun(options?: <a href="#api-FreezeEffectOptions">FreezeEffectOptions</a>): <a href="#api-FreezeEffect">FreezeEffect</a></code></td></tr>
<tr><th scope="row"><code>glitch</code></th><td><code>fun(options?: <a href="#api-GlitchEffectOptions">GlitchEffectOptions</a>): <a href="#api-GlitchEffect">GlitchEffect</a></code></td></tr>
<tr><th scope="row"><code>glow</code></th><td><code>fun(options?: <a href="#api-GlowEffectOptions">GlowEffectOptions</a>): <a href="#api-GlowEffect">GlowEffect</a></code></td></tr>
<tr><th scope="row"><code>grain</code></th><td><code>fun(options?: <a href="#api-GrainEffectOptions">GrainEffectOptions</a>): <a href="#api-GrainEffect">GrainEffect</a></code></td></tr>
<tr><th scope="row"><code>gridlines</code></th><td><code>fun(options?: <a href="#api-GridlinesEffectOptions">GridlinesEffectOptions</a>): <a href="#api-GridlinesEffect">GridlinesEffect</a></code></td></tr>
<tr><th scope="row"><code>halftone</code></th><td><code>fun(options?: <a href="#api-HalftoneEffectOptions">HalftoneEffectOptions</a>): <a href="#api-HalftoneEffect">HalftoneEffect</a></code></td></tr>
<tr><th scope="row"><code>inner_shadow</code></th><td><code>fun(options?: <a href="#api-InnerShadowEffectOptions">InnerShadowEffectOptions</a>): <a href="#api-InnerShadowEffect">InnerShadowEffect</a></code></td></tr>
<tr><th scope="row"><code>invert</code></th><td><code>fun(options?: <a href="#api-InvertEffectOptions">InvertEffectOptions</a>): <a href="#api-InvertEffect">InvertEffect</a></code></td></tr>
<tr><th scope="row"><code>lens_flare</code></th><td><code>fun(options?: <a href="#api-LensFlareEffectOptions">LensFlareEffectOptions</a>): <a href="#api-LensFlareEffect">LensFlareEffect</a></code></td></tr>
<tr><th scope="row"><code>levels</code></th><td><code>fun(options?: <a href="#api-LevelsEffectOptions">LevelsEffectOptions</a>): <a href="#api-LevelsEffect">LevelsEffect</a></code></td></tr>
<tr><th scope="row"><code>light_leak</code></th><td><code>fun(options?: <a href="#api-LightLeakEffectOptions">LightLeakEffectOptions</a>): <a href="#api-LightLeakEffect">LightLeakEffect</a></code></td></tr>
<tr><th scope="row"><code>light_trail</code></th><td><code>fun(options?: <a href="#api-LightTrailEffectOptions">LightTrailEffectOptions</a>): <a href="#api-LightTrailEffect">LightTrailEffect</a></code></td></tr>
<tr><th scope="row"><code>linear_progressive_blur</code></th><td><code>fun(options?: <a href="#api-LinearProgressiveBlurEffectOptions">LinearProgressiveBlurEffectOptions</a>): <a href="#api-LinearProgressiveBlurEffect">LinearProgressiveBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>linear_progressive_pixelate</code></th><td><code>fun(options?: <a href="#api-LinearProgressivePixelateEffectOptions">LinearProgressivePixelateEffectOptions</a>): <a href="#api-LinearProgressivePixelateEffect">LinearProgressivePixelateEffect</a></code></td></tr>
<tr><th scope="row"><code>liquid_contours</code></th><td><code>fun(options?: <a href="#api-LiquidContoursEffectOptions">LiquidContoursEffectOptions</a>): <a href="#api-LiquidContoursEffect">LiquidContoursEffect</a></code></td></tr>
<tr><th scope="row"><code>lut</code></th><td><code>fun(options: <a href="#api-LutEffectOptions">LutEffectOptions</a>): <a href="#api-LutEffect">LutEffect</a></code></td></tr>
<tr><th scope="row"><code>motion_blur</code></th><td><code>fun(options?: <a href="#api-MotionBlurEffectOptions">MotionBlurEffectOptions</a>): <a href="#api-MotionBlurEffect">MotionBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>outline</code></th><td><code>fun(options?: <a href="#api-OutlineEffectOptions">OutlineEffectOptions</a>): <a href="#api-OutlineEffect">OutlineEffect</a></code></td></tr>
<tr><th scope="row"><code>paper</code></th><td><code>fun(options?: <a href="#api-PaperEffectOptions">PaperEffectOptions</a>): <a href="#api-PaperEffect">PaperEffect</a></code></td></tr>
<tr><th scope="row"><code>pixel_dissolve</code></th><td><code>fun(options?: <a href="#api-PixelDissolveEffectOptions">PixelDissolveEffectOptions</a>): <a href="#api-PixelDissolveEffect">PixelDissolveEffect</a></code></td></tr>
<tr><th scope="row"><code>pixelate</code></th><td><code>fun(options?: <a href="#api-PixelateEffectOptions">PixelateEffectOptions</a>): <a href="#api-PixelateEffect">PixelateEffect</a></code></td></tr>
<tr><th scope="row"><code>radial_blur</code></th><td><code>fun(options?: <a href="#api-RadialBlurEffectOptions">RadialBlurEffectOptions</a>): <a href="#api-RadialBlurEffect">RadialBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>radial_progressive_blur</code></th><td><code>fun(options?: <a href="#api-RadialProgressiveBlurEffectOptions">RadialProgressiveBlurEffectOptions</a>): <a href="#api-RadialProgressiveBlurEffect">RadialProgressiveBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>radial_progressive_pixelate</code></th><td><code>fun(options?: <a href="#api-RadialProgressivePixelateEffectOptions">RadialProgressivePixelateEffectOptions</a>): <a href="#api-RadialProgressivePixelateEffect">RadialProgressivePixelateEffect</a></code></td></tr>
<tr><th scope="row"><code>region_blur</code></th><td><code>fun(options?: <a href="#api-RegionBlurEffectOptions">RegionBlurEffectOptions</a>): <a href="#api-RegionBlurEffect">RegionBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>ripple</code></th><td><code>fun(options?: <a href="#api-RippleEffectOptions">RippleEffectOptions</a>): <a href="#api-RippleEffect">RippleEffect</a></code></td></tr>
<tr><th scope="row"><code>roughen_edges</code></th><td><code>fun(options?: <a href="#api-RoughenEdgesEffectOptions">RoughenEdgesEffectOptions</a>): <a href="#api-RoughenEdgesEffect">RoughenEdgesEffect</a></code></td></tr>
<tr><th scope="row"><code>shadows_highlights</code></th><td><code>fun(options?: <a href="#api-ShadowsHighlightsEffectOptions">ShadowsHighlightsEffectOptions</a>): <a href="#api-ShadowsHighlightsEffect">ShadowsHighlightsEffect</a></code></td></tr>
<tr><th scope="row"><code>sharpen</code></th><td><code>fun(options?: <a href="#api-SharpenEffectOptions">SharpenEffectOptions</a>): <a href="#api-SharpenEffect">SharpenEffect</a></code></td></tr>
<tr><th scope="row"><code>shine</code></th><td><code>fun(options?: <a href="#api-ShineEffectOptions">ShineEffectOptions</a>): <a href="#api-ShineEffect">ShineEffect</a></code></td></tr>
<tr><th scope="row"><code>shrinkwrap</code></th><td><code>fun(options?: <a href="#api-ShrinkwrapEffectOptions">ShrinkwrapEffectOptions</a>): <a href="#api-ShrinkwrapEffect">ShrinkwrapEffect</a></code></td></tr>
<tr><th scope="row"><code>slit_scan</code></th><td><code>fun(options?: <a href="#api-SlitScanEffectOptions">SlitScanEffectOptions</a>): <a href="#api-SlitScanEffect">SlitScanEffect</a></code></td></tr>
<tr><th scope="row"><code>speckle</code></th><td><code>fun(options?: <a href="#api-SpeckleEffectOptions">SpeckleEffectOptions</a>): <a href="#api-SpeckleEffect">SpeckleEffect</a></code></td></tr>
<tr><th scope="row"><code>starburst</code></th><td><code>fun(options?: <a href="#api-StarburstEffectOptions">StarburstEffectOptions</a>): <a href="#api-StarburstEffect">StarburstEffect</a></code></td></tr>
<tr><th scope="row"><code>starburst_glow</code></th><td><code>fun(options?: <a href="#api-StarburstGlowEffectOptions">StarburstGlowEffectOptions</a>): <a href="#api-StarburstGlowEffect">StarburstGlowEffect</a></code></td></tr>
<tr><th scope="row"><code>starburst_stripes</code></th><td><code>fun(options?: <a href="#api-StarburstStripesEffectOptions">StarburstStripesEffectOptions</a>): <a href="#api-StarburstStripesEffect">StarburstStripesEffect</a></code></td></tr>
<tr><th scope="row"><code>stutter</code></th><td><code>fun(options?: <a href="#api-StutterEffectOptions">StutterEffectOptions</a>): <a href="#api-StutterEffect">StutterEffect</a></code></td></tr>
<tr><th scope="row"><code>swirl</code></th><td><code>fun(options?: <a href="#api-SwirlEffectOptions">SwirlEffectOptions</a>): <a href="#api-SwirlEffect">SwirlEffect</a></code></td></tr>
<tr><th scope="row"><code>thermal_vision</code></th><td><code>fun(options?: <a href="#api-ThermalVisionEffectOptions">ThermalVisionEffectOptions</a>): <a href="#api-ThermalVisionEffect">ThermalVisionEffect</a></code></td></tr>
<tr><th scope="row"><code>time_displace</code></th><td><code>fun(options?: <a href="#api-TimeDisplaceEffectOptions">TimeDisplaceEffectOptions</a>): <a href="#api-TimeDisplaceEffect">TimeDisplaceEffect</a></code></td></tr>
<tr><th scope="row"><code>tint</code></th><td><code>fun(options?: <a href="#api-TintEffectOptions">TintEffectOptions</a>): <a href="#api-TintEffect">TintEffect</a></code></td></tr>
<tr><th scope="row"><code>trail</code></th><td><code>fun(options?: <a href="#api-TrailEffectOptions">TrailEffectOptions</a>): <a href="#api-TrailEffect">TrailEffect</a></code></td></tr>
<tr><th scope="row"><code>tv_signal_off</code></th><td><code>fun(options?: <a href="#api-TvSignalOffEffectOptions">TvSignalOffEffectOptions</a>): <a href="#api-TvSignalOffEffect">TvSignalOffEffect</a></code></td></tr>
<tr><th scope="row"><code>vibrance</code></th><td><code>fun(options?: <a href="#api-VibranceEffectOptions">VibranceEffectOptions</a>): <a href="#api-VibranceEffect">VibranceEffect</a></code></td></tr>
<tr><th scope="row"><code>vignette</code></th><td><code>fun(options?: <a href="#api-VignetteEffectOptions">VignetteEffectOptions</a>): <a href="#api-VignetteEffect">VignetteEffect</a></code></td></tr>
<tr><th scope="row"><code>white_balance</code></th><td><code>fun(options?: <a href="#api-WhiteBalanceEffectOptions">WhiteBalanceEffectOptions</a>): <a href="#api-WhiteBalanceEffect">WhiteBalanceEffect</a></code></td></tr>
<tr><th scope="row"><code>zoom_blur</code></th><td><code>fun(options?: <a href="#api-ZoomBlurEffectOptions">ZoomBlurEffectOptions</a>): <a href="#api-ZoomBlurEffect">ZoomBlurEffect</a></code></td></tr>
<tr><th scope="row"><code>terrazzo</code></th><td><code>fun(options?: <a href="#api-TerrazzoOptions">TerrazzoOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#terrazzo">Rendered example</a></td></tr>
<tr><th scope="row"><code>cross_stitch</code></th><td><code>fun(options?: <a href="#api-CrossStitchOptions">CrossStitchOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#cross_stitch">Rendered example</a></td></tr>
<tr><th scope="row"><code>basket_weave</code></th><td><code>fun(options?: <a href="#api-BasketWeaveOptions">BasketWeaveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#basket_weave">Rendered example</a></td></tr>
<tr><th scope="row"><code>linocut</code></th><td><code>fun(options?: <a href="#api-LinocutOptions">LinocutOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#linocut">Rendered example</a></td></tr>
<tr><th scope="row"><code>newsprint</code></th><td><code>fun(options?: <a href="#api-NewsprintOptions">NewsprintOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#newsprint">Rendered example</a></td></tr>
<tr><th scope="row"><code>stained_glass</code></th><td><code>fun(options?: <a href="#api-StainedGlassOptions">StainedGlassOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-materials/#stained_glass">Rendered example</a></td></tr>
<tr><th scope="row"><code>kaleidoscope</code></th><td><code>fun(options?: <a href="#api-KaleidoscopeOptions">KaleidoscopeOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#kaleidoscope">Rendered example</a></td></tr>
<tr><th scope="row"><code>accordion</code></th><td><code>fun(options?: <a href="#api-AccordionOptions">AccordionOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#accordion">Rendered example</a></td></tr>
<tr><th scope="row"><code>magnifying_glass</code></th><td><code>fun(options?: <a href="#api-MagnifyingGlassOptions">MagnifyingGlassOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#magnifying_glass">Rendered example</a></td></tr>
<tr><th scope="row"><code>slit_stretch</code></th><td><code>fun(options?: <a href="#api-SlitStretchOptions">SlitStretchOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#slit_stretch">Rendered example</a></td></tr>
<tr><th scope="row"><code>broken_mirror</code></th><td><code>fun(options?: <a href="#api-BrokenMirrorOptions">BrokenMirrorOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#broken_mirror">Rendered example</a></td></tr>
<tr><th scope="row"><code>paper_shred</code></th><td><code>fun(options?: <a href="#api-PaperShredOptions">PaperShredOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-motion/#paper_shred">Rendered example</a></td></tr>
<tr><th scope="row"><code>fireworks</code></th><td><code>fun(options?: <a href="#api-FireworksOptions">FireworksOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#fireworks">Rendered example</a></td></tr>
<tr><th scope="row"><code>explosion</code></th><td><code>fun(options?: <a href="#api-ExplosionOptions">ExplosionOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#explosion">Rendered example</a></td></tr>
<tr><th scope="row"><code>glass_break</code></th><td><code>fun(options?: <a href="#api-GlassBreakOptions">GlassBreakOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#glass_break">Rendered example</a></td></tr>
<tr><th scope="row"><code>shockwave</code></th><td><code>fun(options?: <a href="#api-ShockwaveOptions">ShockwaveOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#shockwave">Rendered example</a></td></tr>
<tr><th scope="row"><code>confetti_burst</code></th><td><code>fun(options?: <a href="#api-ConfettiBurstOptions">ConfettiBurstOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#confetti_burst">Rendered example</a></td></tr>
<tr><th scope="row"><code>glitter_burst</code></th><td><code>fun(options?: <a href="#api-GlitterBurstOptions">GlitterBurstOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#glitter_burst">Rendered example</a></td></tr>
<tr><th scope="row"><code>lens_flash</code></th><td><code>fun(options?: <a href="#api-LensFlashOptions">LensFlashOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#lens_flash">Rendered example</a></td></tr>
<tr><th scope="row"><code>paper_tear</code></th><td><code>fun(options?: <a href="#api-PaperTearOptions">PaperTearOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#paper_tear">Rendered example</a></td></tr>
<tr><th scope="row"><code>pixel_scatter</code></th><td><code>fun(options?: <a href="#api-PixelScatterOptions">PixelScatterOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#pixel_scatter">Rendered example</a></td></tr>
<tr><th scope="row"><code>sticker_peel</code></th><td><code>fun(options?: <a href="#api-StickerPeelOptions">StickerPeelOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#sticker_peel">Rendered example</a></td></tr>
<tr><th scope="row"><code>tile_reveal</code></th><td><code>fun(options?: <a href="#api-TileRevealOptions">TileRevealOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#tile_reveal">Rendered example</a></td></tr>
<tr><th scope="row"><code>prism_split</code></th><td><code>fun(options?: <a href="#api-PrismSplitOptions">PrismSplitOptions</a>): <a href="#api-NativeEffect">NativeEffect</a></code><br><a href="/layercake/docs/demo-effects-one-shot/#prism_split">Rendered example</a></td></tr>
</tbody></table>
</details>

<details id="api-EffectDescriptor"><summary><code>EffectDescriptor</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-NativeEffect"><summary><code>NativeEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>params</code></th><td><code>table&lt;string, <a href="/layercake/docs/filters-and-shaders/#api-ShaderParameter">ShaderParameter</a>|<a href="/layercake/docs/text-and-geometry/#api-PathGeometry">PathGeometry</a>|<a href="#api-BurstOutline">BurstOutline</a>|false&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-BurstShape"><summary><code>BurstShape</code></summary>
<p>A detached <code>Layercake.add</code> definition or an attached <a href="/layercake/docs/scene-and-nodes/#draw-a-primitive">line, rectangle, ellipse, polygon, star, or path</a>. Pass a group to use several outlines in one burst. A group can contain these primitives and other groups. You can also supply a <a href="/layercake/docs/text-and-geometry/#api-PathGeometry"><code>PathGeometry</code></a> with positive length.</p>
<p>The effect samples the outline when you assign it, preserving the relative placement, rotation, and scale of children in a group. Reassign <code>shape</code> with <code>node:set_effect_params</code> after editing the geometry. See the <a href="/layercake/docs/demo-effects-one-shot/#fireworks">shaped burst examples</a>.</p>
</details>

<details id="api-BurstOutline"><summary><code>BurstOutline</code></summary>
<p>The local geometry retained in a native effect descriptor when you supply a primitive or group as <code>shape</code>. A group stores the outlines of its children. Pass a <a href="#api-BurstShape"><code>BurstShape</code></a> to the factory or <code>node:set_effect_params</code>.</p>
</details>

## Effect types A–D

<details id="api-AccordionOptions"><summary><code>AccordionOptions</code></summary>
<p>Set <code>folds</code> to the number of vertical pleats. A <code>compression</code> of 0.4 lets the image contract by up to 40% of its width. <a href="/layercake/docs/demo-effects-motion/#accordion">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>folds?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>compression?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.38.</td></tr>
<tr><th scope="row"><code>perspective?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-AlphaDilateEffect"><summary><code>AlphaDilateEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;alpha-dilate&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AlphaDilateEffectOptions"><summary><code>AlphaDilateEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-AlphaErodeEffect"><summary><code>AlphaErodeEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;alpha-erode&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AlphaErodeEffectOptions"><summary><code>AlphaErodeEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-AnaglyphEffect"><summary><code>AnaglyphEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;anaglyph&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;eye-separation&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>convergence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>red?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>[&quot;ghost-suppression&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-AnaglyphEffectOptions"><summary><code>AnaglyphEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>eye_separation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>convergence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>red?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>ghost_suppression?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-AnamorphicFlareOptions"><summary><code>AnamorphicFlareOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#anamorphic_flare">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 64.0.</td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.45,0.75,1.0}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ApertureTilesOptions"><summary><code>ApertureTilesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#aperture_tiles">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 36.0.</td></tr>
<tr><th scope="row"><code>blades?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>opening?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>spin?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ArcWeldOptions"><summary><code>ArcWeldOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#arc_weld">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.</td></tr>
<tr><th scope="row"><code>sparks?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>heat?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>cooling?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>seam?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.38,0.46,0.53}.</td></tr>
<tr><th scope="row"><code>hot_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.89,0.64}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1031.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-AsciiMonoOptions"><summary><code>AsciiMonoOptions</code></summary>
<p>Draws a black-and-white image with ASCII characters, from the lightest marks to the densest.</p>
<p><a href="/layercake/docs/demo-effects-patterns/#ascii_mono">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 16.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>exposure?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>gamma?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>dither?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>invert?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 293.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-AsciiMosaicOptions"><summary><code>AsciiMosaicOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#ascii_mosaic">Rendered example</a></p>
<p>Draws the image with ASCII characters. Brightness determines which character appears at each point, and each character keeps the original color.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>change?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 163.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BasketWeaveOptions"><summary><code>BasketWeaveOptions</code></summary>
<p>Set <code>angle</code> in degrees to rotate the weave. Increase <code>relief</code> to deepen the shadows where the reeds cross. <a href="/layercake/docs/demo-effects-materials/#basket_weave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>warmth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 523.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BevelLightOptions"><summary><code>BevelLightOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#bevel_light">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .8.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .35.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BinaryStreamOptions"><summary><code>BinaryStreamOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#binary_stream">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>flow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 461.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BlueprintScanOptions"><summary><code>BlueprintScanOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#blueprint_scan">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>grid?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>ink?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.3,0.85,1.0}.</td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BlurEffect"><summary><code>BlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;blur&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-BlurEffectOptions"><summary><code>BlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-BraidedStreamOptions"><summary><code>BraidedStreamOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#braided_stream">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 80.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.28.</td></tr>
<tr><th scope="row"><code>meander?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>foam?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.35,0.85,1.0}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 647.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BrokenMirrorOptions"><summary><code>BrokenMirrorOptions</code></summary>
<p>Set <code>offset</code> in pixels to move each pane’s reflection and <code>rotation</code> in degrees to control its swing. <a href="/layercake/docs/demo-effects-motion/#broken_mirror">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 58.0.</td></tr>
<tr><th scope="row"><code>offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 569.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BrushedSteelOptions"><summary><code>BrushedSteelOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#brushed_steel">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>brush_scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>metallic?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>highlight?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 239.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-BurningFireOptions"><summary><code>BurningFireOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#burning_fire">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 36.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>wind?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>gust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>gust_frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>gust_duration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.24,0.025}.</td></tr>
<tr><th scope="row"><code>core_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.98,0.86}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 853.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ByteBlocksOptions"><summary><code>ByteBlocksOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#byte_blocks">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 20.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>packing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>pulse?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CandyStripesOptions"><summary><code>CandyStripesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#candy_stripes">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 35.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.85,0.04,0.12}.</td></tr>
</tbody></table>
</details>

<details id="api-CarbonFiberOptions"><summary><code>CarbonFiberOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#carbon_fiber">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 45.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.12,0.14,0.16}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CausticLightOptions"><summary><code>CausticLightOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#caustic_light">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 50.0.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .75.</td></tr>
<tr><th scope="row"><code>sharpness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {.45,.9,1.0}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .14.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 71.0.</td></tr>
</tbody></table>
</details>

<details id="api-ChainDriveOptions"><summary><code>ChainDriveOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#chain_drive">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.</td></tr>
<tr><th scope="row"><code>link_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 20.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.61,0.68,0.76}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.91,0.95,1}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1039.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ChainMailOptions"><summary><code>ChainMailOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#chain_mail">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.13.</td></tr>
<tr><th scope="row"><code>overlap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 263.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ChainsOptions"><summary><code>ChainsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#chains">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>animation?</code></th><td><code>&#x27;appear&#x27;|&#x27;disappear&#x27;|&#x27;static&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Default: &#x27;appear&#x27;.</td></tr>
<tr><th scope="row"><code>disappear_direction?</code></th><td><code>&#x27;backwards&#x27;|&#x27;forwards&#x27;|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td><td>Default: &#x27;backwards&#x27;.</td></tr>
<tr><th scope="row"><code>at?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>duration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.</td></tr>
<tr><th scope="row"><code>chain_count?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Default: 4.</td></tr>
<tr><th scope="row"><code>link_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;integer&gt;</code></td><td>Default: 23.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.3803921568627451,0.35294117647058826,0.3137254901960784}.</td></tr>
<tr><th scope="row"><code>rust_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.6,0.2784313725490196,0.13333333333333333}.</td></tr>
<tr><th scope="row"><code>highlight_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.8235294117647058,0.7607843137254902,0.6588235294117647}.</td></tr>
<tr><th scope="row"><code>rust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ChaseLightsOptions"><summary><code>ChaseLightsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#chase_lights">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.</td></tr>
<tr><th scope="row"><code>bulb_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.</td></tr>
<tr><th scope="row"><code>chase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>flicker?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.83,0.36}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.33,0.48}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1033.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ChromaticBreathOptions"><summary><code>ChromaticBreathOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#chromatic_breath">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>separation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ChromaticRingsOptions"><summary><code>ChromaticRingsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#chromatic_rings">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 42.</td></tr>
<tr><th scope="row"><code>eccentricity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>wave?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>colorize?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>first_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.1,0.4}.</td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.05,0.8,1}.</td></tr>
<tr><th scope="row"><code>third_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.82,0.12}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.14.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-CircuitTraceOptions"><summary><code>CircuitTraceOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#circuit_trace">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>nodes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.3,1.0,0.65}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 131.0.</td></tr>
</tbody></table>
</details>

<details id="api-ClipCircleEffect"><summary><code>ClipCircleEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;clip-circle&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipCircleEffectOptions"><summary><code>ClipCircleEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipRectangleEffect"><summary><code>ClipRectangleEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;clip-rectangle&#x27;</code></td></tr>
<tr><th scope="row"><code>left</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>top</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>right</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bottom</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipRectangleEffectOptions"><summary><code>ClipRectangleEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>left?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>top?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>right?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>bottom?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipShapeEffect"><summary><code>ClipShapeEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;clip-shape&#x27;</code></td></tr>
<tr><th scope="row"><code>path</code></th><td><code>number[][]</code></td></tr>
<tr><th scope="row"><code>feather</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ClipShapeEffectOptions"><summary><code>ClipShapeEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>path</code></th><td><code>number[][]</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-CmykPressOptions"><summary><code>CmykPressOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#cmyk_press">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>registration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>dot_gain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>ink_density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 15.0.</td></tr>
<tr><th scope="row"><code>paper?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ColorEffect"><summary><code>ColorEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;color&#x27;</code></td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>saturation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>hue?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-ColorEffectOptions"><summary><code>ColorEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>saturation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>hue?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ColorKeyEffect"><summary><code>ColorKeyEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;color-key&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;key-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>similarity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>smoothness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;spill-suppression&quot;]?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ColorKeyEffectOptions"><summary><code>ColorKeyEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>key_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>similarity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>smoothness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>spill_suppression?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ConfettiBurstOptions"><summary><code>ConfettiBurstOptions</code></summary>
<p>A spray of colorful paper shoots upward, tumbles, and falls away. <a href="/layercake/docs/demo-effects-one-shot/#confetti_burst">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>shape?</code></th><td><code><a href="#api-BurstShape">BurstShape</a>|false</code></td><td>Outline for the paper pieces. Set to <code>false</code> to restore the standard burst.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1105.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#f25575</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#71deff</code>.</td></tr>
</tbody></table>
</details>

<details id="api-ConstellationOptions"><summary><code>ConstellationOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#constellation">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.0.</td></tr>
<tr><th scope="row"><code>links?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 347.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ContourSonarOptions"><summary><code>ContourSonarOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#contour_sonar">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>fade?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.38,0.95,0.8}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.82,1,0.96}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1049.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-CrackedGlazeOptions"><summary><code>CrackedGlazeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#cracked_glaze">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>cell_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 36.0.</td></tr>
<tr><th scope="row"><code>growth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .45.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -130.0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .18.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 59.0.</td></tr>
</tbody></table>
</details>

<details id="api-CrossStitchOptions"><summary><code>CrossStitchOptions</code></summary>
<p>Set <code>size</code> in pixels for the stitch grid. The thread diameter is <code>thickness</code> times the cell size. <a href="/layercake/docs/demo-effects-materials/#cross_stitch">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.24.</td></tr>
<tr><th scope="row"><code>sheen?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>cloth_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.94,0.86,0.74}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CrosshatchOptions"><summary><code>CrosshatchOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#crosshatch">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>layers?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 30.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CrtDisplayOptions"><summary><code>CrtDisplayOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#crt_display">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>curvature?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>scanlines?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>mask?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>roll?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.25.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CrtEffect"><summary><code>CrtEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;crt&#x27;</code></td></tr>
<tr><th scope="row"><code>curvature?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>scanlines?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>vignette?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CrtEffectOptions"><summary><code>CrtEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>curvature?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>scanlines?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>vignette?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-CushionOptions"><summary><code>CushionOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#cushion">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>inflation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>zoom?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.92.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CutCrystalOptions"><summary><code>CutCrystalOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#cut_crystal">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 40.0.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>dispersion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 137.0.</td></tr>
</tbody></table>
</details>

<details id="api-CyanotypeOptions"><summary><code>CyanotypeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#cyanotype">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>exposure?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>develop?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.03,0.2,0.55}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 179.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-CylindricalWrapOptions"><summary><code>CylindricalWrapOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#cylindrical_wrap">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.42.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.14.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-DamageFlashOptions"><summary><code>DamageFlashOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#damage_flash">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>force?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>shake?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.13,0.08}.</td></tr>
<tr><th scope="row"><code>scanlines?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-DashedOutlineOptions"><summary><code>DashedOutlineOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#dashed_outline">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>stroke_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.</td></tr>
<tr><th scope="row"><code>dash_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>dash_length?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.</td></tr>
<tr><th scope="row"><code>gap_length?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>dash_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,1,1}.</td></tr>
<tr><th scope="row"><code>dash_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.06274509803921569,0.09411764705882353,0.15294117647058825}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 36.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-DataPacketsOptions"><summary><code>DataPacketsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#data_packets">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>packet_length?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 467.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>


<details id="api-DiffractionSpikesOptions"><summary><code>DiffractionSpikesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#diffraction_spikes">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.85,0.6}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-DisplacementEffect"><summary><code>DisplacementEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;displacement&#x27;</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DisplacementEffectOptions"><summary><code>DisplacementEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-DotOrbitOptions"><summary><code>DotOrbitOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#dot_orbit">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>orbit?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.23.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>scatter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 173.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-DragonEmbersOptions"><summary><code>DragonEmbersOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#dragon_embers">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 38.</td></tr>
<tr><th scope="row"><code>cracks?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.07.</td></tr>
<tr><th scope="row"><code>heat?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 571.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>charring?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
</tbody></table>
</details>

<details id="api-DropShadowEffect"><summary><code>DropShadowEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;drop-shadow&#x27;</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DropShadowEffectOptions"><summary><code>DropShadowEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-DuotoneEffect"><summary><code>DuotoneEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;duotone&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;shadow-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;highlight-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-DuotoneEffectOptions"><summary><code>DuotoneEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>shadow_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>highlight_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

## Effect types E–H

<details id="api-EchoEffect"><summary><code>EchoEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;echo&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;offset-x&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;offset-y&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EchoEffectOptions"><summary><code>EchoEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>offset_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>offset_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-EchoRotateOptions"><summary><code>EchoRotateOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#echo_rotate">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>echoes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-EchoZoomOptions"><summary><code>EchoZoomOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#echo_zoom">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>zoom?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>echoes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-EdgeCurrentOptions"><summary><code>EdgeCurrentOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#edge_current">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>pulse_length?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .18.</td></tr>
<tr><th scope="row"><code>pulses?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {.25,.85,1.0}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .2.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-EdgeDetectEffect"><summary><code>EdgeDetectEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;edge-detect&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EdgeDetectEffectOptions"><summary><code>EdgeDetectEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-EmbossEffect"><summary><code>EmbossEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;emboss&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-EmbossEffectOptions"><summary><code>EmbossEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-EmbroideredStitchOptions"><summary><code>EmbroideredStitchOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#embroidered_stitch">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>stitch_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>thread_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .22.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>variation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .25.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -35.0.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -130.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 79.0.</td></tr>
</tbody></table>
</details>

<details id="api-EngravingOptions"><summary><code>EngravingOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#engraving">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -35.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -130.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ExplosionOptions"><summary><code>ExplosionOptions</code></summary>
<p>A bright ignition gives way to billowing flame and smoke. <a href="/layercake/docs/demo-effects-one-shot/#explosion">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1102.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#ff6535</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#fff2a2</code>.</td></tr>
</tbody></table>
</details>

<details id="api-ExposureEffect"><summary><code>ExposureEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;exposure&#x27;</code></td></tr>
<tr><th scope="row"><code>stops?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ExposureEffectOptions"><summary><code>ExposureEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>stops?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FiberOpticsOptions"><summary><code>FiberOpticsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#fiber_optics">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>focus?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 523.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-FilmBurnEffect"><summary><code>FilmBurnEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;film-burn&#x27;</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;core-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>origin?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;|&#x27;top&#x27;|&#x27;bottom&#x27;</code></td></tr>
<tr><th scope="row"><code>canvas?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FilmBurnEffectOptions"><summary><code>FilmBurnEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>time?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>core_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>origin?</code></th><td><code>&#x27;left&#x27;|&#x27;right&#x27;|&#x27;top&#x27;|&#x27;bottom&#x27;</code></td></tr>
<tr><th scope="row"><code>canvas?</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FireworksOptions"><summary><code>FireworksOptions</code></summary>
<p>Rockets launch and burst together using the same <code>progress</code>. <a href="/layercake/docs/demo-effects-one-shot/#fireworks">Rendered examples</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>count?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Number of rockets. Rounded to the nearest integer and clamped to 1–8. Default 1.</td></tr>
<tr><th scope="row"><code>shape?</code></th><td><code><a href="#api-BurstShape">BurstShape</a>|false</code></td><td>Outline for the sparks from each rocket. Set to <code>false</code> to restore the standard burst.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal center of the display from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Burst height from 0 at the top to 1 at the bottom. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1101.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#56dcff</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#ffbd60</code>.</td></tr>
</tbody></table>
</details>

<details id="api-FisheyeEffect"><summary><code>FisheyeEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;fisheye&#x27;</code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FisheyeEffectOptions"><summary><code>FisheyeEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FlagWaveOptions"><summary><code>FlagWaveOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#flag_wave">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>wavelength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 72.0.</td></tr>
<tr><th scope="row"><code>flutter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-FlipDiscsOptions"><summary><code>FlipDiscsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#flip_discs">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 20.0.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 353.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-FlutedGlassOptions"><summary><code>FlutedGlassOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#fluted_glass">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>rib_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>dispersion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>highlight?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-FocusOrbitOptions"><summary><code>FocusOrbitOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#focus_orbit">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>blur?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>orbit?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.14.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-FocusRevealOptions"><summary><code>FocusRevealOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-one-shot/#focus_reveal">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.58.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>blur?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>edge_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.025.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.40.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>edge_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.42, 0.90, 0.94}.</td></tr>
<tr><th scope="row"><code>haze_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.79, 0.51}.</td></tr>
</tbody></table>
</details>

<details id="api-FoilGlideOptions"><summary><code>FoilGlideOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#foil_glide">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>position?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.58.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -25.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>bands?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.0.</td></tr>
<tr><th scope="row"><code>ripple?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.03.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.10.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>pearl?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.98, 0.90}.</td></tr>
<tr><th scope="row"><code>gold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0, 0.70, 0.29}.</td></tr>
<tr><th scope="row"><code>violet?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.62, 0.48, 0.95}.</td></tr>
<tr><th scope="row"><code>cyan?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.34, 0.94, 1.0}.</td></tr>
</tbody></table>
</details>

<details id="api-FrameBlendEffect"><summary><code>FrameBlendEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;frame-blend&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FrameBlendEffectOptions"><summary><code>FrameBlendEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FrayedFabricOptions"><summary><code>FrayedFabricOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#frayed_fabric">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1199.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>strand_length?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>wind?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>gust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.92,0.84,0.66}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.57,0.4,0.24}.</td></tr>
</tbody></table>
</details>

<details id="api-FreezeEffect"><summary><code>FreezeEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;freeze&#x27;</code></td></tr>
<tr><th scope="row"><code>frame?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-FreezeEffectOptions"><summary><code>FreezeEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>frame?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-FrostedGlassOptions"><summary><code>FrostedGlassOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#frosted_glass">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>diffusion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>grain_scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>frost?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 13.0.</td></tr>
</tbody></table>
</details>

<details id="api-GlassBreakOptions"><summary><code>GlassBreakOptions</code></summary>
<p>Cracks spread from the point of impact. The glass separates into shards that spin and fall out of the frame. <a href="/layercake/docs/demo-effects-one-shot/#glass_break">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1103.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#9cd1ff</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#ebf7ff</code>.</td></tr>
</tbody></table>
</details>

<details id="api-GlassOrbOptions"><summary><code>GlassOrbOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#glass_orb">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.24.</td></tr>
<tr><th scope="row"><code>magnify?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.8.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>orbit?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-GlassTilesOptions"><summary><code>GlassTilesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#glass_tiles">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .18.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>dispersion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 73.0.</td></tr>
</tbody></table>
</details>

<details id="api-GlitchBorderOptions"><summary><code>GlitchBorderOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#glitch_border">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.</td></tr>
<tr><th scope="row"><code>block_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>displacement?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.</td></tr>
<tr><th scope="row"><code>rgb_split?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.28627450980392155,0.9019607843137255,0.8823529411764706}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 89.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-GlitchEffect"><summary><code>GlitchEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;glitch&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;block-size&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;slice-count&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>displacement?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;rgb-split&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-GlitchEffectOptions"><summary><code>GlitchEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>block_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>slice_count?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>displacement?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>rgb_split?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-GlitterBurstOptions"><summary><code>GlitterBurstOptions</code></summary>
<p>Tiny points of glitter scatter outward and twinkle as they fade. <a href="/layercake/docs/demo-effects-one-shot/#glitter_burst">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1113.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#ea75d1</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#ffe99d</code>.</td></tr>
</tbody></table>
</details>

<details id="api-GlitterCoatOptions"><summary><code>GlitterCoatOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#glitter_coat">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>sharpness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.9,0.65}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 149.0.</td></tr>
</tbody></table>
</details>

<details id="api-GlowEffect"><summary><code>GlowEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;glow&#x27;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-GlowEffectOptions"><summary><code>GlowEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-GlyphRainOptions"><summary><code>GlyphRainOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#glyph_rain">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 211.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-GodRaysOptions"><summary><code>GodRaysOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#god_rays">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 72.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>shimmer?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.8941176470588236,0.6392156862745098}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 79.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-GrainEffect"><summary><code>GrainEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;grain&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-GrainEffectOptions"><summary><code>GrainEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-GridlinesEffect"><summary><code>GridlinesEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;gridlines&#x27;</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-GridlinesEffectOptions"><summary><code>GridlinesEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-GrowingVinesOptions"><summary><code>GrowingVinesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#growing_vines">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>growth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.6.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.</td></tr>
<tr><th scope="row"><code>leaf_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>curl?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.22,0.58,0.16}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 863.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-HalationOptions"><summary><code>HalationOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#halation">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.24,0.08}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-HalftoneEffect"><summary><code>HalftoneEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;halftone&#x27;</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-HalftoneEffectOptions"><summary><code>HalftoneEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-HandheldOptions"><summary><code>HandheldOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#handheld">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>dither?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>response?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.65,0.8,0.3}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-HeartbeatOptions"><summary><code>HeartbeatOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#heartbeat">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.2,1,0.55}.</td></tr>
<tr><th scope="row"><code>variation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>rhythm?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 443.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-HeatHazeOptions"><summary><code>HeatHazeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#heat_haze">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.0.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>falloff?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .3.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -90.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 43.0.</td></tr>
</tbody></table>
</details>

<details id="api-HerringboneOptions"><summary><code>HerringboneOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#herringbone">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 271.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-HexReliefOptions"><summary><code>HexReliefOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#hex_relief">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 26.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>rim?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 25.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-HolographicFoilOptions"><summary><code>HolographicFoilOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#holographic_foil">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -35.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .8.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 11.0.</td></tr>
</tbody></table>
</details>

## Effect types I–M

<details id="api-InnerShadowEffect"><summary><code>InnerShadowEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;inner-shadow&#x27;</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-InnerShadowEffectOptions"><summary><code>InnerShadowEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-InvertEffect"><summary><code>InvertEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;invert&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-InvertEffectOptions"><summary><code>InvertEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-JellyOptions"><summary><code>JellyOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#jelly">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>stretch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>wobble?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .035.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>damping?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-KaleidoscopeOptions"><summary><code>KaleidoscopeOptions</code></summary>
<p>Choose 2–32 mirrored wedge pairs with <code>sectors</code>. Set <code>angle</code> in degrees to choose the starting slice. <a href="/layercake/docs/demo-effects-motion/#kaleidoscope">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>sectors?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>zoom?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.15.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 15.0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-KnifeCutsOptions"><summary><code>KnifeCutsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#knife_cuts">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>lift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -15.0.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 383.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LacquerOptions"><summary><code>LacquerOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#lacquer">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>curvature?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -30.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.98,0.95}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 127.0.</td></tr>
</tbody></table>
</details>

<details id="api-LaserRasterOptions"><summary><code>LaserRasterOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#laser_raster">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.2,1.0,0.6}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LavaStreamOptions"><summary><code>LavaStreamOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#lava_stream">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.</td></tr>
<tr><th scope="row"><code>crust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.48.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>heat?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>bubbles?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.25098039215686274,0.023529411764705882}.</td></tr>
<tr><th scope="row"><code>hot_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.9490196078431372,0.45098039215686275}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 41.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-LcdCellsOptions"><summary><code>LcdCellsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#lcd_cells">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>grid?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>response?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LedMatrixOptions"><summary><code>LedMatrixOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#led_matrix">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .38.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .4.</td></tr>
<tr><th scope="row"><code>scan?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .35.</td></tr>
<tr><th scope="row"><code>scan_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .18.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .3.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LensFlareEffect"><summary><code>LensFlareEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;lens-flare&#x27;</code></td></tr>
<tr><th scope="row"><code>radius</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>strength</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LensFlareEffectOptions"><summary><code>LensFlareEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LensFlashOptions"><summary><code>LensFlashOptions</code></summary>
<p>A flash blooms into lens streaks and colored reflections, then fades. <a href="/layercake/docs/demo-effects-one-shot/#lens_flash">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1114.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#ffa24a</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#fff1cd</code>.</td></tr>
</tbody></table>
</details>

<details id="api-LenticularTiltOptions"><summary><code>LenticularTiltOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#lenticular_tilt">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>shift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>ridge?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LevelsEffect"><summary><code>LevelsEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;levels&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;input-black&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;input-white&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gamma?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;output-black&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;output-white&quot;]?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LevelsEffectOptions"><summary><code>LevelsEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>input_black?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>input_white?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>gamma?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>output_black?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>output_white?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LightLeakEffect"><summary><code>LightLeakEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;light-leak&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>falloff?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;second-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LightLeakEffectOptions"><summary><code>LightLeakEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>falloff?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LightTrailEffect"><summary><code>LightTrailEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;light-trail&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>distance?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-LightTrailEffectOptions"><summary><code>LightTrailEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>threshold?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>direction?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>distance?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LightningOptions"><summary><code>LightningOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#lightning">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.25.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>branching?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>flicker?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.25,0.65,1}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 859.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>envelope?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-LineWaveOptions"><summary><code>LineWaveOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#line_wave">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 80.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LinearProgressiveBlurEffect"><summary><code>LinearProgressiveBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;linear-progressive-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LinearProgressiveBlurEffectOptions"><summary><code>LinearProgressiveBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LinearProgressivePixelateEffect"><summary><code>LinearProgressivePixelateEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;linear-progressive-pixelate&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;pixel-size&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LinearProgressivePixelateEffectOptions"><summary><code>LinearProgressivePixelateEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>pixel_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>start?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;end&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LinocutOptions"><summary><code>LinocutOptions</code></summary>
<p>Space the cuts with <code>spacing</code> in pixels and bend them with <code>warp</code>. Bright areas of the source produce wider cuts. <a href="/layercake/docs/demo-effects-materials/#linocut">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 9.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -30.0.</td></tr>
<tr><th scope="row"><code>warp?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.25.</td></tr>
<tr><th scope="row"><code>ink_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.08,0.13,0.21}.</td></tr>
<tr><th scope="row"><code>paper_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.89,0.69}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 541.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LiquidChromeOptions"><summary><code>LiquidChromeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#liquid_chrome">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 64.0.</td></tr>
<tr><th scope="row"><code>flow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>reflectivity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .8.</td></tr>
<tr><th scope="row"><code>color_retention?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {.78,.88,1.0}.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 61.0.</td></tr>
</tbody></table>
</details>

<details id="api-LiquidContoursEffect"><summary><code>LiquidContoursEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;liquid-contours&#x27;</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>background?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LiquidContoursEffectOptions"><summary><code>LiquidContoursEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>background?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-LiquidWarpOptions"><summary><code>LiquidWarpOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#liquid_warp">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 60.0.</td></tr>
<tr><th scope="row"><code>distortion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>complexity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 167.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LogicGatesOptions"><summary><code>LogicGatesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#logic_gates">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 40.</td></tr>
<tr><th scope="row"><code>weight?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>activity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 541.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-LuggageTagsOptions"><summary><code>LuggageTagsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#luggage_tags">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 36.0.</td></tr>
<tr><th scope="row"><code>swing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>string_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>hole?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>wear?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 433.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-LutEffect"><summary><code>LutEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;lut&#x27;</code></td></tr>
<tr><th scope="row"><code>content</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-LutEffectOptions"><summary><code>LutEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>content</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-MagnifyingGlassOptions"><summary><code>MagnifyingGlassOptions</code></summary>
<p>Set <code>orbit = 0</code> to hold the lens at <code>center_x</code> and <code>center_y</code>. The radius is a fraction of the shorter side. <a href="/layercake/docs/demo-effects-motion/#magnifying_glass">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.24.</td></tr>
<tr><th scope="row"><code>zoom?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.1.</td></tr>
<tr><th scope="row"><code>orbit?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>rim?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-MarkerOutlineOptions"><summary><code>MarkerOutlineOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#marker_outline">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 20.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>wobble?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.1607843137254902,0.20392156862745098,0.23137254901960785}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 23.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-MicrochipOptions"><summary><code>MicrochipOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#microchip">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.</td></tr>
<tr><th scope="row"><code>pins?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>etch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 521.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-MoneyFlowOptions"><summary><code>MoneyFlowOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#money_flow">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.</td></tr>
<tr><th scope="row"><code>bill_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 26.</td></tr>
<tr><th scope="row"><code>coin_ratio?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.9.</td></tr>
<tr><th scope="row"><code>shimmer?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.18823529411764706,0.6196078431372549,0.3607843137254902}.</td></tr>
<tr><th scope="row"><code>coin_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.7215686274509804,0.1803921568627451}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 31.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-MosaicGroutOptions"><summary><code>MosaicGroutOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#mosaic_grout">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>grout?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>variation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 257.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-MotionBlurEffect"><summary><code>MotionBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;motion-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-MotionBlurEffectOptions"><summary><code>MotionBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

## Effect types N–R

<details id="api-NeonTubeOptions"><summary><code>NeonTubeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#neon_tube">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>pulse?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>flicker?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>glass?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.10196078431372549,0.9215686274509803,1.0}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 53.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-NeuralPathsOptions"><summary><code>NeuralPathsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#neural_paths">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.</td></tr>
<tr><th scope="row"><code>synapse?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.4.</td></tr>
<tr><th scope="row"><code>branching?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>activation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>retention?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.28.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.2,0.95,1}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 701.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-NewsprintOptions"><summary><code>NewsprintOptions</code></summary>
<p>Set <code>size</code> in pixels to space the dots. Use <code>registration</code> for the shifting offset between ink plates. <a href="/layercake/docs/demo-effects-materials/#newsprint">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>registration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.6.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>ink_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.06,0.13,0.22}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.96,0.23,0.12}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-OilSlickOptions"><summary><code>OilSlickOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#oil_slick">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 96.0.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>saturation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 67.0.</td></tr>
</tbody></table>
</details>

<details id="api-OpCheckerOptions"><summary><code>OpCheckerOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#op_checker">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>colorize?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.</td></tr>
<tr><th scope="row"><code>first_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.12,0.5}.</td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.05,0.88,0.95}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-OutlineEffect"><summary><code>OutlineEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;outline&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-OutlineEffectOptions"><summary><code>OutlineEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-PageCurlOptions"><summary><code>PageCurlOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#page_curl">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>curl?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>backside?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PaperEffect"><summary><code>PaperEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;paper&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-PaperEffectOptions"><summary><code>PaperEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-PaperShredOptions"><summary><code>PaperShredOptions</code></summary>
<p>Use <code>stagger</code> to spread out the strips’ starting times and <code>flutter</code> to vary their sideways motion. <a href="/layercake/docs/demo-effects-motion/#paper_shred">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>strips?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>flutter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 577.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PaperTearOptions"><summary><code>PaperTearOptions</code></summary>
<p>The artwork rips along a ragged seam, and the two pieces peel away. <a href="/layercake/docs/demo-effects-one-shot/#paper_tear">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1115.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#ead6b2</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#fffaf0</code>.</td></tr>
</tbody></table>
</details>

<details id="api-ParallaxReliefOptions"><summary><code>ParallaxReliefOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#parallax_relief">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PencilWobbleOptions"><summary><code>PencilWobbleOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#pencil_wobble">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.8.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>paper?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 151.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PinArtOptions"><summary><code>PinArtOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#pin_art">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>pitch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>lift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.34.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>wave?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -135.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PinwheelTilesOptions"><summary><code>PinwheelTilesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#pinwheel_tiles">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>blades?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>shine?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 349.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PixelDissolveEffect"><summary><code>PixelDissolveEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;pixel-dissolve&#x27;</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-PixelDissolveEffectOptions"><summary><code>PixelDissolveEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-PixelScatterOptions"><summary><code>PixelScatterOptions</code></summary>
<p>The image breaks into square tiles that scatter and disappear. <a href="/layercake/docs/demo-effects-one-shot/#pixel_scatter">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1116.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#3bafee</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#bcefff</code>.</td></tr>
</tbody></table>
</details>

<details id="api-PixelateEffect"><summary><code>PixelateEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;pixelate&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;pixel-size&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-PixelateEffectOptions"><summary><code>PixelateEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>pixel_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-PlotterPathsOptions"><summary><code>PlotterPathsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#plotter_paths">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>bend?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>follow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PolarTwistOptions"><summary><code>PolarTwistOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#polar_twist">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>turns?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>falloff?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.17.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PolarWrapOptions"><summary><code>PolarWrapOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#polar_wrap">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.48.</td></tr>
<tr><th scope="row"><code>inner_radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-PoliceTapeOptions"><summary><code>PoliceTapeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#police_tape">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.</td></tr>
<tr><th scope="row"><code>lettering?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>stripe_scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.</td></tr>
<tr><th scope="row"><code>stripe_width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>wear?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1.0,0.788235294117647,0.023529411764705882}.</td></tr>
<tr><th scope="row"><code>ink_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.03529411764705882,0.03529411764705882,0.043137254901960784}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 17.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-PrismSplitOptions"><summary><code>PrismSplitOptions</code></summary>
<p>The image fans into overlapping tinted panes that slide back into alignment. <a href="/layercake/docs/demo-effects-one-shot/#prism_split">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1120.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#f3399a</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#45d6ec</code>.</td></tr>
</tbody></table>
</details>

<details id="api-RadarSweepOptions"><summary><code>RadarSweepOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#radar_sweep">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>rings?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>detail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>base?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.2,1.0,0.5}.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RadialBlurEffect"><summary><code>RadialBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;radial-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>amount</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialBlurEffectOptions"><summary><code>RadialBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialProgressiveBlurEffect"><summary><code>RadialProgressiveBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;radial-progressive-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;inner-radius&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;outer-radius&quot;]?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialProgressiveBlurEffectOptions"><summary><code>RadialProgressiveBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>inner_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>outer_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialProgressivePixelateEffect"><summary><code>RadialProgressivePixelateEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;radial-progressive-pixelate&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;pixel-size&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;inner-radius&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;outer-radius&quot;]?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialProgressivePixelateEffectOptions"><summary><code>RadialProgressivePixelateEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>pixel_size?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>inner_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>outer_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-RadialSlatsOptions"><summary><code>RadialSlatsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#radial_slats">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>sectors?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.035.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RainLensOptions"><summary><code>RainLensOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#rain_lens">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>drop_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .7.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>highlight?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>trail?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .4.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .35.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 41.0.</td></tr>
</tbody></table>
</details>

<details id="api-RecursiveZoomOptions"><summary><code>RecursiveZoomOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#recursive_zoom">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>ratio?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RegionBlurEffect"><summary><code>RegionBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;region-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RegionBlurEffectOptions"><summary><code>RegionBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>height?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>feather?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-RespawnDitherOptions"><summary><code>RespawnDitherOptions</code></summary>
<p>Animate progress from 0 to 1. Scattered pixels settle into place as the effect sweeps across the image.</p>
<p><a href="/layercake/docs/demo-effects-one-shot/#respawn_dither">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>scatter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>band?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 90.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.4,0.9,1.0}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 673.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RippleEffect"><summary><code>RippleEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;ripple&#x27;</code></td></tr>
<tr><th scope="row"><code>amount</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>frequency</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>phase</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RippleEffectOptions"><summary><code>RippleEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RippleLensOptions"><summary><code>RippleLensOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#ripple_lens">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>wavelength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.0.</td></tr>
<tr><th scope="row"><code>damping?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>chromatic?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .18.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RisographInkOptions"><summary><code>RisographInkOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#risograph_ink">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>registration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.5.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .55.</td></tr>
<tr><th scope="row"><code>grain_scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>ink_density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .9.</td></tr>
<tr><th scope="row"><code>paper?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .12.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 23.0.</td></tr>
</tbody></table>
</details>

<details id="api-RosetteTilesOptions"><summary><code>RosetteTilesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#rosette_tiles">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>petals?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 6.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>pinch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>spin?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.1.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 281.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-RoughenEdgesEffect"><summary><code>RoughenEdgesEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;roughen-edges&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>border?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-RoughenEdgesEffectOptions"><summary><code>RoughenEdgesEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>border?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

## Effect types S–Z

<details id="api-SandErosionOptions"><summary><code>SandErosionOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#sand_erosion">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 26.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>erosion?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>gust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>wind?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.86,0.66,0.43}.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.94,0.69}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1051.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ScratchboardOptions"><summary><code>ScratchboardOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#scratchboard">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>strokes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 337.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SequinFlipOptions"><summary><code>SequinFlipOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#sequin_flip">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.4.</td></tr>
<tr><th scope="row"><code>wavelength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.0.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .8.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .25.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 53.0.</td></tr>
</tbody></table>
</details>

<details id="api-SevenSegmentOptions"><summary><code>SevenSegmentOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#seven_segment">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>thickness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.04.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>background?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>change?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 199.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ShadowsHighlightsEffect"><summary><code>ShadowsHighlightsEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;shadows-highlights&#x27;</code></td></tr>
<tr><th scope="row"><code>shadows?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>highlights?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ShadowsHighlightsEffectOptions"><summary><code>ShadowsHighlightsEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>shadows?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>highlights?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ShapeMosaicOptions"><summary><code>ShapeMosaicOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#shape_mosaic">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>morph?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>spin?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.1.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 227.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SharpenEffect"><summary><code>SharpenEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;sharpen&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SharpenEffectOptions"><summary><code>SharpenEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ShineEffect"><summary><code>ShineEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;shine&#x27;</code></td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ShineEffectOptions"><summary><code>ShineEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>progress?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-ShockwaveOptions"><summary><code>ShockwaveOptions</code></summary>
<p>An expanding pressure ring bends the image as it passes. The image settles back into place behind it. <a href="/layercake/docs/demo-effects-one-shot/#shockwave">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1104.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#44c7f4</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#e7faff</code>.</td></tr>
</tbody></table>
</details>

<details id="api-ShorelineOptions"><summary><code>ShorelineOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#shoreline">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.</td></tr>
<tr><th scope="row"><code>wave_height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>foam?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>wash?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.07,0.45,0.62}.</td></tr>
<tr><th scope="row"><code>foam_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.88,0.99,1}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1009.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-ShrinkwrapEffect"><summary><code>ShrinkwrapEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;shrinkwrap&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>displacement?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;highlight-intensity&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;wrinkle-density&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;edge-tension&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-ShrinkwrapEffectOptions"><summary><code>ShrinkwrapEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>displacement?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>highlight_intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>wrinkle_density?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>edge_tension?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SignalBlocksOptions"><summary><code>SignalBlocksOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#signal_blocks">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>shift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 16.0.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>chroma?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.0.</td></tr>
<tr><th scope="row"><code>hold?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 193.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SketchedBorderOptions"><summary><code>SketchedBorderOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#sketched_border">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 10.</td></tr>
<tr><th scope="row"><code>strokes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>wobble?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.12941176470588237,0.1607843137254902,0.2}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 23.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-SlidingTilesOptions"><summary><code>SlidingTilesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#sliding_tiles">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 40.0.</td></tr>
<tr><th scope="row"><code>travel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 7.0.</td></tr>
<tr><th scope="row"><code>gap?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.04.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 107.0.</td></tr>
</tbody></table>
</details>

<details id="api-SlitScanEffect"><summary><code>SlitScanEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;slit-scan&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-SlitScanEffectOptions"><summary><code>SlitScanEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SlitStretchOptions"><summary><code>SlitStretchOptions</code></summary>
<p>Stretch a slice of the current frame into a moving band. Set <code>angle</code> to the direction of travel in degrees. <a href="/layercake/docs/demo-effects-motion/#slit_stretch">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.34.</td></tr>
<tr><th scope="row"><code>travel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.28.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SmokeOptions"><summary><code>SmokeOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#smoke">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>rise?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 44.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>spread?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.</td></tr>
<tr><th scope="row"><code>curl?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>wind?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>gust?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>gust_frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>gust_duration?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.58,0.62,0.68}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 857.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-SonogramOptions"><summary><code>SonogramOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#sonogram">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.3.</td></tr>
<tr><th scope="row"><code>scan?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.7,0.85,0.72}.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 449.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SpeckleEffect"><summary><code>SpeckleEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;speckle&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-SpeckleEffectOptions"><summary><code>SpeckleEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SpectralEchoOptions"><summary><code>SpectralEchoOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#spectral_echo">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>echoes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SpeedBoostOptions"><summary><code>SpeedBoostOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#speed_boost">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>stretch?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 24.0.</td></tr>
<tr><th scope="row"><code>streaks?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.75.</td></tr>
<tr><th scope="row"><code>separation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>pulse?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.3,0.8,1.0}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-SpeedLinesOptions"><summary><code>SpeedLinesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#speed_lines">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>reach?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 60.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>dash?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>taper?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.7176470588235294,0.9137254901960784,1.0}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 83.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-SpellCircleOptions"><summary><code>SpellCircleOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#spell_circle">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.42.</td></tr>
<tr><th scope="row"><code>rings?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.</td></tr>
<tr><th scope="row"><code>symbols?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.65,0.4,1}.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-SphericalWrapOptions"><summary><code>SphericalWrapOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#spherical_wrap">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>tilt?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 15.0.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-StainedGlassOptions"><summary><code>StainedGlassOptions</code></summary>
<p>Set <code>size</code> in pixels for the distance between panes. Adjust <code>lead</code> to change the width of the seams. <a href="/layercake/docs/demo-effects-materials/#stained_glass">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 30.0.</td></tr>
<tr><th scope="row"><code>lead?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.5.</td></tr>
<tr><th scope="row"><code>saturation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.4.</td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>lead_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.06,0.07,0.12}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 557.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-StarburstEffect"><summary><code>StarburstEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;starburst&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstEffectOptions"><summary><code>StarburstEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstGlowEffect"><summary><code>StarburstGlowEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;starburst-glow&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;second-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;core-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;halo-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;length-variation&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;ray-width&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;width-variation&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;angle-jitter&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;intensity-variation&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;end-fade&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;core-radius&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;core-intensity&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;halo-radius&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;halo-intensity&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>blend?</code></th><td><code>&#x27;screen&#x27;|&#x27;add&#x27;|&#x27;normal&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;ray-settings&quot;]?</code></th><td><code><a href="#api-StarburstGlowRayDescriptor">StarburstGlowRayDescriptor</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstGlowEffectOptions"><summary><code>StarburstGlowEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>core_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>halo_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>length_variation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>ray_width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width_variation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle_jitter?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity_variation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>end_fade?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>core_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>core_intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>halo_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>halo_intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>blend?</code></th><td><code>&#x27;screen&#x27;|&#x27;add&#x27;|&#x27;normal&#x27;</code></td></tr>
<tr><th scope="row"><code>ray_settings?</code></th><td><code><a href="#api-StarburstGlowRay">StarburstGlowRay</a>[]</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstGlowRay"><summary><code>StarburstGlowRay</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>angle_offset?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstGlowRayDescriptor"><summary><code>StarburstGlowRayDescriptor</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>length?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>intensity?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>width?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;angle-offset&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstStripesEffect"><summary><code>StarburstStripesEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;starburst-stripes&#x27;</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;second-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;glow-color&quot;]?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>[&quot;glow-radius&quot;]?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-StarburstStripesEffectOptions"><summary><code>StarburstStripesEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>rays?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>rotation?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>second_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>glow?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>glow_color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>glow_radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SteamVeilOptions"><summary><code>SteamVeilOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#steam_veil">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 56.0.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>drift?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>refraction?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 4.0.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 379.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-StickerPeelOptions"><summary><code>StickerPeelOptions</code></summary>
<p>A corner lifts and curls back to show the sticker’s underside. The sticker peels away from the frame. <a href="/layercake/docs/demo-effects-one-shot/#sticker_peel">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1118.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#3669be</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#fdf3d8</code>.</td></tr>
</tbody></table>
</details>

<details id="api-StippleOptions"><summary><code>StippleOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#stipple">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 8.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>coverage?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.85.</td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>animate?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 277.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-StutterEffect"><summary><code>StutterEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;stutter&#x27;</code></td></tr>
<tr><th scope="row"><code>interval?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-StutterEffectOptions"><summary><code>StutterEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>interval?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-SwirlEffect"><summary><code>SwirlEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;swirl&#x27;</code></td></tr>
<tr><th scope="row"><code>amount</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-x&quot;]</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>[&quot;center-y&quot;]</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SwirlEffectOptions"><summary><code>SwirlEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SyntaxHighlightOptions"><summary><code>SyntaxHighlightOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#syntax_highlight">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 14.0.</td></tr>
<tr><th scope="row"><code>indent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>brightness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>palette?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.22.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 463.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-TensorPlanesOptions"><summary><code>TensorPlanesOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#tensor_planes">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>planes?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -25.</td></tr>
<tr><th scope="row"><code>grid?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.45.</td></tr>
<tr><th scope="row"><code>depth_shade?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-TerrazzoOptions"><summary><code>TerrazzoOptions</code></summary>
<p>Set <code>size</code> in pixels to space the largest stone chips. Increase <code>polish</code> to brighten the moving reflection. <a href="/layercake/docs/demo-effects-materials/#terrazzo">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.0.</td></tr>
<tr><th scope="row"><code>density?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>polish?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>accent_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {1,0.59,0.32}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.14.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 521.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ThermalVisionEffect"><summary><code>ThermalVisionEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;thermal-vision&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-ThermalVisionEffectOptions"><summary><code>ThermalVisionEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TileRevealOptions"><summary><code>TileRevealOptions</code></summary>
<p>A diagonal wave flips rows of tiles into place until the full image is visible. <a href="/layercake/docs/demo-effects-one-shot/#tile_reveal">Rendered example</a></p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Effect strength from 0 to 1. Default 1.</td></tr>
<tr><th scope="row"><code>progress?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Position within the animation from 0 to 1. Default 0.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Horizontal origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Vertical origin from 0 to 1. Default 0.5.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Size multiplier. Default 1.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Seed for repeatable variation. Default 1119.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Primary color. Default <code>#39656f</code>.</td></tr>
<tr><th scope="row"><code>accent?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Highlight color. Default <code>#f2e5cc</code>.</td></tr>
</tbody></table>
</details>

<details id="api-TimeDisplaceEffect"><summary><code>TimeDisplaceEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;time-displace&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>delay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TimeDisplaceEffectOptions"><summary><code>TimeDisplaceEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>delay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TintEffect"><summary><code>TintEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;tint&#x27;</code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-TintEffectOptions"><summary><code>TintEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>color?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TrailEffect"><summary><code>TrailEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;trail&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;offset-x&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>[&quot;offset-y&quot;]?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-TrailEffectOptions"><summary><code>TrailEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>decay?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>offset_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>offset_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-TriangularFacetsOptions"><summary><code>TriangularFacetsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#triangular_facets">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 28.0.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.08.</td></tr>
<tr><th scope="row"><code>relief?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>variation?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.18.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 311.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-TvSignalOffEffect"><summary><code>TvSignalOffEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;tv-signal-off&#x27;</code></td></tr>
<tr><th scope="row"><code>seed</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-TvSignalOffEffectOptions"><summary><code>TvSignalOffEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>seed?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-VhsTrackingOptions"><summary><code>VhsTrackingOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#vhs_tracking">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>jitter?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>tracking?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>chroma?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 2.0.</td></tr>
<tr><th scope="row"><code>scanlines?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.1.</td></tr>
<tr><th scope="row"><code>line_height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 3.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 109.0.</td></tr>
</tbody></table>
</details>

<details id="api-VibranceEffect"><summary><code>VibranceEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;vibrance&#x27;</code></td></tr>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-VibranceEffectOptions"><summary><code>VibranceEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-VignetteEffect"><summary><code>VignetteEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;vignette&#x27;</code></td></tr>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
</tbody></table>
</details>

<details id="api-VignetteEffectOptions"><summary><code>VignetteEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>radius?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>softness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>roundness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>color?</code></th><td><code>string|<a href="/layercake/docs/animation-and-layout/#api-Value">Value</a>&lt;string&gt;</code></td></tr>
<tr><th scope="row"><code>opacity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-VinylGrooveOptions"><summary><code>VinylGrooveOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#vinyl_groove">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>spacing?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .6.</td></tr>
<tr><th scope="row"><code>center_x?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>center_y?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .5.</td></tr>
<tr><th scope="row"><code>eccentricity?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>gloss?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .75.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -130.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .15.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-VoxelReliefOptions"><summary><code>VoxelReliefOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#voxel_relief">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 18.0.</td></tr>
<tr><th scope="row"><code>height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>bevel?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>light_angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: -35.0.</td></tr>
<tr><th scope="row"><code>shade?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>perspective?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.16.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-WaterStreamOptions"><summary><code>WaterStreamOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-edges/#water_stream">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.</td></tr>
<tr><th scope="row"><code>ripples?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.7.</td></tr>
<tr><th scope="row"><code>foam?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>turbulence?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.55.</td></tr>
<tr><th scope="row"><code>depth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.1,0.55,0.86}.</td></tr>
<tr><th scope="row"><code>foam_color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.85,0.98,1}.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 953.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.</td></tr>
</tbody></table>
</details>

<details id="api-WaveRibbonsOptions"><summary><code>WaveRibbonsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#wave_ribbons">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>band_height?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 22.0.</td></tr>
<tr><th scope="row"><code>amplitude?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 12.0.</td></tr>
<tr><th scope="row"><code>twist?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.65.</td></tr>
<tr><th scope="row"><code>frequency?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.8.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-WhiteBalanceEffect"><summary><code>WhiteBalanceEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;white-balance&#x27;</code></td></tr>
<tr><th scope="row"><code>temperature?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-WhiteBalanceEffectOptions"><summary><code>WhiteBalanceEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>temperature?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>tint?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>disabled?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-WoodRingsOptions"><summary><code>WoodRingsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#wood_rings">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>scale?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 48.0.</td></tr>
<tr><th scope="row"><code>warp?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.4.</td></tr>
<tr><th scope="row"><code>grain?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.3.</td></tr>
<tr><th scope="row"><code>warmth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.15.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 331.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-WovenFabricOptions"><summary><code>WovenFabricOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-materials/#woven_fabric">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>thread_size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 5.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .8.</td></tr>
<tr><th scope="row"><code>roughness?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: .65.</td></tr>
<tr><th scope="row"><code>angle?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>seed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 17.0.</td></tr>
</tbody></table>
</details>

<details id="api-XrayScanOptions"><summary><code>XrayScanOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-motion/#xray_scan">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>contrast?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.5.</td></tr>
<tr><th scope="row"><code>edge_strength?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.2.</td></tr>
<tr><th scope="row"><code>scan?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>width?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.12.</td></tr>
<tr><th scope="row"><code>color?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderColor">ShaderColor</a></code></td><td>Default: {0.3,0.85,1.0}.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ZipperRowsOptions"><summary><code>ZipperRowsOptions</code></summary>
<p><a href="/layercake/docs/demo-effects-patterns/#zipper_rows">Rendered example</a></p>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th><th scope="col">Details</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 1.0.</td></tr>
<tr><th scope="row"><code>size?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 32.0.</td></tr>
<tr><th scope="row"><code>opening?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.6.</td></tr>
<tr><th scope="row"><code>tooth?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.25.</td></tr>
<tr><th scope="row"><code>stagger?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.35.</td></tr>
<tr><th scope="row"><code>shading?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.5.</td></tr>
<tr><th scope="row"><code>speed?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.2.</td></tr>
<tr><th scope="row"><code>phase?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
<tr><th scope="row"><code>time_offset?</code></th><td><code><a href="/layercake/docs/filters-and-shaders/#api-ShaderNumber">ShaderNumber</a></code></td><td>Default: 0.0.</td></tr>
</tbody></table>
</details>

<details id="api-ZoomBlurEffect"><summary><code>ZoomBlurEffect</code></summary>
<p>Extends <code><a href="#api-EffectDescriptor">EffectDescriptor</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>type</code></th><td><code>&#x27;zoom-blur&#x27;</code></td></tr>
<tr><th scope="row"><code>amount</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-ZoomBlurEffectOptions"><summary><code>ZoomBlurEffectOptions</code></summary>
<p>Use the fields listed here.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>amount?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>samples?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>
