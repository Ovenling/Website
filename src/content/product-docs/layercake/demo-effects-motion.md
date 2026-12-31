---
title: "Motion and display effect demos"
description: "Watch an image fold, twist, or flicker like an old television."
order: 31
navigation:
  section: demos
  label: "Effect motion"
anchorRedirects:
  ascii_mosaic: "/layercake/docs/demo-effects-patterns/#ascii_mosaic"
  braided_stream: "/layercake/docs/demo-effects-materials/#braided_stream"
  candy_stripes: "/layercake/docs/demo-effects-patterns/#candy_stripes"
  cyanotype: "/layercake/docs/demo-effects-materials/#cyanotype"
  glass_orb: "/layercake/docs/demo-effects-materials/#glass_orb"
  neural_paths: "/layercake/docs/demo-effects-patterns/#neural_paths"
  op_checker: "/layercake/docs/demo-effects-patterns/#op_checker"
  parallax_relief: "/layercake/docs/demo-effects-materials/#parallax_relief"
  pencil_wobble: "/layercake/docs/demo-effects-materials/#pencil_wobble"
  respawn_dither: "/layercake/docs/demo-effects-one-shot/#respawn_dither"
  shape_mosaic: "/layercake/docs/demo-effects-patterns/#shape_mosaic"
  voxel_relief: "/layercake/docs/demo-effects-materials/#voxel_relief"
  warp-scan-and-repeat: "/layercake/docs/demo-effects-motion/#warps-and-wraps"
---

See how `Layercake.fx` can fold an image, bend it around a shape, or make it look like it’s playing on an old screen.

## Folds, mirrors, and lenses

<h3 id="accordion"><code>accordion</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/accordion.webp" aria-label="The artwork contracts into vertical pleats that cast shadows on one another.">
    <source src="/images/products/layercake/demos/effects/accordion.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/accordion.webp" width="960" height="540" loading="lazy" decoding="async" alt="The artwork contracts into vertical pleats that cast shadows on one another.">
  </video>
  <figcaption>The artwork contracts into vertical pleats that cast shadows on one another. <a href="/layercake/docs/effects-api/#api-AccordionOptions">API reference</a></figcaption>
</figure>

<h3 id="broken_mirror"><code>broken_mirror</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/broken-mirror.webp" aria-label="The image breaks into beveled panes that tilt and slide independently.">
    <source src="/images/products/layercake/demos/effects/broken-mirror.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/broken-mirror.webp" width="960" height="540" loading="lazy" decoding="async" alt="The image breaks into beveled panes that tilt and slide independently.">
  </video>
  <figcaption>The image breaks into beveled panes that tilt and slide independently. <a href="/layercake/docs/effects-api/#api-BrokenMirrorOptions">API reference</a></figcaption>
</figure>

<h3 id="kaleidoscope"><code>kaleidoscope</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/kaleidoscope.webp" aria-label="Mirrored slices of the artwork turn around a shared center.">
    <source src="/images/products/layercake/demos/effects/kaleidoscope.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/kaleidoscope.webp" width="960" height="540" loading="lazy" decoding="async" alt="Mirrored slices of the artwork turn around a shared center.">
  </video>
  <figcaption>Mirrored slices of the artwork turn around a shared center. <a href="/layercake/docs/effects-api/#api-KaleidoscopeOptions">API reference</a></figcaption>
</figure>

<h3 id="magnifying_glass"><code>magnifying_glass</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/magnifying-glass.webp" aria-label="A round lens travels over the artwork and enlarges the details beneath it.">
    <source src="/images/products/layercake/demos/effects/magnifying-glass.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/magnifying-glass.webp" width="960" height="540" loading="lazy" decoding="async" alt="A round lens travels over the artwork and enlarges the details beneath it.">
  </video>
  <figcaption>A round lens travels over the artwork and enlarges the details beneath it. <a href="/layercake/docs/effects-api/#api-MagnifyingGlassOptions">API reference</a></figcaption>
