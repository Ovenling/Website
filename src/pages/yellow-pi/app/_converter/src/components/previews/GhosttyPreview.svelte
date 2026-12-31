<script lang="ts">
  import TerminalPalette from './TerminalPalette.svelte';
  import { terminalView } from './terminal-preview';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors }: NativePreviewProps = $props();
  const view = $derived(terminalView({ result, inspect, original, colors }));
</script>

<div
  data-preview-background="background"
  class="native terminal-sample ghostty-preview"
  style:background={view.c('background')}
  style:color={view.c('foreground')}
>
  <div class="terminal-page">
    <div class="terminal-line">
      <button
        class="native-inspect"
        style:color={view.c('palette.2')}
        data-preview-color="palette.2">user@desktop</button
      ><button
        class="native-inspect"
        style:color={view.c('palette.4')}
        data-preview-color="palette.4">~/colors</button
      ><span>$</span>
    </div>
    <div class="terminal-line">
      <button class="native-inspect" data-preview-color="foreground"
        >printf 'Ghostty palette\n'</button
      >
    </div>
    <TerminalPalette format="ghostty" c={view.c} {inspect} />
    <div class="terminal-line">
      <button
        class="native-inspect"
        style:color={view.c('palette.2')}
        data-preview-color="palette.2">✓ Ready</button
      ><button
        class="native-inspect"
        style:color={view.c('palette.3')}
        data-preview-color="palette.3">! Warning</button
      ><button
        class="native-inspect"
        style:color={view.c('palette.1')}
        data-preview-color="palette.1">× Error</button
      >
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line">
      <button
        data-preview-background="selection-background"
        class="native-inspect terminal-selection"
        style:color={view.cell('selection-foreground')}
        style:background={view.cell('selection-background')}
        data-preview-color="selection-foreground">Selected terminal text</button
      >
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line terminal-command">
      <span>{'$ '}</span><button
        data-preview-background="cursor-color"
        class="native-inspect terminal-cursor"
        aria-label="Inspect cursor text"
        style:color={view.cell('cursor-text')}
        style:background={view.cell('cursor-color')}
        data-preview-color="cursor-text">c</button
      ><span>olor</span>
    </div>
  </div>
</div>
