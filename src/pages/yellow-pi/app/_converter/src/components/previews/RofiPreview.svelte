<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
  const entries = [
    '▣ rofi',
    '🌐 help browser',
    '✉ thunderbird',
    '● Urgent',
    '◉ Active',
    '📁 folder',
    '   Icon font  🐢 🥳',
    '☺ Font icon',
    '⇥ Quit',
  ];
</script>

<div
  class="native app-surface rofi"
  aria-label="Rofi preview"
  style:background={c('window.background-color')}
  style:border-color={c('window.border-color')}
>
  <div class="mainbox" style:background={c('mainbox.background-color')}>
    <header
      style:background={c('inputbar.background-color')}
      data-preview-background="inputbar.background-color"
    >
      {@render token('prompt.text-color', 'mode: ')}{@render token(
        'entry.text-color',
        'Type to filter',
      )}<span>{@render token('entry.text-color', '9/9-')}</span>
    </header>
    <div
      class="message"
      style:background={c('message.background-color')}
      style:border-color={c('window.border-color')}
      data-preview-background="message.background-color"
    >
      {@render token('textbox.text-color', 'Message box for extra information')}
    </div>
    <div class="results" style:background={c('listview.background-color')}>
      <div>
        {#each entries as entry, i}
          {@const background =
            i === 0
              ? 'element.selected.normal.background-color'
              : i % 2 === 0
                ? 'element.alternate.normal.background-color'
                : 'element.normal.normal.background-color'}
          {@const foreground =
            i === 0
              ? 'element.selected.normal.text-color'
              : i === 3
                ? 'element.normal.urgent.text-color'
                : i === 4
                  ? 'element.normal.active.text-color'
                  : i % 2 === 0
                    ? 'element.alternate.normal.text-color'
                    : 'element.normal.normal.text-color'}
          <div class="row" style:background={c(background)} data-preview-background={background}>
            {@render token(foreground, entry)}
          </div>
        {/each}
      </div>
      <div class="scrollbar">
        <div
          style:background={c('scrollbar.handle-color')}
          data-preview-color="scrollbar.handle-color"
        ></div>
      </div>
    </div>
  </div>
</div>

<style>
  .rofi {
    border: 1px solid;
    border-radius: 0;
    padding: 4px;
    font-size: 14px;
    line-height: 1.5;
  }
  .mainbox {
    min-height: 430px;
  }
  header {
    display: flex;
    padding-inline: 2px;
  }
  header span {
    margin-left: auto;
  }
  .message {
    border-block: 2px dashed;
    padding-inline: 2px;
    margin-bottom: 3px;
  }
  .results {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 7px;
    gap: 3px;
  }
  .row {
    min-height: 24px;
    padding-inline: 3px;
  }
  .scrollbar div {
    height: 78%;
  }
</style>
