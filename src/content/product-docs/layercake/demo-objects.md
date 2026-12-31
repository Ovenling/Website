---
title: "Animated object demos"
description: "Watch Layercake animate kitchen appliances, cameras, printers, musical equipment, and mechanical toys."
order: 21
navigation:
  section: demos
  label: "Everyday objects"
---

Add an object to a scene with `scene.add`. Each object has a transparent background, so you can place it over a [background shader](/layercake/docs/demo-shaders/) or your own artwork.

`speed` sets the number of cycles per second. Use `value` to adjust the moving parts. On a record player, for example, it sets the position of the stylus.

```lua
local player = scene.add:record_player {
  width = 960,
  height = 540,
  label = "SIDE B",
  speed = 0.55,
  value = 0.8,
}
```

## Kitchen

<h3 id="espresso_machine"><code>espresso_machine</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/espresso-machine.webp" aria-label="Coffee pours into a cup as the pressure needles move and steam rises.">
    <source src="/images/products/layercake/demos/espresso-machine.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/espresso-machine.webp" width="960" height="540" loading="lazy" decoding="async" alt="Coffee pours into a cup as the pressure needles move and steam rises.">
  </video>
  <figcaption>Coffee pours into a cup as the pressure needles move and steam rises. <a href="/layercake/docs/components-api/#espresso_machine">API reference</a></figcaption>
</figure>

<h3 id="stand_mixer"><code>stand_mixer</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/stand-mixer.webp" aria-label="A whisk turns through the batter and sends a few drops over the bowl.">
    <source src="/images/products/layercake/demos/stand-mixer.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/stand-mixer.webp" width="960" height="540" loading="lazy" decoding="async" alt="A whisk turns through the batter and sends a few drops over the bowl.">
  </video>
  <figcaption>A whisk turns through the batter and sends a few drops over the bowl. <a href="/layercake/docs/components-o-z/#stand_mixer">API reference</a></figcaption>
</figure>

<h3 id="simmering_pot"><code>simmering_pot</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/simmering-pot.webp" aria-label="Flames flicker beneath a pot as steam escapes under the rattling lid.">
    <source src="/images/products/layercake/demos/simmering-pot.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/simmering-pot.webp" width="960" height="540" loading="lazy" decoding="async" alt="Flames flicker beneath a pot as steam escapes under the rattling lid.">
  </video>
  <figcaption>Flames flicker beneath a pot as steam escapes under the rattling lid. <a href="/layercake/docs/components-o-z/#simmering_pot">API reference</a></figcaption>
</figure>

<h3 id="toaster"><code>toaster</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/toaster.webp" aria-label="The lever drops and two slices of toast pop up together.">
    <source src="/images/products/layercake/demos/toaster.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/toaster.webp" width="960" height="540" loading="lazy" decoding="async" alt="The lever drops and two slices of toast pop up together.">
  </video>
  <figcaption>The lever drops and two slices of toast pop up together. <a href="/layercake/docs/components-o-z/#toaster">API reference</a></figcaption>
</figure>

<h3 id="kitchen_scale"><code>kitchen_scale</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/kitchen-scale.webp" aria-label="Fruit weighs down the tray as the needle and kilogram reading change.">
    <source src="/images/products/layercake/demos/kitchen-scale.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/kitchen-scale.webp" width="960" height="540" loading="lazy" decoding="async" alt="Fruit weighs down the tray as the needle and kilogram reading change.">
  </video>
  <figcaption>Fruit weighs down the tray as the needle and kilogram reading change. <a href="/layercake/docs/components-g-n/#kitchen_scale">API reference</a></figcaption>
</figure>

## Photography and print

<h3 id="instant_camera"><code>instant_camera</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/instant-camera.webp" aria-label="A flash fires and a framed photograph slides out of the camera.">
    <source src="/images/products/layercake/demos/instant-camera.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/instant-camera.webp" width="960" height="540" loading="lazy" decoding="async" alt="A flash fires and a framed photograph slides out of the camera.">
  </video>
  <figcaption>A flash fires and a framed photograph slides out of the camera. <a href="/layercake/docs/components-g-n/#instant_camera">API reference</a></figcaption>
</figure>

<h3 id="typewriter"><code>typewriter</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/typewriter.webp" aria-label="Keys strike one at a time as the carriage moves across the page and returns.">
    <source src="/images/products/layercake/demos/typewriter.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/typewriter.webp" width="960" height="540" loading="lazy" decoding="async" alt="Keys strike one at a time as the carriage moves across the page and returns.">
  </video>
  <figcaption>Keys strike one at a time as the carriage moves across the page and returns. <a href="/layercake/docs/components-o-z/#typewriter">API reference</a></figcaption>
</figure>

<h3 id="rubber_stamp"><code>rubber_stamp</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/rubber-stamp.webp" aria-label="The stamp presses down, then lifts to reveal a red approval mark.">
    <source src="/images/products/layercake/demos/rubber-stamp.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/rubber-stamp.webp" width="960" height="540" loading="lazy" decoding="async" alt="The stamp presses down, then lifts to reveal a red approval mark.">
  </video>
  <figcaption>The stamp presses down, then lifts to reveal a red approval mark. <a href="/layercake/docs/components-o-z/#rubber_stamp">API reference</a></figcaption>
</figure>

<h3 id="dot_matrix_printer"><code>dot_matrix_printer</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/dot-matrix-printer.webp" aria-label="The print head travels back and forth as the paper advances one line at a time.">
    <source src="/images/products/layercake/demos/dot-matrix-printer.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/dot-matrix-printer.webp" width="960" height="540" loading="lazy" decoding="async" alt="The print head travels back and forth as the paper advances one line at a time.">
  </video>
  <figcaption>The print head travels back and forth as the paper advances one line at a time. <a href="/layercake/docs/components-api/#dot_matrix_printer">API reference</a></figcaption>