</figure>

<h3 id="paper_shred"><code>paper_shred</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/paper-shred.webp" aria-label="Strips of the picture fall at different speeds and reappear at the top.">
    <source src="/images/products/layercake/demos/effects/paper-shred.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/paper-shred.webp" width="960" height="540" loading="lazy" decoding="async" alt="Strips of the picture fall at different speeds and reappear at the top.">
  </video>
  <figcaption>Strips of the picture fall at different speeds and reappear at the top. <a href="/layercake/docs/effects-api/#api-PaperShredOptions">API reference</a></figcaption>
</figure>

<h3 id="slit_stretch"><code>slit_stretch</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/slit-stretch.webp" aria-label="A narrow slice of the image stretches into a wide band that moves across the frame.">
    <source src="/images/products/layercake/demos/effects/slit-stretch.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/slit-stretch.webp" width="960" height="540" loading="lazy" decoding="async" alt="A narrow slice of the image stretches into a wide band that moves across the frame.">
  </video>
  <figcaption>A narrow slice of the image stretches into a wide band that moves across the frame. <a href="/layercake/docs/effects-api/#api-SlitStretchOptions">API reference</a></figcaption>
</figure>

## Warps and wraps

<h3 id="lenticular_tilt"><code>lenticular_tilt</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/lenticular-tilt.webp" aria-label="Ribbed strips shift between offset views.">
    <source src="/images/products/layercake/demos/effects/lenticular-tilt.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/lenticular-tilt.webp" width="960" height="540" loading="lazy" decoding="async" alt="Ribbed strips shift between offset views.">
  </video>
  <figcaption>Ribbed strips shift between offset views. <a href="/layercake/docs/effects-api/#api-LenticularTiltOptions">API reference</a></figcaption>
</figure>

<h3 id="radial_slats"><code>radial_slats</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/radial-slats.webp" aria-label="Circular wedges twist independently around a center.">
    <source src="/images/products/layercake/demos/effects/radial-slats.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/radial-slats.webp" width="960" height="540" loading="lazy" decoding="async" alt="Circular wedges twist independently around a center.">
  </video>
  <figcaption>Circular wedges twist independently around a center. <a href="/layercake/docs/effects-api/#api-RadialSlatsOptions">API reference</a></figcaption>
</figure>

<h3 id="polar_wrap"><code>polar_wrap</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/polar-wrap.webp" aria-label="The image wraps around a rotating ring.">
    <source src="/images/products/layercake/demos/effects/polar-wrap.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/polar-wrap.webp" width="960" height="540" loading="lazy" decoding="async" alt="The image wraps around a rotating ring.">
  </video>
  <figcaption>The image wraps around a rotating ring. <a href="/layercake/docs/effects-api/#api-PolarWrapOptions">API reference</a></figcaption>
</figure>

<h3 id="liquid_warp"><code>liquid_warp</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/liquid-warp.webp" aria-label="Swirling currents bend the image.">
    <source src="/images/products/layercake/demos/effects/liquid-warp.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/liquid-warp.webp" width="960" height="540" loading="lazy" decoding="async" alt="Swirling currents bend the image.">
  </video>
  <figcaption>Swirling currents bend the image. <a href="/layercake/docs/effects-api/#api-LiquidWarpOptions">API reference</a></figcaption>
</figure>

<h3 id="cylindrical_wrap"><code>cylindrical_wrap</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/cylindrical-wrap.webp" aria-label="The graphic turns around a curved, shaded cylinder.">
    <source src="/images/products/layercake/demos/effects/cylindrical-wrap.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/cylindrical-wrap.webp" width="960" height="540" loading="lazy" decoding="async" alt="The graphic turns around a curved, shaded cylinder.">
  </video>
  <figcaption>The graphic turns around a curved, shaded cylinder. <a href="/layercake/docs/effects-api/#api-CylindricalWrapOptions">API reference</a></figcaption>
