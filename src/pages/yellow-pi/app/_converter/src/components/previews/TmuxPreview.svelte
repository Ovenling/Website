<script lang="ts">
  import TuiRepairSample from './TuiRepairSample.svelte';
  import type { NativePreviewProps } from './types';
  import { tuiPaint, tuiPreviewBackdrops } from './tui-paint';
  import TuiText from './TuiText.svelte';
  let { result, colors, original = false, repairCheck }: NativePreviewProps = $props();
  const backdrops = $derived(tuiPreviewBackdrops(result, ['window-style'], colors, original));
</script>

<div class="native tui-preview tmux-preview" aria-label="tmux preview">
  {#each backdrops as backdrop}{@const win = tuiPaint(
      result,
      ['window-style'],
      colors,
      original,
      backdrop,
    )}{@const bar = tuiPaint(result, ['status-style'], colors, original, backdrop)}
    <section
      class="tui-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      style:background={backdrop.background}
      style:color={backdrop.foreground}
      data-preview-background=""
    >
      {#if backdrops.length > 1}<div class="tui-backdrop-label">{backdrop.name}</div>{/if}
      <div
        class="tui-columns"
        style:background={win.background}
        data-preview-background={win.bg ?? ''}
      >
        <div
          class="tui-content"
          style:border-right={`1px solid ${tuiPaint(result, ['pane-active-border-style'], colors, original, backdrop).foreground}`}
        >
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['window-style', 'window-active-style']}
              text="$ git status"
            />
          </div>
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['window-style', 'window-active-style']}
              text="On branch main"
            />
          </div>
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['window-style', 'mode-style']}
              text=" selected text "
            />
          </div>
          <div class="tui-row"></div>
        </div>
        <div class="tui-content">
          <div class="tui-row">
            <TuiText {result} {colors} {original} {backdrop} ids={['window-style']} text="$ ls" />
          </div>
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['window-style']}
              text="src  docs  tests"
            />
          </div>
        </div>
      </div>
      <div class="tui-bar" style:background={bar.background} data-preview-background={bar.bg ?? ''}>
        <div>
          <TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['status-style', 'status-left-style']}
            text="[work] "
          /><TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['status-style', 'window-status-current-style']}
            text=" 0:bash* "
          /><TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['status-style', 'window-status-style']}
            text=" 1:editor- "
          />
        </div>
        <TuiText
          {result}
          {colors}
          {original}
          {backdrop}
          ids={['status-style', 'status-right-style']}
          text="12:34"
        />
      </div>
      <TuiRepairSample {result} {colors} check={repairCheck} />
    </section>{/each}
</div>
