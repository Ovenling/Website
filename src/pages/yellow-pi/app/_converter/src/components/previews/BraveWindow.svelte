<script lang="ts">
  import { braveKey } from '../../core/brave-profile';
  import { batPalette } from '../../core/bat-profile';
  import { composite, rgba, toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let {
    result,
    original = false,
    colors,
    repairCheck,
    origin = false,
  }: NativePreviewProps & { origin?: boolean } = $props();
  const palette = $derived(batPalette(result.fields, colors, original));
  const css = (key: string) => toCss(palette[braveKey(key)]);
  const theme = $derived(
    Object.keys(palette)
      .map(
        (key) =>
          `--${key.slice(13)}:${toCss(key === braveKey('ntp_background') ? composite(palette[key], rgba(1, 1, 1)) : palette[key])}`,
      )
      .join(';'),
  );
</script>

<div
  class="native brave-preview"
  aria-label={origin ? 'Brave Origin preview' : 'Brave preview'}
  style={theme}
>
  <div class="browser-frame" data-preview-background={braveKey('frame')}>
    <div class="browser-tabs">
      <button
        class="native-inspect browser-tab"
        data-preview-color={braveKey('tab_background_text')}
        data-preview-background={braveKey('background_tab')}
        ><span class="tab-symbol">◇</span>Color collection<span class="tab-close">×</span></button
      >
      <button
        class="native-inspect browser-tab active"
        data-preview-color={braveKey('tab_text')}
        data-preview-background={braveKey('toolbar')}
        ><span class="tab-symbol">○</span>New Tab<span class="tab-close">×</span></button
      >
      <button
        class="native-inspect new-tab"
        data-preview-color={braveKey('tab_background_text')}
        aria-label="Inspect new tab button">+</button
      >
      <span class="window-controls" aria-hidden="true">− &nbsp; □ &nbsp; ×</span>
    </div>
    <div class="browser-toolbar" data-preview-background={braveKey('toolbar')}>
      {#each ['Back', 'Forward', 'Reload'] as action, i}<button
          class="native-inspect tool-icon"
          aria-label={`Inspect ${action.toLowerCase()} icon`}
          data-preview-color={braveKey('toolbar_button_icon')}
          ><svg viewBox="0 0 20 20" aria-hidden="true"
            ><path
              d={i === 0
                ? 'M12 4l-6 6 6 6M6 10h11'
                : i === 1
                  ? 'M8 4l6 6-6 6M3 10h11'
                  : 'M16 7a6 6 0 1 0 0 6M16 3v5h-5'}
            /></svg
          ></button
        >{/each}
      <div class="address-bar" data-preview-background={braveKey('omnibox_background')}>
        <button class="native-inspect address-text" data-preview-color={braveKey('omnibox_text')}
          >Search or enter address</button
        >
        <button
          class="native-inspect address-icon"
          data-preview-color={braveKey('omnibox_text')}
          aria-label="Inspect address bar icon"
          ><svg viewBox="0 0 20 20" aria-hidden="true"
            ><path d="M10 2l6 3v5c0 4-6 7-6 7S4 14 4 10V5z" /></svg
          ></button
        >
      </div>
      {#if !origin}<button
          class="native-inspect tool-icon optional-icon"
          aria-label="Inspect sidebar icon"
          data-preview-color={braveKey('toolbar_button_icon')}
          ><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM12 4v12" /></svg
          ></button
        >{/if}
      <button
        class="native-inspect tool-icon"
        aria-label="Inspect menu icon"
        data-preview-color={braveKey('toolbar_button_icon')}
        ><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 5h12M4 10h12M4 15h12" /></svg
        ></button
      >
    </div>
    <div class="browser-bookmarks" data-preview-background={braveKey('toolbar')}>
      {#each ['Reading list', 'Colors', 'Projects'] as name}<button
          class="native-inspect"
          data-preview-color={braveKey('bookmark_text')}
          ><span aria-hidden="true">◇</span> {name}</button
        >{/each}
    </div>
    <div class="browser-page" data-preview-background={braveKey('ntp_background')}>
      <button class="native-inspect browser-heading" data-preview-color={braveKey('ntp_text')}
        >{origin ? 'Brave Origin' : 'Brave'}</button
      >
      <button class="native-inspect page-subtitle" data-preview-color={braveKey('ntp_text')}
        >A place for your next idea.</button
      >
      <div class="page-links">
        {#each ['Notes', 'Library', 'Workspace'] as title}<button
            class="native-inspect page-link"
            data-preview-color={braveKey('ntp_link')}
            ><span class="shortcut-symbol" aria-hidden="true">◇</span>{title}</button
          >{/each}
      </div>
      <button
        class="native-inspect page-divider"
        data-preview-color={braveKey('ntp_header')}
        aria-label="Inspect new tab divider"
      ></button>
      <div
        class="repair-sample"
        class:visible={!!repairCheck}
        data-preview-background={repairCheck?.background ?? braveKey('ntp_background')}
        style:background={repairCheck ? toCss(palette[repairCheck.background]) : 'transparent'}
      >
        {#if repairCheck}<button
            class="native-inspect"
            data-preview-color={repairCheck.foreground}
            style:color={toCss(palette[repairCheck.foreground])}>{repairCheck.label}</button
          >{/if}
      </div>
    </div>
  </div>
  <div
    class="inactive-frame"
    data-preview-background={braveKey('frame_inactive')}
    style:background={css('frame_inactive')}
  >
    <button
      class="native-inspect inactive-tab"
      data-preview-background={braveKey('background_tab_inactive')}
      data-preview-color={braveKey('tab_background_text_inactive')}
      >Inactive window <span aria-hidden="true">×</span></button
    >
  </div>
</div>

<style>
  .brave-preview :global(.native-inspect) {
    min-height: 0;
    padding: 0;
    line-height: inherit;
  }
  .brave-preview {
    overflow: hidden;
    border-radius: 8px;
    font: 12px/1.5 var(--font-sans, sans-serif);
  }
  .browser-frame {
    background: var(--frame);
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #0002;
  }
  .browser-tabs {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 9px 0;
    min-width: 0;
  }
  .browser-tab {
    display: flex !important;
    align-items: center;
    gap: 8px;
    background: var(--background_tab) !important;
    color: var(--tab_background_text) !important;
    border-radius: 8px 8px 0 0 !important;
    min-width: 0;
    flex: 1;
    text-align: left !important;
    height: 34px;
    padding: 0 10px !important;
    white-space: nowrap;
    overflow: hidden;
  }
  .browser-tab.active {
    background: var(--toolbar) !important;
    color: var(--tab_text) !important;
  }
  .tab-close {
    margin-left: auto;
  }
  .tab-symbol {
    font-size: 16px;
  }
  .new-tab {
    color: var(--tab_background_text) !important;
    font-size: 21px !important;
    padding: 0 5px !important;
  }
  .window-controls {
    color: var(--tab_background_text);
    font-size: 12px;
    margin-left: auto;
    white-space: nowrap;
    padding: 0 5px 8px;
  }
  .browser-toolbar {
    display: flex;
    align-items: center;
    gap: 5px;
    background: var(--toolbar);
    padding: 8px;
  }
  .tool-icon {
    display: grid !important;
    place-items: center;
    flex: none;
    width: 24px;
    height: 28px;
    color: var(--toolbar_button_icon) !important;
  }
  svg {
    width: 17px;
    height: 17px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .address-bar {
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    gap: 10px;
    border-radius: 18px;
    background: var(--omnibox_background);
    padding: 5px 12px;
    color: var(--omnibox_text);
  }
  .address-text {
    flex: 1;
    min-width: 0;
    text-align: left !important;
    color: var(--omnibox_text) !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .address-icon {
    display: grid !important;
    place-items: center;
    color: var(--omnibox_text) !important;
  }
  .browser-bookmarks {
    display: flex;
    gap: 19px;
    padding: 0 13px 9px;
    background: var(--toolbar);
    border-bottom: 1px solid #0001;
    white-space: nowrap;
    overflow: hidden;
  }
  .browser-bookmarks button {
    color: var(--bookmark_text) !important;
  }
  .browser-page {
    display: flex;
    align-items: center;
    flex-direction: column;
    min-height: 320px;
    padding: 40px 18px 22px;
    background: var(--ntp_background);
    color: var(--ntp_text);
  }
  .browser-heading {
    font-size: 30px !important;
    font-weight: 600 !important;
    color: var(--ntp_text) !important;
    letter-spacing: -0.8px;
  }
  .page-subtitle {
    color: var(--ntp_text) !important;
    margin-top: 7px;
  }
  .page-links {
    display: flex;
    gap: 36px;
    margin: 30px 0;
  }
  .page-link {
    display: flex !important;
    align-items: center;
    flex-direction: column;
    gap: 6px;
    color: var(--ntp_link) !important;
  }
  .shortcut-symbol {
    border: 1px solid currentColor;
    border-radius: 12px;
    font-size: 22px;
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
  }
  .page-divider {
    height: 1px !important;
    min-height: 1px !important;
    background: var(--ntp_header) !important;
    width: 85%;
  }
  .repair-sample {
    margin-top: 14px;
    min-height: 28px;
    padding: 4px 12px;
    border-radius: 4px;
    visibility: hidden;
  }
  .repair-sample.visible {
    visibility: visible;
  }
  .inactive-frame {
    margin-top: 16px;
    border: 1px solid #0002;
    border-radius: 7px 7px 3px 3px;
    padding: 7px 9px 0;
  }
  .inactive-tab {
    display: flex !important;
    justify-content: space-between;
    gap: 30px;
    max-width: 220px;
    padding: 5px 10px !important;
    border-radius: 6px 6px 0 0 !important;
    background: var(--background_tab_inactive) !important;
    color: var(--tab_background_text_inactive) !important;
  }
  @media (max-width: 650px) {
    .window-controls,
    .optional-icon,
    .tab-symbol {
      display: none;
    }
    .browser-tab {
      font-size: 10px !important;
      padding: 0 6px !important;
    }
    .browser-tabs {
      gap: 3px;
    }
    .browser-toolbar {
      gap: 2px;
    }
    .tool-icon {
      width: 19px;
    }
    .browser-bookmarks {
      gap: 11px;
      font-size: 10px;
    }
    .browser-page {
      padding: 30px 10px 14px;
    }
    .page-links {
      gap: 22px;
    }
    .page-subtitle {
      font-size: 11px !important;
    }
  }
</style>
