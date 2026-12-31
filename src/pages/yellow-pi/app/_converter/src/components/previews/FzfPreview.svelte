<script lang="ts">
  import TuiRepairSample from './TuiRepairSample.svelte';
  import type { NativePreviewProps } from './types';
  import { tuiPaint, tuiPreviewBackdrops } from './tui-paint';
  import TuiText from './TuiText.svelte';
  let { result, colors, original = false, repairCheck }: NativePreviewProps = $props();
  const backdrops = $derived(tuiPreviewBackdrops(result, ['fg', 'bg'], colors, original));
</script>

<div class="native tui-preview fzf-preview" aria-label="fzf preview">
  {#each backdrops as backdrop}
    {@const base = tuiPaint(result, ['fg', 'bg'], colors, original, backdrop)}
    <section
      class="tui-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      style:background={backdrop.background}
      style:color={backdrop.foreground}
      data-preview-background=""
    >
      {#if backdrops.length > 1}<div class="tui-backdrop-label">{backdrop.name}</div>{/if}
      <div
        class="tui-box"
        style:background={base.background}
        style:color={base.foreground}
        style:border-color={tuiPaint(result, ['border'], colors, original, backdrop).foreground}
        data-preview-background={base.bg ?? ''}
      >
        <div class="tui-content">
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['bg', 'header-bg', 'header']}
              text="Select a file"
            />
          </div>
          {#each ['src/colors.ts', 'src/preview.ts', 'src/index.ts'] as name, i}
            {@const row = tuiPaint(
              result,
              ['fg', 'bg', 'list-fg', 'list-bg', ...(i === 0 ? ['current-fg', 'current-bg'] : [])],
              colors,
              original,
              backdrop,
            )}
            <div
              class="tui-row"
              style:background={row.background}
              data-preview-background={row.bg ?? ''}
            >
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={['bg', ...(i === 0 ? ['current-bg', 'pointer'] : ['list-bg', 'fg'])]}
                text={i === 0 ? '▸ ' : '  '}
              /><TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[
                  'fg',
                  'bg',
                  'list-fg',
                  'list-bg',
                  ...(i === 0 ? ['current-fg', 'current-bg', 'current-hl'] : ['hl']),
                ]}
                text="src"
              /><TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[
                  'fg',
                  'bg',
                  'list-fg',
                  'list-bg',
                  ...(i === 0 ? ['current-fg', 'current-bg'] : []),
                ]}
                text={name.slice(3)}
              />
            </div>
          {/each}
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['bg', 'info']}
              text="3/24 ─────────────────────"
            />
          </div>
          <div class="tui-row">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['bg', 'input-bg', 'prompt']}
              text="❯ "
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['fg', 'bg', 'input-bg', 'query']}
              text="src"
            />
          </div>
        </div>
      </div>
      <TuiRepairSample {result} {colors} check={repairCheck} />
    </section>{/each}
</div>
