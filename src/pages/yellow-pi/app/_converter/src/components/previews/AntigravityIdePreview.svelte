<script lang="ts">
  import { editorKey, editorStyle } from '../../core/editor-profile';
  import { batPalette } from '../../core/bat-profile';
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(batPalette(result.fields, colors, original));
  const css = (key: string) => toCss(palette[editorKey(key)]);
  const token = (scope: string) => editorStyle(result.editorOptions, scope + '.rust');
  const tokenCss = (scope: string) => {
    const style = token(scope),
      flags = style.fontStyle?.split(/\s+/) ?? [];
    return `color:${toCss(palette[style.foreground])};font-style:${flags.includes('italic') ? 'italic' : 'normal'};font-weight:${flags.includes('bold') ? 'bold' : 'normal'};text-decoration:${[flags.includes('underline') ? 'underline' : '', flags.includes('strikethrough') ? 'line-through' : ''].filter(Boolean).join(' ') || 'none'}`;
  };
  const variables = $derived(
    Object.entries(palette)
      .filter(([key]) => key.startsWith('colors.'))
      .map(([key, value]) => `--${key.slice(7).replaceAll('.', '-')}:${toCss(value)}`)
      .join(';'),
  );
</script>

{#snippet text(label: string, key: string, background?: string)}
  <button
    class="native-inspect"
    data-preview-color={editorKey(key)}
    data-preview-background={background ? editorKey(background) : undefined}
    style:color={css(key)}>{label}</button
  >
{/snippet}
{#snippet syntax(label: string, scope: string)}
  <button
    class="native-inspect code-token"
    data-preview-color={token(scope).foreground}
    style={tokenCss(scope)}>{label}</button
  >
{/snippet}

<div
  class="native editor-preview"
  aria-label={result.target === 'vscode' ? 'VS Code preview' : 'Antigravity IDE preview'}
  style={variables}
>
  <div class="editor-title" data-preview-background={editorKey('titleBar.activeBackground')}>
    {@render text('◇', 'titleBar.activeForeground')}
    {@render text('palette.rs — color-collection', 'titleBar.activeForeground')}
    <span aria-hidden="true">− &nbsp; □ &nbsp; ×</span>
  </div>
  <div class="editor-body">
    <div class="activity-rail" data-preview-background={editorKey('activityBar.background')}>
      {#each ['▱', '⌕', '⑂', '▷', '⊞'] as symbol, i}<button
          class="native-inspect"
          aria-label={`Inspect ${['files', 'search', 'source control', 'run', 'extensions'][i]} icon`}
          data-preview-color={editorKey(
            i === 0 ? 'activityBar.foreground' : 'activityBar.inactiveForeground',
          )}
          style:color={css(i === 0 ? 'activityBar.foreground' : 'activityBar.inactiveForeground')}
          >{symbol}</button
        >{/each}
      <span class="rail-space"></span>
      {@render text('⚙', 'activityBar.inactiveForeground')}
    </div>
    <div class="editor-sidebar" data-preview-background={editorKey('sideBar.background')}>
      <div class="explorer-heading">
        {@render text('EXPLORER', 'sideBar.foreground')} <span>···</span>
      </div>
      <div
        class="folder-heading"
        data-preview-background={editorKey('sideBarSectionHeader.background')}
      >
        {@render text('⌄ COLOR COLLECTION', 'sideBarSectionHeader.foreground')}
      </div>
      <div class="file-row">{@render text('⌄ src', 'sideBar.foreground')}</div>
      <div
        class="file-row selected-file"
        data-preview-background={editorKey('list.activeSelectionBackground')}
      >
        {@render text('  ◇ palette.rs', 'list.activeSelectionForeground')}
      </div>
      <div class="file-row">{@render text('  ◇ Cargo.toml', 'sideBar.foreground')}</div>
      <div class="file-row">{@render text('  ◇ README.md', 'sideBar.foreground')}</div>
    </div>
    <div class="editor-main">
      <div
        class="editor-tabs"
        data-preview-background={editorKey('editorGroupHeader.tabsBackground')}
      >
        <div class="editor-tab active" data-preview-background={editorKey('tab.activeBackground')}>
          {@render text('◇ palette.rs  ×', 'tab.activeForeground')}
        </div>
        <div class="editor-tab" data-preview-background={editorKey('tab.inactiveBackground')}>
          {@render text('README.md', 'tab.inactiveForeground')}
        </div>
      </div>
      <div class="code-editor" data-preview-background={editorKey('editor.background')}>
        <div class="line-numbers" data-preview-background={editorKey('editorGutter.background')}>
          {#each [1, 2, 3, 4, 5, 6, 7] as number}<div>
              {@render text(
                String(number),
                number === 3 ? 'editorLineNumber.activeForeground' : 'editorLineNumber.foreground',
              )}
            </div>{/each}
        </div>
        <div class="code-lines">
          <div>{@render syntax('// A familiar palette.', 'comment.line')}</div>
          <div>
            {@render syntax('fn', 'keyword')}
            {@render syntax('main', 'entity.name.function')}{@render text(
              '() {',
              'editor.foreground',
            )}
          </div>
          <div
            class="current-line"
            data-preview-background={editorKey('editor.lineHighlightBackground')}
          >
            <span> </span>{@render syntax('let', 'keyword')}
            {@render syntax('colors', 'variable')}
            {@render text('= ', 'editor.foreground')}{@render syntax(
              '42',
              'constant.numeric',
            )}{@render text(';', 'editor.foreground')}
          </div>
          <div>
            <span> </span>{@render syntax('println!', 'entity.name.function')}{@render text(
              '(',
              'editor.foreground',
            )}{@render syntax('"Hello, colors!"', 'string')}{@render text(
              ');',
              'editor.foreground',
            )}
          </div>
          <div>{@render text('}', 'editor.foreground')}</div>
          <div>
            <span class="editor-cursor" data-preview-color={editorKey('editorCursor.foreground')}
            ></span>
          </div>
          <div></div>
        </div>
      </div>
      <div class="terminal-panel" data-preview-background={editorKey('panel.background')}>
        <div class="panel-tabs">
          {@render text('PROBLEMS', 'panelTitle.inactiveForeground')}{@render text(
            'OUTPUT',
            'panelTitle.inactiveForeground',
          )}{@render text('TERMINAL', 'panelTitle.activeForeground')}
        </div>
        <div class="editor-terminal" data-preview-background={editorKey('terminal.background')}>
          <div>{@render text('~/projects/color-collection', 'terminal.ansiBlue')}</div>
          <div>
            {@render text('$ ', 'terminal.ansiGreen')}{@render text(
              'cargo run',
              'terminal.foreground',
            )}
          </div>
          <div>{@render text('Hello, colors!', 'terminal.foreground')}</div>
        </div>
      </div>
    </div>
  </div>
  <div class="editor-status" data-preview-background={editorKey('statusBar.background')}>
    {@render text('⑂ main', 'statusBar.foreground')}<span class="status-space"></span>{@render text(
      'Ln 3, Col 18   UTF-8   Rust',
      'statusBar.foreground',
    )}
  </div>
  <div
    class="editor-repair"
    class:visible={!!repairCheck}
    style:background={repairCheck
      ? toCss(palette[repairCheck.background])
      : css('editor.background')}
    data-preview-background={repairCheck?.background}
  >
    {#if repairCheck}<button
        class="native-inspect"
        data-preview-color={repairCheck.foreground}
        style:color={toCss(palette[repairCheck.foreground])}>{repairCheck.label}</button
      >{/if}
  </div>
</div>

<style>
  .editor-preview :global(.native-inspect) {
    min-height: 0;
    padding: 0;
    border-radius: 0;
  }
  .editor-preview {
    overflow: hidden;
    border-radius: 7px;
    background: var(--editor-background);
    color: var(--editor-foreground);
    font: 11px/1.6 var(--font-sans, sans-serif);
  }
  .editor-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    height: 32px;
    padding: 0 12px;
    background: var(--titleBar-activeBackground);
    color: var(--titleBar-activeForeground);
  }
  .editor-body {
    display: flex;
    min-height: 350px;
  }
  .activity-rail {
    width: 40px;
    flex: 0 0 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    padding: 12px 0;
    background: var(--activityBar-background);
  }
  .activity-rail :global(button) {
    font-size: 20px;
  }
  .rail-space,
  .status-space {
    flex: 1;
  }
  .editor-sidebar {
    width: 147px;
    flex: 0 0 147px;
    background: var(--sideBar-background);
    color: var(--sideBar-foreground);
  }
  .explorer-heading {
    display: flex;
    justify-content: space-between;
    padding: 11px 12px;
    font-size: 9px;
  }
  .folder-heading {
    padding: 3px 6px;
    background: var(--sideBarSectionHeader-background);
    font-size: 9px;
  }
  .file-row {
    padding: 3px 12px;
    white-space: pre;
  }
  .selected-file {
    background: var(--list-activeSelectionBackground);
  }
  .editor-main {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .editor-tabs {
    display: flex;
    background: var(--editorGroupHeader-tabsBackground);
  }
  .editor-tab {
    padding: 8px 12px;
    background: var(--tab-inactiveBackground);
  }
  .editor-tab.active {
    background: var(--tab-activeBackground);
  }
  .code-editor {
    display: flex;
    flex: 1;
    min-height: 225px;
    padding-top: 12px;
    background: var(--editor-background);
    overflow: hidden;
    font: 11px/24px var(--font-mono, monospace);
  }
  .line-numbers {
    padding: 0 12px;
    text-align: right;
    background: var(--editorGutter-background);
  }
  .code-lines {
    min-width: 0;
    flex: 1;
  }
  .code-lines > div {
    height: 24px;
    white-space: pre;
  }
  .code-lines :global(button) {
    display: inline !important;
    font-family: inherit !important;
    font-size: inherit !important;
    line-height: inherit !important;
    vertical-align: baseline;
    white-space: inherit !important;
  }
  .code-lines :global(.code-token) {
    font-family: inherit !important;
  }
  .current-line {
    background: var(--editor-lineHighlightBackground);
  }
  .editor-cursor {
    display: inline-block;
    height: 15px;
    border-left: 2px solid var(--editorCursor-foreground);
  }
  .terminal-panel {
    border-top: 1px solid var(--panel-border);
    background: var(--panel-background);
  }
  .panel-tabs {
    display: flex;
    gap: 18px;
    padding: 8px 13px;
    font-size: 9px;
  }
  .editor-terminal {
    padding: 0 13px 13px;
    font: 11px/1.9 var(--font-mono, monospace);
    background: var(--terminal-background);
  }
  .editor-terminal :global(button) {
    font: inherit !important;
    white-space: pre;
  }
  .editor-status {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 25px;
    padding: 0 10px;
    background: var(--statusBar-background);
  }
  .editor-repair {
    height: 30px;
    padding: 4px 12px;
    opacity: 0;
  }
  .editor-repair.visible {
    opacity: 1;
  }
  @container (max-width:650px) {
    .editor-sidebar {
      width: 114px;
      flex-basis: 114px;
    }
    .folder-heading {
      font-size: 8px;
    }
  }
  @container (max-width:430px) {
    .editor-sidebar {
      display: none;
    }
    .activity-rail {
      width: 30px;
      flex-basis: 30px;
    }
    .panel-tabs {
      gap: 10px;
    }
    .editor-tab {
      padding: 8px;
    }
    .code-editor,
    .editor-terminal {
      font-size: 10px;
    }
  }
</style>
