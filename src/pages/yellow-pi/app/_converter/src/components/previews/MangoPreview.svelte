<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import DecorationWindow from './DecorationWindow.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
</script>

<div
  data-preview-background="rootcolor"
  class="compositor-desktop mango-preview"
  style:background={paint('rootcolor')}
>
  <button class="desktop-color" aria-label="Edit Mango desktop color" data-preview-color="rootcolor"
  ></button>
  <div class="mango-tiles">
    <div class="mango-main">
      <DecorationWindow
        title="Terminal"
        focused
        border={paint('focuscolor')}
        shadow={paint('shadowscolor')}
        inspect={() => inspect('focuscolor')}
      >
        <div class="mango-tabs">
          {#each ['focus_', ''] as state}
            <button
              data-preview-background={`group_bar_decorate_${state}bg_color`}
              style:background={paint(`group_bar_decorate_${state}bg_color`)}
              style:color={paint(`group_bar_decorate_${state}fg_color`)}
              style:border-color={paint('group_bar_decorate_border_color')}
              data-preview-color={`group_bar_decorate_${state}fg_color`}
              >{state ? 'Terminal' : 'Notes'}</button
            >
          {/each}
        </div>
      </DecorationWindow>
      <button
        data-preview-background="jump_label_decorate_focus_bg_color"
        class="jump-label"
        style:background={paint('jump_label_decorate_focus_bg_color')}
        style:color={paint('jump_label_decorate_focus_fg_color')}
        style:border-color={paint('jump_label_decorate_border_color')}
        data-preview-color="jump_label_decorate_focus_fg_color">A</button
      >
    </div>
    <div class="mango-side">
      <div class="mango-secondary">
        <DecorationWindow
          title="Files"
          border={paint('bordercolor')}
          inspect={() => inspect('bordercolor')}
        />
        <button
          data-preview-background="jump_label_decorate_bg_color"
          class="jump-label"
          style:background={paint('jump_label_decorate_bg_color')}
          style:color={paint('jump_label_decorate_fg_color')}
          style:border-color={paint('jump_label_decorate_border_color')}
          data-preview-color="jump_label_decorate_fg_color">B</button
        >
      </div>
      <DecorationWindow
        title="Messages"
        border={paint('urgentcolor')}
        inspect={() => inspect('urgentcolor')}
      />
    </div>
  </div>
</div>

<style>
  .mango-tiles {
    height: 100%;
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 12px;
    padding: 20px;
  }
  .mango-main,
  .mango-secondary {
    position: relative;
    min-width: 0;
    min-height: 0;
  }
  .mango-side {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 12px;
    min-height: 0;
  }
  .mango-tabs {
    display: flex;
  }
  .mango-tabs button {
    flex: 1;
    border: 4px solid;
    padding: 8px;
    font-size: 11px;
  }
  .jump-label {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border: 2px solid;
    border-radius: 5px;
    padding: 5px 12px;
    font: bold 18px monospace !important;
  }
</style>
