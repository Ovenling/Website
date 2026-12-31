<script lang="ts">
  import TuiRepairSample from './TuiRepairSample.svelte';
  import type { NativePreviewProps } from './types';
  import { tuiPaint, tuiBackdrops } from './tui-paint';
  import TuiText from './TuiText.svelte';
  let { result, colors, original = false, repairCheck }: NativePreviewProps = $props();
  const t = 'gui.theme.';
</script>

<div class="native tui-preview lazygit-preview" aria-label="lazygit preview">
  {#each tuiBackdrops as backdrop}
    {@const active = tuiPaint(result, [t + 'activeBorderColor'], colors, original, backdrop)}
    {@const inactive = tuiPaint(result, [t + 'inactiveBorderColor'], colors, original, backdrop)}
    {@const selected = tuiPaint(
      result,
      [t + 'defaultFgColor', t + 'selectedLineBgColor'],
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
      <div class="tui-backdrop-label">{backdrop.name}</div>
      <div class="tui-columns lazygit-columns">
        <div class="lazygit-stack">
          <div class="tui-box" style:border-color={inactive.foreground}>
            <div class="tui-title">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'inactiveBorderColor']}
                text="Status"
              />
            </div>
            <div class="tui-content">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'defaultFgColor']}
                text="colors → main"
              />
            </div>
          </div>
          <div class="tui-box" style:border-color={active.foreground}>
            <div class="tui-title">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'activeBorderColor']}
                text="Files"
              />
            </div>
            <div class="tui-content">
              <div
                class="tui-row"
                style:background={selected.background}
                data-preview-background={selected.bg ?? ''}
              >
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[t + 'defaultFgColor', t + 'selectedLineBgColor']}
                  text=" M colors.ts "
                />
              </div>
              <div class="tui-row">
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[t + 'unstagedChangesColor']}
                  text=" M preview.ts"
                />
              </div>
            </div>
          </div>
          <div class="tui-box" style:border-color={inactive.foreground}>
            <div class="tui-title">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'inactiveBorderColor']}
                text="Branches"
              />
            </div>
            <div class="tui-content">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'defaultFgColor']}
                text="* main"
              />
            </div>
          </div>
          <div class="tui-box" style:border-color={inactive.foreground}>
            <div class="tui-title">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'inactiveBorderColor']}
                text="Commits"
              />
            </div>
            <div class="tui-content">
              <div class="tui-row">
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[t + 'cherryPickedCommitFgColor', t + 'cherryPickedCommitBgColor']}
                  text="a2c3e5 Update"
                />
              </div>
              <div class="tui-row">
                <TuiText
                  {result}
                  {colors}
                  {original}
                  {backdrop}
                  ids={[t + 'markedBaseCommitFgColor', t + 'markedBaseCommitBgColor']}
                  text="c4a7b9 Initial"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="tui-box" style:border-color={inactive.foreground}>
          <div class="tui-title">
            <TuiText
              {result}
              {colors}
              {original}
              {backdrop}
              ids={[t + 'inactiveBorderColor']}
              text="Unstaged changes"
            />
          </div>
          <div class="tui-content">
            <div class="tui-row">
              <TuiText
                {result}
                {colors}
                {original}
                {backdrop}
                ids={[t + 'defaultFgColor']}
                text="colors.ts"
              />
            </div>
            <div class="tui-row">@@ -1 +1 @@</div>
            <div class="tui-row" style:color="#C75450">− const name = 'Old';</div>
            <div class="tui-row" style:color="#4D9E64">+ const name = 'New';</div>
          </div>
        </div>
      </div>
      <div class="tui-caption">
        <TuiText
          {result}
          {colors}
          {original}
          {backdrop}
          ids={[t + 'optionsTextColor']}
          text="space: stage   c: commit   ?: help"
        />
      </div>
      <TuiRepairSample {result} {colors} check={repairCheck} />
    </section>{/each}
</div>

<style>
  .lazygit-columns {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.6fr);
  }
  .lazygit-stack {
    display: grid;
    gap: 5px;
    min-width: 0;
  }
  .lazygit-stack .tui-content {
    padding-block: 2px;
  }
  .lazygit-stack .tui-title {
    font-size: 10px;
  }
</style>
