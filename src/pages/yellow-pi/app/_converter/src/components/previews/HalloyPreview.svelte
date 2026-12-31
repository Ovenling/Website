<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token }: ApplicationSurfaceProps = $props();
  const messages = [
    ['22:00', 'bdkei', 'Have you tried the new theme?', 'buffer.nickname'],
    ['22:00', 'james', 'Just loaded it. Looks great.', 'text.info'],
    ['22:00', 'synk', 'The muted text is much easier to read.', 'buffer.nickname'],
    ['22:01', 'you', 'I added a few more color samples.', 'text.success'],
    ['22:01', 'bdkei', 'Perfect. Can you drop the link here?', 'buffer.nickname'],
    ['22:01', 'synk', 'And then… lunch?', 'buffer.nickname'],
    ['22:01', 'james', 'Pizza?', 'text.info'],
    ['22:01', 'bdkei', 'YES!', 'buffer.nickname'],
    ['22:02', 'you', 'One more preview and I’m in.', 'text.success'],
    ['22:02', 'synk', 'Take your time. We’ll save a slice.', 'buffer.nickname'],
  ];
</script>

<div
  class="native app-surface halloy"
  aria-label="Halloy preview"
  data-preview-background="general.background"
  style:background={c('general.background')}
  style:color={c('text.primary')}
  style:border-color={c('general.border')}
