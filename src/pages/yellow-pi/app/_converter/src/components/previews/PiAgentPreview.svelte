<script lang="ts">
  import type { ApplicationSurfaceProps } from './application-preview';
  let { c, token, light = false }: ApplicationSurfaceProps & { light?: boolean } = $props();
</script>

<div
  class="native app-surface pi"
  aria-label="Pi agent preview"
  style:background={light ? '#faf9f6' : '#162532'}
>
  <div
    class="request"
    style:background={c('userMessageBg')}
    data-preview-background="userMessageBg"
  >
    {@render token(
      'userMessageText',
      'Show progress in the status line while the agent is working.',
    )}
  </div>
  <section
    class="tool"
    style:background={c('toolSuccessBg')}
    data-preview-background="toolSuccessBg"
  >
    <div class="path">
      {@render token('toolTitle', '~/Development/pi/extensions/status-line.ts')}
    </div>
    <pre>{@render token(
        'syntaxComment',
        '/**\n * Status Line Extension\n *\n * Displays persistent status text in the footer.\n * Shows turn progress with themed colors.\n */',
      )}</pre>
    <p>
      {@render token('syntaxKeyword', 'import type ')}{@render token(
        'syntaxPunctuation',
        '{ ',
      )}{@render token('syntaxType', 'ExtensionAPI')}{@render token(
        'syntaxPunctuation',
        ' } ',
      )}{@render token('syntaxKeyword', 'from ')}{@render token(
        'syntaxString',
        '"@mariozechner/pi-coding-agent"',
      )}{@render token('syntaxPunctuation', ';')}
    </p>
    <p>
      {@render token('syntaxKeyword', 'export default function ')}{@render token(
        'syntaxPunctuation',
        '(',
      )}{@render token('syntaxVariable', 'pi')}{@render token(
        'syntaxPunctuation',
        ': ',
      )}{@render token('syntaxType', 'ExtensionAPI')}{@render token('syntaxPunctuation', ') {')}
    </p>
    <div>
      {@render token('syntaxVariable', '  pi')}{@render token(
        'syntaxPunctuation',
        '.',
      )}{@render token('syntaxFunction', 'on')}{@render token(
        'syntaxPunctuation',
        '(',
      )}{@render token('syntaxString', '"turn_start"')}{@render token('syntaxPunctuation', ', …)')}
    </div>
    <div>{@render token('toolOutput', '… (22 more lines, ctrl+o to expand)')}</div>
  </section>
  <div class="working">{@render token('accent', '⠋ ')}{@render token('muted', 'Working…')}</div>
  <div class="editor" style:border-color={c('thinkingMedium')}>{@render token('text', '▌')}</div>
  <footer>
    {@render token('dim', '~/Development/my-pi')}
    <div class="stats">
      {@render token('muted', '↑34k ↓1.2k R104k $0.000 (sub) 30.2%/128k')}{@render token(
        'dim',
        'coding-agent · medium',
      )}
    </div>
  </footer>
</div>

<style>
  .pi {
    padding: 12px;
    line-height: 1.6;
  }
  .request {
    padding: 8px 12px;
    margin-bottom: 12px;
  }
  .tool {
    padding: 12px;
  }
  .path {
    margin-bottom: 20px;
    overflow-wrap: anywhere;
  }
  pre {
    background: transparent;
    border: 0;
    border-radius: 0;
    padding: 0;
    white-space: pre-wrap;
    font: inherit;
    margin: 0 0 24px;
  }
  p {
    margin: 0 0 20px;
  }
  .working {
    padding: 22px 10px;
  }
  .editor {
    border-block: 1px solid;
    min-height: 44px;
    padding: 9px 0;
  }
  footer {
    padding-top: 12px;
  }
  .stats {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 4px 12px;
  }
</style>
