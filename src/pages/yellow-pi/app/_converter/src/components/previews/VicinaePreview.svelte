<script lang="ts">
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  import moonIcon from '../../assets/preview/moon.svg?inline';
  import activityIcon from '../../assets/preview/activity.svg?inline';
  import processorIcon from '../../assets/preview/processor.svg?inline';
  import searchIcon from '../../assets/preview/search.svg?inline';
  import returnIcon from '../../assets/preview/return.svg?inline';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const color = (key: string) =>
    original
      ? result.fields.find((f) => f.key === key)!.original
      : (colors?.[key] ?? result.fields.find((f) => f.key === key)!.color);
  const c = (key: string) => toCss(color(key));
  // Some checked states (tooltips, text selection, and action buttons) aren't
  // normally visible in the search results. Show that state while its repair is previewed.
  const repairSamples: Record<string, string> = {
    'text.default': 'Preview text',
    'text.placeholder': 'Search applications…',
    'text.selection.foreground': 'Selected text',
    'button.primary.foreground': 'Open application',
    'button.primary.hover.foreground': 'Open application',
    'tooltip.foreground': 'Open application',
    'text.links.default': 'View details',
  };
  const repairSample = $derived(repairCheck ? repairSamples[repairCheck.foreground] : undefined);
</script>

<div
  data-preview-background="core.background"
  class="native launcher"
  style:background={c('core.background')}
  style:color={c('core.foreground')}
  style:border-color={c('main_window.border')}
  style:--launcher-hover-background={c('list.item.hover.background')}
  style:--launcher-hover-foreground={c('list.item.hover.foreground')}
  style:--launcher-hover-secondary={c('list.item.hover.secondary_foreground')}
  style:--launcher-selected-secondary={c('list.item.selection.secondary_foreground')}
  style:--launcher-muted={c('text.muted')}
  style:--shortcut-surface={toCss({ ...color('core.foreground'), a: 0.08 })}
  style:--shortcut-border={toCss({ ...color('core.foreground'), a: 0.14 })}
