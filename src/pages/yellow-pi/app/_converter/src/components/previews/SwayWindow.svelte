<script lang="ts">
  import DecorationWindow from './DecorationWindow.svelte';
  let {
    title,
    state,
    paint,
    inspect,
    rounded = false,
    tabbed = false,
    shadow = 'transparent',
    dim = 'transparent',
  }: {
    title: string;
    state: string;
    paint: (key: string) => string;
    inspect: (key: string) => void;
    rounded?: boolean;
    tabbed?: boolean;
    shadow?: string;
    dim?: string;
  } = $props();
</script>

<div
  class="sway-window"
  style:--window-dim={dim}
  style:--window-radius={rounded ? '9px' : '0px'}
  style:box-shadow={`0 8px 24px ${shadow}`}
>
  {#if !tabbed}
    <div
      data-preview-background={`client.${state}.background`}
      class="sway-titlebar"
      style:background={paint(`client.${state}.background`)}
      style:border-color={paint(`client.${state}.border`)}
    >
      <button
        class="sway-title"
        style:color={paint(`client.${state}.text`)}
        aria-label={`Edit ${title} title text`}
        data-preview-color={`client.${state}.text`}>{title}</button
      >
      <button
        class="sway-title-background"
        aria-label={`Edit ${title} title background`}
        data-preview-color={`client.${state}.background`}
      ></button>
    </div>
  {/if}
  <div class="sway-window-body">
    <DecorationWindow
      {title}
      border={paint(`client.${state}.child_border`)}
      radius={rounded ? 9 : 0}
      borderWidth={2}
      omitTopEdge
      showContentTitle={false}
      inspect={() => inspect(`client.${state}.child_border`)}
    />
    <div class="sway-dim"></div>
  </div>
</div>

<style>
  .sway-window {
    height: 100%;
    min-height: 0;
    position: relative;
    display: flex;
    flex-direction: column;
    border-radius: var(--window-radius);
  }
  .sway-window-body {
    position: relative;
    flex: 1;
    min-height: 0;
  }
  .sway-titlebar {
    display: flex;
    height: 26px;
    flex-shrink: 0;
    border: 1px solid;
    border-radius: var(--window-radius) var(--window-radius) 0 0;
    overflow: hidden;
  }
  .sway-titlebar button {
    border: 0;
    border-radius: 0;
    background: none;
    padding: 3px 7px;
    font: 11px/1.4 monospace;
    min-width: 0;
  }
  .sway-title {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .sway-title-background {
    flex: 1;
  }
  .sway-titlebar button:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }
  .sway-dim {
    position: absolute;
    inset: 0 2px 2px;
    background: var(--window-dim);
    pointer-events: none;
    border-radius: 0 0 max(0px, calc(var(--window-radius) - 2px))
      max(0px, calc(var(--window-radius) - 2px));
  }
</style>
