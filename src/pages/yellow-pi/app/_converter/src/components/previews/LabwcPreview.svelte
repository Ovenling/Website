<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import { toCss } from '../../core/color';
  import DecorationWindow from './DecorationWindow.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
</script>

<div class="compositor-desktop labwc-preview">
  {#each ['inactive', 'active'] as state}
    <div class="floating-window" class:active={state === 'active'}>
      <DecorationWindow
        title={state === 'active' ? 'Files' : 'Terminal'}
        border={paint(`window.${state}.border.color`)}
        shadow={toCss(palette[`window.${state}.shadow.color`])}
        inspect={() => inspect(`window.${state}.border.color`)}
      >
        <button
          data-preview-background={`window.${state}.title.bg.color`}
          class="decoration-title"
          style:background={paint(`window.${state}.title.bg.color`)}
          style:color={paint(`window.${state}.label.text.color`)}
          data-preview-color={`window.${state}.label.text.color`}
          ><span>{state === 'active' ? 'Files' : 'Terminal'}</span><span
            data-preview-color={`window.${state}.button.unpressed.image.color`}
            style:color={paint(`window.${state}.button.unpressed.image.color`)}>− □ ×</span
          ></button
        >
      </DecorationWindow>
    </div>
  {/each}
  <div
    data-preview-background="menu.items.bg.color"
    class="desktop-menu"
    style:background={paint('menu.items.bg.color')}
    style:border-color={paint('menu.border.color')}
  >
    <button
      data-preview-background="menu.title.bg.color"
      class="menu-title"
      style:background={paint('menu.title.bg.color')}
      style:color={paint('menu.title.text.color')}
      data-preview-color="menu.title.text.color">Applications</button
    >
    <button style:color={paint('menu.items.text.color')} data-preview-color="menu.items.text.color"
      >Terminal</button
    >
    <button
      data-preview-background="menu.items.active.bg.color"
      class="menu-selected"
      style:background={paint('menu.items.active.bg.color')}
      style:color={paint('menu.items.active.text.color')}
      data-preview-color="menu.items.active.text.color">File manager</button
    >
    <div
      data-preview-background="menu.separator.color"
      class="menu-separator"
      style:background={paint('menu.separator.color')}
    ></div>
    <button style:color={paint('menu.items.text.color')} data-preview-color="menu.items.text.color"
      >Preferences <span>›</span></button
    >
  </div>
  <button
    data-preview-background="osd.bg.color"
    class="window-switcher"
    style:background={paint('osd.bg.color')}
    style:color={paint('osd.label.text.color')}
    style:border-color={paint('osd.border.color')}
    data-preview-color="osd.label.text.color">Files <span>Terminal</span></button
  >
</div>

<style>
  .labwc-preview {
    background: #4c5965;
  }
  .floating-window {
    position: absolute;
    left: 7%;
    top: 32px;
    width: 61%;
    height: 58%;
  }
  .floating-window.active {
    left: 19%;
    top: 96px;
    width: 62%;
    height: 61%;
  }
  .desktop-menu {
    position: absolute;
    right: 4%;
    top: 53px;
    width: 155px;
    border: 1px solid;
    border-radius: 3px;
    padding: 3px;
    box-shadow: 0 6px 18px #0003;
  }
  .desktop-menu button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    border: 0;
    border-radius: 0;
    background: transparent;
    padding: 9px 10px;
    text-align: left;
    font-size: 11px;
  }
  .menu-title {
    font-weight: 600 !important;
  }
  .menu-separator {
    height: 1px;
    margin: 5px;
  }
  .window-switcher {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 24px;
    border: 1px solid;
    border-radius: 4px;
    padding: 10px 20px;
    white-space: nowrap;
  }
</style>
