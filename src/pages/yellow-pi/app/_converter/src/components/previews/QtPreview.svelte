<script lang="ts">
  import { qtPalette, QT_ROLES, qtKey, qtLabel, type QtGroup } from '../../core/qt-profile';
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(qtPalette(result.fields, colors, original));
  const style = (group: QtGroup) =>
    QT_ROLES.map((role) => `--qt-${role}:${toCss(palette[qtKey(group, role)])}`).join(';');
</script>

<div
  data-preview-background={qtKey('Active', 'Window')}
  class="native qt-preview"
  style={style('Active')}
>
  <div data-preview-background={qtKey('Active', 'Window')} class="qt-window qt-active">
    <div class="qt-title">
      <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}
        >Color collection</button
      >
      <span aria-hidden="true">− &nbsp; □ &nbsp; ×</span>
    </div>
    <div class="qt-menubar">
      <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}>File</button
      >
      <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}>Edit</button
      >
      <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}>View</button
      >
    </div>
    <div class="qt-toolbar">
      <button
        data-preview-background={qtKey('Active', 'Button')}
        class="native-inspect qt-button"
        aria-label="Inspect active Qt button"
        data-preview-color={qtKey('Active', 'ButtonText')}>Open…</button
      >
      <button
        data-preview-background={qtKey('Active', 'Base')}
        class="native-inspect qt-entry qt-placeholder"
        data-preview-color={qtKey('Active', 'PlaceholderText')}>Filter files…</button
      >
    </div>
    <div class="qt-main">
      <div data-preview-background={qtKey('Active', 'Base')} class="qt-view">
        <div data-preview-background={qtKey('Active', 'Button')} class="qt-columns">
          <button class="native-inspect" data-preview-color={qtKey('Active', 'ButtonText')}
            >Name</button
          ><span data-preview-color={qtKey('Active', 'ButtonText')} role="button" tabindex="0"
            >Size</span
          >
        </div>
        <button class="native-inspect qt-row" data-preview-color={qtKey('Active', 'Text')}
          ><span>Morning.conf</span><span>1 KB</span></button
        >
        <div data-preview-background={qtKey('Active', 'Highlight')} class="qt-row qt-selected">
          <button
            class="native-inspect qt-selected-name"
            aria-label="Inspect active Qt selected row"
            data-preview-color={qtKey('Active', 'HighlightedText')}>{result.name}.conf</button
          >
          <button
            class="native-inspect"
            aria-label="Inspect active Qt selected text"
            data-preview-color={qtKey('Active', 'HighlightedText')}>2 KB</button
          >
        </div>
        <button
          data-preview-background={qtKey('Active', 'AlternateBase')}
          class="native-inspect qt-row qt-alternate"
          data-preview-color={qtKey('Active', 'Text')}
          ><span>Evening.conf</span><span>1 KB</span></button
        >
        <button
          class="native-inspect qt-view-space"
          aria-label="Inspect active Qt view background"
          data-preview-color={qtKey('Active', 'Base')}
        ></button>
      </div>
      <div class="qt-controls">
        <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}
          >Options</button
        >
        <button class="native-inspect qt-check" data-preview-color={qtKey('Active', 'WindowText')}
          ><span
            data-preview-background={qtKey('Active', 'Base')}
            data-preview-color={qtKey('Active', 'Text')}
            class="qt-checkbox"
            aria-hidden="true">✓</span
          > Preview enabled</button
        >
        <div
          data-preview-background={qtKey('Disabled', 'Window')}
          class="qt-disabled"
          style={style('Disabled')}
        >
          <button
            data-preview-background={qtKey('Disabled', 'Base')}
            class="native-inspect qt-entry"
            aria-label="Inspect disabled Qt text"
            data-preview-color={qtKey('Disabled', 'Text')}>Unavailable</button
          >
          <button
            data-preview-background={qtKey('Disabled', 'Button')}
            class="native-inspect qt-button"
            aria-label="Inspect disabled Qt button text"
            data-preview-color={qtKey('Disabled', 'ButtonText')}>Rename</button
          >
        </div>
        <button class="native-inspect qt-link" data-preview-color={qtKey('Active', 'Link')}
          >Details</button
        >
        <button
          class="native-inspect qt-visited"
          data-preview-color={qtKey('Active', 'LinkVisited')}>Recent files</button
        >
      </div>
    </div>
    <div class="qt-status">
      <button class="native-inspect" data-preview-color={qtKey('Active', 'WindowText')}
        >3 files</button
      >
      <button
        data-preview-background={qtKey('Active', 'Button')}
        class="native-inspect qt-button"
        data-preview-color={qtKey('Active', 'ButtonText')}>Close</button
      >
    </div>
  </div>
  <div class="qt-lower">
    <div
      data-preview-background={qtKey('Inactive', 'ToolTipBase')}
      class="qt-tooltip"
      style={style('Inactive')}
    >
      <button
        class="native-inspect"
        aria-label="Inspect Qt tooltip text"
        data-preview-color={qtKey('Inactive', 'ToolTipText')}>Open the selected file</button
      >
      <button
        class="native-inspect qt-tooltip-edge"
        aria-label="Inspect Qt tooltip background"
        data-preview-color={qtKey('Inactive', 'ToolTipBase')}
      ></button>
    </div>
    <div
      data-preview-background={qtKey('Inactive', 'Window')}
      class="qt-window qt-inactive"
      style={style('Inactive')}
    >
      <div class="qt-title">
        <button class="native-inspect" data-preview-color={qtKey('Inactive', 'WindowText')}
          >Inactive window</button
        ><span aria-hidden="true">×</span>
      </div>
      <div class="qt-inactive-content">
        <button
          data-preview-background={qtKey('Inactive', 'Base')}
          class="native-inspect qt-entry"
          data-preview-color={qtKey('Inactive', 'Text')}>Collection name</button
        >
        <div data-preview-background={qtKey('Inactive', 'Highlight')} class="qt-inactive-selection">
          <button
            class="native-inspect qt-selected-name"
            aria-label="Inspect inactive Qt selected row"
            data-preview-color={qtKey('Inactive', 'HighlightedText')}>Selected item</button
          >
          <button
            class="native-inspect"
            aria-label="Inspect inactive Qt selected text"
            data-preview-color={qtKey('Inactive', 'HighlightedText')}>1 KB</button
          >
        </div>
        <button
          data-preview-background={qtKey('Inactive', 'Button')}
          class="native-inspect qt-button"
          data-preview-color={qtKey('Inactive', 'ButtonText')}>Cancel</button
        >
      </div>
    </div>
  </div>
  {#if repairCheck}<div class="qt-repair-sample">
      <button
        data-preview-background={repairCheck.background}
        class="native-inspect"
        style:color={toCss(palette[repairCheck.foreground])}
        style:background={toCss(palette[repairCheck.background])}
        data-preview-color={repairCheck.foreground}
        aria-label={`Inspect ${qtLabel(repairCheck.foreground)}`}>{repairCheck.label}</button
      >
    </div>{/if}
</div>

<style>
  .qt-preview {
    position: relative;
    padding: 15px;
    background: var(--qt-Window);
    color: var(--qt-WindowText);
    font:
      12px/1.4 Arial,
      sans-serif;
    border-radius: 6px;
  }
  .qt-window {
    background: var(--qt-Window);
    color: var(--qt-WindowText);
    border: 1px solid var(--qt-Dark);
    box-shadow: 1px 2px 4px var(--qt-Shadow);
    overflow: hidden;
    border-radius: 4px;
  }
  .qt-preview button {
    padding: 5px 8px;
    border-radius: 2px;
    min-width: 0;
    min-height: 0;
    line-height: inherit;
  }
  .qt-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 3px 8px;
    background: var(--qt-Window);
    color: var(--qt-WindowText);
    border-bottom: 1px solid var(--qt-Mid);
  }
  .qt-title button {
    padding-left: 0;
  }
  .qt-menubar {
    display: flex;
    padding: 2px 4px;
  }
  .qt-toolbar {
    display: flex;
    gap: 8px;
    padding: 7px;
    border-bottom: 1px solid var(--qt-Mid);
  }
  .qt-preview .qt-button {
    background: linear-gradient(var(--qt-Midlight), var(--qt-Button));
    color: var(--qt-ButtonText);
    border: 1px solid var(--qt-Dark);
    box-shadow: inset 0 1px var(--qt-Light);
    text-align: center;
    padding: 5px 14px;
  }
  .qt-preview .qt-entry {
    background: var(--qt-Base);
    color: var(--qt-Text);
    border: 1px solid var(--qt-Mid);
    box-shadow: inset 0 1px 2px color-mix(in srgb, var(--qt-Shadow) 18%, transparent);
    padding: 5px 9px;
  }
  .qt-toolbar .qt-entry {
    flex: 1;
  }
  .qt-preview .qt-placeholder {
    color: var(--qt-PlaceholderText);
  }
  .qt-main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(110px, 31%);
    gap: 12px;
    padding: 10px;
  }
  .qt-view {
    background: var(--qt-Base);
    color: var(--qt-Text);
    border: 1px solid var(--qt-Mid);
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .qt-columns {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 8px;
    background: var(--qt-Button);
    color: var(--qt-ButtonText);
    border-bottom: 1px solid var(--qt-Mid);
    box-shadow: inset 0 1px var(--qt-Light);
  }
  .qt-preview .qt-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    border-radius: 0;
    padding: 6px 8px;
  }
  .qt-row > :first-child {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .qt-row > :last-child {
    flex-shrink: 0;
  }
  .qt-preview .qt-selected,
  .qt-inactive-selection {
    background: var(--qt-Highlight);
    color: var(--qt-HighlightedText);
    padding: 0;
    display: flex;
  }
  .qt-preview .qt-selected-name {
    flex: 1;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .qt-preview .qt-alternate {
    background: var(--qt-AlternateBase);
  }
  .qt-preview .qt-view-space {
    flex: 1;
    width: 100%;
    min-height: 50px;
  }
  .qt-controls {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }
  .qt-preview .qt-check {
    display: flex;
    align-items: center;
    gap: 7px;
    padding-left: 0;
    text-align: left;
  }
  .qt-checkbox {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    border: 1px solid var(--qt-Accent);
    color: var(--qt-Text);
    background: var(--qt-Base);
    box-shadow: 0 0 0 1px var(--qt-Accent);
  }
  .qt-disabled {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
    width: 100%;
    padding: 6px 0;
    background: var(--qt-Window);
    color: var(--qt-WindowText);
  }
  .qt-disabled .qt-entry {
    width: 100%;
  }
  .qt-preview .qt-link {
    color: var(--qt-Link);
    text-decoration: underline;
  }
  .qt-preview .qt-visited {
    color: var(--qt-LinkVisited);
    text-decoration: underline;
  }
  .qt-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 8px;
    border-top: 1px solid var(--qt-Mid);
  }
  .qt-lower {
    display: flex;
    gap: 14px;
    margin-top: 16px;
    align-items: flex-start;
    justify-content: space-between;
  }
  .qt-tooltip {
    position: relative;
    max-width: 43%;
    background: var(--qt-ToolTipBase);
    color: var(--qt-ToolTipText);
    border: 1px solid var(--qt-Dark);
    box-shadow: 1px 2px 3px var(--qt-Shadow);
    padding: 4px;
    margin-top: 9px;
  }
  .qt-preview .qt-tooltip-edge {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 10px;
    height: 100%;
    padding: 0;
  }
  .qt-inactive {
    width: 55%;
    min-width: 0;
  }
  .qt-inactive-content {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 10px;
    gap: 8px;
  }
  .qt-inactive-content > .qt-button {
    align-self: flex-end;
  }
  .qt-repair-sample {
    position: absolute;
    left: 16px;
    bottom: 16px;
    max-width: 40%;
  }
  .qt-repair-sample button {
    border: 1px solid var(--qt-Mid);
    padding: 8px 12px;
  }
  @media (max-width: 600px) {
    .qt-preview {
      padding: 8px;
      font-size: 10px;
    }
    .qt-main {
      gap: 7px;
      padding: 7px;
    }
    .qt-lower {
      gap: 8px;
    }
  }
</style>
