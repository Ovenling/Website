<script lang="ts">
  import type { ContrastCheck, CompositorOptions } from '../../core/types';
  let {
    paint,
    inspect,
    options,
    repairCheck,
  }: {
    paint: (key: string) => string;
    inspect: (key: string) => void;
    options?: CompositorOptions;
    repairCheck?: ContrastCheck | null;
  } = $props();
  const bar = $derived(
    options?.sway?.bars.find((bar) => repairCheck?.foreground.startsWith(bar.prefix + '.')) ??
      options?.sway?.bars[0],
  );
  const focused = $derived(
    bar && repairCheck?.foreground === `${bar.prefix}.statusline` ? '' : 'focused_',
  );
</script>

{#if bar}
  <div
    data-preview-background={`${bar.prefix}.${focused}background`}
    class="sway-bar"
    style:background={paint(`${bar.prefix}.${focused}background`)}
  >
    <div class="workspaces">
      {#each ['focused_workspace', 'active_workspace', 'inactive_workspace', 'urgent_workspace', 'binding_mode'] as state, i}
        <button
          data-preview-background={`${bar.prefix}.${state}.background`}
          style:background={paint(`${bar.prefix}.${state}.background`)}
          style:color={paint(`${bar.prefix}.${state}.text`)}
          style:border-color={paint(`${bar.prefix}.${state}.border`)}
          aria-label={`Edit ${state.replaceAll('_', ' ')} text`}
          data-preview-color={`${bar.prefix}.${state}.text`}>{i === 4 ? 'resize' : i + 1}</button
        >
      {/each}
    </div>
    <button
      class="status"
      style:color={paint(`${bar.prefix}.${focused}statusline`)}
      aria-label="Edit bar status text"
      data-preview-color={`${bar.prefix}.${focused}statusline`}>18:42</button
    >
  </div>
{/if}

<style>
  .sway-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 25px;
    display: flex;
    justify-content: space-between;
    gap: 8px;
    z-index: 3;
    padding: 2px;
  }
  .workspaces {
    display: flex;
    gap: 2px;
    min-width: 0;
    overflow: hidden;
  }
  .sway-bar button {
    border-radius: 0;
    border: 1px solid;
    padding: 1px 6px;
    font: 10px/1.3 monospace;
  }
  .sway-bar .status {
    background: none;
    border: 0;
    margin-left: auto;
  }
</style>
