<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let {
    c,
    token,
    attributes = {},
  }: ApplicationSurfaceProps & { attributes?: Record<string, string> } = $props();
  const reversed = (area: string) => (attributes[`${area}_attr`] ?? 'reverse') === 'reverse';
  const foreground = (area: string) => `${area}_color_${reversed(area) ? 'bg' : 'fg'}`;
  const background = (area: string) => `${area}_color_${reversed(area) ? 'fg' : 'bg'}`;
  const contacts = [
    'The Office',
    'Michael',
    'Dwight',
    'Jim',
    'Pam',
    'Phyllis',
    'Kevin',
    'Ryan',
    'Angela',
    'Oscar',
    'Kelly',
    'Meredith',
    'Creed',
    'Darryl',
    'Toby',
  ];
  const messages = [
    ['Michael', '14:15', 'The new theme is ready. Could someone try it with a light background?'],
    ['Jim', '14:16', 'Already on it. The selected conversation is much easier to spot.'],
    ['Michael', '14:18', 'Great. Send the configuration when you’re happy with it.'],
    [
      'Dwight',
      '14:20',
      'I checked the message history, unread chats, and keyboard shortcuts. All accounted for.',
    ],
  ];
</script>

<div
  class="native app-surface nchat"
  aria-label="nchat preview"
  data-preview-background="default_color_bg"
  style:background={c('default_color_bg')}
  style:color={c('default_color_fg')}
>
  <header style:background={c(background('top'))} data-preview-background={background('top')}>
    {@render token(foreground('top'), 'nchat')}<span
      >{@render token(foreground('top'), 'Online')}</span
    >
  </header>
  <div class="conversation">
    <aside
      style:background={c('list_color_bg')}
      data-preview-background="list_color_bg"
      style:border-color={c('listborder_color_fg')}
    >
      {#each contacts as name, i}
        {@const reverse = i === 0 && (attributes.list_attr_selected ?? 'reverse') === 'reverse'}
        <div
          style:background={c(
            reverse ? 'list_color_fg' : i === 2 ? 'list_color_unread_bg' : 'list_color_bg',
          )}
          data-preview-background={reverse
            ? 'list_color_fg'
            : i === 2
              ? 'list_color_unread_bg'
              : 'list_color_bg'}
        >
          {@render token(
            reverse ? 'list_color_bg' : i === 2 ? 'list_color_unread_fg' : 'list_color_fg',
            name,
          )}
        </div>
      {/each}
    </aside>
    <main>
      {#each messages as [name, time, message]}
        <article>
          <strong
            >{@render token(
              'history_name_recv_group_color_fg',
              `${name} (14 Sep ${time}) ✓`,
              'history_name_recv_group_color_bg',
            )}</strong
          >
          <div>
            {@render token(
              'history_text_recv_group_color_fg',
              message,
              'history_text_recv_group_color_bg',
            )}
          </div>
        </article>
      {/each}
      <div>
        {@render token(
          'history_text_reaction_color_fg',
          '👍 4   🎉 2',
          'history_text_reaction_color_bg',
        )}
      </div>
      <div>
        {@render token(
          'history_text_attachment_color_fg',
          '↳ yellow-pi.conf · 2 KB',
          'history_text_attachment_color_bg',
        )}
      </div>
    </main>
  </div>
  <div
    class="status"
    style:background={c(background('status'))}
    data-preview-background={background('status')}
  >
    {@render token(foreground('status'), 'The Office')}
  </div>
  <div
    class="entry"
    style:background={c('entry_color_bg')}
    data-preview-background="entry_color_bg"
  >
    {@render token('entry_color_fg', 'Thanks, everyone! ▏')}
  </div>
  <footer style:background={c(background('help'))} data-preview-background={background('help')}>
    {@render token(
      foreground('help'),
      '^X SendMsg │ Tab NextChat │ ^F JumpUnrd │ ^Q Quit │ ^S AddEmoji',
    )}
  </footer>
</div>

<style>
  .nchat {
    padding: 5px;
    line-height: 1.45;
  }
  header {
    display: flex;
    justify-content: space-between;
    padding: 0 7px;
  }
  .conversation {
    display: grid;
    grid-template-columns: 22% minmax(0, 1fr);
  }
  aside {
    border-right: 1px solid;
    padding: 16px 9px 8px;
  }
  aside div {
    padding: 0 4px;
  }
  main {
    padding: 16px 17px 12px;
  }
  article + article {
    margin-top: 16px;
  }
  strong {
    display: block;
  }
  .status,
  footer {
    padding: 0 7px;
  }
  .entry {
    min-height: 58px;
    padding: 8px;
  }
  footer {
    font-size: 10px;
  }
  @container (max-width: 520px) {
    aside {
      padding: 10px 3px;
    }
    main {
      padding: 10px;
    }
  }
</style>
