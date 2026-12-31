<script lang="ts">
  import { gtkPalette } from '../../core/gtk-color';
  import { gtkKey, type GtkRole } from '../../core/gtk-profile';
  import { toCss } from '../../core/color';
  import { gtkStyle } from './gtk-preview';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(gtkPalette(result.fields, colors, original));
  const key = (role: GtkRole) => gtkKey('gtk4', role);
</script>

<div
  data-preview-background={key('windowBg')}
  class="native gtk-preview gtk4-preview"
  style={gtkStyle(palette, 'gtk4')}
>
  <div data-preview-background={key('headerBg')} class="gtk-header gtk4-title">
    <button class="native-inspect" data-preview-color={key('headerFg')}>Preferences</button><button
      data-preview-background={key('buttonHoverBg')}
      class="native-inspect gtk-close"
      data-preview-color={key('headerFg')}
      aria-label="Inspect GTK 4 header">×</button
    >
  </div>
  <div class="gtk-content">
    <aside data-preview-background={key('sidebarBg')} class="gtk-sidebar">
      <button
        data-preview-background={key('selectedBg')}
        class="native-inspect gtk-side-item gtk-selected"
        data-preview-color={key('selectedFg')}>Appearance</button
      >
      <button class="native-inspect gtk-side-item" data-preview-color={key('sidebarFg')}
        >Behavior</button
      >
      <button class="native-inspect gtk-side-item gtk-muted" data-preview-color={key('mutedFg')}
        >Shortcuts</button
      >
    </aside>
    <div class="gtk4-settings">
      <button class="native-inspect gtk4-heading" data-preview-color={key('windowFg')}
        >Appearance</button
      >
      <button class="native-inspect gtk-muted gtk4-description" data-preview-color={key('mutedFg')}
        >Choose how the app looks.</button
      >
      <div data-preview-background={key('cardBg')} class="gtk-card">
        <button class="native-inspect gtk-setting" data-preview-color={key('cardFg')}
          ><span>Color theme</span><span data-preview-color={key('mutedFg')} class="gtk-muted"
            >{result.name} &nbsp; ›</span
          ></button
        >
        <button class="native-inspect gtk-setting" data-preview-color={key('cardFg')}
          ><span>Show preview</span><span
            data-preview-background={key('accentBg')}
            data-preview-color={key('accentBg')}
            class="gtk-switch"><span data-preview-color={key('accentFg')}></span></span
          ></button
        >
      </div>
      <div class="gtk-toolbar gtk4-input">
        <button
          data-preview-background={key('viewBg')}
          class="native-inspect gtk-entry"
          data-preview-color={key('viewFg')}
          aria-label="Inspect GTK 4 entry">Search colors…</button
        ><button
          data-preview-background={key('accentBg')}
          class="native-inspect gtk-primary"
          data-preview-color={key('accentFg')}>Apply</button
        >
      </div>
      <div data-preview-background={key('cardBg')} class="gtk-card gtk-status-card">
        <button class="native-inspect gtk-success" data-preview-color={key('success')}
          >✓ &nbsp; Theme loaded</button
        ><button class="native-inspect gtk-link" data-preview-color={key('link')}
          >View details</button
        >
      </div>
      <div class="gtk-samples">
        <button
          data-preview-background={key('buttonBg')}
          data-preview-hover-color={key('buttonHoverFg')}
          data-preview-hover-background={key('buttonHoverBg')}
          class="native-inspect gtk-button"
          data-preview-color={key('buttonFg')}>Reset</button
        ><button
          data-preview-background={key('destructiveBg')}
          class="native-inspect gtk-destructive"
          data-preview-color={key('destructiveFg')}>Remove</button
        >
      </div>
    </div>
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
  .gtk4-preview {
    border-radius: 12px;
    font-family: Arial, sans-serif;
    font-size: 12px;
  }
  .gtk4-title {
    min-height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    font-weight: 700;
  }
  .gtk4-preview .gtk-close {
    position: absolute;
    right: 12px;
    border-radius: 50%;
    width: 25px;
    height: 25px;
    background: var(--gtk-buttonHoverBg);
  }
  .gtk4-settings {
    padding: 24px;
    flex: 1;
    min-width: 0;
  }
  .gtk4-preview .gtk4-heading {
    font-size: 18px;
    font-weight: 700;
    display: block;
    margin-bottom: 5px;
  }
  .gtk4-description {
    display: block;
    margin-bottom: 19px;
  }
  .gtk4-preview .gtk-setting {
    width: 100%;
    padding: 15px 13px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    text-align: left;
  }
  .gtk-setting + .gtk-setting {
    border-top: 1px solid var(--gtk-border);
  }
  .gtk4-preview .gtk-toolbar {
    padding: 16px 0;
    border: 0;
  }
  .gtk4-preview .gtk-sidebar {
    padding: 12px 8px;
  }
  .gtk4-preview .gtk-samples {
    padding: 18px 0 0;
  }
  .gtk4-preview .gtk-status-card {
    padding: 14px;
    display: flex;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }
  .gtk4-preview .gtk-button,
  .gtk4-preview .gtk-primary,
  .gtk4-preview .gtk-destructive {
    padding: 8px 18px;
  }
  @container (max-width:440px) {
    .gtk4-settings {
      padding: 16px 10px;
    }
    .gtk4-preview .gtk-sidebar {
      width: 92px;
    }
    .gtk4-preview .gtk-setting {
      padding: 12px 9px;
      flex-wrap: wrap;
    }
    .gtk4-preview .gtk4-heading {
      font-size: 16px;
    }
  }
</style>