</figure>

## Sound and film

<h3 id="record_player"><code>record_player</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/record-player.webp" aria-label="The label spins with the vinyl as the stylus rests in the groove.">
    <source src="/images/products/layercake/demos/record-player.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/record-player.webp" width="960" height="540" loading="lazy" decoding="async" alt="The label spins with the vinyl as the stylus rests in the groove.">
  </video>
  <figcaption>The label spins with the vinyl as the stylus rests in the groove. <a href="/layercake/docs/components-o-z/#record_player">API reference</a></figcaption>
</figure>

<h3 id="cassette_deck"><code>cassette_deck</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/cassette-deck.webp" aria-label="The two spools turn at different speeds inside a cassette.">
    <source src="/images/products/layercake/demos/cassette-deck.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/cassette-deck.webp" width="960" height="540" loading="lazy" decoding="async" alt="The two spools turn at different speeds inside a cassette.">
  </video>
  <figcaption>The two spools turn at different speeds inside a cassette. <a href="/layercake/docs/components-api/#cassette_deck">API reference</a></figcaption>
</figure>

<h3 id="transistor_radio"><code>transistor_radio</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/transistor-radio.webp" aria-label="The speaker pulses and the signal meter swings beside the tuning scale.">
    <source src="/images/products/layercake/demos/transistor-radio.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/transistor-radio.webp" width="960" height="540" loading="lazy" decoding="async" alt="The speaker pulses and the signal meter swings beside the tuning scale.">
  </video>
  <figcaption>The speaker pulses and the signal meter swings beside the tuning scale. <a href="/layercake/docs/components-o-z/#transistor_radio">API reference</a></figcaption>
</figure>

<h3 id="metronome"><code>metronome</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/metronome.webp" aria-label="A brass weight swings from side to side on the metronome’s arm.">
    <source src="/images/products/layercake/demos/metronome.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/metronome.webp" width="960" height="540" loading="lazy" decoding="async" alt="A brass weight swings from side to side on the metronome’s arm.">
  </video>
  <figcaption>A brass weight swings from side to side on the metronome’s arm. <a href="/layercake/docs/components-g-n/#metronome">API reference</a></figcaption>
</figure>

<h3 id="reel_projector"><code>reel_projector</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/reel-projector.webp" aria-label="Two film reels turn while a beam of light flickers from the lens.">
    <source src="/images/products/layercake/demos/reel-projector.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/reel-projector.webp" width="960" height="540" loading="lazy" decoding="async" alt="Two film reels turn while a beam of light flickers from the lens.">
  </video>
  <figcaption>Two film reels turn while a beam of light flickers from the lens. <a href="/layercake/docs/components-o-z/#reel_projector">API reference</a></figcaption>
</figure>

<h3 id="clapperboard"><code>clapperboard</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/clapperboard.webp" aria-label="The striped top bar lifts, snaps shut, and rebounds.">
    <source src="/images/products/layercake/demos/clapperboard.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/clapperboard.webp" width="960" height="540" loading="lazy" decoding="async" alt="The striped top bar lifts, snaps shut, and rebounds.">
  </video>
  <figcaption>The striped top bar lifts, snaps shut, and rebounds. <a href="/layercake/docs/components-api/#clapperboard">API reference</a></figcaption>
</figure>

## Machines and motion

<h3 id="desk_fan"><code>desk_fan</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/desk-fan.webp" aria-label="Blades spin behind a wire guard as curved lines trace the airflow.">
    <source src="/images/products/layercake/demos/desk-fan.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/desk-fan.webp" width="960" height="540" loading="lazy" decoding="async" alt="Blades spin behind a wire guard as curved lines trace the airflow.">
  </video>
  <figcaption>Blades spin behind a wire guard as curved lines trace the airflow. <a href="/layercake/docs/components-api/#desk_fan">API reference</a></figcaption>
</figure>

<h3 id="seismograph"><code>seismograph</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/seismograph.webp" aria-label="A stylus traces a red line across a moving grid.">
    <source src="/images/products/layercake/demos/seismograph.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/seismograph.webp" width="960" height="540" loading="lazy" decoding="async" alt="A stylus traces a red line across a moving grid.">
  </video>
  <figcaption>A stylus traces a red line across a moving grid. <a href="/layercake/docs/components-o-z/#seismograph">API reference</a></figcaption>
</figure>

<h3 id="newtons_cradle"><code>newtons_cradle</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/newtons-cradle.webp" aria-label="The two outer balls take turns swinging away from the row.">
    <source src="/images/products/layercake/demos/newtons-cradle.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/newtons-cradle.webp" width="960" height="540" loading="lazy" decoding="async" alt="The two outer balls take turns swinging away from the row.">
  </video>
  <figcaption>The two outer balls take turns swinging away from the row. <a href="/layercake/docs/components-g-n/#newtons_cradle">API reference</a></figcaption>
</figure>

<h3 id="ferris_wheel"><code>ferris_wheel</code></h3>

<figure>
  <video controls muted playsinline preload="none" width="1280" height="720" poster="/images/products/layercake/demos/ferris-wheel.webp" aria-label="Eight cabins sway on their pivots as the illuminated wheel turns.">
    <source src="/images/products/layercake/demos/ferris-wheel.mp4" type="video/mp4">
    <img src="/images/products/layercake/demos/ferris-wheel.webp" width="960" height="540" loading="lazy" decoding="async" alt="Eight cabins sway on their pivots as the illuminated wheel turns.">
  </video>
  <figcaption>Eight cabins sway on their pivots as the illuminated wheel turns. <a href="/layercake/docs/components-api/#ferris_wheel">API reference</a></figcaption>
</figure>
