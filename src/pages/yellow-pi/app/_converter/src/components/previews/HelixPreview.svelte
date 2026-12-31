<script lang="ts">
  import {
    HELIX_CHECK_SCOPES,
    helixCss,
    helixPalette,
    helixStyleKeys,
  } from '../../core/helix-profile';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(helixPalette(result.fields, colors, original));
  const style = (scope: string) => helixCss(result.helixOptions, palette, scope);
  const keys = (scope: string) => helixStyleKeys(result.helixOptions, scope);
  const repairScope = $derived(
    repairCheck ? HELIX_CHECK_SCOPES[Number(repairCheck.id.slice(6))]?.[1] : undefined,
  );
  const lines = [
    [{ scope: 'comment', text: '// Read a theme and display its colors' }],
    [
      { scope: 'keyword', text: 'use ' },
      { scope: 'namespace', text: 'std' },
      { scope: 'punctuation.delimiter', text: '::' },
      { scope: 'variable', text: 'fs' },
      { scope: 'punctuation.delimiter', text: ';' },
    ],
    [],
    [
      { scope: 'keyword.function', text: 'fn ' },
      { scope: 'function', text: 'main' },
      { scope: 'punctuation.bracket', text: '() {' },
    ],
    [
      { scope: 'ui.text', text: '    ' },
      { scope: 'keyword', text: 'let ' },
      { scope: 'variable', text: 'name ' },
      { scope: 'operator', text: '= ' },
      { scope: 'string', text: '"palette.toml"' },
      { scope: 'punctuation.delimiter', text: ';' },
    ],
    [
      { scope: 'ui.text', text: '    ' },
      { scope: 'keyword', text: 'let ' },
      { scope: 'variable', text: 'colors' },
      { scope: 'punctuation.delimiter', text: ': ' },
      { scope: 'type', text: 'Vec' },
      { scope: 'punctuation.bracket', text: '<' },
      { scope: 'type.builtin', text: 'u8' },
      { scope: 'punctuation.bracket', text: '> ' },
      { scope: 'operator', text: '= ' },
      { scope: 'namespace', text: 'fs' },
      { scope: 'punctuation.delimiter', text: '::' },
      { scope: 'function', text: 'read' },
      { scope: 'punctuation.bracket', text: '(' },
      { scope: 'ui.selection', text: 'name' },
      { scope: 'punctuation.bracket', text: ').unwrap()' },
      { scope: 'punctuation.delimiter', text: ';' },
    ],
    [
      { scope: 'ui.text', text: '    ' },
      { scope: 'keyword', text: 'let ' },
      { scope: 'variable', text: 'count ' },
      { scope: 'operator', text: '= ' },
      { scope: 'constant.numeric.integer', text: '16' },
      { scope: 'punctuation.delimiter', text: ';' },
    ],
    [
      { scope: 'ui.text', text: '    ' },
      { scope: 'function.macro', text: 'println!' },
      { scope: 'punctuation.bracket', text: '(' },
      { scope: 'string', text: '"{} colors", ' },
      { scope: 'variable', text: 'count' },
      { scope: 'punctuation.bracket', text: ');' },
    ],
    [{ scope: 'punctuation.bracket', text: '}' }],
  ];
</script>

<div
  data-preview-background={keys('ui.text').background}
  class="native helix-preview"
  style={style('ui.text')}
  aria-label="Helix editor preview"
