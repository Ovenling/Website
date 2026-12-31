<script lang="ts">
  import TerminalPalette from './TerminalPalette.svelte';
  import { terminalView } from './terminal-preview';
  import type { NativePreviewProps } from './types';
  let { result, inspect, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const view = $derived(terminalView({ result, inspect, original, colors }));
  const tabKey = (tab: string) =>
    !original && repairCheck?.foreground.startsWith(`tab_bar.${tab}_hover.`) ? tab + '_hover' : tab;
  const setting = (tab: string, property: string) =>
    result.terminalOptions?.settings[`tab_bar.${tabKey(tab)}.${property}`];
</script>

<div
  data-preview-background="background"
  class="native terminal-sample wezterm-preview"
  style:background={view.c('background')}
  style:color={view.c('foreground')}
>
  <div
    data-preview-background="tab_bar.background"
    class="terminal-tabs"
    style:background={view.c('tab_bar.background')}
  >
    {#each [['active_tab', '1: shell'], ['inactive_tab', '2: editor'], ['new_tab', '+']] as [tab, label]}<button
        data-preview-background={`tab_bar.${tabKey(tab)}.bg_color`}
        class="native-inspect"
        style:background={view.c(`tab_bar.${tabKey(tab)}.bg_color`)}
        style:color={view.c(`tab_bar.${tabKey(tab)}.fg_color`)}
        style:font-weight={setting(tab, 'intensity') === 'Bold' ? 'bold' : 'normal'}
        style:font-style={setting(tab, 'italic') ? 'italic' : 'normal'}
        data-preview-color={`tab_bar.${tabKey(tab)}.fg_color`}>{label}</button
      >{/each}
  </div>
  <div class="terminal-page">
    <div class="terminal-line">
      <button class="native-inspect" style:color={view.c('ansi.2')} data-preview-color="ansi.2"
        >user@desktop</button
      ><button class="native-inspect" style:color={view.c('ansi.4')} data-preview-color="ansi.4"
        >~/colors</button
      ><span>$</span><button class="native-inspect" data-preview-color="foreground"
        >show-palette</button
      >
    </div>
    <TerminalPalette format="wezterm" c={view.c} {inspect} />
    <div class="terminal-line">
      <button class="native-inspect" style:color={view.c('ansi.2')} data-preview-color="ansi.2"
        >✓ Ready</button
      ><button class="native-inspect" style:color={view.c('ansi.3')} data-preview-color="ansi.3"
        >! Warning</button
      ><button class="native-inspect" style:color={view.c('ansi.1')} data-preview-color="ansi.1"
        >× Error</button
      >
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line">
      <button
        data-preview-background="selection_bg"
        class="native-inspect terminal-selection"
        style:color={view.cell('selection_fg')}
        style:background={view.c('selection_bg')}
        data-preview-color="selection_fg">Selected terminal text</button
      >
    </div>
    <div class="terminal-spacer"></div>
    <div class="terminal-line terminal-command">
      <span>{'$ '}</span><button
        data-preview-background="cursor_bg"
        class="native-inspect terminal-cursor"
        aria-label="Inspect cursor text"
        style:color={view.c('cursor_fg')}
        style:background={view.c('cursor_bg')}
        data-preview-color="cursor_fg">c</button
      ><span>olor</span>
    </div>
  </div>
</div>
