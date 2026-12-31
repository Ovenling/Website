<script lang="ts">
  import type { NativePreviewProps } from './types';
  import { toCss } from '../../core/color';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const fields = $derived(Object.fromEntries(result.fields.map((f) => [f.key, f])));
  const c = (key: string): string => {
    const color = original ? fields[key].original : (colors?.[key] ?? fields[key].color);
    return color.a === 0 && key !== 'Normal.fg' && /\.(fg|sp)$/.test(key)
      ? c('Normal.fg')
      : toCss(color);
  };
  const attrs = (group: string) => result.neovimOptions?.groups[group] ?? {};
  const fg = (group: string) =>
    group + (attrs(group).reverse || attrs(group).standout ? '.bg' : '.fg');
  const bg = (group: string) =>
    group + (attrs(group).reverse || attrs(group).standout ? '.fg' : '.bg');
  const lines = [
    [['Comment', '// Colors for a quieter workspace']],
    [
      ['Keyword', 'pub struct '],
      ['Type', 'Palette'],
      ['Delimiter', ' {'],
    ],
    [
      ['Identifier', '    name'],
      ['Delimiter', ': '],
      ['Type', 'String'],
      ['Delimiter', ','],
    ],
    [
      ['Identifier', '    accent'],
      ['Delimiter', ': '],
      ['Type', 'Color'],
      ['Delimiter', ','],
    ],
    [['Delimiter', '}']],
    [],
    [
      ['Keyword', 'fn '],
      ['Function', 'main'],
      ['Delimiter', '() {'],
    ],
    [
      ['Keyword', '    let '],
      ['Identifier', 'name '],
      ['Operator', '= '],
      ['String', '"Yellow Pi"'],
      ['Delimiter', ';'],
    ],
    [
      ['Function', '    println!'],
      ['Delimiter', '('],
      ['String', '"Hello, {name}!"'],
      ['Delimiter', ');'],
    ],
    [['Delimiter', '}']],
    [],
  ];
</script>

{#snippet token(group: string, text: string)}
  <button
    class="native-inspect nvim-token"
    data-preview-color={fg(group)}
    data-preview-background={bg(group)}
    style:color={c(fg(group))}
    style:background={c(bg(group))}
    style:font-weight={attrs(group).bold ? 'bold' : 'normal'}
    style:font-style={attrs(group).italic ? 'italic' : 'normal'}
    style:text-decoration={[
      attrs(group).underline || attrs(group).undercurl ? 'underline' : '',
      attrs(group).strikethrough ? 'line-through' : '',
    ].join(' ')}
    style:text-decoration-style={attrs(group).undercurl ? 'wavy' : 'solid'}
    style:text-decoration-color={fields[group + '.sp'] ? c(group + '.sp') : undefined}
    >{text}</button
  >
{/snippet}
<section
  class="native neovim"
  aria-label="Neovim preview"
  style:background={c('Normal.bg')}
  style:color={c('Normal.fg')}
>
  <header style:background={c('TabLineFill.bg')}>
    {@render token('TabLineSel', '  palette.rs  ')}{@render token('TabLine', '  README.md  ')}<span
      >{@render token('TabLine', '× ')}</span
    >
  </header>
  <div class="buffer">
    {#each lines as line, i}<div
        class="line"
        style:background={i === 7 ? c('CursorLine.bg') : undefined}
      >
        <span class="sign"
          >{#if i === 7}{@render token('DiagnosticHint', '●')}{/if}</span
        >
        <span class="number"
          >{@render token(
            i === 7 ? 'CursorLineNr' : 'LineNr',
            String(i + 1).padStart(2, ' '),
          )}</span
        >
        <code
          >{#each line as [group, text]}{@render token(
              group,
              text,
            )}{/each}{#if i === 7}{@render token('Cursor', ' ')}{/if}</code
        >
      </div>{/each}
    <div class="examples">
      <div class="completion" style:background={c('Pmenu.bg')}>
        {@render token('Pmenu', '  Palette       Struct ')}<br />{@render token(
          'PmenuSel',
          '  Palette::new  Function ',
        )}<br />{@render token('Pmenu', '  parse         Function ')}
      </div>
      <div
        class="float"
        style:background={c('NormalFloat.bg')}
        style:border-color={c('FloatBorder.fg')}
      >
        {@render token('FloatTitle', ' Palette::new ')}<br />{@render token(
          'NormalFloat',
          'Create a palette from colors.',
        )}<br />{@render token('Underlined', ':help nvim_set_hl()')}
      </div>
    </div>
    <div class="search-example">
      {@render token('Visual', 'selected text')}
      {@render token('Search', 'search match')}
      {@render token('DiagnosticWarn', 'unused variable')}
    </div>
    {#each [0, 1, 2] as _}<div class="filler">{@render token('EndOfBuffer', '~')}</div>{/each}
  </div>
  <footer style:background={c('StatusLine.bg')}>
    {@render token('StatusLine', ' NORMAL  palette.rs [+]')}<span
      >{@render token('StatusLine', 'utf-8  rust  8:27  All ')}</span
    >
  </footer>
  <div class="command">{@render token('Normal', ':colorscheme ' + result.name)}</div>
</section>
{#if repairCheck}<div style:background={c(repairCheck.background)}>
    <button
      class="native-inspect"
      data-preview-color={repairCheck.foreground}
      data-preview-background={repairCheck.background}
      style:color={c(repairCheck.foreground)}>{repairCheck.label}</button
    >
  </div>{/if}

<style>
  .neovim {
    border: 1px solid #80808066;
    border-radius: 5px;
    overflow: hidden;
    font: 12px/1.65 var(--mono, monospace);
  }
  header,
  footer {
    display: flex;
    white-space: pre;
    min-height: 25px;
  }
  header > span,
  footer > span {
    margin-left: auto;
  }
  .buffer {
    min-height: 375px;
    overflow-x: auto;
  }
  .line {
    display: flex;
    min-width: max-content;
    min-height: 21px;
  }
  .sign {
    width: 18px;
    flex-shrink: 0;
    padding-left: 5px;
  }
  .number {
    width: 32px;
    flex-shrink: 0;
  }
  code {
    background: transparent;
    padding: 0;
    border-radius: 0;
    font: inherit;
    white-space: pre;
  }
  .nvim-token {
    min-height: 0;
    min-width: 0;
    display: inline;
    padding: 0;
    border: 0;
    border-radius: 0;
    font: inherit;
    line-height: inherit;
    white-space: pre;
    cursor: pointer;
  }
  .nvim-token:hover {
    outline: 1px dotted currentColor;
  }
  .examples {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin: 4px 15px 12px 50px;
  }
  .completion {
    padding: 4px 0;
  }
  .float {
    padding: 5px 12px;
    border: 1px solid;
  }
  .search-example {
    margin: 0 15px 10px 50px;
    white-space: nowrap;
  }
  .filler {
    padding-left: 6px;
  }
  .command {
    padding: 2px 7px;
    overflow-x: auto;
  }
</style>
