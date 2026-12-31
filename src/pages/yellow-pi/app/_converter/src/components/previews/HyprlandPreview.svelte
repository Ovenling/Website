<script lang="ts">
  import { compositorPalette, decorationPaint } from '../../core/compositor-profile';
  import { toCss } from '../../core/color';
  import DecorationWindow from './DecorationWindow.svelte';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(compositorPalette(result.fields, colors, original));
  const paint = (key: string) => decorationPaint(key, palette, result.compositorOptions);
</script>

<div
  data-preview-background="misc.background_color"
  class="compositor-desktop hyprland-preview"
  style:background={paint('misc.background_color')}
>
  <button
    class="desktop-color"
    aria-label="Edit Hyprland desktop color"
    data-preview-color="misc.background_color"
  ></button>
  <div class="hyprland-tiles">
    <DecorationWindow
      title="Terminal"
      focused
      border={paint('general.col.active_border')}
      shadow={toCss(palette['decoration.shadow.color'])}
      inspect={() => inspect('general.col.active_border')}
    />
    <div class="hyprland-stack">
      <DecorationWindow
        title="Files"
        border={paint('general.col.inactive_border')}
        shadow={toCss(palette['decoration.shadow.color_inactive'])}
        inspect={() => inspect('general.col.inactive_border')}
      />
      <DecorationWindow
        title="Notes"
        border={paint('group.col.border_inactive')}
        inspect={() => inspect('group.col.border_inactive')}
      >
        <div data-preview-background="" class="groupbar">
          {#each ['active', 'inactive'] as state}
            <button
              style:color={toCss(
                palette[`group.groupbar.text_color${state === 'inactive' ? '_inactive' : ''}`],
              )}
              data-preview-color={`group.groupbar.text_color${state === 'inactive' ? '_inactive' : ''}`}
            >
              {state === 'active' ? 'Notes' : 'Settings'}
              <span
                data-preview-color={`group.groupbar.col.${state}`}
                data-preview-background={`group.groupbar.col.${state}`}
                style:background={paint(`group.groupbar.col.${state}`)}
              ></span>
            </button>
          {/each}
        </div>
      </DecorationWindow>
    </div>
  </div>
</div>

<style>
  .hyprland-tiles {
    height: 100%;
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 14px;
    padding: 24px;
  }
  .hyprland-stack {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 14px;
    min-height: 0;
  }
  .groupbar {
    display: flex;
    background: #252a31;
  }
  .groupbar button {
    flex: 1;
    border: 0;
    background: transparent;
    padding: 7px 0 0;
    font-size: 10px;
  }
  .groupbar span {
    display: block;
    height: 4px;
    margin-top: 6px;
  }
  @media (max-width: 640px) {
    .hyprland-tiles {
      padding: 14px;
      gap: 9px;
    }
    .hyprland-stack {
      gap: 9px;
    }
  }
</style>
