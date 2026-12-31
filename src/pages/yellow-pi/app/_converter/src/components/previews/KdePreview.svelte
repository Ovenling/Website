<script lang="ts">
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors }: NativePreviewProps = $props();
  const color = (key: string) =>
    original
      ? result.fields.find((f) => f.key === key)!.original
      : (colors?.[key] ?? result.fields.find((f) => f.key === key)!.color);
  const c = (key: string) => toCss(color(key));
</script>

<div
  data-preview-background="Window.BackgroundNormal"
  class="native desktop-window"
  style:background={c('Window.BackgroundNormal')}
  style:color={c('Window.ForegroundNormal')}
>
  <div
    data-preview-background="Header.BackgroundNormal"
    class="native-titlebar"
    style:background={c('Header.BackgroundNormal')}
    style:color={c('Header.ForegroundNormal')}
  >
    <span role="button" tabindex="0" data-preview-color="Header.ForegroundNormal"
      >Color collection</span
    ><span aria-hidden="true">−　□　×</span>
  </div>
  <div class="desktop-content">
    <aside class="desktop-sidebar">
      <strong>Places</strong><span>⌂ &nbsp; Home</span><span>▧ &nbsp; Pictures</span><span
        >◈ &nbsp; Themes</span
      >
    </aside>
    <div
      data-preview-background="View.BackgroundNormal"
      class="desktop-view"
      style:background={c('View.BackgroundNormal')}
      style:color={c('View.ForegroundNormal')}
    >
      <div
        role="button"
        tabindex="0"
        data-preview-color="View.ForegroundInactive"
        class="file-heading"
        style:color={c('View.ForegroundInactive')}
      >
        NAME <span>COLLECTION</span>
      </div>
      <button
        class="native-inspect file-row"
        style:color={c('View.ForegroundNormal')}
        data-preview-color="View.ForegroundNormal"
        >◫ &nbsp; Morning light <small>Warm colors</small></button
      ><button
        data-preview-background="View.BackgroundAlternate"
        class="native-inspect file-row"
        style:background={c('View.BackgroundAlternate')}
        style:color={c('View.ForegroundNormal')}
        data-preview-color="View.ForegroundNormal"
        >◫ &nbsp; Garden notes <small>Fresh colors</small></button
      ><button
        data-preview-background="Selection.BackgroundNormal"
        class="native-inspect file-row"
        style:background={c('Selection.BackgroundNormal')}
        style:color={c('Selection.ForegroundNormal')}
        data-preview-color="Selection.ForegroundNormal"
        >◈ &nbsp; {result.name}<small
          data-preview-color="Selection.ForegroundInactive"
          style:color={c('Selection.ForegroundInactive')}>Selected</small
        ></button
      >
      <div class="native-details">
        <button
          class="native-inspect native-link"
          style:color={c('View.ForegroundLink')}
          data-preview-color="View.ForegroundLink">View collection ↗</button
        ><span
          data-preview-color="View.ForegroundPositive"
          role="button"
          tabindex="0"
          style:color={c('View.ForegroundPositive')}>● Ready</span
        >
      </div>
      <button
        data-preview-background="Tooltip.BackgroundNormal"
        class="native-inspect tooltip-patch"
        style:background={c('Tooltip.BackgroundNormal')}
        style:color={c('Tooltip.ForegroundNormal')}
        data-preview-color="Tooltip.ForegroundNormal">Tooltip text</button
      >
    </div>
  </div>
  <div class="native-footer">
    <span role="button" tabindex="0" data-preview-color="Window.ForegroundNormal"
      >3 items in your collection</span
    ><button
      data-preview-background="Button.BackgroundNormal"
      class="native-inspect native-primary"
      style:background={c('Button.BackgroundNormal')}
      style:color={c('Button.ForegroundNormal')}
      data-preview-color="Button.ForegroundNormal">Open collection</button
    >
  </div>
</div>

<style>
  .native-details {
    display: flex;
    gap: 12px;
    align-items: center;
    flex-wrap: wrap;
    padding: 4px 8px;
  }
  .native-details button {
    font-size: 10px;
    padding: 5px 7px;
  }
  .native-link {
    text-decoration: underline;
  }
  .tooltip-patch {
    border: 1px solid;
    padding: 7px 9px;
    font-size: 10px;
    border-radius: 5px;
  }
  .native-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #8884;
    padding: 10px 17px;
    gap: 12px;
    font-size: 9px;
  }
  .native-primary {
    padding: 8px 12px;
    font-size: 11px;
    min-height: 34px;
    white-space: nowrap;
  }
  .native-titlebar {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 14px;
    font-size: 11px;
    font-weight: 650;
  }
  .desktop-content {
    display: grid;
    grid-template-columns: 108px minmax(0, 1fr);
  }
  .desktop-sidebar {
    padding: 20px 12px;
    display: grid;
    align-content: start;
    gap: 18px;
    font-size: 10px;
  }
  .desktop-view {
    padding: 14px 8px 25px;
    min-width: 0;
  }
  .file-heading {
    display: flex;
    justify-content: space-between;
    font-size: 8px;
    padding: 3px 7px 15px;
  }
  .file-row {
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    padding: 10px 8px;
  }
  .file-row small {
    font-size: 9px;
  }
  .desktop-view .native-details {
    padding-top: 30px;
    margin-bottom: 12px;
  }

  @media (max-width: 520px) {
    .native-details {
      gap: 4px;
    }
    .native-details button {
      font-size: 9px;
    }
    .native-footer {
      padding: 9px 12px;
    }
    .desktop-content {
      grid-template-columns: 65px minmax(0, 1fr);
    }
    .desktop-sidebar {
      font-size: 8px;
      padding: 17px 7px;
    }
    .file-heading > span,
    .file-row small {
      display: none;
    }
    .file-row {
      justify-content: flex-start;
      font-size: 9px;
    }
  }
</style>
