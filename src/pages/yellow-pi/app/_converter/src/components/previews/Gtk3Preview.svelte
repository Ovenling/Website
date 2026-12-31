<script lang="ts">
  import { gtkPalette } from '../../core/gtk-color';
  import { gtkKey, type GtkRole } from '../../core/gtk-profile';
  import { toCss } from '../../core/color';
  import { gtkStyle } from './gtk-preview';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(gtkPalette(result.fields, colors, original));
  const key = (role: GtkRole) => gtkKey('gtk3', role);
</script>

<div
  data-preview-background={key('windowBg')}
  class="native gtk-preview gtk3-preview"
  style={gtkStyle(palette, 'gtk3')}
>
  <div data-preview-background={key('headerBg')} class="gtk-header gtk3-title">
    <button class="native-inspect" data-preview-color={key('headerFg')}>Color collection</button>
    <div aria-hidden="true">− &nbsp; □ &nbsp; ×</div>
  </div>
  <div class="gtk-toolbar">
    <button
      data-preview-background={key('buttonBg')}
      data-preview-hover-color={key('buttonHoverFg')}
      data-preview-hover-background={key('buttonHoverBg')}
      class="native-inspect gtk-button"
      data-preview-color={key('buttonFg')}
      aria-label="Inspect GTK 3 button">‹ &nbsp; ›</button
    >
    <button
      data-preview-background={key('viewBg')}
      class="native-inspect gtk-entry"
      data-preview-color={key('viewFg')}
      aria-label="Inspect GTK 3 entry">Home / Colors</button
    >
    <button
      data-preview-background={key('accentBg')}
      class="native-inspect gtk-primary"
      data-preview-color={key('accentFg')}>Open</button
    >
  </div>
  <div class="gtk-content">
    <aside data-preview-background={key('sidebarBg')} class="gtk-sidebar">
      <button class="native-inspect" data-preview-color={key('sidebarFg')}>Places</button>
      <button class="native-inspect gtk-side-item" data-preview-color={key('sidebarFg')}
        >⌂ &nbsp; Home</button
      >
      <button class="native-inspect gtk-side-item" data-preview-color={key('sidebarFg')}
        >▤ &nbsp; Documents</button
      >
      <button class="native-inspect gtk-side-item gtk-muted" data-preview-color={key('mutedFg')}
        >Recent</button
      >
    </aside>
    <div data-preview-background={key('viewBg')} class="gtk-view">
      <div class="gtk-columns">
        <button class="native-inspect" data-preview-color={key('viewFg')}>Name</button><button
          class="native-inspect gtk-muted"
          data-preview-color={key('mutedFg')}>Modified</button
        >
      </div>
      <button class="native-inspect gtk-row" data-preview-color={key('viewFg')}
        ><span>□ &nbsp; Morning.css</span><span
          data-preview-color={key('mutedFg')}
          class="gtk-muted">Today</span
        ></button
      >
      <button
        data-preview-background={key('selectedBg')}
        class="native-inspect gtk-row gtk-selected"
        data-preview-color={key('selectedFg')}
        ><span>□ &nbsp; {result.name}.css</span><span>Today</span></button
      >
      <button class="native-inspect gtk-row" data-preview-color={key('viewFg')}
        ><span>□ &nbsp; Evening.css</span><span
          data-preview-color={key('mutedFg')}
          class="gtk-muted">Yesterday</span
        ></button
      >
      <div class="gtk-samples">
        <button class="native-inspect gtk-link" data-preview-color={key('link')}
          >Theme details</button
        >
        <button class="native-inspect gtk-success" data-preview-color={key('success')}>Ready</button
        >
        <button
          data-preview-background={key('tooltipBg')}
          class="native-inspect gtk-tooltip"
          data-preview-color={key('tooltipFg')}>Theme file</button
        >
      </div>
    </div>
  </div>
  <div class="gtk-footer">
    <button class="native-inspect" data-preview-color={key('windowFg')}>3 files</button><button
      data-preview-background={key('buttonBg')}
      data-preview-hover-color={key('buttonHoverFg')}
      data-preview-hover-background={key('buttonHoverBg')}
      class="native-inspect gtk-button"
      data-preview-color={key('buttonFg')}>Cancel</button
    >
  </div>
  {#if repairCheck}<div class="gtk-repair-sample">
      <button
        data-preview-background={repairCheck.background}
        class="native-inspect"
        style:color={toCss(palette[repairCheck.foreground])}
        style:background={toCss(palette[repairCheck.background])}
        data-preview-color={repairCheck.foreground}>{repairCheck.label}</button
      >
    </div>{/if}
</div>

<style>
  .gtk3-preview {
    border-radius: 5px;
    font-family: Arial, sans-serif;
    font-size: 12px;
  }
  .gtk3-title {
    min-height: 39px;
    padding: 0 13px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
  }
  .gtk3-preview .gtk-button,
  .gtk3-preview .gtk-entry,
  .gtk3-preview .gtk-primary {
    border-radius: 4px;
  }
  .gtk3-preview .gtk-content {
    min-height: 255px;
  }
  .gtk3-preview .gtk-row {
    border-radius: 0;
  }
</style>
