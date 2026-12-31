<script lang="ts">
  import type { NativePreviewProps } from './types';
  import { toCss } from '../../core/color';
  import HeroicPreview from './HeroicPreview.svelte';
  import PrismPreview from './PrismPreview.svelte';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const fields = $derived(Object.fromEntries(result.fields.map((f) => [f.key, f])));
  const c = (key: string) =>
    toCss(original ? fields[key].original : (colors?.[key] ?? fields[key].color));
</script>

{#snippet token(key: string, text: string, background?: string)}
  <button
    class="native-inspect launcher-token"
    data-preview-color={key}
    data-preview-background={background}
    style:color={c(key)}
    title={fields[key].label}>{text}</button
  >
{/snippet}
<div class="launcher-preview">
  {#if result.target === 'heroic'}<HeroicPreview {c} {token} />{:else}<PrismPreview
      {c}
      {token}
      {result}
      {original}
      {colors}
    />{/if}
  <p class="note">
    This sample library uses a standard layout. The theme leaves game artwork and instance icons
    unchanged.
    {#if result.target === 'prism' && result.fields.filter( (f) => f.key.startsWith('logColors.'), ).length < 12}If
      a log color is missing, the preview borrows a color from the current view. Prism’s defaults
      may differ.{/if}
  </p>
  {#if repairCheck}<div class="repair" style:background={c(repairCheck.background)}>
      {@render token(repairCheck.foreground, repairCheck.label, repairCheck.background)}
    </div>{/if}
</div>

<style>
  .launcher-preview {
    container-type: inline-size;
  }
  .launcher-preview :global(.launcher-token) {
    min-height: 0;
    min-width: 0;
    border: 0;
    border-radius: 0;
    padding: 0;
    margin: 0;
    font: inherit;
    line-height: inherit;
    display: inline;
    white-space: inherit;
  }
  .note {
    font:
      11px/1.5 system-ui,
      sans-serif;
    margin: 8px 0 0;
    opacity: 0.7;
  }
  .repair {
    padding: 10px;
  }
</style>
