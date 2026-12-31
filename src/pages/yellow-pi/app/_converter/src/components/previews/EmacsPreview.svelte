<script lang="ts">
  import { toCss } from '../../core/color';
  import { derivedPalette } from '../../core/derived-palette';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(derivedPalette(result.fields, colors, original));
  const c = (key: string) => toCss(palette[key]);
  const style = (face: string) =>
    `color:${c(face + '.foreground')};background:${c(face + '.background')};font-weight:${result.emacsOptions?.styles[face]?.weight?.includes('bold') ? '700' : '400'};font-style:${result.emacsOptions?.styles[face]?.slant === 'italic' ? 'italic' : 'normal'}`;
  const lines = [
    [{ face: 'font-lock-comment-face', text: ';; A small color palette' }],
    [
      { face: 'default', text: '(' },
      { face: 'font-lock-keyword-face', text: 'defun ' },
      { face: 'font-lock-function-name-face', text: 'palette-preview ' },
      { face: 'default', text: '(' },
      { face: 'font-lock-variable-name-face', text: 'name' },
      { face: 'default', text: ')' },
    ],
    [{ face: 'font-lock-doc-face', text: '  "Display a named palette."' }],
    [
      { face: 'default', text: '  (' },
      { face: 'font-lock-keyword-face', text: 'let ' },
      { face: 'default', text: '((' },
      { face: 'font-lock-variable-name-face', text: 'colors ' },
      { face: 'font-lock-constant-face', text: ':warm' },
      { face: 'default', text: '))' },
    ],
    [
      { face: 'default', text: '    (' },
      { face: 'font-lock-builtin-face', text: 'message ' },
      { face: 'font-lock-string-face', text: '"Palette: %s" ' },
      { face: 'font-lock-variable-name-face', text: 'name' },
      { face: 'default', text: ')))' },
    ],
    [],
    [
      { face: 'default', text: '(' },
      { face: 'font-lock-function-name-face', text: 'palette-preview ' },
      { face: 'font-lock-string-face', text: '"Autumn"' },
      { face: 'default', text: ')' },
    ],
  ];
  const repairingFace = $derived(
    repairCheck?.foreground.slice(0, repairCheck.foreground.lastIndexOf('.')),
  );
</script>

<div
  data-preview-background="default.background"
  class="native emacs-preview"
  style:background={c('default.background')}
  style:color={c('default.foreground')}
>
  <button
    data-preview-background="header-line.background"
    class="native-inspect header-line"
    style={style('header-line')}
    data-preview-color="header-line.foreground">palette.el</button
  >
  <div class="buffer" style:border-color={c('fringe.background')}>
    {#each lines as line, i}<div class="code-line">
        <button
          data-preview-background={(i === 6 ? 'line-number-current-line' : 'line-number') +
            '.background'}
          class="native-inspect line-number"
          style={style(i === 6 ? 'line-number-current-line' : 'line-number')}
          data-preview-color={(i === 6 ? 'line-number-current-line' : 'line-number') +
            '.foreground'}>{i + 1}</button
        >
        <div class="code">
          {#each line as token}<button
              data-preview-background={token.face + '.background'}
              class="native-inspect token"
              style={style(token.face)}
              data-preview-color={token.face + '.foreground'}>{token.text}</button
            >{/each}{#if i === 6}<button
              data-preview-background="cursor.background"
              class="native-inspect cursor"
              aria-label="Inspect Emacs cursor"
              style:background={c('cursor.background')}
              style:color={c('cursor.foreground')}
              data-preview-color="cursor.background"
            >
            </button>{/if}
        </div>
      </div>{/each}
    <div class="editor-samples">
      <button
        data-preview-background="region.background"
        class="native-inspect"
        style={style('region')}
        data-preview-color="region.foreground">Selected region</button
      ><button
        data-preview-background="isearch.background"
        class="native-inspect"
        style={style('isearch')}
        data-preview-color="isearch.foreground">I-search match</button
      ><button
        data-preview-background="link.background"
        class="native-inspect"
        style={style('link')}
        data-preview-color="link.foreground">Documentation</button
      >
    </div>
    {#if repairingFace && palette[repairingFace + '.foreground'] && palette[repairingFace + '.background']}<button
        data-preview-background={repairingFace + '.background'}
        class="native-inspect repair-sample"
        style={style(repairingFace)}
        data-preview-color={repairingFace + '.foreground'}>{repairCheck?.label}</button
      >{/if}
  </div>
  <button
    data-preview-background="mode-line.background"
    class="native-inspect mode-line"
    style={style('mode-line')}
    data-preview-color="mode-line.foreground"
    >-UU-:**-F1 &nbsp; palette.el &nbsp; All L7 &nbsp; (Emacs-Lisp)</button
  >
  <button
    data-preview-background="mode-line-inactive.background"
    class="native-inspect mode-line inactive"
    style={style('mode-line-inactive')}
    data-preview-color="mode-line-inactive.foreground"
    >-UU-:---F1 &nbsp; *Messages* &nbsp; (Messages)</button
  >
  <div class="minibuffer">
    <button
      data-preview-background="minibuffer-prompt.background"
      class="native-inspect"
      style={style('minibuffer-prompt')}
      data-preview-color="minibuffer-prompt.foreground"
      >M-x
    </button><button
      data-preview-background="default.background"
      class="native-inspect"
      style={style('default')}
      data-preview-color="default.foreground">load-theme</button
    >
  </div>
</div>

<style>
  .emacs-preview {
    font:
      12px/1.8 ui-monospace,
      'DejaVu Sans Mono',
      monospace;
    border-radius: 5px;
    overflow: hidden;
    container-type: inline-size;
  }
  .emacs-preview button {
    font: inherit;
    min-height: 0;
    padding: 0;
    border-radius: 0;
  }
  .emacs-preview .header-line {
    display: block;
    width: 100%;
    text-align: left;
    padding: 4px 12px;
  }
  .buffer {
    padding: 20px 10px 24px;
    border-left: 8px solid;
    min-height: 280px;
    overflow-x: auto;
  }
  .code-line {
    display: flex;
    white-space: pre;
  }
  .line-number {
    width: 3ch;
    flex-shrink: 0;
    margin-right: 2ch;
    text-align: right;
  }
  .code {
    display: flex;
    align-items: stretch;
  }
  .emacs-preview .token {
    white-space: pre;
  }
  .cursor {
    width: 1ch;
  }
  .editor-samples {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    margin: 25px 0 0 5ch;
  }
  .emacs-preview .editor-samples button,
  .emacs-preview .repair-sample {
    padding: 0 4px;
  }
  .repair-sample {
    margin: 18px 0 0 5ch;
  }
  .emacs-preview .mode-line {
    display: block;
    width: 100%;
    text-align: left;
    padding: 3px 8px;
    white-space: nowrap;
    overflow: hidden;
  }
  .inactive {
    margin-top: 20px;
  }
  .minibuffer {
    padding: 8px 12px;
    display: flex;
    gap: 1ch;
  }
  @container (max-width:420px) {
    .buffer {
      font-size: 10px;
      padding-left: 4px;
    }
    .line-number {
      margin-right: 1ch;
    }
    .editor-samples {
      margin-left: 3ch;
      gap: 8px;
    }
    .mode-line {
      font-size: 10px !important;
    }
  }
</style>
