<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import { mix, toCss } from '../../core/color';
  import DecorationWindow from './DecorationWindow.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
  // Umbriel's scene/color.h lifts an opaque keycap 9% toward its label color.
  const keycap = (key: string) =>
    toCss({ ...mix(palette['colors.background'], palette[key], 0.09), a: 1 });
</script>

<div class="compositor-desktop umbriel-preview">
  <button
    data-preview-background="colors.overview.background_tint"
    class="umbriel-tint"
    style:background={paint('colors.overview.background_tint')}
    aria-label="Edit Umbriel overview tint"
    data-preview-color="colors.overview.background_tint"
  ></button>
  <div
    data-preview-background="colors.overview.workspace_background"
    class="umbriel-workspace"
    style:background={paint('colors.overview.workspace_background')}
  >
    <div class="umbriel-windows">
      <div
        data-preview-background="colors.border.outer"
        class="umbriel-window"
        style:background={paint('colors.border.outer')}
      >
        <DecorationWindow
          title="Terminal"
          focused
          radius={5}
          borderWidth={1}
          border={paint('colors.border.focused')}
          shadow={paint('colors.shadow')}
          inspect={() => inspect('colors.border.focused')}
        />
        <button
          class="window-badge"
          data-preview-background="colors.background"
          style:color={paint('colors.overview.badge')}
          style:background={keycap('colors.overview.badge')}
          aria-label="Edit Umbriel Terminal shortcut badge"
          data-preview-color="colors.overview.badge">1</button
        >
      </div>
      <button
        data-preview-background="colors.insert_hint"
        class="umbriel-insert"
        style:background={paint('colors.insert_hint')}
        aria-label="Edit Umbriel insertion hint"
        data-preview-color="colors.insert_hint"
      ></button>
      <div
        data-preview-background="colors.border.outer"
        class="umbriel-window"
        style:background={paint('colors.border.outer')}
      >
        <DecorationWindow
          title="Files"
          radius={5}
          borderWidth={1}
          border={paint('colors.border.unfocused')}
          inspect={() => inspect('colors.border.unfocused')}
        />
        <button
          class="window-badge"
          data-preview-background="colors.background"
          style:color={paint('colors.overview.badge')}
          style:background={keycap('colors.overview.badge')}
          aria-label="Edit Umbriel Files shortcut badge"
          data-preview-color="colors.overview.badge">2</button
        >
      </div>
    </div>
  </div>
  <div
    data-preview-background="colors.background"
    class="umbriel-panel"
    style:background={paint('colors.background')}
    style:border-color={paint('colors.accent_primary')}
    style:box-shadow={`0 6px 24px ${paint('colors.shadow')}`}
  >
    <button
      class="panel-title"
      style:color={paint('colors.accent_primary')}
      data-preview-color="colors.accent_primary">Keybindings</button
    >
    <button
      class="panel-group"
      style:color={paint('colors.accent_secondary')}
      data-preview-color="colors.accent_secondary">Windows</button
    >
    {#each [['Mod + Return', 'Open terminal'], ['Mod + Q', 'Close window'], ['Mod + O', 'Overview']] as [keys, action]}
      <div class="binding">
        <button
          class="binding-keys"
          data-preview-background="colors.background"
          style:color={paint('colors.accent_primary')}
          style:background={keycap('colors.text_primary')}
          data-preview-color="colors.accent_primary">{keys}</button
        >
        <button style:color={paint('colors.text_primary')} data-preview-color="colors.text_primary"
          >{action}</button
        >
      </div>
    {/each}
    <button
      class="panel-help"
      style:color={paint('colors.text_muted')}
      data-preview-color="colors.text_muted">Press any key to dismiss</button
    >
    {#if repairCheck?.foreground === 'colors.warning' || repairCheck?.foreground === 'colors.error'}
      <button
        data-preview-background="colors.background"
        class="umbriel-status"
        style:background={paint('colors.background')}
        style:color={paint(repairCheck.foreground)}
        style:border-color={paint(repairCheck.foreground)}
        data-preview-color={repairCheck.foreground}
      >
        {repairCheck.foreground === 'colors.warning'
          ? 'Configuration warning'
          : 'Configuration error'}
      </button>
    {/if}
  </div>
</div>

<style>
  .umbriel-preview {
    background: #222831;
  }
  .umbriel-tint {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    border-radius: 0;
  }
  .umbriel-workspace {
    position: absolute;
    inset: 36px 20px 40px;
    border-radius: 5px;
    padding: 20px;
  }
  .window-badge {
    position: absolute;
    top: 6px;
    left: 6px;
    min-width: 26px;
    height: 26px;
    border: 0;
    border-radius: 5px;
    padding: 0 8px;
    font: bold 19px/26px monospace;
  }
  .umbriel-windows {
    height: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) 5px minmax(0, 1fr);
    gap: 7px;
  }
  .umbriel-window {
    position: relative;
    min-width: 0;
    padding: 1px;
    border-radius: 6px;
  }
  .umbriel-insert {
    margin: 4px 0;
    width: 5px;
    border: 0;
    border-radius: 3px;
    padding: 0;
  }
  .umbriel-panel {
    position: absolute;
    top: 28%;
    left: 50%;
    transform: translateX(-50%);
    width: min(325px, 82%);
    padding: 18px;
    border: 1px solid;
    border-radius: 10px;
  }
  .umbriel-panel button {
    display: block;
    border: 0;
    padding: 0;
    border-radius: 0;
    background: none;
    text-align: left;
  }
  .umbriel-panel .panel-title {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 15px;
  }
  .umbriel-panel .panel-group {
    font-size: 11px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .binding {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: 12px;
    margin: 9px 0;
  }
  .binding button {
    font-size: 11px;
  }
  .umbriel-panel .binding-keys {
    width: fit-content;
    padding: 1px 4px;
    border-radius: 3px;
    font-family: monospace !important;
    white-space: nowrap;
  }
  .umbriel-panel .panel-help {
    margin-top: 15px;
    font-size: 10px;
  }
  .umbriel-panel .umbriel-status {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 12px);
    border: 2px solid;
    padding: 9px 12px;
    border-radius: 7px;
    font-size: 11px;
  }
  @media (max-width: 640px) {
    .umbriel-panel {
      padding: 12px;
    }
    .binding {
      gap: 7px;
    }
  }
</style>