>
  <div class="launcher-search" style:border-color={c('core.border')}>
    <button
      class="native-inspect launcher-query"
      aria-label="Inspect search text"
      data-preview-color="core.foreground">top</button
    >
  </div>
  <div class="launcher-results">
    <div
      data-preview-color="text.muted"
      role="button"
      tabindex="0"
      class="launcher-section"
      style:color={c('text.muted')}
    >
      Results (3)
    </div>
    <button
      data-preview-background="list.item.selection.background"
      class="native-inspect launcher-row selected-row"
      style:background={c('list.item.selection.background')}
      style:color={c('list.item.selection.foreground')}
      data-preview-color="list.item.selection.foreground"
    >
      <span
        data-preview-color="accents.red"
        data-preview-background="accents.red"
        class="launcher-icon-tile"
        style:background={c('accents.red')}><img src={activityIcon} alt="" /></span
      >
      <span class="launcher-row-copy"><span>btop++</span></span>
      <span data-preview-color="list.item.selection.secondary_foreground" class="launcher-accessory"
        >Application</span
      >
    </button>
    <button
      class="native-inspect launcher-row"
      class:repair-hover={repairCheck?.background === 'list.item.hover.background'}
      data-preview-color="core.foreground"
      data-preview-hover-color="list.item.hover.foreground"
      data-preview-hover-background="list.item.hover.background"
    >
      <span
        data-preview-color="accents.purple"
        data-preview-background="accents.purple"
        class="launcher-icon-tile"
        style:background={c('accents.purple')}><img src={processorIcon} alt="" /></span
      >
      <span class="launcher-row-copy"><span>nvtop</span></span>
      <span
        data-preview-color="text.muted"
        data-preview-hover-color="list.item.hover.secondary_foreground"
        class="launcher-accessory">Application</span
      >
    </button>
    <button
      class="native-inspect launcher-row"
      data-preview-color="core.foreground"
      data-preview-hover-color="list.item.hover.foreground"
      data-preview-hover-background="list.item.hover.background"
    >
      <span
        data-preview-color="accents.cyan"
        data-preview-background="accents.cyan"
        class="launcher-icon-tile"
        style:background={c('accents.cyan')}><img src={moonIcon} alt="" /></span
      >
      <span class="launcher-row-copy"><span>Noctalia</span></span>
      <span
        data-preview-color="text.muted"
        data-preview-hover-color="list.item.hover.secondary_foreground"
        class="launcher-accessory">Application</span
      >
    </button>
    <div
      data-preview-color="text.muted"
      role="button"
      tabindex="0"
      class="launcher-section"
      style:color={c('text.muted')}
    >
      Use "top" with…
    </div>
    <button
      class="native-inspect launcher-row"
      data-preview-color="core.foreground"
      data-preview-hover-color="list.item.hover.foreground"
      data-preview-hover-background="list.item.hover.background"
    >
      <span
        data-preview-color="accents.blue"
        data-preview-background="accents.blue"
        class="launcher-icon-tile"
        style:background={c('accents.blue')}><img src={searchIcon} alt="" /></span
      >
      <span class="launcher-row-copy"
        ><span>Search Files</span><small
          data-preview-color="text.muted"
          data-preview-hover-color="list.item.hover.secondary_foreground">System files</small
        ></span
      >
      <span
        data-preview-color="text.muted"
        data-preview-hover-color="list.item.hover.secondary_foreground"
        class="launcher-accessory">Command</span
      >
    </button>
  </div>
  {#if repairCheck && repairSample}
    <div class="launcher-repair-sample" style:background={toCss(repairCheck.backing)}>
      <span
        data-preview-background={repairCheck.background}
        data-preview-color={repairCheck.foreground}
        role="button"
        tabindex="0"
        class:repair-link={repairCheck.foreground === 'text.links.default'}
        style:background={c(repairCheck.background)}
        style:color={c(repairCheck.foreground)}>{repairSample}</span
      >
    </div>
  {/if}
  <div
    data-preview-background="main_window.footer.background"
    class="launcher-footer"
    style:background={c('main_window.footer.background')}
    style:border-color={c('core.border')}
  >
    <span
      data-preview-color="text.muted"
      role="button"
      tabindex="0"
      class="launcher-version"
      style:color={c('text.muted')}
      ><span class="launcher-brand" style:--brand-icon={`url("${moonIcon}")`}></span>0.1.49</span
    >
    <div class="launcher-actions">
      <button
        class="native-inspect launcher-action"
        data-preview-hover-background="list.item.hover.background"
        class:repair-hover={repairCheck?.label === 'Hovered footer action text'}
        data-preview-color="core.foreground"
      >
        <span>Open Application</span><kbd
          data-preview-background="core.foreground"
          aria-label="Enter"
          ><span class="launcher-return" style:--return-icon={`url("${returnIcon}")`}></span></kbd
        >
      </button>
      <span
        data-preview-background="text.muted"
        class="launcher-action-separator"
        style:background={c('text.muted')}
      ></span>
      <button
        class="native-inspect launcher-action launcher-secondary-action"
        class:repair-hover={repairCheck?.label === 'Hovered footer secondary text'}
        data-preview-color="text.muted"
        data-preview-hover-color="list.item.hover.secondary_foreground"
        data-preview-hover-background="list.item.hover.background"
      >
        <span>Actions</span><span
          data-preview-color="core.foreground"
          class="launcher-shortcuts"
          style:color={c('core.foreground')}
          ><kbd data-preview-background="core.foreground">Ctrl</kbd><kbd
            data-preview-background="core.foreground">B</kbd
          ></span
        >
      </button>
    </div>
  </div>
</div>

<style>
  .launcher {
    position: relative;
    display: flex;
    flex-direction: column;
    aspect-ratio: 950 / 590;
    min-height: 380px;
    border-width: 2px;
    border-radius: 10px;
    font-family: 'Preview Outfit', sans-serif;
    font-size: 13px;
  }
  .launcher-repair-sample {
    position: absolute;
    bottom: 62px;
    right: 18px;
    border-radius: 6px;
    overflow: hidden;
    pointer-events: none;
  }
  .launcher-repair-sample span {
    display: block;
    padding: 10px 14px;
  }
  .repair-link {
    text-decoration: underline;
  }
  .launcher-search {
    display: flex;
    flex-shrink: 0;
    height: 62px;
    border-bottom: 1px solid;
    padding: 0 16px;
  }
  .launcher-query {
    width: 100%;
    padding: 0;
    font-size: 16px;
  }
  .launcher-results {
    flex: 1;
    padding: 0 6px;
  }
  .launcher-section {
    padding: 10px 10px 6px;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
  }
  .launcher-row {
    --launcher-row-secondary: var(--launcher-muted);
    display: flex;
    align-items: center;
    width: 100%;
    height: 38px;
    min-height: 38px;
    gap: 10px;
    padding: 0 8px;
    border-radius: 10px;
  }
  .launcher .native-inspect:hover:not(:disabled) {
    outline: none;
  }
  .launcher-row:not(.selected-row):hover,
  .launcher-row.repair-hover {
    --launcher-row-secondary: var(--launcher-hover-secondary);
    background: var(--launcher-hover-background);
    color: var(--launcher-hover-foreground);
  }
  .launcher-row-copy {
    display: flex;
    align-items: baseline;
    gap: 6px;
    flex: 1;
    min-width: 0;
    text-align: left;
  }
  .launcher-row-copy > span,
  .launcher-row-copy small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .launcher-row-copy small {
    font-size: 12px;
  }
  .launcher-row-copy small,
  .launcher-accessory {
    color: var(--launcher-row-secondary);
  }
  .selected-row {
    --launcher-row-secondary: var(--launcher-selected-secondary);
  }
  .launcher-accessory {
    flex-shrink: 0;
    font-size: 12px;
  }
  .launcher-icon-tile {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
  }
  .launcher-icon-tile {
    display: grid;
    place-items: center;
    border-radius: 5px;
  }
  .launcher-icon-tile img {
    width: 16px;
    height: 16px;
    filter: brightness(0) invert(1);
  }
  .launcher-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    min-height: 42px;
    padding: 6px 16px;
    gap: 12px;
    border-top: 1px solid;
    font-size: 12px;
  }
  .launcher-version,
  .launcher-actions,
  .launcher-action,
  .launcher-shortcuts {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .launcher-version {
    white-space: nowrap;
    flex-shrink: 0;
  }
  .launcher-brand {
    width: 16px;
    height: 16px;
    background: currentColor;
    mask: var(--brand-icon) center / contain no-repeat;
  }
  .launcher-actions {
    gap: 4px;
  }
  .launcher-action {
    min-height: 28px;
    padding: 3px 8px;
    border-radius: 6px;
    white-space: nowrap;
    font-size: 12px;
  }
  .launcher-action:hover,
  .launcher-action.repair-hover {
    background: var(--launcher-hover-background);
  }
  .launcher-secondary-action {
    color: var(--launcher-muted);
  }
  .launcher-secondary-action:hover,
  .launcher-secondary-action.repair-hover {
    color: var(--launcher-hover-secondary);
  }
  .launcher-action-separator {
    height: 12px;
    width: 1px;
    opacity: 0.35;
  }
  .launcher kbd {
    display: grid;
    place-items: center;
    height: 20px;
    min-width: 20px;
    padding: 0 5px;
    border-radius: 6px;
    border: 1px solid var(--shortcut-border);
    background: var(--shortcut-surface);
    font: inherit;
    font-size: 11px;
    font-weight: 500;
  }
  .launcher-return {
    width: 11px;
    height: 11px;
    background: currentColor;
    mask: var(--return-icon) center / contain no-repeat;
  }

  @container native-preview (max-width: 520px) {
    .launcher {
      min-height: 380px;
      font-size: 12px;
    }
    .launcher-search {
      height: 54px;
      padding: 0 12px;
    }
    .launcher-row {
      gap: 7px;
      padding: 0 6px;
    }
    .launcher-accessory,
    .launcher-version {
      display: none;
    }
    .launcher-row-copy small {
      max-width: 40%;
      font-size: 11px;
    }
    .launcher-footer {
      justify-content: flex-end;
      padding: 6px;
    }
    .launcher-action {
      padding: 3px 4px;
      font-size: 11px;
      gap: 4px;
    }
    .launcher-actions {
      gap: 2px;
    }
  }
</style>
