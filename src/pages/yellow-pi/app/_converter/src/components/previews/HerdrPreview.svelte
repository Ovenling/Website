<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
  const spaces = [
    ['yellow-pi', 'main', 'yellow'],
    ['web-dashboard', 'feat/usage-charts', 'red'],
    ['data-pipeline', 'backfill/events-v2', 'green'],
  ];
  const agents = [
    ['yellow-pi', 'working · claude', 'yellow'],
    ['explore', 'idle · opencode', 'green'],
    ['web-dashboard', 'blocked · claude', 'red'],
    ['data-pipeline', 'done · codex', 'teal'],
  ];
</script>

<div
  class="native app-surface herdr"
  aria-label="Herdr preview"
  data-preview-background="panel_bg"
  style:background={c('panel_bg')}
  style:color={c('text')}
  style:border-color={c('overlay0')}
>
  <aside
    data-preview-background="sidebar_bg"
    style:background={c('sidebar_bg')}
    style:border-color={c('overlay0')}
  >
    <div class="sidebar-label">{@render token('overlay1', 'spaces')}</div>
    {#each spaces as [name, branch, color], i}
      <div
        class="workspace"
        data-preview-background={i === 0 ? 'active_row_bg' : 'sidebar_bg'}
        style:background={i === 0 ? c('active_row_bg') : undefined}
      >
        <b>{@render token(color, '● ')}{@render token('text', name)}</b><small
          >{@render token('subtext0', branch)}</small
        >
      </div>
    {/each}
    <div class="agents-label" style:border-color={c('overlay0')}>
      {@render token('overlay1', 'agents')} <span>{@render token('overlay1', 'grouped')}</span>
    </div>
    {#each agents as [name, status, color]}
      <div class="workspace">
        <b>{@render token(color, '● ')}{@render token('text', name)}</b><small
          >{@render token(color, status)}</small
        >
      </div>
    {/each}
  </aside>
  <div class="workspace-main">
    <nav data-preview-background="surface0" style:background={c('surface0')}>
      <span>{@render token('subtext0', ' opencode ')}</span><span
        class="active"
        data-preview-background="accent"
        style:background={c('accent')}>{@render token('panel_bg', ' herdr ', 'accent')}</span
      ><span>{@render token('overlay1', ' + ')}</span>
    </nav>
    <div class="panes">
      <section class="pane" style:border-color={c('accent')}>
        <div class="pane-label" style:background={c('panel_bg')}>
          {@render token('mauve', 'claude')}
        </div>
        <header>
          {@render token('peach', '▟▙ ▟▙')} <b>{@render token('mauve', 'Claude Code')}</b>
        </header>
        <div>{@render token('subtext0', '~/Projects/yellow-pi')}</div>
        <p class="transcript-line">
          {@render token('accent', '❯ ')}{@render token(
            'text',
            'Give every application its own preview.',
          )}
        </p>
        <p class="transcript-line">
          {@render token('peach', '● ')}{@render token(
            'text',
            'I’ll start with the workspace layout.',
          )}
        </p>
        <p>
          {@render token(
            'subtext0',
            '  • Spaces and agents in the sidebar\n  • Two live terminal panes\n  • Tabs, borders and status colors',
          )}
        </p>
        <div>
          {@render token('yellow', '✳ Working… ')}{@render token('subtext0', '(esc to interrupt)')}
        </div>
        <div class="prompt" style:border-color={c('surface_dim')}>
          {@render token('accent', '❯ ')}{@render token('text', '▉')}
        </div>
        <footer style:border-color={c('surface_dim')}>
          {@render token('teal', '~/Projects/yellow-pi')}<br />{@render token(
            'yellow',
            'main * ↑1 ',
          )}{@render token('subtext0', '· 31k/128k')}
        </footer>
      </section>
      <section class="pane server" style:border-color={c('overlay0')}>
        <div class="pane-label" style:background={c('panel_bg')}>
          {@render token('subtext0', 'bun')}
        </div>
        <b>{@render token('blue', '~/Projects/yellow-pi')}</b>
        <div>{@render token('mauve', '❯ ')}{@render token('text', 'bun run dev')}</div>
        <div>{@render token('subtext0', '$ vite --host')}</div>
        <p>
          {@render token('panel_bg', ' VITE ', 'green')}
          {@render token('green', 'ready in 668 ms')}
        </p>
        <p>
          {@render token('text', '  Local  ')}{@render token('blue', 'http://localhost:5173/')}<br
          />{@render token('subtext0', '  Network  use --host to expose')}
        </p>
        <p>
          {@render token('teal', '02:10:44 ')}{@render token('green', 'watching for file changes…')}
        </p>
      </section>
    </div>
  </div>
</div>

<style>
  .herdr {
    display: grid;
    grid-template-columns: 23% minmax(0, 1fr);
    min-height: 480px;
  }
  aside {
    min-width: 0;
    border-right: 1px solid;
  }
  .sidebar-label,
  .agents-label {
    padding: 5px 10px;
    font-size: 10px;
  }
  .workspace {
    padding: 6px 10px;
  }
  small {
    display: block;
    padding-left: 1.7ch;
    font: inherit;
    font-size: 10px;
  }
  .agents-label {
    border-top: 1px solid;
    margin-top: 46px;
    display: flex;
    justify-content: space-between;
    gap: 4px;
  }
  .workspace-main {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .workspace b {
    display: flex;
    min-width: 0;
    gap: 0.4ch;
  }
  .workspace :global(.app-token) {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .workspace b :global(.app-token:first-child) {
    flex-shrink: 0;
  }
  .workspace small :global(.app-token) {
    display: block;
  }
  nav {
    display: flex;
    line-height: 24px;
  }
  nav span {
    padding: 0 7px;
  }
  .active {
    font-weight: 700;
  }
  .panes {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 9px;
    padding: 9px;
    flex: 1;
  }
  .pane {
    min-width: 0;
    border: 1px solid;
    padding: 14px 8px 8px;
    display: flex;
    flex-direction: column;
    position: relative;
  }
  .pane-label {
    position: absolute;
    top: 0;
    left: 8px;
    transform: translateY(-50%);
    line-height: 1;
    padding: 0 3px;
  }
  header {
    display: flex;
    gap: 8px;
  }
  p {
    margin: 10px 0;
  }
  .transcript-line {
    display: flex;
    gap: 0.5ch;
    align-items: baseline;
  }
  .transcript-line :global(.app-token:first-child) {
    flex: none;
  }
  .transcript-line :global(.app-token:last-child) {
    min-width: 0;
  }
  .prompt {
    margin-top: auto;
    padding: 8px 0;
    border-top: 1px solid;
  }
  footer {
    padding-top: 6px;
    border-top: 1px solid;
    font-size: 10px;
  }
  @container (max-width: 620px) {
    .herdr {
      grid-template-columns: 27% minmax(0, 1fr);
    }
    .panes {
      grid-template-columns: 1fr;
    }
    .server {
      min-height: 150px;
    }
    .agents-label {
      margin-top: 18px;
    }
    .agents-label span {
      display: none;
    }
    .pane:first-child {
      min-height: 310px;
    }
  }
</style>
