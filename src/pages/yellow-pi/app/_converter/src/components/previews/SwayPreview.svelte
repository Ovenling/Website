<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import SwayWindow from './SwayWindow.svelte';
  import SwayBar from './SwayBar.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
  const repairState = $derived(/^client\.([^.]+)\./.exec(repairCheck?.foreground ?? '')?.[1]);
  const mainState = $derived(
    repairState === 'focused_tab_title' ? 'unfocused' : (repairState ?? 'focused'),
  );
</script>

<div
  data-preview-background="output.*.background"
  class="compositor-desktop sway-preview"
  style:background={paint('output.*.background')}
>
  <button
    class="desktop-color"
    aria-label="Edit Sway desktop color"
    data-preview-color="output.*.background"
  ></button>
  <div class="sway-tiles" class:with-bar={!!result.compositorOptions?.sway?.bars.length}>
    <div class="sway-main">
      <SwayWindow title="Terminal" state={mainState} {paint} {inspect} />
    </div>
    <div class="sway-side">
      <div class="sway-parent">
        <div class="sway-tabs">
          {#each [repairState === 'focused_tab_title' ? 'focused_tab_title' : 'focused_inactive', 'unfocused'] as state, index}
            <button
              data-preview-background={`client.${state}.background`}
              style:background={paint(`client.${state}.background`)}
              style:color={paint(`client.${state}.text`)}
              style:border-color={paint(`client.${state}.border`)}
              data-preview-color={`client.${state}.text`}>{index ? 'Notes' : 'Files'}</button
            >
          {/each}
        </div>
        <SwayWindow
          title="Files"
          state={repairState === 'focused_tab_title' ? 'focused' : 'focused_inactive'}
          tabbed={repairState !== 'focused_tab_title'}
          {paint}
          {inspect}
        />
      </div>
      <SwayWindow title="Messages" state="urgent" {paint} {inspect} />
    </div>
  </div>
  <SwayBar {paint} {inspect} options={result.compositorOptions} {repairCheck} />
</div>

<style>
  .sway-preview {
    border-radius: 0;
  }
  .sway-tiles {
    height: 100%;
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 0;
  }
  .sway-tiles.with-bar {
    padding-bottom: 25px;
  }
  .sway-main,
  .sway-side,
  .sway-parent {
    min-width: 0;
    min-height: 0;
  }
  .sway-side {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 0;
  }
  .sway-parent {
    display: grid;
    grid-template-rows: 26px minmax(0, 1fr);
  }
  .sway-tabs {
    display: flex;
  }
  .sway-tabs button {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    padding: 3px 6px;
    border: 1px solid;
    border-radius: 0;
    font: 10px monospace;
    text-align: left;
  }
</style>
