<script lang="ts">
  import type { NativePreviewProps } from './types';
  import { toCss } from '../../core/color';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const fields = $derived(Object.fromEntries(result.fields.map((f) => [f.key, f])));
  const c = (key: string) =>
    toCss(original ? fields[key].original : (colors?.[key] ?? fields[key].color));
  const styles = $derived(
    result.zedOptions?.themes[result.zedOptions.selected].style.syntax as
      | Record<string, { font_style?: string; font_weight?: number }>
      | undefined,
  );
  const lines = [
    [['comment', '// A palette for every workspace']],
    [
      ['keyword', 'pub '],
      ['keyword', 'struct '],
      ['type', 'Palette'],
      ['punctuation.bracket', ' {'],
    ],
    [
      ['property', '    name'],
      ['punctuation.delimiter', ': '],
      ['type', 'String'],
      ['punctuation.delimiter', ','],
    ],
    [
      ['property', '    accent'],
      ['punctuation.delimiter', ': '],
      ['type', 'Color'],
      ['punctuation.delimiter', ','],
    ],
    [['punctuation.bracket', '}']],
    [],
    [
      ['keyword', 'fn '],
      ['function', 'main'],
      ['punctuation.bracket', '() {'],
    ],
    [
      ['keyword', '    let '],
      ['variable', 'name '],
      ['operator', '= '],
      ['string', '"Yellow Pi"'],
      ['punctuation.delimiter', ';'],
    ],
    [
      ['function', '    println!'],
      ['punctuation.bracket', '('],
      ['string', '"Hello, {name}!"'],
      ['punctuation.bracket', ')'],
      ['punctuation.delimiter', ';'],
    ],
    [['punctuation.bracket', '}']],
  ];
</script>

