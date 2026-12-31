<script lang="ts">
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';

  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const color = (key: string) =>
    original
      ? result.fields.find((field) => field.key === key)!.original
      : (colors?.[key] ?? result.fields.find((field) => field.key === key)!.color);
  const c = (key: string) => toCss(color(key));
  let filtered = $state(true);
</script>

<div class="fuzzel-stage" data-preview-background="">
  <button class="state-toggle" onclick={() => (filtered = !filtered)}
    >{filtered ? 'Show empty input' : 'Show matching results'}</button
  >
  <div
    class="native fuzzel-preview"
    aria-label="Fuzzel preview"
    data-preview-background="background"
    style:background={c('background')}
    style:color={c('text')}
    style:border-color={c('border')}
  >
    <div class="fuzzel-message" data-preview-color="message" style:color={c('message')}>
      Applications
    </div>
    <div class="fuzzel-input">
      <span data-preview-color="prompt" style:color={c('prompt')}>&gt;&nbsp;</span>
      {#if filtered}<span data-preview-color="input" style:color={c('input')}>term</span>
      {:else}<span data-preview-color="placeholder" style:color={c('placeholder')}
          >Search applications…</span
        >{/if}
      <span class="fuzzel-counter" data-preview-color="counter" style:color={c('counter')}
        >{filtered ? '4/24' : '24/24'}</span
      >
    </div>
    <div class="fuzzel-results">
      <button
        class="native-inspect fuzzel-row selected"
        data-preview-background="selection"
        data-preview-color="selection-text"
        style:background={c('selection')}
        style:color={c('selection-text')}
      >
        <span class="fuzzel-icon">▣</span><span
          ><span
            data-preview-color={filtered ? 'selection-match' : 'selection-text'}
            style:color={c(filtered ? 'selection-match' : 'selection-text')}>Term</span
          >inal</span
        >
      </button>
      <button class="native-inspect fuzzel-row" data-preview-color="text">
        <span class="fuzzel-icon">⌘</span><span
          ><span
            data-preview-color={filtered ? 'match' : 'text'}
            style:color={c(filtered ? 'match' : 'text')}>Term</span
          >inator</span
        >
      </button>
      <button class="native-inspect fuzzel-row" data-preview-color="text">
        <span class="fuzzel-icon">›_</span><span
          >Foot <span
            data-preview-color={filtered ? 'match' : 'text'}
            style:color={c(filtered ? 'match' : 'text')}>Term</span
          >inal</span
        >
      </button>
      <button class="native-inspect fuzzel-row" data-preview-color="text">
        <span class="fuzzel-icon">◫</span><span
          >Kitty <span
            data-preview-color={filtered ? 'match' : 'text'}
            style:color={c(filtered ? 'match' : 'text')}>Term</span
          >inal</span
        >
      </button>
    </div>
    {#if repairCheck}
      <div
        class="fuzzel-repair-sample"
        data-preview-background={repairCheck.background}
        data-preview-color={repairCheck.foreground}
        style:background={c(repairCheck.background)}
        style:color={c(repairCheck.foreground)}
      >
        {repairCheck.label}
      </div>
    {/if}
  </div>
</div>

<style>
  .fuzzel-stage {
    position: relative;
    display: grid;
    min-height: 390px;
    padding: 42px clamp(18px, 7vw, 72px);
    place-items: start center;
    background:
      radial-gradient(circle at 22% 18%, #6c84a8 0 1px, transparent 2px),
      linear-gradient(145deg, #31465f, #17202c 58%, #4b3548);
    background-size:
      24px 24px,
      auto;
  }
  .state-toggle {
    position: absolute;
    right: 12px;
    top: 8px;
    padding: 3px 8px;
    font-size: 11px;
  }
  .fuzzel-preview {
    width: min(100%, 560px);
    border-width: 1px;
    border-radius: 10px;
    box-shadow: 0 22px 65px #0008;
    font-family: ui-monospace, 'Cascadia Code', monospace;
    font-size: 15px;
    padding: 13px;
  }
  .fuzzel-message {
    padding: 4px 10px 9px;
    font-size: 12px;
  }
  .fuzzel-input {
    display: flex;
    align-items: baseline;
    min-height: 31px;
    padding: 4px 10px 10px;
  }
  .fuzzel-counter {
    margin-left: auto;
    font-size: 12px;
  }
  .fuzzel-results {
    display: grid;
    gap: 2px;
  }
  .fuzzel-row {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 46px;
    padding: 8px 11px;
    gap: 12px;
    border-radius: 0;
  }
  .fuzzel-icon {
    display: grid;
    width: 26px;
    height: 26px;
    place-items: center;
    font-size: 18px;
  }
  .fuzzel-repair-sample {
    margin-top: 10px;
    border-radius: 5px;
    padding: 7px 10px;
    font-size: 12px;
  }
  @media (max-width: 640px) {
    .fuzzel-stage {
      min-height: 320px;
      padding: 24px 12px;
    }
    .fuzzel-preview {
      font-size: 13px;
    }
  }
</style>
