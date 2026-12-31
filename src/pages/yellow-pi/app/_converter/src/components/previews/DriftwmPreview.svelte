<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
</script>

<section class="native driftwm" aria-label="DriftWM preview">
  <div class="canvas-label">driftwm · infinite canvas <span>zoom 80%</span></div>
  <div class="canvas">
    <div
      class="viewport"
      style:border-color={c('output.outline.color')}
      data-preview-color="output.outline.color"
    >
      <span>Other output viewport</span>
    </div>
    {#each ['Notes — focused', 'Files — inactive'] as title, index}
      <div
        class:inactive={index === 1}
        class="window"
        style:border-color={c(
          index ? 'decorations.border_color' : 'decorations.border_color_focused',
        )}
        data-preview-color={index ? 'decorations.border_color' : 'decorations.border_color_focused'}
      >
        <header
          style:background={c('decorations.bg_color')}
          data-preview-background="decorations.bg_color"
        >
          {@render token('decorations.fg_color', title, 'decorations.bg_color')}
          {@render token('decorations.fg_color', '×', 'decorations.bg_color')}
        </header>
        <div class="content">
          {#if index === 0}<strong>A little room to think</strong>
            <p>Pan across your workspace.<br />Keep related windows together.</p>
            <div class="line"></div>
            <div class="line short"></div>
          {:else}<p>⌂ Home</p>
            <p>▱ Projects</p>
            <p>▱ Documents</p>
            <p>▱ Pictures</p>{/if}
        </div>
      </div>
    {/each}
  </div>
  <p class="note">
    This preview shows DriftWM title bars and borders. To see them on your desktop, enable them
    separately in DriftWM.
  </p>
</section>

<style>
  .driftwm {
    background: #24272c;
    color: #c8cdd4;
    border-radius: 12px;
    overflow: hidden;
  }
  .canvas-label {
    padding: 14px 18px;
    font-size: 11px;
    display: flex;
    justify-content: space-between;
  }
  .canvas {
    min-height: 365px;
    position: relative;
    background-image: radial-gradient(#62687180 1px, transparent 1px);
    background-size: 18px 18px;
  }
  .viewport {
    position: absolute;
    border: 2px dashed;
    inset: 30px 20px 65px 32%;
    opacity: 0.5;
  }
  .viewport span {
    position: absolute;
    bottom: -23px;
    right: 0;
    color: #c8cdd4;
    font-size: 10px;
  }
  .window {
    position: absolute;
    top: 45px;
    left: 5%;
    width: 56%;
    border: 3px solid;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 16px 30px #0004;
    z-index: 1;
  }
  .window.inactive {
    top: 135px;
    left: 64%;
    width: 30%;
  }
  header {
    padding: 8px 10px;
    display: flex;
    justify-content: space-between;
    gap: 8px;
  }
  .content {
    background: #eeeeec;
    color: #363b42;
    padding: 22px;
    min-height: 125px;
    font-family: system-ui, sans-serif;
    font-size: 12px;
  }
  .content p {
    line-height: 1.7;
    margin: 8px 0;
  }
  .inactive .content {
    padding: 8px 15px;
  }
  .line {
    height: 6px;
    background: #cdd1d4;
    margin-top: 16px;
    width: 80%;
    border-radius: 4px;
  }
  .short {
    width: 60%;
  }
  .note {
    margin: 0;
    padding: 14px 18px;
    font:
      11px/1.5 system-ui,
      sans-serif;
  }
  @media (max-width: 580px) {
    .window {
      width: 70%;
    }
    .window.inactive {
      left: 45%;
      top: 200px;
      width: 48%;
    }
    .canvas {
      min-height: 410px;
    }
  }
</style>
