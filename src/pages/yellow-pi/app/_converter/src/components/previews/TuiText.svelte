<script lang="ts">
  import { tuiPaint } from './tui-paint';
  import type { Color, Conversion } from '../../core/types';
  let {
    result,
    ids = [],
    colors,
    original = false,
    backdrop,
    text,
  }: {
    result: Conversion;
    ids?: string[];
    colors?: Record<string, Color>;
    original?: boolean;
    backdrop: { background: string; foreground: string };
    text: string;
  } = $props();
  const paint = $derived(tuiPaint(result, ids, colors, original, backdrop));
</script>

{#if paint.fg || paint.bg}
  <button
    class="native-inspect tui-text"
    data-preview-color={paint.fg ?? ''}
    data-preview-background={paint.bg ?? ''}
    style={paint.css}>{text}</button
  >
{:else}<span class="tui-text" style={paint.css}>{text}</span>{/if}
