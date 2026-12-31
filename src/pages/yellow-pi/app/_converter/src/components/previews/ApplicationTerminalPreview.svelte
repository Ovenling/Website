<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token, format }: ApplicationSurfaceProps & { format: 'konsole' | 'rio' } = $props();
  const ansi = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const fg = $derived(format === 'konsole' ? 'Foreground' : 'foreground');
  const bg = $derived(format === 'konsole' ? 'Background' : 'background');
  const key = (index: number, row = 0) =>
    format === 'konsole'
      ? `Color${index}${['', 'Intense', 'Faint'][row]}`
      : `${['', 'light-', 'dim-'][row]}${ansi[index]}`;
</script>

<div
  class="native app-surface terminal"
  aria-label={format === 'konsole' ? 'Konsole preview' : 'Rio preview'}
  style:background={c(bg)}
  style:color={c(fg)}
  data-preview-background={bg}
>
  {#if format === 'rio'}
    <header
      style:background={c('bar')}
      style:border-color={c('tab-border')}
      data-preview-background="bar"
    >
      {@render token('tabs-active', '● yellow-pi — fish')}{@render token('tabs', '  ~/Projects  +')}
    </header>
  {:else}<header style:border-color={c('ForegroundFaint')}>
      {@render token('ForegroundIntense', '▣ yellow-pi : fish')}<span
        >{@render token('ForegroundFaint', 'New Tab   Split View')}</span
      >
    </header>{/if}
  <main>
    <div>
      {@render token(key(2), 'user@workstation ')}{@render token(
        key(4),
        '~/Projects/yellow-pi ',
      )}{@render token(key(5), 'main')}
    </div>
    <div>{@render token(fg, '❯ ')}{@render token(key(6), 'ls ')}{@render token(fg, '-la')}</div>
    <div class="listing">
      {@render token(key(4), 'drwxr-xr-x  src/          tests/        public/')}
      {@render token(fg, '-rw-r--r--  README.md     package.json  vite.config.ts')}
      {@render token(key(2), '-rwxr-xr-x  check.sh')}
    </div>
    <div>{@render token(fg, '❯ ')}{@render token(key(6), 'npm ')}{@render token(fg, 'test')}</div>
    <div>
      {@render token(key(2), '✓ ')}{@render token(fg, 'theme conversion')}{@render token(
        key(3),
        '  12 ms',
      )}
    </div>
    <div>
      {@render token(key(2), '✓ ')}{@render token(fg, 'native color round-trip')}{@render token(
        key(3),
        '  8 ms',
      )}
    </div>
    <div class="summary">
      {@render token(key(2, 1), 'PASS ')}{@render token(fg, 'All checks passed. ')}{@render token(
        key(1),
        'error ',
      )}{@render token(key(3), 'warning ')}{@render token(key(6), 'info')}
    </div>
    <div class="palette" aria-label="ANSI color palette">
      {#each ['Normal', 'Bright', 'Faint'] as label, row}
        <div class="palette-label">{@render token(fg, label)}</div>
        <div class="swatches">
          {#each ansi as name, i}<button
              class="native-inspect swatch"
              title={key(i, row)}
              aria-label={`${label} ${name}`}
              data-preview-color={key(i, row)}
              style:background={c(key(i, row))}
            ></button>{/each}
        </div>
      {/each}
    </div>
    {#if format === 'rio'}
      <div class="samples">
        {@render token(
          'selection-foreground',
          ' selected text ',
          'selection-background',
        )}{@render token(
          'search-match-foreground',
          ' search ',
          'search-match-background',
        )}{@render token(
          'search-focused-match-foreground',
          ' focused ',
          'search-focused-match-background',
        )}
      </div>
      <div>
        {@render token('dim-foreground', 'Faint text  ')}{@render token(
          'light-foreground',
          'Bright text  ',
        )}{@render token('hint-foreground', 'link hint', 'hint-background')}
      </div>
      <div>{@render token(fg, '❯ ')}{@render token('cursor', '█')}</div>
    {:else}
      <div class="samples">
        {@render token('ForegroundFaint', 'Faint text', 'BackgroundFaint')}{@render token(
          'ForegroundIntense',
          'Bright text',
          'BackgroundIntense',
        )}{@render token(bg, ' inverse video ', fg)}
      </div>
      <div>{@render token(fg, '❯ █')}</div>
    {/if}
  </main>
</div>

<style>
  .terminal {
    line-height: 1.7;
  }
  header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 16px;
    border-bottom: 1px solid;
  }
  header span {
    font-size: 10px;
  }
  main {
    padding: 18px 22px;
  }
  .listing {
    display: grid;
    margin: 6px 0 14px;
  }
  .summary {
    margin-block: 8px 15px;
  }
  .palette {
    display: grid;
    grid-template-columns: 45px minmax(0, 1fr);
    gap: 6px 9px;
    margin-block: 12px 18px;
  }
  .palette-label {
    font-size: 10px;
  }
  .swatches {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 4px;
  }
  .swatch {
    min-height: 19px;
    padding: 0;
    border: 0;
    border-radius: 2px;
  }
  .samples {
    display: flex;
    gap: 14px;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }
  @container (max-width: 520px) {
    main {
      padding: 12px;
    }
  }
</style>
