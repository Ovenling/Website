<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import { toCss } from '../../core/color';
  import DecorationWindow from './DecorationWindow.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
</script>

<div
  data-preview-background="layout.background-color"
  class="compositor-desktop niri-preview"
  style:background={paint('layout.background-color')}
>
  <button
    class="desktop-color"
    aria-label="Edit Niri desktop color"
    data-preview-color="layout.background-color"
  ></button>
  <div class="niri-columns">
    <div class="niri-column">
      <DecorationWindow
        title="Files"
        border={paint('layout.border.inactive-color')}
        inspect={() => inspect('layout.border.inactive-color')}
      />
    </div>
    <div
      data-preview-background="layout.focus-ring.active-color"
      class="niri-column active-column"
      style:background={paint('layout.focus-ring.active-color')}
    >
      <button
        class="focus-ring"
        aria-label="Edit Niri focus ring"
        data-preview-color="layout.focus-ring.active-color"
      ></button>
      <DecorationWindow
        title="Terminal"
        focused
        border={paint('layout.border.active-color')}
        shadow={toCss(palette['layout.shadow.color'])}
        inspect={() => inspect('layout.border.active-color')}
      />
      <button
        data-preview-background="layout.insert-hint.color"
        class="insert-hint"
        style:background={paint('layout.insert-hint.color')}
        aria-label="Edit Niri insertion hint"
        data-preview-color="layout.insert-hint.color"
      ></button>
      <div class="niri-tabs">
        {#each ['active', 'inactive', 'urgent'] as state}<button
            data-preview-background={`layout.tab-indicator.${state}-color`}
            style:background={paint(`layout.tab-indicator.${state}-color`)}
            aria-label={`Edit ${state} tab indicator`}
            data-preview-color={`layout.tab-indicator.${state}-color`}
          ></button>{/each}
      </div>
    </div>
    <div class="niri-column">
      <DecorationWindow
        title="Notes"
        border={paint('layout.border.urgent-color')}
        inspect={() => inspect('layout.border.urgent-color')}
      />
    </div>
  </div>
</div>

<style>
  .niri-columns {
    display: flex;
    gap: 22px;
    height: 100%;
    padding: 33px 0;
    width: 136%;
    transform: translateX(-16%);
  }
  .niri-column {
    flex: 1;
    min-width: 0;
    position: relative;
  }
  .active-column {
    padding: 6px;
    border-radius: 12px;
    isolation: isolate;
  }
  .focus-ring {
    position: absolute;
    inset: 0;
    z-index: -1;
    border: 0;
    background: none;
    width: 100%;
    height: 100%;
  }
  .niri-tabs {
    position: absolute;
    right: -11px;
    top: 12px;
    bottom: 12px;
    width: 5px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .niri-tabs button {
    flex: 1;
    min-height: 0;
    border: 0;
    border-radius: 3px;
    padding: 0;
  }
  .insert-hint {
    position: absolute;
    right: calc(100% + 7.5px);
    top: 9px;
    bottom: 9px;
    width: 7px;
    border: 0;
    border-radius: 3px;
    padding: 0;
  }
</style>
