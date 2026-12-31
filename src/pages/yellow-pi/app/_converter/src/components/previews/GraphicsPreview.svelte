<script lang="ts">
  import type { NativePreviewProps } from './types';
  import { toCss } from '../../core/color';
  import GimpPreview from './GimpPreview.svelte';
  import InkscapePreview from './InkscapePreview.svelte';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const fields = $derived(Object.fromEntries(result.fields.map((f) => [f.key, f])));
  const c = (key: string) =>
    toCss(original ? fields[key].original : (colors?.[key] ?? fields[key].color));
</script>

{#snippet token(key: string, text: string, background?: string)}
  <button
    class="native-inspect graphics-token"
    data-preview-color={key}
    data-preview-background={background}
    style:color={c(key)}
    style:background={background ? c(background) : undefined}
    title={fields[key].label}>{text}</button
  >
{/snippet}
<div class="graphics-preview">
  {#if result.target === 'gimp'}<GimpPreview {c} {token} />{:else}<InkscapePreview
      {c}
      {token}
    />{/if}
  <p class="note">
    The theme changes the interface. The sample artwork, paint colors, and canvas padding stay the
    same.
    {#if result.target === 'gimp'}This preview shows brush thumbnails that follow the theme.{/if}
  </p>
  {#if repairCheck}<div style:background={c(repairCheck.background)} class="repair">
      {@render token(repairCheck.foreground, repairCheck.label, repairCheck.background)}
    </div>{/if}
</div>

<style>
  .graphics-preview {
    container-type: inline-size;
  }
  .graphics-preview :global(.graphics-token) {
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
