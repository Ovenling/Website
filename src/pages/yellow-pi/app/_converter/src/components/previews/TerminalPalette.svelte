<script lang="ts">
  import { ANSI_NAMES } from '../../core/alacritty-profile';
  import { nativeAnsiKey, type TerminalFormat } from '../../core/terminal-profile';
  let {
    format,
    c,
    inspect,
  }: { format: TerminalFormat; c: (key: string) => string; inspect: (key: string) => void } =
    $props();
</script>

<div class="terminal-swatch-grid" aria-label="ANSI color palette">
  {#each Array.from({ length: 16 }, (_, i) => i) as index}
    <button
      data-preview-background={nativeAnsiKey(format, index)}
      class="native-inspect"
      style:background={c(nativeAnsiKey(format, index))}
      aria-label={`Inspect ${index < 8 ? 'normal' : 'bright'} ${ANSI_NAMES[index % 8]}`}
      title={nativeAnsiKey(format, index)}
      data-preview-color={nativeAnsiKey(format, index)}
    ></button>
  {/each}
</div>