>
  <aside>
    <div class="lights" aria-hidden="true">● ● ●</div>
    <div class="server">{@render token('text.primary', '◉ ergo')}</div>
    <div
      class="channel"
      data-preview-background="buttons.primary.background_selected"
      style:background={c('buttons.primary.background_selected')}
    >
      {@render token('text.primary', '#halloy')}
    </div>
    <div class="channel">{@render token('text.secondary', 'james')}</div>
    <div class="channel">{@render token('text.secondary', 'synk')}</div>
    <div class="server">{@render token('text.primary', '◉ liberachat')}</div>
    {#each ['#archlinux', '#halloy', '#halloy-dev', '#iced-rs', '#linux', '##rust'] as name, i}
      <div class="channel">
        {@render token('general.unread_indicator', i % 2 ? '  ' : '• ')}{@render token(
          'text.primary',
          name,
        )}
      </div>
    {/each}
  </aside>
  <section
    class="buffer channel-buffer"
    data-preview-background="buffer.background"
    style:background={c('buffer.background')}
    style:border-color={c('buffer.border')}
  >
    <header
      data-preview-background="buffer.background_title_bar"
      style:background={c('buffer.background_title_bar')}
    >
      {@render token('buffer.topic', '#halloy (+nt) @ ergo — 4 users')}
    </header>
    <div class="channel-content">
      <div class="history">
        {#each messages as [time, nick, text, key]}
          <div class="message">
            <span>{@render token('buffer.timestamp', time)}</span><span class="nick"
              >{@render token(key, nick)}</span
            ><span>{@render token('text.primary', text)}</span>
          </div>
        {/each}
        <div class="message">
          <span>{@render token('buffer.timestamp', '22:02')}</span><span class="nick"
            >{@render token('text.success', 'you')}</span
          ><span class="url">{@render token('buffer.url', 'https://halloy.chat')}</span>
        </div>
        <div class="rule" style:border-color={c('buffer.backlog_rule')}>
          <span
            data-preview-background="buffer.background"
            style:background={c('buffer.background')}
            >{@render token('buffer.backlog_rule_text', 'backlog')}</span
          >
        </div>
        <div class="message">
          <span>{@render token('buffer.timestamp', '22:06')}</span><span class="nick"
            >{@render token('buffer.nickname', 'synk')}</span
          ><span
            >{@render token('text.primary', 'hey ')}{@render token(
              'text.primary',
              'you',
              'buffer.highlight',
            )}{@render token('text.primary', '!')}</span
          >
        </div>
        <div class="server-event">
          {@render token('buffer.server_messages.join', '→ ovenling joined #halloy')}
        </div>
      </div>
      <div class="users">
        {#each ['@bdkei', 'you', 'james', 'synk'] as nick}<div>
            {@render token('buffer.nickname', nick)}
          </div>{/each}
      </div>
    </div>
    <footer
      data-preview-background="buffer.background_text_input"
      style:background={c('buffer.background_text_input')}
    >
      {@render token('buffer.nickname', 'you')}
      <span>{@render token('text.tertiary', 'Send message…')}</span>
    </footer>
  </section>
  <section
    class="buffer direct"
    data-preview-background="buffer.background"
    style:background={c('buffer.background')}
    style:border-color={c('buffer.border_selected')}
  >
    <header
      data-preview-background="buffer.background_title_bar"
      style:background={c('buffer.background_title_bar')}
    >
      {@render token('buffer.topic', 'james @ ergo')}
    </header>
    <div class="direct-body">
      <div
        class="older"
        data-preview-background="buttons.secondary.background"
        style:background={c('buttons.secondary.background')}
      >
        {@render token('text.secondary', 'Request Older History Messages')}
      </div>
      <div class="rule" style:border-color={c('buffer.date_rule')}>
        <span style:background={c('buffer.background')}
          >{@render token('buffer.date_rule_text', 'Sunday')}</span
        >
      </div>
      <p>
        {@render token('buffer.timestamp', '22:08 ')}{@render token(
          'text.info',
          'james ',
        )}{@render token('text.primary', 'How’s the new palette?')}
      </p>
      <div class="rule" style:border-color={c('buffer.backlog_rule')}>
        <span style:background={c('buffer.background')}
          >{@render token('buffer.backlog_rule_text', 'backlog')}</span
        >
      </div>
      <p>
        {@render token('buffer.timestamp', '22:09 ')}{@render token(
          'text.success',
          'you ',
        )}{@render token('text.primary', 'Feels right at home.')}
      </p>
    </div>
    <footer
      data-preview-background="buffer.background_text_input"
      style:background={c('buffer.background_text_input')}
    >
      {@render token('buffer.nickname', 'you')}
      <span>{@render token('text.tertiary', 'Send message…')}</span>
    </footer>
  </section>
</div>

<style>
  .halloy {
    display: grid;
    grid-template-columns: 17% minmax(0, 1.35fr) minmax(0, 1fr);
    gap: 5px;
    padding: 5px;
    min-height: 470px;
    font-size: 11px;
  }
  aside {
    min-width: 0;
  }
  .lights {
    color: #c0a68a;
    letter-spacing: 3px;
    padding: 1px 4px 8px;
  }
  .server {
    padding: 8px 5px;
  }
  .channel {
    padding: 4px 5px;
    border-radius: 3px;
  }
  .buffer {
    display: flex;
    flex-direction: column;
    border: 1px solid;
    border-radius: 3px;
    min-width: 0;
  }
  header,
  footer {
    padding: 6px 8px;
    font-size: 10px;
  }
  .channel-content {
    display: flex;
    gap: 7px;
    flex: 1;
    padding: 8px;
  }
  .history {
    flex: 1;
    min-width: 0;
  }
  .message {
    display: grid;
    grid-template-columns: 5ch 6ch minmax(0, 1fr);
    gap: 6px;
    line-height: 1.55;
    margin: 2px 0;
  }
  .nick {
    text-align: right;
  }
  .users {
    width: 6ch;
    font-size: 10px;
  }
  .rule {
    position: relative;
    text-align: center;
    border-top: 1px solid;
    margin: 17px 0 10px;
    height: 0;
  }
  .rule span {
    position: relative;
    top: -0.9em;
    padding: 0 6px;
  }
  footer {
    margin-top: auto;
    display: flex;
    gap: 8px;
  }
  footer span {
    border-left: 1px solid;
    padding-left: 8px;
  }
  .direct-body {
    padding: 8px;
  }
  .direct-body p {
    margin: 12px 0;
  }
  .older {
    text-align: center;
    font-size: 9px;
    padding: 3px;
  }
  .url {
    text-decoration: underline;
  }
  .server-event {
    margin-top: 12px;
  }
  @container (max-width: 680px) {
    .users {
      display: none;
    }
    .halloy {
      grid-template-columns: 23% minmax(0, 1fr);
    }
    .direct {
      grid-column: 2;
      min-height: 170px;
    }
    .channel-buffer {
      min-height: 380px;
    }
    aside {
      grid-row: span 2;
    }
  }
</style>