</figure>

<h3 id="polar_twist"><code>polar_twist</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/polar-twist.webp" aria-label="A spiral distortion winds and unwinds around the center.">
    <source src="/images/products/layercake/demos/effects/polar-twist.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/polar-twist.webp" width="960" height="540" loading="lazy" decoding="async" alt="A spiral distortion winds and unwinds around the center.">
  </video>
  <figcaption>A spiral distortion winds and unwinds around the center. <a href="/layercake/docs/effects-api/#api-PolarTwistOptions">API reference</a></figcaption>
</figure>

<h3 id="spherical_wrap"><code>spherical_wrap</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/spherical-wrap.webp" aria-label="The graphic wraps around a lit, rotating sphere.">
    <source src="/images/products/layercake/demos/effects/spherical-wrap.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/spherical-wrap.webp" width="960" height="540" loading="lazy" decoding="async" alt="The graphic wraps around a lit, rotating sphere.">
  </video>
  <figcaption>The graphic wraps around a lit, rotating sphere. <a href="/layercake/docs/effects-api/#api-SphericalWrapOptions">API reference</a></figcaption>
</figure>

## Scans and echoes

<h3 id="blueprint_scan"><code>blueprint_scan</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/blueprint-scan.webp" aria-label="A grid sweeps over glowing outlines like a blueprint.">
    <source src="/images/products/layercake/demos/effects/blueprint-scan.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/blueprint-scan.webp" width="960" height="540" loading="lazy" decoding="async" alt="A grid sweeps over glowing outlines like a blueprint.">
  </video>
  <figcaption>A grid sweeps over glowing outlines like a blueprint. <a href="/layercake/docs/effects-api/#api-BlueprintScanOptions">API reference</a></figcaption>
</figure>

<h3 id="echo_rotate"><code>echo_rotate</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/echo-rotate.webp" aria-label="Copies of the image fan out as they rotate.">
    <source src="/images/products/layercake/demos/effects/echo-rotate.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/echo-rotate.webp" width="960" height="540" loading="lazy" decoding="async" alt="Copies of the image fan out as they rotate.">
  </video>
  <figcaption>Copies of the image fan out as they rotate. <a href="/layercake/docs/effects-api/#api-EchoRotateOptions">API reference</a></figcaption>
</figure>

<h3 id="echo_zoom"><code>echo_zoom</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/echo-zoom.webp" aria-label="A trail of copies expands and contracts behind the image.">
    <source src="/images/products/layercake/demos/effects/echo-zoom.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/echo-zoom.webp" width="960" height="540" loading="lazy" decoding="async" alt="A trail of copies expands and contracts behind the image.">
  </video>
  <figcaption>A trail of copies expands and contracts behind the image. <a href="/layercake/docs/effects-api/#api-EchoZoomOptions">API reference</a></figcaption>
</figure>

<h3 id="laser_raster"><code>laser_raster</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/laser-raster.webp" aria-label="A beam scans the image, lighting up its colors and edges.">
    <source src="/images/products/layercake/demos/effects/laser-raster.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/laser-raster.webp" width="960" height="540" loading="lazy" decoding="async" alt="A beam scans the image, lighting up its colors and edges.">
  </video>
  <figcaption>A beam scans the image, lighting up its colors and edges. <a href="/layercake/docs/effects-api/#api-LaserRasterOptions">API reference</a></figcaption>
</figure>

<h3 id="radar_sweep"><code>radar_sweep</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/radar-sweep.webp" aria-label="A rotating beam reveals the image and its outline.">
    <source src="/images/products/layercake/demos/effects/radar-sweep.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/radar-sweep.webp" width="960" height="540" loading="lazy" decoding="async" alt="A rotating beam reveals the image and its outline.">
  </video>
  <figcaption>A rotating beam reveals the image and its outline. <a href="/layercake/docs/effects-api/#api-RadarSweepOptions">API reference</a></figcaption>