>
  <div
    data-preview-background={keys('ui.bufferline').background}
    class="bufferline"
    style={style('ui.bufferline')}
  >
    <button
      data-preview-background={keys('ui.bufferline.active').background}
      class="native-inspect active-buffer"
      style={style('ui.bufferline.active')}
      data-preview-color={keys('ui.bufferline.active').foreground}>main.rs</button
    >
    <button
      data-preview-background={keys('ui.bufferline').background}
      class="native-inspect"
      style={style('ui.bufferline')}
      data-preview-color={keys('ui.bufferline').foreground}>palette.toml</button
    >
  </div>
  <div class="buffer">
    {#each lines as line, i}
      <div class="code-line">
        <button
          data-preview-background={keys(i === 5 ? 'ui.linenr.selected' : 'ui.linenr').background}
          class="native-inspect line-number"
          style={style(i === 5 ? 'ui.linenr.selected' : 'ui.linenr')}
          aria-label={`Inspect Helix ${i === 5 ? 'current line number' : 'line numbers'}`}
          data-preview-color={keys(i === 5 ? 'ui.linenr.selected' : 'ui.linenr').foreground}
          >{i + 1}</button
        >
        <div class="code">
          {#each line as token}<button
              data-preview-background={keys(token.scope).background}
              class="native-inspect token"
              style={style(token.scope)}
              data-preview-color={keys(token.scope).foreground}>{token.text}</button
            >{/each}
          {#if i === 5}<button
              data-preview-background={keys('ui.cursor').background}
              class="native-inspect cursor"
              style={style('ui.cursor')}
              aria-label="Inspect Helix cursor"
              data-preview-color={keys('ui.cursor').background}
            >
            </button>{/if}
        </div>
      </div>
    {/each}
    <div
      data-preview-background={keys('ui.menu').background}
      class="completion"
      style={style('ui.menu')}
    >
      <button
        data-preview-background={keys('ui.menu.selected').background}
        class="native-inspect"
        style={style('ui.menu.selected')}
        data-preview-color={keys('ui.menu.selected').foreground}>read <span>fn</span></button
      >
      <button
        data-preview-background={keys('ui.menu').background}
        class="native-inspect"
        style={style('ui.menu')}
        data-preview-color={keys('ui.menu').foreground}>read_to_string <span>fn</span></button
      >
      <button
        data-preview-background={keys('ui.menu').background}
        class="native-inspect"
        style={style('ui.menu')}
        data-preview-color={keys('ui.menu').foreground}>read_dir <span>fn</span></button
      >
    </div>
    {#if repairScope}<button
        data-preview-background={keys(repairScope).background}
        class="native-inspect repair-sample"
        style={style(repairScope)}
        data-preview-color={keys(repairScope).foreground}>{repairCheck?.label}</button
      >{/if}
  </div>
  <button
    data-preview-background={keys('ui.statusline').background}
    class="native-inspect statusline"
    style={style('ui.statusline')}
    data-preview-color={keys('ui.statusline').foreground}
    ><span>NOR&nbsp; main.rs</span><span>utf-8&nbsp; rust&nbsp; 6:32</span></button
  >
  <div class="commandline">
    <button
      data-preview-background={keys('ui.text').background}
      class="native-inspect"
      style={style('ui.text')}
      data-preview-color={keys('ui.text').foreground}>:theme {result.name}</button
    >
  </div>
</div>

<style>
  .helix-preview {
    font:
      12px/1.8 ui-monospace,
      'DejaVu Sans Mono',
      monospace;
    border-radius: 5px;
    overflow: hidden;
    container-type: inline-size;
  }
  .helix-preview button {
    font: inherit;
    min-height: 0;
    padding: 0;
    border-radius: 0;
    text-align: left;
  }
  .bufferline {
    display: flex;
  }
  .helix-preview .bufferline button {
    padding: 2px 14px;
  }
  .buffer {
    position: relative;
    padding: 20px 10px 120px;
    overflow-x: auto;
    min-height: 335px;
  }
  .code-line {
    display: flex;
    white-space: pre;
  }
  .helix-preview .line-number {
    width: 3ch;
    flex-shrink: 0;
    margin-right: 2ch;
    text-align: right;
  }
  .code {
    display: flex;
    align-items: stretch;
  }
  .token {
    white-space: pre;
  }
  .cursor {
    width: 1ch;
  }
  .completion {
    width: 30ch;
    margin: 12px 0 0 10ch;
  }
  .helix-preview .completion button {
    display: flex;
    justify-content: space-between;
    padding: 0 1ch;
    width: 100%;
  }
  .helix-preview .repair-sample {
    position: absolute;
    bottom: 30px;
    left: 5ch;
    padding: 2px 1ch;
  }
  .helix-preview .statusline {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 1px 8px;
    gap: 12px;
    white-space: nowrap;
  }
  .commandline {
    padding: 3px 8px;
    overflow: hidden;
    white-space: nowrap;
  }
  @container (max-width: 500px) {
    .buffer {
      padding-left: 2px;
    }
    .helix-preview .line-number {
      margin-right: 1ch;
    }
    .completion {
      margin-left: 5ch;
    }
    .statusline span:last-child {
      display: none;
    }
  }
</style>
