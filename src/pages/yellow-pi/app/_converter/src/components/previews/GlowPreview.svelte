<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
</script>

<article
  class="native app-surface glow"
  aria-label="Charm Glow preview"
  data-preview-background="document.background_color"
  style:background={c('document.background_color')}
  style:color={c('document.color')}
>
  <h1>{@render token('h1.color', ' Yellow Pi ', 'h1.background_color')}</h1>
  <p>
    {@render token('paragraph.color', 'A little color for your terminal. ')}<strong
      >{@render token('strong.color', 'Made to feel at home.')}</strong
    >
  </p>
  <h2>{@render token('h2.color', '## Getting started')}</h2>
  <p>
    {@render token('text.color', 'Pick a palette, open a theme, and ')}<em
      >{@render token('emph.color', 'make it yours.')}</em
    >
  </p>
  <div class="list">
    <div>
      {@render token('item.color', '• ')}{@render token(
        'list.color',
        'Bring your favorite colors along',
      )}
    </div>
    <div>
      {@render token('task.color', '✓ ')}{@render token(
        'list.color',
        'Preview light and dark surfaces',
      )}
    </div>
    <div>
      {@render token('enumeration.color', '1. ')}{@render token(
        'list.color',
        'Save a native theme',
      )}
    </div>
  </div>
  <blockquote style:border-color={c('block_quote.color')}>
    {@render token('block_quote.color', 'Good colors make the small details easier to see.')}
  </blockquote>
  <h3>{@render token('h3.color', '### Try it out')}</h3>
  <p>
    {@render token('text.color', 'Run ')}<code
      >{@render token('code.color', ' glow README.md ', 'code.background_color')}</code
    >{@render token('text.color', ' in your project.')}
  </p>
  <pre
    style:background={c('code_block.background_color')}
    data-preview-background="code_block.background_color">{@render token(
      'code_block.color',
      '$ glow -s yellow-pi.json README.md\n  A brighter view of your next idea.',
    )}</pre>
  <p class="link-line">
    <span class="link">{@render token('link_text.color', 'Glow documentation')}</span>
    {@render token('link.color', 'https://github.com/charmbracelet/glow')}
    <a
      href="https://github.com/charmbracelet/glow"
      target="_blank"
      rel="noreferrer"
      style:color={c('link.color')}
      aria-label="Open Glow documentation">↗</a
    >
  </p>
  <div class="app-rule" style:border-color={c('hr.color')}></div>
  <div class="table" style:color={c('table.color')}>
    <span
      >{@render token(
        'table.color',
        'Element     Purpose\n──────────  ─────────────────────\nHeadings    Find your place\nLinks       Explore a little more',
      )}</span
    >
  </div>
  <p class="last">
    <s>{@render token('strikethrough.color', 'One color for everything.')}</s>
    {@render token('image.color', '▧ ')}{@render token(
      'image_text.color',
      'A palette worth keeping',
    )}
  </p>
</article>

<style>
  .glow {
    padding: 22px 32px;
  }
  h1,
  h2,
  h3 {
    font: inherit;
    font-weight: 700;
    margin: 0 0 12px;
  }
  h1 {
    margin: 0 0 19px;
    font-size: 17px;
  }
  h2 {
    margin-top: 20px;
    font-size: 14px;
  }
  h3 {
    margin-top: 20px;
  }
  p {
    margin: 10px 0;
  }
  .list {
    margin: 12px 0;
  }
  blockquote {
    margin: 18px 0;
    padding: 2px 14px;
    border-left: 3px solid;
  }
  pre {
    background: transparent;
    border: 0;
    border-radius: 0;
    padding: 0;
    font: inherit;
    margin: 14px 0;
    white-space: pre-wrap;
  }
  .link {
    text-decoration: underline;
  }
  .link-line {
    overflow-wrap: anywhere;
  }
  .table {
    white-space: pre-wrap;
  }
  .last {
    margin-bottom: 0;
  }
  @container (max-width: 560px) {
    .glow {
      padding: 18px;
    }
  }
</style>