</figure>

<h3 id="recursive_zoom"><code>recursive_zoom</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/recursive-zoom.webp" aria-label="Nested rectangular copies zoom inward continuously.">
    <source src="/images/products/layercake/demos/effects/recursive-zoom.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/recursive-zoom.webp" width="960" height="540" loading="lazy" decoding="async" alt="Nested rectangular copies zoom inward continuously.">
  </video>
  <figcaption>Nested rectangular copies zoom inward continuously. <a href="/layercake/docs/effects-api/#api-RecursiveZoomOptions">API reference</a></figcaption>
</figure>

<h3 id="spectral_echo"><code>spectral_echo</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/spectral-echo.webp" aria-label="Colored copies trail around the original graphic.">
    <source src="/images/products/layercake/demos/effects/spectral-echo.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/spectral-echo.webp" width="960" height="540" loading="lazy" decoding="async" alt="Colored copies trail around the original graphic.">
  </video>
  <figcaption>Colored copies trail around the original graphic. <a href="/layercake/docs/effects-api/#api-SpectralEchoOptions">API reference</a></figcaption>
</figure>

<h3 id="xray_scan"><code>xray_scan</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/xray-scan.webp" aria-label="A passing scan inverts the colors and picks out the edges.">
    <source src="/images/products/layercake/demos/effects/xray-scan.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/xray-scan.webp" width="960" height="540" loading="lazy" decoding="async" alt="A passing scan inverts the colors and picks out the edges.">
  </video>
  <figcaption>A passing scan inverts the colors and picks out the edges. <a href="/layercake/docs/effects-api/#api-XrayScanOptions">API reference</a></figcaption>
</figure>

## Studio and display looks

<h3 id="chromatic_breath"><code>chromatic_breath</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/chromatic-breath.webp" aria-label="Red, green, and blue channels spread apart and come back together.">
    <source src="/images/products/layercake/demos/effects/chromatic-breath.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/chromatic-breath.webp" width="960" height="540" loading="lazy" decoding="async" alt="Red, green, and blue channels spread apart and come back together.">
  </video>
  <figcaption>Red, green, and blue channels spread apart and come back together. <a href="/layercake/docs/effects-api/#api-ChromaticBreathOptions">API reference</a></figcaption>
</figure>

<h3 id="focus_orbit"><code>focus_orbit</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/focus-orbit.webp" aria-label="A moving circle of sharp focus travels over a softly blurred image.">
    <source src="/images/products/layercake/demos/effects/focus-orbit.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/focus-orbit.webp" width="960" height="540" loading="lazy" decoding="async" alt="A moving circle of sharp focus travels over a softly blurred image.">
  </video>
  <figcaption>A moving circle of sharp focus travels over a softly blurred image. <a href="/layercake/docs/effects-api/#api-FocusOrbitOptions">API reference</a></figcaption>
</figure>

<h3 id="signal_blocks"><code>signal_blocks</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/signal-blocks.webp" aria-label="Blocks jump out of place and split into color fringes in short bursts.">
    <source src="/images/products/layercake/demos/effects/signal-blocks.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/signal-blocks.webp" width="960" height="540" loading="lazy" decoding="async" alt="Blocks jump out of place and split into color fringes in short bursts.">
  </video>
  <figcaption>Blocks jump out of place and split into color fringes in short bursts. <a href="/layercake/docs/effects-api/#api-SignalBlocksOptions">API reference</a></figcaption>
</figure>

<h3 id="seven_segment"><code>seven_segment</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/seven-segment.webp" aria-label="The digits on a display change with the brightness and color of the image.">
    <source src="/images/products/layercake/demos/effects/seven-segment.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/seven-segment.webp" width="960" height="540" loading="lazy" decoding="async" alt="The digits on a display change with the brightness and color of the image.">
  </video>
  <figcaption>The digits on a display change with the brightness and color of the image. <a href="/layercake/docs/effects-api/#api-SevenSegmentOptions">API reference</a></figcaption>
