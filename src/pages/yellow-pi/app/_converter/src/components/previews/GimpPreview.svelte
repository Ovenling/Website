<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  import GraphicsTools from './GraphicsTools.svelte';
  import eye from '../../assets/preview/eye.svg?inline';
  let { c, token }: ApplicationSurfaceProps = $props();
  const brushes = [
    'Hardness 100',
    'Hardness 075',
    'Hardness 050',
    'Hardness 025',
    'Soft round',
    'Texture',
  ];
</script>

<section
  class="native gimp"
  aria-label="GIMP preview"
  style:background={c('bg-color')}
  style:color={c('fg-color')}
  data-preview-background="bg-color"
>
  <header style:border-color={c('edge-border-color')}>
    Untitled-1.0 (RGB color, 3 layers) — GIMP
  </header>
  <nav aria-label="Illustrative GIMP menu" style:border-color={c('edge-border-color')}>
    {#each ['File', 'Edit', 'Select', 'View', 'Image', 'Layer', 'Colors', 'Tools', 'Filters', 'Windows', 'Help'] as name}{@render token(
        'fg-color',
        name,
        'bg-color',
      )}{/each}
  </nav>
  <div class="workspace">
    <aside class="toolbox" style:border-color={c('strong-border-color')}>
      <GraphicsTools {c} foreground="fg-color" background="bg-color" selected="selected-color" />
      <div class="paint-colors" aria-label="Sample foreground and background paint colors">
        <i></i><i></i>
      </div>
      <div class="tool-options">
        <h4>{@render token('fg-color', 'Paintbrush', 'bg-color')}</h4>
        {#each [['Mode', 'Normal'], ['Opacity', '100.0'], ['Size', '84.00'], ['Aspect ratio', '0.00'], ['Angle', '0.00'], ['Spacing', '10.0']] as [label, value]}
          <div
            class="option"
            style:background={c('widget-bg-color')}
            style:border-color={c('stronger-border-color')}
          >
            {@render token('fg-color', label, 'widget-bg-color')}<span
              >{@render token('fg-color', value, 'widget-bg-color')}</span
            >
          </div>
        {/each}
        <p>{@render token('dimmed-fg-color', 'Dynamics: Off', 'bg-color')}</p>
        <p>{@render token('disabled-fg-color', 'Apply jitter', 'bg-color')}</p>
      </div>
    </aside>
    <div class="image-area">
      <div class="image-tab" style:border-color={c('strong-border-color')}>
        <span class="thumb"></span>{@render token('fg-color', 'Untitled-1', 'bg-color')}<span
          >×</span
        >
      </div>
      <div class="ruler" style:background={c('ruler-color')} data-preview-background="ruler-color">
        {@render token('fg-color', '0       200       400       600       800')}
      </div>
      <div class="canvas" aria-label="Sample image">
        <svg
          viewBox="0 0 420 300"
          role="img"
          aria-label="Original abstract landscape sample, not theme colors"
        >
          <rect width="420" height="300" fill="#eee2c8" /><circle
            cx="296"
            cy="78"
            r="43"
            fill="#df9257"
          />
          <path d="M0 204 Q100 90 220 218 T420 170 V300 H0Z" fill="#6e8d8c" /><path
            d="M0 249 Q137 159 260 236 T420 214 V300 H0Z"
            fill="#385d68"
          />
          <text
            x="27"
            y="40"
            font-family="sans-serif"
            font-size="12"
            letter-spacing="3"
            fill="#385d68">STILL / STUDY 01</text
          >
        </svg>
      </div>
      <div
        class="scrollbar"
        style:background={c('scrollbar-trough-color')}
        data-preview-background="scrollbar-trough-color"
      >
        <div
          style:background={c('scrollbar-slider-color')}
          data-preview-color="scrollbar-slider-color"
        ></div>
      </div>
    </div>
    <aside class="docks" style:border-color={c('edge-border-color')}>
      <div class="brush-dock">
        <h4>{@render token('fg-color', 'Brushes', 'bg-color')}<span>Patterns · Fonts</span></h4>
        <div
          class="brushes"
          style:background={c('extreme-bg-color')}
          data-preview-background="extreme-bg-color"
        >
          {#each brushes as name, index}<button
              class="brush native-inspect"
              aria-label={`Inspect brush preview ${name}`}
              data-preview-color="fg-color"
              data-preview-background="extreme-bg-color"
              style:color={c('fg-color')}
              style:border-color={index === 0 ? c('fg-color') : c('border-color')}
              ><span style:opacity={1 - index * 0.13}></span></button
            >{/each}
        </div>
        <p>{@render token('dimmed-fg-color', '2. Hardness 100 (51 × 51)', 'bg-color')}</p>
      </div>
      <div class="layer-dock">
        <h4>{@render token('fg-color', 'Layers', 'bg-color')}<span>Channels · Paths</span></h4>
        <div class="layer-options">
          {@render token('fg-color', 'Mode: Normal', 'widget-bg-color')}{@render token(
            'fg-color',
            'Opacity: 100.0',
            'widget-bg-color',
          )}
        </div>
        <div
          class="layers"
          style:background={c('extreme-bg-color')}
          data-preview-background="extreme-bg-color"
        >
          {#each ['Landscape', 'Sun', 'Background'] as name, index}<div
              class="layer"
              style:background={index === 0 ? c('extreme-selected-color') : c('extreme-bg-color')}
              data-preview-background={index === 0 ? 'extreme-selected-color' : 'extreme-bg-color'}
            >
              <span class="eye" style:mask-image={`url("${eye}")`}></span><span
                class="layer-thumb"
                class:sun={index === 1}
              ></span>{@render token(
                'fg-color',
                name,
                index === 0 ? 'extreme-selected-color' : 'extreme-bg-color',
              )}
            </div>{/each}
        </div>
        <div class="dock-footer" style:border-color={c('strong-border-color')}>
          {@render token('fg-color', '＋  ↑  ↓  Duplicate', 'bg-color')}{@render token(
            'disabled-button-color',
            'Delete',
            'bg-color',
          )}
        </div>
      </div>
    </aside>
  </div>
  <footer style:border-color={c('edge-border-color')}>
    {@render token('fg-color', 'px   66.7%', 'bg-color')}{@render token(
      'dimmed-fg-color',
      'Landscape (3 layers)   ·   420 × 300',
      'bg-color',
    )}
  </footer>
</section>

<style>
  .gimp {
    font:
      11px/1.45 system-ui,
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
  .workspace {
    display: grid;
    grid-template-columns: minmax(120px, 19%) minmax(0, 1fr) minmax(165px, 23%);
    min-height: 460px;
  }
  aside {
    min-width: 0;
  }
  .toolbox {
    border-right: 1px solid;
  }
  .paint-colors {
    position: relative;
    height: 49px;
    width: 56px;
    margin: 8px auto;
  }
  .paint-colors i {
    position: absolute;
    width: 32px;
    height: 29px;
    background: #fff;
    border: 1px solid #888;
    left: 19px;
    top: 14px;
  }
  .paint-colors i:first-child {
    z-index: 1;
    background: #385d68;
    left: 4px;
    top: 0;
  }
  .tool-options {
    padding: 0 6px;
  }
  h4 {
    font: inherit;
    font-weight: 600;
    margin: 0;
    padding: 7px 5px;
    display: flex;
    justify-content: space-between;
    gap: 5px;
  }
  h4 span {
    font-size: 9px;
    font-weight: 400;
    opacity: 0.7;
  }
  .option {
    padding: 5px;
    margin-bottom: 4px;
    border: 1px solid;
    border-radius: 3px;
    display: flex;
    justify-content: space-between;
    gap: 4px;
  }
  p {
    margin: 6px;
    font-size: 10px;
  }
  .image-area {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .image-tab {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 10px;
    border-bottom: 1px solid;
  }
  .image-tab > span:last-child {
    margin-left: auto;
  }
  .thumb {
    background: #6e8d8c;
    height: 25px;
    width: 32px;
  }
  .ruler {
    height: 21px;
    padding: 2px 7px;
    white-space: nowrap;
    overflow: hidden;
    font:
      10px/17px ui-monospace,
      monospace;
  }
  .canvas {
    flex: 1;
    display: grid;
    place-items: center;
    background: #777;
    padding: 22px;
    min-height: 310px;
  }
  svg {
    width: 100%;
    border: 1px dashed #202020;
    box-shadow: 0 2px 8px #0005;
  }
  .scrollbar {
    height: 12px;
    padding: 3px;
  }
  .scrollbar div {
    width: 64%;
    height: 6px;
    margin: auto;
    border-radius: 5px;
  }
  .docks {
    border-left: 1px solid;
    display: flex;
    flex-direction: column;
  }
  .brushes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3px;
    padding: 5px;
  }
  .brush {
    min-height: 38px;
    min-width: 0;
    padding: 3px;
    border: 1px solid;
    border-radius: 0;
    display: grid;
    place-items: center;
  }
  .brush span {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: currentColor;
  }
  .layer-dock {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .layer-options {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 5px;
  }
  .layers {
    flex: 1;
    min-height: 120px;
  }
  .layer {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 5px;
  }
  .eye {
    width: 15px;
    height: 15px;
    background: currentColor;
    mask-size: contain;
  }
  .layer-thumb {
    width: 25px;
    height: 21px;
    background: #6e8d8c;
    border: 1px solid #999;
  }
  .layer-thumb.sun {
    background: #df9257;
  }
  .dock-footer {
    border-top: 1px solid;
    display: flex;
    justify-content: space-between;
    gap: 5px;
    padding: 7px 5px;
  }
  footer {
    border-top: 1px solid;
    display: flex;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    padding: 5px 9px;
  }
  @container (max-width:600px) {
    .workspace {
      grid-template-columns: 64px minmax(0, 1fr);
    }
    .tool-options {
      display: none;
    }
    .docks {
      grid-column: 1/-1;
      border-left: 0;
      display: grid;
      grid-template-columns: 40% minmax(0, 1fr);
    }
    .canvas {
      padding: 12px;
      min-height: 265px;
    }
    nav {
      gap: 8px;
    }
    .paint-colors {
      transform: scale(0.8);
    }
  }
</style>
