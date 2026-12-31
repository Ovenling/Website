<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import SwayWindow from './SwayWindow.svelte';
  import SwayBar from './SwayBar.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
  const repairedState = $derived(/^client\.([^.]+)\./.exec(repairCheck?.foreground ?? '')?.[1]);
  const mainState = $derived(
    repairedState && repairedState !== 'focused_tab_title' ? repairedState : 'focused',
  );
</script>

<div
  data-preview-background="output.*.background"
  class="compositor-desktop scroll-preview"
  style:background={paint('output.*.background')}
>
  <button
    class="desktop-color"
    aria-label="Edit Scroll desktop color"
    data-preview-color="output.*.background"
  ></button>
  <button
    data-preview-background="workspace_labels_background"
    class="workspace-label"
    style:color={paint('workspace_labels_color')}
    style:background={paint('workspace_labels_background')}
    aria-label="Edit Scroll workspace name"
    data-preview-color="workspace_labels_color">1</button
  >
  <div class="scroll-columns" class:with-bar={!!result.compositorOptions?.sway?.bars.length}>
    {#each [{ title: 'Files', state: 'pinned' }, { title: 'Terminal', state: mainState }, { title: 'Notes', state: 'selected' }] as window, i}
      <div class="scroll-column" class:active-column={i === 1}>
        <SwayWindow
          title={window.title}
          state={window.state}
          {paint}
          {inspect}
          rounded
          shadow={paint('default_decoration.shadow_color')}
          dim={i === 1 ? 'transparent' : paint('default_decoration.dim_color')}
        />
        <button
          data-preview-background="jump_labels_background"
          class="scroll-jump"
          style:color={paint('jump_labels_color')}
          style:background={paint('jump_labels_background')}
          aria-label={`Edit Scroll jump label ${i + 1}`}
          data-preview-color="jump_labels_color">{i + 1}</button
        >
      </div>
    {/each}
  </div>
  {#if repairedState === 'focused_tab_title'}
    <button
      data-preview-background="client.focused_tab_title.background"
      class="scroll-tab-sample"
      style:background={paint('client.focused_tab_title.background')}
      style:color={paint('client.focused_tab_title.text')}
      style:border-color={paint('client.focused_tab_title.border')}
      data-preview-color="client.focused_tab_title.text">Terminal</button
    >
  {/if}
  <SwayBar {paint} {inspect} options={result.compositorOptions} {repairCheck} />
</div>

<style>
  .scroll-columns {
    height: 100%;
    display: flex;
    gap: 16px;
    padding: 65px 20px 48px;
  }
  .scroll-columns.with-bar {
    padding-bottom: 55px;
  }
  .scroll-column {
    flex: 1;
    min-width: 0;
    position: relative;
    container-type: size;
  }
  .active-column {
    flex: 1.25;
  }
  .workspace-label {
    position: absolute;
    top: 24px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0;
    border: 0;
    border-radius: 0;
    font: 24px/1.2 monospace;
  }
  .scroll-jump {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    padding: 0;
    border: 0;
    border-radius: 0;
    font: min(38cqh, 83cqw) / 1.3 monospace !important;
  }
  .scroll-tab-sample {
    position: absolute;
    top: 65px;
    left: 32%;
    width: 36%;
    height: 27px;
    border: 1px solid;
    border-radius: 0;
  }
  @media (max-width: 640px) {
    .scroll-columns {
      gap: 7px;
      padding-left: 10px;
      padding-right: 10px;
    }
  }
</style>