{#snippet token(key: string, text: string, bg?: string)}
  <button
    class="native-inspect zed-token"
    data-preview-color={key}
    data-preview-background={bg}
    style:color={c(key)}>{text}</button
  >
{/snippet}
<section
  class="native zed"
  aria-label="Zed preview"
  style:background={c('background')}
  style:color={c('text')}
>
  <header style:background={c('title_bar.background')}>
    {@render token('text', 'color-collection — Zed', 'title_bar.background')}<span
      >{@render token('icon.muted', '−  □  ×', 'title_bar.background')}</span
    >
  </header>
  <div class="workspace">
    <aside style:background={c('panel.background')} style:border-color={c('border.variant')}>
      <div class="project-heading">
        {@render token('text', 'PROJECT', 'panel.background')}{@render token(
          'icon.muted',
          '···',
          'panel.background',
        )}
      </div>
      <div class="file">{@render token('text', '⌄ color-collection', 'panel.background')}</div>
      <div class="file">{@render token('text', '  ⌄ src', 'panel.background')}</div>
      <div class="file active" style:background={c('element.selected')}>
        {@render token('text', '    palette.rs', 'element.selected')}
      </div>
      <div class="file">{@render token('text.muted', '  Cargo.toml', 'panel.background')}</div>
      <div class="file">{@render token('text.muted', '  README.md', 'panel.background')}</div>
      <div class="project-bottom">
        {@render token('text.muted', '3 files · main', 'panel.background')}
      </div>
    </aside>
    <div class="editor-pane">
      <nav style:background={c('tab_bar.background')} style:border-color={c('border.variant')}>
        <div class="tab" style:background={c('tab.active_background')}>
          {@render token('text', 'palette.rs  ×', 'tab.active_background')}
        </div>
        <div class="tab" style:background={c('tab.inactive_background')}>
          {@render token('text.muted', 'README.md', 'tab.inactive_background')}
        </div>
      </nav>
      <div class="breadcrumb" style:background={c('toolbar.background')}>
        {@render token('text.muted', 'src › palette.rs › main', 'toolbar.background')}
      </div>
      <div class="editor" style:background={c('editor.background')}>
        {#each lines as line, i}<div
            class="code-line"
            style:background={i === 7 ? c('editor.active_line.background') : undefined}
          >
            <span class="line-number" style:background={c('editor.gutter.background')}
              >{@render token(
                i === 7 ? 'editor.active_line_number' : 'editor.line_number',
                String(i + 1),
                'editor.gutter.background',
              )}</span
            >
            <code
              >{#each line as [scope, text]}<button
                  class="native-inspect syntax"
                  data-preview-color={'syntax.' + scope + '.color'}
                  data-preview-background={fields['syntax.' + scope + '.background_color']
                    ? 'syntax.' + scope + '.background_color'
                    : 'editor.background'}
                  style:color={c('syntax.' + scope + '.color')}
                  style:background={fields['syntax.' + scope + '.background_color']
                    ? c('syntax.' + scope + '.background_color')
                    : undefined}
                  style:font-style={styles?.[scope]?.font_style ?? 'normal'}
                  style:font-weight={styles?.[scope]?.font_weight ?? 400}>{text}</button
                >{/each}{#if i === 7}<span class="cursor" style:background={c('players.0.cursor')}
                ></span>{/if}</code
            >
          </div>{/each}
        <div class="editor-space"></div>
      </div>
      <div
        class="terminal-tabs"
        style:background={c('panel.background')}
        style:border-color={c('border.variant')}
      >
        {@render token('text', 'Terminal', 'panel.background')}{@render token(
          'text.muted',
          'Problems   Output',
          'panel.background',
        )}
      </div>
      <div class="terminal" style:background={c('terminal.background')}>
        {@render token('terminal.ansi.green', 'developer@workstation', 'terminal.background')}
        {@render token(
          'terminal.foreground',
          '~/color-collection $ cargo run',
          'terminal.background',
        )}<br />{@render token('terminal.ansi.green', '    Finished', 'terminal.background')}
        {@render token('terminal.foreground', 'dev profile in 0.42s', 'terminal.background')}<br
        />{@render token('terminal.foreground', 'Hello, Yellow Pi!', 'terminal.background')}
      </div>
    </div>
  </div>
  <footer style:background={c('status_bar.background')}>
    {@render token('text', 'main   0 errors   0 warnings', 'status_bar.background')}{@render token(
      'text.muted',
      '8:34   Rust   UTF-8',
      'status_bar.background',
    )}
  </footer>
</section>
{#if repairCheck}<div style:background={c(repairCheck.background)}>
    {@render token(repairCheck.foreground, repairCheck.label, repairCheck.background)}
  </div>{/if}

<style>
  .zed {
    container-type: inline-size;
    border: 1px solid #80808066;
    border-radius: 7px;
    overflow: hidden;
    font:
      12px/1.5 system-ui,
      sans-serif;
  }
  header {
    display: flex;
    justify-content: space-between;
    padding: 9px 12px;
  }
  .workspace {
    display: grid;
    grid-template-columns: 185px minmax(0, 1fr);
    min-height: 480px;
  }
  aside {
    border-right: 1px solid;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .project-heading {
    display: flex;
    justify-content: space-between;
    padding: 12px;
    font-size: 10px;
    font-weight: 600;
  }
  .file {
    padding: 5px 12px;
    white-space: pre;
  }
  .project-bottom {
    margin-top: auto;
    padding: 12px;
    font-size: 10px;
  }
  .editor-pane {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  nav {
    display: flex;
    border-bottom: 1px solid;
  }
  .tab {
    padding: 9px 16px;
    white-space: nowrap;
  }
  .breadcrumb {
    padding: 5px 16px;
    font-size: 11px;
  }
  .editor {
    flex: 1;
    padding-top: 15px;
    font:
      12px/1.75 ui-monospace,
      monospace;
    overflow-x: auto;
  }
  .code-line {
    display: flex;
    white-space: pre;
    min-height: 21px;
  }
  .line-number {
    width: 48px;
    text-align: right;
    flex: none;
    padding-right: 14px;
  }
  code {
    font: inherit;
  }
  .cursor {
    display: inline-block;
    width: 2px;
    height: 15px;
    vertical-align: middle;
  }
  .editor-space {
    min-height: 45px;
  }
  .terminal-tabs {
    display: flex;
    gap: 20px;
    border-top: 1px solid;
    padding: 8px 14px;
    font-size: 11px;
  }
  .terminal {
    padding: 12px 14px;
    min-height: 100px;
    font:
      11px/1.7 ui-monospace,
      monospace;
    overflow-x: auto;
    white-space: nowrap;
  }
  footer {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 6px 12px;
    font-size: 10px;
  }
  .zed :global(.native-inspect) {
    font: inherit;
    line-height: inherit;
    padding: 0;
    min-width: 0;
    min-height: 0;
    border: 0;
    border-radius: 0;
    background: none;
    display: inline;
    white-space: inherit;
  }
  code {
    background: transparent;
    padding: 0;
    border-radius: 0;
  }
  @container (max-width:600px) {
    .workspace {
      grid-template-columns: 115px minmax(0, 1fr);
    }
    .file {
      padding: 5px;
      font-size: 10px;
    }
    .tab {
      padding: 8px;
      font-size: 10px;
    }
    .editor {
      font-size: 10px;
    }
    .line-number {
      width: 28px;
      padding-right: 8px;
    }
  }
  @container (max-width:420px) {
    .workspace {
      grid-template-columns: minmax(0, 1fr);
    }
    aside {
      display: none;
    }
    footer {
      flex-wrap: wrap;
    }
    .editor {
      font-size: 11px;
    }
  }
</style>
