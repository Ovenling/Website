<script lang="ts">
  import { toCss } from '../../core/color';
  import { ANSI_NAMES } from '../../core/alacritty-profile';
  import { alacrittyPalette } from '../../core/alacritty-palette';
  import type { NativePreviewProps } from './types';

  let { result, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(alacrittyPalette(result.fields, colors, original));
  const indexed = $derived(result.fields.filter((field) => field.key.startsWith('indexed.')));
  const c = (key: string) => toCss(palette[key]);
  const cell = (
    key: string,
    foreground = 'primary.foreground',
    background = 'primary.background',
  ) => {
    const field = result.fields.find((field) => field.key === key)!;
    const reference = original
      ? field.originalCellReference
      : colors?.[key]
        ? undefined
        : field.cellReference;
    return c(
      reference === 'CellForeground'
        ? foreground
        : reference === 'CellBackground'
          ? background
          : key,
    );
  };
</script>

<div
  data-preview-background="primary.background"
  class="native alacritty-preview"
  style:background={c('primary.background')}
  style:color={c('primary.foreground')}
>
  <div class="terminal-content">
    <div class="terminal-line prompt">
      <button
        class="native-inspect"
        style:color={c('normal.green')}
        data-preview-color="normal.green">user@desktop</button
      >
      <button class="native-inspect" style:color={c('normal.blue')} data-preview-color="normal.blue"
        >~/colors</button
      >
      <button
        class="native-inspect"
        aria-label="Inspect terminal text"
        data-preview-color="primary.foreground">$ show-palette</button
      >
    </div>
    <button
      class="native-inspect terminal-heading"
      style:color={c('primary.bright_foreground')}
      data-preview-color="primary.bright_foreground">Terminal colors</button
    >
    <div class="ansi-palette" aria-label="ANSI color palette">
      {#each ['normal', 'bright', 'dim'] as family}
        <div class="ansi-family">
          <button
            class="native-inspect family-label"
            style:color={c('primary.dim_foreground')}
            data-preview-color="primary.dim_foreground">{family}</button
          >
          <div class="ansi-swatches">
            {#each ANSI_NAMES as name}
              <button
                data-preview-background={`${family}.${name}`}
                class="native-inspect ansi-swatch"
                style:background={c(`${family}.${name}`)}
                aria-label={`Inspect ${family} ${name}`}
                title={`${family}.${name}`}
                data-preview-color={`${family}.${name}`}
              ></button>
            {/each}
          </div>
        </div>
      {/each}
    </div>
    <div class="terminal-line">
      <button
        class="native-inspect"
        style:color={c('normal.green')}
        data-preview-color="normal.green">success</button
      ><span>{' Palette loaded'}</span>
    </div>
    <div class="terminal-line">
      <button
        class="native-inspect"
        style:color={c('normal.yellow')}
        data-preview-color="normal.yellow">warning</button
      ><span>{' Unsaved changes'}</span>
    </div>
    <div class="terminal-line">
      <button class="native-inspect" style:color={c('normal.red')} data-preview-color="normal.red"
        >error
      </button><span>{'   File not found'}</span>
    </div>
    <div class="terminal-line selection-line">
      <button
        data-preview-background="selection.background"
        class="native-inspect selected-text"
        aria-label="Inspect selection"
        style:background={cell('selection.background')}
        style:color={cell('selection.text')}
        data-preview-color="selection.text">Selected terminal text</button
      >
    </div>
    <div class="terminal-line match-line">
      <span>{'Find: '}</span><button
        data-preview-background="search.matches.background"
        class="native-inspect"
        style:background={cell('search.matches.background')}
        style:color={cell('search.matches.foreground')}
        data-preview-color="search.matches.foreground">color</button
      ><span>{'s and '}</span><button
        data-preview-background="search.focused_match.background"
        class="native-inspect"
        style:background={cell('search.focused_match.background')}
        style:color={cell('search.focused_match.foreground')}
        data-preview-color="search.focused_match.foreground">color</button
      ><span>{' schemes'}</span>
    </div>
    <div class="terminal-line hint-line">
      <button
        data-preview-background="hints.start.background"
        class="native-inspect"
        style:background={cell('hints.start.background')}
        style:color={cell('hints.start.foreground')}
        data-preview-color="hints.start.foreground">a</button
      ><button
        data-preview-background="hints.end.background"
        class="native-inspect"
        style:background={cell('hints.end.background')}
        style:color={cell('hints.end.foreground')}
        data-preview-color="hints.end.foreground">s</button
      ><span>{' ./palette.toml'}</span>
    </div>
    {#if indexed.length}
      <div class="indexed-palette" aria-label="Custom indexed colors">
        {#each indexed as field}<button
            class="native-inspect indexed-color"
            data-preview-color="primary.foreground"
            aria-label={`Inspect indexed color ${field.key.slice(8)}`}
            ><span
              data-preview-color={field.key}
              data-preview-background={field.key}
              style:background={c(field.key)}
            ></span>{field.key.slice(8)}</button
          >{/each}
      </div>
    {/if}
    <div class="terminal-line cursor-line">
      <button
        class="native-inspect"
        aria-label="Inspect terminal prompt"
        data-preview-color="primary.foreground"
        >$
      </button><button
        data-preview-background="cursor.cursor"
        class="native-inspect block-cursor"
        aria-label="Inspect cursor"
        style:background={cell('cursor.cursor')}
        style:color={cell('cursor.text')}
        data-preview-color="cursor.text">_</button
      >
      <span class="vi-label">{'vi: '}</span><button
        data-preview-background="vi_mode_cursor.cursor"
        class="native-inspect block-cursor"
        aria-label="Inspect vi cursor"
        style:background={cell('vi_mode_cursor.cursor')}
        style:color={cell('vi_mode_cursor.text')}
        data-preview-color="vi_mode_cursor.text">c</button
      >
      <button
        data-preview-background="line_indicator.background"
        class="native-inspect line-indicator"
        style:background={c('line_indicator.background')}
        style:color={c('line_indicator.foreground')}
        data-preview-color="line_indicator.foreground">[12/24]</button
      >
    </div>
  </div>
  <button
    data-preview-background="footer_bar.background"
    class="native-inspect terminal-searchbar"
    style:background={c('footer_bar.background')}
    style:color={c('footer_bar.foreground')}
    aria-label="Inspect search bar"
    data-preview-color="footer_bar.foreground">Search: color_</button
  >
</div>

<style>
  .alacritty-preview {
    font-family: ui-monospace, 'DejaVu Sans Mono', monospace;
    font-size: 12px;
    line-height: 1.6;
    border-radius: 5px;
    container-type: inline-size;
  }
  .alacritty-preview button {
    min-height: 0;
    padding: 0;
    border-radius: 0;
    font-family: inherit;
    line-height: inherit;
  }
  .terminal-content {
    padding: 18px 20px 16px;
  }
  .terminal-line {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    white-space: pre-wrap;
    min-height: 1.6em;
  }
  .prompt {
    gap: 1ch;
    margin-bottom: 18px;
  }
  .terminal-heading {
    font-weight: 700;
  }
  .ansi-palette {
    margin: 10px 0 20px;
    max-width: 460px;
  }
  .ansi-family {
    display: grid;
    grid-template-columns: 7ch minmax(0, 1fr);
    gap: 8px;
    align-items: center;
    margin-bottom: 5px;
  }
  .ansi-swatches {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 3px;
  }
  .alacritty-preview .ansi-swatch {
    height: 22px;
    width: 100%;
  }
  .selection-line {
    margin-top: 14px;
  }
  .selected-text {
    padding: 0 1ch !important;
  }
  .match-line {
    margin-top: 10px;
  }
  .cursor-line {
    margin-top: 20px;
  }
  .block-cursor {
    width: 1ch;
  }
  .vi-label {
    margin-left: 5ch;
  }
  .line-indicator {
    margin-left: auto;
  }
  .alacritty-preview .terminal-searchbar {
    display: block;
    width: 100%;
    padding: 2px 20px;
  }
  .indexed-palette {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 12px;
    max-height: 65px;
    overflow: auto;
  }
  .indexed-color {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .indexed-color span {
    width: 16px;
    height: 16px;
  }
  @container (max-width: 400px) {
    .terminal-content {
      padding: 14px 10px;
    }
    .terminal-line {
      font-size: 10px;
    }
    .alacritty-preview .terminal-searchbar {
      padding-inline: 10px;
    }
    .ansi-family {
      grid-template-columns: 6ch minmax(0, 1fr);
      gap: 4px;
    }
    .ansi-swatches {
      gap: 2px;
    }
    .alacritty-preview .ansi-swatch {
      height: 18px;
    }
  }
</style>
