<script lang="ts">
  import { yaziSampleRule } from './yazi-sample';
  import TuiRepairSample from './TuiRepairSample.svelte';
  import type { NativePreviewProps } from './types';
  import { tuiPaint, tuiPreviewBackdrops } from './tui-paint';
  import TuiText from './TuiText.svelte';
  let { result, colors, original = false, repairCheck }: NativePreviewProps = $props();
  const backdrops = $derived(tuiPreviewBackdrops(result, ['app.overall'], colors, original));
</script>

<div class="native tui-preview yazi-preview" aria-label="Yazi preview">
  {#each backdrops as backdrop}{@const app = tuiPaint(
      result,
      ['app.overall'],
      colors,
      original,
      backdrop,
    )}{@const status = tuiPaint(
      result,
      ['app.overall', 'status.overall'],
      colors,
      original,
      backdrop,
    )}
    <section
      class="tui-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      style:background={backdrop.background}
      style:color={backdrop.foreground}
      data-preview-background=""
    >
      {#if backdrops.length > 1}<div class="tui-backdrop-label">{backdrop.name}</div>{/if}
      <div
        class="tui-panel"
        style:background={app.background}
        style:color={app.foreground}
        data-preview-background={app.bg ?? ''}
      >
        <div class="tui-bar">
          <TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['app.overall', 'mgr.cwd']}
            text="~/projects/colors"
          />
          <div>
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['app.overall', 'tabs.active']}
              text=" 1 "
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['app.overall', 'tabs.inactive']}
              text=" 2 "
            />
          </div>
        </div>
        <div class="tui-columns yazi-columns">
          <div
            class="tui-content"
            style:border-right={`1px solid ${tuiPaint(result, ['mgr.border_style'], colors, original, backdrop).foreground}`}
          >
            {#each ['colors/', 'notes/', 'tools/'] as name, i}<div
                class="tui-row"
                style:background={i === 0
                  ? tuiPaint(
                      result,
                      ['app.overall', 'indicator.parent'],
                      colors,
                      original,
                      backdrop,
                    ).background
                  : app.background}
              >
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[
                    'app.overall',
                    yaziSampleRule(result, name),
                    ...(i === 0 ? ['indicator.parent'] : []),
                  ]}
                  text={name}
                />
              </div>{/each}
          </div>
          <div
            class="tui-content"
            style:border-right={`1px solid ${tuiPaint(result, ['mgr.border_style'], colors, original, backdrop).foreground}`}
          >
            {#each ['src/', 'docs/', 'README.md', 'theme.toml'] as text, i}<div
                class="tui-row"
                style:background={i === 0
                  ? tuiPaint(
                      result,
                      ['app.overall', 'indicator.current'],
                      colors,
                      original,
                      backdrop,
                    ).background
                  : app.background}
              >
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[
                    'app.overall',
                    yaziSampleRule(result, text),
                    ...(i === 0 ? ['indicator.current'] : []),
                  ]}
                  text={' ' + text + ' '}
                />
              </div>{/each}
          </div>
          <div class="tui-content">
            <div class="tui-row">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={['app.overall', 'indicator.preview']}
                text="colors.ts"
              />
            </div>
            <div class="tui-row">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={['app.overall']}
                text="preview.ts"
              />
            </div>
            <div class="tui-row">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={['app.overall']}
                text="index.ts"
              />
            </div>
          </div>
        </div>
        <div class="tui-bar" style:background={status.background}>
          <div>
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['app.overall', 'mode.normal_main']}
              text=" NORMAL "
            /><TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={['status.overall', 'status.perm_read']}
              text=" rw-r--r-- "
            />
          </div>
          <TuiText
            {result}
            {colors}
            {original}
            {backdrop}
            ids={['status.overall']}
            text="1/4 All"
          />
        </div>
      </div>
      <TuiRepairSample {result} {colors} check={repairCheck} />
    </section>{/each}
</div>

<style>
  .yazi-columns {
    grid-template-columns: minmax(0, 1fr) minmax(0, 4fr) minmax(0, 3fr);
  }
</style>
