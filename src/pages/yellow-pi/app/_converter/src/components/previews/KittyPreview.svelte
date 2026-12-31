<script lang="ts">
  import TerminalPalette from './TerminalPalette.svelte';
  import { terminalView } from './terminal-preview';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const view = $derived(terminalView({ result, inspect, original, colors }));
</script>

<div
  data-preview-background="background"
  class="native terminal-sample kitty-preview"
  style:background={view.c('background')}
  style:color={view.c('foreground')}
>
  <div class="terminal-page">
    <div class="terminal-line">
      <button class="native-inspect" style:color={view.c('color4')} data-preview-color="color4"
        >~/colors</button
      ><span>$</span><button class="native-inspect" data-preview-color="foreground"
        >show-palette</button
      >
    </div>
    <TerminalPalette format="kitty" c={view.c} {inspect} />
    <div class="terminal-line">
      <button
        class="native-inspect"
        style:color={view.c('url_color')}
        data-preview-color="url_color">https://example.com/colors</button
      >
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line">
      <button
        data-preview-background="selection_background"
        class="native-inspect terminal-selection"
        style:color={view.cell('selection_foreground')}
        style:background={view.cell('selection_background')}
        data-preview-color="selection_foreground">Selected terminal text</button
      >
    </div>
    <div class="terminal-line">
      {#each [1, 2, 3] as mark}<button
          data-preview-background={`mark${mark}_background`}
          class="native-inspect"
          style:color={view.c(`mark${mark}_foreground`)}
          style:background={view.c(`mark${mark}_background`)}
          data-preview-color={`mark${mark}_foreground`}>match {mark}</button
        >{/each}
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line terminal-command">
      <span>{'$ '}</span><button
        data-preview-background="cursor"
        class="native-inspect terminal-cursor"
        aria-label="Inspect cursor text"
        style:color={view.cell('cursor_text_color')}
        style:background={view.cell('cursor')}
        data-preview-color="cursor_text_color">c</button
      ><span>olor</span>
    </div>
  </div>
  <div
    data-preview-background="tab_bar_background"
    class="terminal-tabs"
    style:background={view.c('tab_bar_background')}
  >
    <button
      data-preview-background="active_tab_background"
      class="native-inspect"
      style:background={view.c('active_tab_background')}
      style:color={view.c('active_tab_foreground')}
      data-preview-color="active_tab_foreground">1: shell</button
    ><button
      data-preview-background="inactive_tab_background"
      class="native-inspect"
      style:background={view.c('inactive_tab_background')}
      style:color={view.c('inactive_tab_foreground')}
      data-preview-color="inactive_tab_foreground">2: editor</button
    >
  </div>
</div>
