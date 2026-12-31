<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  import lock from '../../assets/preview/lock.svg?inline';
  import network from '../../assets/preview/network.svg?inline';
  import music from '../../assets/preview/music.svg?inline';
  import monitor from '../../assets/preview/activity.svg?inline';
  import browser from '../../assets/preview/brand-chrome.svg?inline';
  let { c, token }: ApplicationSurfaceProps = $props();
  let showError = $state(false);
  const apps = [
    [lock, 'Password Manager', ''],
    [network, 'SSH Server Browser', ''],
    [network, 'VNC Server Browser', ''],
    [network, 'Zeroconf Browser', ''],
    [music, 'Audio Editor', ''],
    [monitor, 'btop++', 'System Monitor'],
    [browser, 'Chromium', 'Web Browser'],
  ];
  const shortcuts = [
    ['open+next', 'shift return'],
    ['new instance', 'ctrl return'],
    ['new+next', 'ctrl alt return'],
    ['pin', 'ctrl p'],
    ['start', 'return'],
  ];
  const inset = () => `color-mix(in srgb, ${c('window_bg_color')}, ${c('theme_fg_color')} 4%)`;
</script>

<section
  class="native walker"
  aria-label="Walker preview"
  style:background={c('window_bg_color')}
  style:color={c('theme_fg_color')}
  style:border-color={c('accent_bg_color')}
  data-preview-background="window_bg_color"
>
  <header style:background={inset()}>{@render token('theme_fg_color', 'Search')}</header>
  <div class="list">
    {#each apps as [icon, name, description], index}
      <div class="item" style:background={index === 0 ? inset() : undefined}>
        <span
          class="icon"
          aria-hidden="true"
          style:mask-image={`url("${icon}")`}
          style:background={c('theme_fg_color')}
        ></span>
        <div class="item-text">
          {@render token('theme_fg_color', name)}{#if description}<small>{description}</small>{/if}
        </div>
        {#if index < 4}<span class="shortcut">F{index + 1}</span>{/if}
      </div>
    {/each}
  </div>
  {#if showError}<div
      class="error"
      style:background={c('error_bg_color')}
      data-preview-background="error_bg_color"
    >
      {@render token('error_fg_color', 'Example provider error', 'error_bg_color')}
    </div>{/if}
  <footer style:border-color={c('accent_bg_color')}>
    {#each shortcuts as [action, key]}<div>
        <span class="action">{action}</span><small>{key}</small>
      </div>{/each}
  </footer>
</section>
<div class="preview-options">
  <button aria-pressed={showError} onclick={() => (showError = !showError)}
    >Show provider error</button
  >
</div>

<style>
  .walker {
    border: 1px solid;
    border-radius: 0;
    padding: 24px;
    font:
      clamp(13px, 2.5cqw, 24px) / 1.3 system-ui,
      sans-serif;
    min-height: 640px;
    aspect-ratio: 900 / 855;
    display: flex;
    flex-direction: column;
  }
  header {
    display: flex;
    align-items: center;
    padding: 14px 12px;
    margin-bottom: 12px;
    min-height: 48px;
  }
  header :global(.app-token) {
    opacity: 0.5;
  }
  .list {
    flex: 1;
    display: grid;
    grid-template-rows: repeat(7, minmax(58px, 1fr));
  }
  .item {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 12px;
    min-width: 0;
  }
  .icon {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    mask-size: contain;
    mask-repeat: no-repeat;
    mask-position: center;
  }
  .item-text {
    flex: 1;
    min-width: 0;
  }
  small {
    display: block;
    font-size: 0.82em;
    opacity: 0.5;
  }
  .shortcut {
    padding: 0 12px;
  }
  .error {
    padding: 12px;
    margin-top: 12px;
    font-size: 0.85em;
  }
  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 12px;
    border-top: 1px solid;
    padding-top: 13px;
    margin-top: 20px;
    font-size: 0.78em;
  }
  footer > div {
    text-align: center;
  }
  footer small {
    font-size: 0.95em;
    margin-top: 8px;
  }
  .action {
    display: block;
    border: 1px solid currentColor;
    border-radius: 4px;
    padding: 4px 7px;
    opacity: 0.65;
  }
  .preview-options {
    display: flex;
    justify-content: flex-end;
    margin-top: 8px;
  }
  .preview-options button {
    font:
      11px system-ui,
      sans-serif;
  }
  @container (max-width: 480px) {
    .walker {
      padding: 14px;
      min-height: 575px;
    }
    .item {
      gap: 12px;
      padding: 10px;
    }
    .icon {
      width: 28px;
      height: 28px;
    }
    .shortcut {
      padding: 0;
    }
    footer {
      gap: 9px;
      justify-content: center;
    }
  }
</style>