</figure>

<h3 id="glyph_rain"><code>glyph_rain</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/glyph-rain.webp" aria-label="Columns of characters fall like rain, picking up colors from the image.">
    <source src="/images/products/layercake/demos/effects/glyph-rain.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/glyph-rain.webp" width="960" height="540" loading="lazy" decoding="async" alt="Columns of characters fall like rain, picking up colors from the image.">
  </video>
  <figcaption>Columns of characters fall like rain, picking up colors from the image. <a href="/layercake/docs/effects-api/#api-GlyphRainOptions">API reference</a></figcaption>
</figure>

<h3 id="crt_display"><code>crt_display</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/crt-display.webp" aria-label="A curved screen, phosphor stripes, and a rolling band mimic a CRT display.">
    <source src="/images/products/layercake/demos/effects/crt-display.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/crt-display.webp" width="960" height="540" loading="lazy" decoding="async" alt="A curved screen, phosphor stripes, and a rolling band mimic a CRT display.">
  </video>
  <figcaption>A curved screen, phosphor stripes, and a rolling band mimic a CRT display. <a href="/layercake/docs/effects-api/#api-CrtDisplayOptions">API reference</a></figcaption>
</figure>

<h3 id="halation"><code>halation</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/halation.webp" aria-label="Warm light spreads from bright details.">
    <source src="/images/products/layercake/demos/effects/halation.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/halation.webp" width="960" height="540" loading="lazy" decoding="async" alt="Warm light spreads from bright details.">
  </video>
  <figcaption>Warm light spreads from bright details. <a href="/layercake/docs/effects-api/#api-HalationOptions">API reference</a></figcaption>
</figure>

<h3 id="handheld"><code>handheld</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/handheld.webp" aria-label="A four-tone handheld screen redraws the image with ordered dithering.">
    <source src="/images/products/layercake/demos/effects/handheld.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/handheld.webp" width="960" height="540" loading="lazy" decoding="async" alt="A four-tone handheld screen redraws the image with ordered dithering.">
  </video>
  <figcaption>A four-tone handheld screen redraws the image with ordered dithering. <a href="/layercake/docs/effects-api/#api-HandheldOptions">API reference</a></figcaption>
</figure>

<h3 id="lcd_cells"><code>lcd_cells</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/lcd-cells.webp" aria-label="Rectangular RGB subpixels turn the image into an animated LCD surface.">
    <source src="/images/products/layercake/demos/effects/lcd-cells.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/lcd-cells.webp" width="960" height="540" loading="lazy" decoding="async" alt="Rectangular RGB subpixels turn the image into an animated LCD surface.">
  </video>
  <figcaption>Rectangular RGB subpixels turn the image into an animated LCD surface. <a href="/layercake/docs/effects-api/#api-LcdCellsOptions">API reference</a></figcaption>
</figure>

<h3 id="led_matrix"><code>led_matrix</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/led-matrix.webp" aria-label="A bright band moves across rows of colored LEDs against a dark background.">
    <source src="/images/products/layercake/demos/effects/led-matrix.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/led-matrix.webp" width="960" height="540" loading="lazy" decoding="async" alt="A bright band moves across rows of colored LEDs against a dark background.">
  </video>
  <figcaption>A bright band moves across rows of colored LEDs against a dark background. <a href="/layercake/docs/effects-api/#api-LedMatrixOptions">API reference</a></figcaption>
</figure>

