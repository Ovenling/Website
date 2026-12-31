<script lang="ts">
  import { toCss, mix, rgba } from '../../core/color';
  import { cavaGradient } from '../../adapters/cava';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(
    Object.fromEntries(
      result.fields.map((field) => [
        field.key,
        original ? field.original : (colors?.[field.key] ?? field.color),
      ]),
    ),
  );
  const options = $derived(result.cavaOptions!);
  const bars = Array.from(
    { length: 40 },
    (_, i) => 0.18 + 0.69 * Math.abs(Math.sin(i * 0.29 + 0.5)) * Math.abs(Math.cos(i * 0.09)),
  );
  const barColor = (x: number, y: number) => {
    let color = palette.foreground;
    if (options.gradient) color = cavaGradient(palette, 'gradient_color_', y);
    if (options.horizontalGradient) {
      const horizontal = cavaGradient(palette, 'horizontal_gradient_color_', x);
      color = options.gradient
        ? mix(
            color,
            horizontal,
            options.blendDirection === 'up'
              ? y
              : options.blendDirection === 'down'
                ? 1 - y
                : options.blendDirection === 'left'
                  ? 1 - x
                  : x,
          )
        : horizontal;
    }
    return toCss(color.a ? color : rgba(0.85, 0.85, 0.85));
  };
  const backdrop = $derived(palette.background.a ? toCss(palette.background) : '#181818');
</script>

<div data-preview-background="background" class="native cava-preview" style:background={backdrop}>
  <button
    class="native-inspect canvas-background"
    aria-label="Inspect visualizer background"
    data-preview-color="background"
  ></button>
  <div class="spectrum" aria-label="Cava spectrum preview">
    {#each bars as height, i}
      <button
        class="native-inspect spectrum-bar"
        aria-label={`Inspect visualizer ${options.gradient ? 'gradient' : 'foreground'} color`}
        data-preview-color={options.gradient
          ? 'gradient_color_1'
          : options.horizontalGradient
            ? 'horizontal_gradient_color_1'
            : 'foreground'}
        style:height={`${height * 100}%`}
        style:background={`linear-gradient(to top, ${Array.from({ length: 15 }, (_, j) => barColor(i / 39, (j / 14) * height)).join(',')})`}
      ></button>
    {/each}
  </div>
</div>

<style>
  .cava-preview {
    position: relative;
    min-height: 360px;
    border-radius: 5px;
    overflow: hidden;
    isolation: isolate;
  }
  .canvas-background {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    padding: 0;
  }
  .spectrum {
    position: absolute;
    inset: 32px 20px 20px;
    display: flex;
    align-items: end;
    gap: 4px;
    pointer-events: none;
  }
  .cava-preview .spectrum-bar {
    flex: 1;
    min-width: 0;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    pointer-events: auto;
    mask: repeating-linear-gradient(to top, #000 0 7px, transparent 7px 9px);
  }
  @media (max-width: 600px) {
    .cava-preview {
      min-height: 260px;
    }
    .spectrum {
      gap: 2px;
      inset-inline: 12px;
    }
  }
</style>
