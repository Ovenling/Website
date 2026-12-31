<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  import GraphicsTools from './GraphicsTools.svelte';
  import layers from '../../assets/preview/layers-intersect.svg?inline';
  let { c, token }: ApplicationSurfaceProps = $props();
  const swatches = [
    '#000',
    '#444',
    '#888',
    '#ccc',
    '#fff',
    '#a00',
    '#ed3434',
    '#ff9955',
    '#ffdd55',
    '#65a055',
    '#2b8e9c',
    '#4576bd',
    '#7762b3',
    '#bb72a0',
  ];
</script>

<section
  class="native inkscape"
  aria-label="Inkscape preview"
  style:background={c('theme_bg_color')}
  style:color={c('theme_fg_color')}
  data-preview-background="theme_bg_color"
>
  <header style:border-color={c('borders')}>Drawing.svg — Inkscape</header>
  <nav aria-label="Illustrative Inkscape menu" style:border-color={c('borders')}>
    {#each ['File', 'Edit', 'View', 'Layer', 'Object', 'Path', 'Text', 'Filters', 'Extensions', 'Help'] as name}{@render token(
        'theme_fg_color',
        name,
        'theme_bg_color',
      )}{/each}
  </nav>
  <div class="controls" style:border-color={c('borders')}>
    {@render token('theme_fg_color', 'Select and transform', 'theme_bg_color')}
    {#each ['X: 32.000', 'Y: 48.000', 'W: 96.000', 'H: 96.000'] as text}<span
        style:background={c('theme_base_color')}
        style:border-color={c('entry_border_color')}
        >{@render token('theme_text_color', text, 'theme_base_color')}</span
      >{/each}
    <small>{@render token('insensitive_fg_color', 'mm', 'theme_bg_color')}</small>
  </div>
  <div class="workspace">
    <aside class="tools" style:border-color={c('borders')}>
      <GraphicsTools
        {c}
        vector
        foreground="theme_fg_color"
        background="theme_bg_color"
        selected="accent_bg_color"
        selectedForeground="accent_fg_color"
      />
    </aside>
    <div class="drawing">
      <div class="ruler" style:border-color={c('borders')}>
        {@render token(
          'theme_fg_color',
          '0       25       50       75       100       125',
          'theme_bg_color',
        )}
      </div>
      <div class="canvas" aria-label="Sample SVG document">
        <svg
          viewBox="0 0 330 390"
          role="img"
          aria-label="Original geometric poster with selected vector circle; document colors stay unchanged"
        >
          <rect width="330" height="390" fill="#faf5e9" />
          <text
            x="29"
            y="49"
            font-family="sans-serif"
            font-size="26"
            font-weight="bold"
            fill="#273c4b">FORM</text
          >
          <text
            x="29"
            y="81"
            font-family="sans-serif"
            font-size="26"
            font-weight="bold"
            fill="#273c4b">&amp; COLOR</text
          >
          <rect x="30" y="119" width="176" height="176" fill="#df9d70" />
          <circle cx="210" cy="225" r="85" fill="#5b8394" />
          <rect
            x="125"
            y="140"
            width="170"
            height="170"
            fill="none"
            stroke="#202020"
            stroke-dasharray="3 3"
          />
          {#each [[125, 140], [210, 140], [295, 140], [125, 225], [295, 225], [125, 310], [210, 310], [295, 310]] as [x, y]}<rect
              x={x - 3}
              y={y - 3}
              width="6"
              height="6"
              fill="#fff"
              stroke="#202020"
            />{/each}
          <text
            x="30"
            y="357"
            font-family="sans-serif"
            font-size="10"
            letter-spacing="3"
            fill="#273c4b">A STUDY IN SIMPLE SHAPES</text
          >
        </svg>
      </div>
      <div class="scrollbar" style:background={c('theme_bg_color')}>
        <div style:background={c('borders')} data-preview-color="borders"></div>
      </div>
    </div>
    <aside
      class="dock"
      style:background={c('sidebar_bg_color')}
      style:border-color={c('borders')}
      data-preview-background="sidebar_bg_color"
    >
      <div class="dock-tabs" style:background={c('headerbar_bg_color')}>
        <strong
          >{@render token('headerbar_fg_color', 'Fill and Stroke', 'headerbar_bg_color')}</strong
        ><span>×</span>
      </div>
      <div class="fill-tabs">
        {@render token('theme_selected_fg_color', 'Fill', 'theme_selected_bg_color')}{@render token(
          'sidebar_fg_color',
          'Stroke paint',
          'sidebar_bg_color',
        )}
      </div>
      <div class="fill-options">
        <p>{@render token('sidebar_fg_color', 'Flat color', 'sidebar_bg_color')}</p>
        <div class="document-color" aria-label="Sample fill color in the drawing"></div>
        {#each [['R', '91'], ['G', '131'], ['B', '148'], ['A', '255']] as [label, value]}<div
            class="channel"
          >
            <span>{@render token('sidebar_fg_color', label, 'sidebar_bg_color')}</span>
            <div class="channel-track" style:background={c('button_bg_color')}>
              <i style:background={c('accent_bg_color')}></i>
            </div>
            {@render token('theme_text_color', value, 'theme_base_color')}
          </div>{/each}
        <p>{@render token('insensitive_fg_color', 'RGBA: 5b8394ff', 'sidebar_bg_color')}</p>
      </div>
      <div class="layer-title" style:border-color={c('borders')}>
        <span style:mask-image={`url("${layers}")`}></span>{@render token(
          'sidebar_fg_color',
          'Layers and Objects',
          'sidebar_bg_color',
        )}
      </div>
      <div
        class="layer-list"
        style:background={c('theme_base_color')}
        data-preview-background="theme_base_color"
      >
        {#each ['▾ Layer 1', '    Circle', '    Rectangle', '    Title'] as name, index}<div
            class="layer"
            style:background={index === 1 ? c('theme_selected_bg_color') : c('theme_base_color')}
            data-preview-background={index === 1 ? 'theme_selected_bg_color' : 'theme_base_color'}
          >
            {@render token(
              index === 1 ? 'theme_selected_fg_color' : 'theme_text_color',
              name,
              index === 1 ? 'theme_selected_bg_color' : 'theme_base_color',
            )}
          </div>{/each}
      </div>
      <div class="dock-footer">
        {@render token('sidebar_fg_color', '＋   ↑   ↓', 'sidebar_bg_color')}{@render token(
          'insensitive_fg_color',
          '1 object selected',
          'sidebar_bg_color',
        )}
      </div>
    </aside>
  </div>
  <div class="swatches" aria-label="Sample drawing palette">
    {#each swatches as color}<span style:background={color}></span>{/each}
  </div>
  <footer style:border-color={c('borders')}>
    {@render token(
      'theme_fg_color',
      'Fill: 5b8394   Stroke: None',
      'theme_bg_color',
    )}{@render token('insensitive_fg_color', 'Layer 1 · Circle   |   Zoom: 70%', 'theme_bg_color')}
  </footer>
</section>

<style>
  .inkscape {
    font:
      11px/1.4 system-ui,
      sans-serif;
    border-radius: 5px;
    box-shadow: none;
  }
  header {
    text-align: center;
    padding: 6px;
    border-bottom: 1px solid;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding: 5px 8px;
    border-bottom: 1px solid;
  }
  .controls {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    padding: 7px;
    border-bottom: 1px solid;
  }
  .controls > span {
    padding: 4px;
    border: 1px solid;
    border-radius: 3px;
    font-size: 10px;
  }
  .workspace {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr) minmax(185px, 26%);
    min-height: 440px;
  }
  aside,
  .drawing {
    min-width: 0;
  }
  .tools {
    border-right: 1px solid;
  }
  .drawing {
    display: flex;
    flex-direction: column;
  }
  .ruler {
    height: 22px;
    overflow: hidden;
    white-space: nowrap;
    padding: 3px 6px;
    border-bottom: 1px solid;
    font:
      10px/16px ui-monospace,
      monospace;
  }
  .canvas {
    background: #888;
    display: grid;
    place-items: center;
    padding: 18px;
    flex: 1;
  }
  svg {
    max-height: 360px;
    max-width: 100%;
    width: 100%;
    filter: drop-shadow(1px 2px 3px #0004);
  }
  .scrollbar {
    height: 12px;
    padding: 3px;
  }
  .scrollbar div {
    width: 65%;
    margin: auto;
    height: 6px;
    border-radius: 4px;
  }
  .dock {
    border-left: 1px solid;
    display: flex;
    flex-direction: column;
  }
  .dock-tabs {
    padding: 8px;
    display: flex;
    justify-content: space-between;
  }
  .fill-tabs {
    display: flex;
    gap: 12px;
    padding: 8px;
  }
  .fill-options {
    padding: 0 8px 8px;
  }
  p {
    margin: 6px 0;
  }
  .document-color {
    height: 35px;
    background: #5b8394;
    border: 1px solid #777;
  }
  .channel {
    display: flex;
    gap: 8px;
    align-items: center;
    margin-top: 7px;
  }
  .channel-track {
    height: 12px;
    flex: 1;
  }
  .channel-track i {
    display: block;
    height: 100%;
    width: 55%;
  }
  .channel > span {
    width: 10px;
  }
  .layer-title {
    display: flex;
    align-items: center;
    gap: 6px;
    border-top: 1px solid;
    padding: 8px;
  }
  .layer-title span {
    width: 15px;
    height: 15px;
    mask-size: contain;
    background: currentColor;
  }
  .layer-list {
    flex: 1;
    min-height: 100px;
  }
  .layer {
    padding: 5px 8px;
    white-space: pre;
  }
  .dock-footer {
    padding: 6px;
    display: flex;
    justify-content: space-between;
    gap: 5px;
    font-size: 10px;
  }
  .swatches {
    display: flex;
    height: 17px;
    padding: 1px 2px;
  }
  .swatches span {
    flex: 1;
  }
  footer {
    border-top: 1px solid;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 5px;
    padding: 5px 8px;
    font-size: 10px;
  }
  @container (max-width:600px) {
    .workspace {
      grid-template-columns: 38px minmax(0, 1fr);
    }
    .dock {
      grid-column: 1/-1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-left: 0;
    }
    .dock-tabs {
      grid-column: 1/-1;
    }
    .fill-tabs {
      grid-column: 1;
      grid-row: 2;
    }
    .fill-options {
      grid-column: 1;
      grid-row: 3/5;
    }
    .layer-title {
      grid-column: 2;
      grid-row: 2;
    }
    .layer-list {
      grid-column: 2;
      grid-row: 3;
    }
    .dock-footer {
      grid-column: 2;
      grid-row: 4;
      flex-wrap: wrap;
    }
    .canvas {
      padding: 14px;
    }
    svg {
      max-height: 320px;
    }
  }
</style>