<h3 id="vhs_tracking"><code>vhs_tracking</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/vhs-tracking.webp" aria-label="The picture jitters and its colors drift apart as a tracking band rolls through the tape grain.">
    <source src="/images/products/layercake/demos/effects/vhs-tracking.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/vhs-tracking.webp" width="960" height="540" loading="lazy" decoding="async" alt="The picture jitters and its colors drift apart as a tracking band rolls through the tape grain.">
  </video>
  <figcaption>The picture jitters and its colors drift apart as a tracking band rolls through the tape grain. <a href="/layercake/docs/effects-api/#api-VhsTrackingOptions">API reference</a></figcaption>
</figure>

## Rhythms and transformations

<h3 id="speed_boost"><code>speed_boost</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/speed-boost.webp" aria-label="Racing streaks and colored trails stretch the artwork in one direction.">
    <source src="/images/products/layercake/demos/effects/speed-boost.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/speed-boost.webp" width="960" height="540" loading="lazy" decoding="async" alt="Racing streaks and colored trails stretch the artwork in one direction.">
  </video>
  <figcaption>Racing streaks and colored trails stretch the artwork in one direction. <a href="/layercake/docs/effects-api/#api-SpeedBoostOptions">API reference</a></figcaption>
</figure>

<h3 id="tensor_planes"><code>tensor_planes</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/tensor-planes.webp" aria-label="Bands of brightness separate into a stack of angled grids.">
    <source src="/images/products/layercake/demos/effects/tensor-planes.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/tensor-planes.webp" width="960" height="540" loading="lazy" decoding="async" alt="Bands of brightness separate into a stack of angled grids.">
  </video>
  <figcaption>Bands of brightness separate into a stack of angled grids. <a href="/layercake/docs/effects-api/#api-TensorPlanesOptions">API reference</a></figcaption>
</figure>

<h3 id="chromatic_rings"><code>chromatic_rings</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/chromatic-rings.webp" aria-label="Broad, softly rippling rings tint the artwork in three colors.">
    <source src="/images/products/layercake/demos/effects/chromatic-rings.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/chromatic-rings.webp" width="960" height="540" loading="lazy" decoding="async" alt="Broad, softly rippling rings tint the artwork in three colors.">
  </video>
  <figcaption>Broad, softly rippling rings tint the artwork in three colors. <a href="/layercake/docs/effects-api/#api-ChromaticRingsOptions">API reference</a></figcaption>
</figure>

<h3 id="dot_orbit"><code>dot_orbit</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/dot-orbit.webp" aria-label="Colored dots orbit the centers of their cells.">
    <source src="/images/products/layercake/demos/effects/dot-orbit.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/dot-orbit.webp" width="960" height="540" loading="lazy" decoding="async" alt="Colored dots orbit the centers of their cells.">
  </video>
  <figcaption>Colored dots orbit the centers of their cells. <a href="/layercake/docs/effects-api/#api-DotOrbitOptions">API reference</a></figcaption>
</figure>

<h3 id="sliding_tiles"><code>sliding_tiles</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/sliding-tiles.webp" aria-label="Pieces of the image slide apart and overlap as they move.">
    <source src="/images/products/layercake/demos/effects/sliding-tiles.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/sliding-tiles.webp" width="960" height="540" loading="lazy" decoding="async" alt="Pieces of the image slide apart and overlap as they move.">
  </video>
  <figcaption>Pieces of the image slide apart and overlap as they move. <a href="/layercake/docs/effects-api/#api-SlidingTilesOptions">API reference</a></figcaption>
</figure>

<h3 id="wave_ribbons"><code>wave_ribbons</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/effects/wave-ribbons.webp" aria-label="Parallel strips compress, bend and slide in a traveling wave.">
    <source src="/images/products/layercake/demos/effects/wave-ribbons.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/effects/wave-ribbons.webp" width="960" height="540" loading="lazy" decoding="async" alt="Parallel strips compress, bend and slide in a traveling wave.">
  </video>
  <figcaption>Parallel strips compress, bend and slide in a traveling wave. <a href="/layercake/docs/effects-api/#api-WaveRibbonsOptions">API reference</a></figcaption>
</figure>
