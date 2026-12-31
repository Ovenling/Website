<script lang="ts">
  import { toCss } from '../../core/color';
  import { derivedPalette } from '../../core/derived-palette';
  import { ANSI_NAMES } from '../../core/alacritty-profile';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors }: NativePreviewProps = $props();
  const palette = $derived(derivedPalette(result.fields, colors, original));
  const c = (key: string) => toCss(palette[key]);
  const indexed = $derived(result.fields.filter((field) => field.key.startsWith('indexed.')));
</script>

<div
  data-preview-background="background"
  class="native foot-preview"
  style:background={c('background')}
  style:color={c('foreground')}
>
  <div
    data-preview-background="csd.color"
    class="foot-title"
    style:background={c('csd.color')}
    style:color={c('csd.button-color')}
    style:border-color={c('csd.border-color')}
  >
    <button class="native-inspect" data-preview-color="csd.button-color">Terminal — ~/colors</button
    >
    <div>
      {#each ['minimize', 'maximize', 'close'] as action, i}<button
          class="native-inspect window-control"
          aria-label={`Inspect ${action} button`}
          style:color={c(`csd.button-${action}-color`)}
          data-preview-color={`csd.button-${action}-color`}>{['−', '□', '×'][i]}</button
        >{/each}
    </div>
  </div>
  <div class="foot-content">
    <p class="prompt">
      <button class="native-inspect" style:color={c('regular2')} data-preview-color="regular2"
        >user@desktop</button
      ><span>:</span><button
        class="native-inspect"
        style:color={c('regular4')}
        data-preview-color="regular4">~/colors</button
      ><button class="native-inspect" aria-label="Inspect Foot text" data-preview-color="foreground"
        >$ palette</button
      >
    </p>
    <div class="palette" aria-label="Foot ANSI colors">
      {#each ['regular', 'bright', 'dim'] as family}<div class="palette-row">
          <span>{family}</span>
          <div>
            {#each ANSI_NAMES as name, i}<button
                data-preview-background={`${family}${i}`}
                class="native-inspect color-swatch"
                style:background={c(`${family}${i}`)}
                aria-label={`Inspect ${family} ${name}`}
                data-preview-color={`${family}${i}`}
              ></button>{/each}
          </div>
        </div>{/each}
    </div>
    <p>
      <button
        data-preview-background="selection-background"
        class="native-inspect selection"
        style:color={c('selection-foreground')}
        style:background={c('selection-background')}
        data-preview-color="selection-foreground">Selected terminal text</button
      >
    </p>
    <p>
      <button class="native-inspect" style:color={c('urls')} data-preview-color="urls"
        >https://example.org</button
      ><button
        data-preview-background="jump-labels.background"
        class="native-inspect jump-label"
        style:color={c('jump-labels.foreground')}
        style:background={c('jump-labels.background')}
        data-preview-color="jump-labels.foreground">as</button
      >
    </p>
    {#if indexed.length}<div class="indexed">
        {#each indexed as field}<button
            class="native-inspect"
            aria-label={`Inspect indexed ${field.key.slice(8)}`}
            data-preview-color="foreground"
            ><i
              data-preview-color={field.key}
              data-preview-background={field.key}
              style:background={c(field.key)}
            ></i>{field.key.slice(8)}</button
          >{/each}
      </div>{/if}
    <p class="cursor-row">
      <button
        class="native-inspect"
        aria-label="Inspect Foot prompt"
        data-preview-color="foreground">$</button
      ><button
        data-preview-background="cursor.background"
        class="native-inspect cursor"
        style:background={c('cursor.background')}
        style:color={c('cursor.foreground')}
        data-preview-color="cursor.foreground">_</button
      ><button
        data-preview-background="scrollback-indicator.background"
        class="native-inspect scrollback"
        style:color={c('scrollback-indicator.foreground')}
        style:background={c('scrollback-indicator.background')}
        data-preview-color="scrollback-indicator.foreground">12/24</button
      >
    </p>
    <div class="searches">
      <button
        data-preview-background="search-box-match.background"
        class="native-inspect"
        style:color={c('search-box-match.foreground')}
        style:background={c('search-box-match.background')}
        data-preview-color="search-box-match.foreground">Search: palette</button
      ><button
        data-preview-background="search-box-no-match.background"
        class="native-inspect"
        style:color={c('search-box-no-match.foreground')}
        style:background={c('search-box-no-match.background')}
        data-preview-color="search-box-no-match.foreground">Search: no match</button
      >
    </div>
  </div>
</div>

<style>
  .foot-preview {
    font:
      12px/1.6 ui-monospace,
      'DejaVu Sans Mono',
      monospace;
    border-radius: 5px;
    overflow: hidden;
  }
  .foot-preview button {
    font: inherit;
    min-height: 0;
    border-radius: 0;
    padding: 0;
  }
  .foot-title {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    border: 1px solid;
    padding: 6px 10px;
  }
  .foot-title > div {
    display: flex;
    gap: 12px;
  }
  .foot-preview .window-control {
    font-size: 16px;
  }
  .foot-content {
    padding: 20px;
  }
  .foot-content p {
    margin: 0 0 16px;
  }
  .prompt {
    display: flex;
    gap: 1ch;
    flex-wrap: wrap;
  }
  .palette {
    margin: 22px 0;
    max-width: 480px;
  }
  .palette-row {
    display: grid;
    grid-template-columns: 8ch minmax(0, 1fr);
    gap: 8px;
    margin: 5px 0;
  }
  .palette-row > div {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 3px;
  }
  .foot-preview .color-swatch {
    height: 22px;
    width: 100%;
  }
  .foot-preview .selection,
  .foot-preview .jump-label {
    padding: 0 4px;
  }
  .jump-label {
    margin-left: 12px;
  }
  .cursor-row {
    display: flex;
    gap: 1ch;
  }
  .cursor {
    width: 1ch;
  }
  .scrollback {
    margin-left: auto;
  }
  .searches {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .foot-preview .searches button {
    padding: 2px 6px;
  }
  .indexed {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 18px;
  }
  .indexed button {
    display: flex;
    gap: 5px;
    align-items: center;
  }
  .indexed i {
    display: inline-block;
    width: 18px;
    height: 18px;
  }
  @media (max-width: 600px) {
    .foot-content {
      padding: 12px;
    }
    .foot-title {
      font-size: 10px;
    }
    .palette-row {
      grid-template-columns: 6ch minmax(0, 1fr);
    }
  }
</style>
