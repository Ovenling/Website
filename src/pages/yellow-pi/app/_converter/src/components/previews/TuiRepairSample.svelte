<script lang="ts">
  import { toCss } from '../../core/color';
  import type { Color, Conversion, ContrastCheck } from '../../core/types';
  let {
    result,
    colors,
    check,
  }: { result: Conversion; colors?: Record<string, Color>; check?: ContrastCheck | null } =
    $props();
  const value = (key: string) => colors?.[key] ?? result.fields.find((f) => f.key === key)!.color;
</script>

{#if check}<div class="tui-repair-sample" style:background={toCss(value(check.background))}>
    <button
      class="native-inspect tui-text"
      data-preview-color={check.foreground}
      data-preview-background={check.background}
      style:color={toCss(value(check.foreground))}>{check.label}</button
    >
  </div>{/if}

<style>
  .tui-repair-sample {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 5px 8px;
    border-top: 1px solid currentColor;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
