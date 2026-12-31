<script lang="ts">
  import {
    BAT_GUTTER,
    BAT_HIGHLIGHT,
    BAT_SAMPLE_SCOPES,
    batDisplay,
    batPalette,
    batStyle,
  } from '../../core/bat-profile';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(batPalette(result.fields, colors, original));
  const style = (scope: string) =>
    batStyle(
      result.batOptions,
      BAT_SAMPLE_SCOPES[scope as keyof typeof BAT_SAMPLE_SCOPES] ?? ['source.rust'],
    );
  const backdrops = [
    { name: 'White', background: '#FFFFFF', foreground: '#000000' },
    { name: 'Gray', background: '#808080', foreground: '#FFFFFF' },
    { name: 'Black', background: '#000000', foreground: '#FFFFFF' },
  ];
  const lines = [
    [{ text: '// A familiar palette', scope: 'comment' }],
    [
      { text: 'fn ', scope: 'storage' },
      { text: 'main', scope: 'function' },
      { text: '() {', scope: '' },
    ],
    [
      { text: '  ', scope: '' },
      { text: 'let ', scope: 'keyword' },
      { text: 'name ', scope: 'variable' },
      { text: '= ', scope: '' },
      { text: '"Harbor"', scope: 'string' },
      { text: ';', scope: '' },
    ],
    [
      { text: '  ', scope: '' },
      { text: 'let ', scope: 'keyword' },
      { text: 'count ', scope: 'variable' },
      { text: '= ', scope: '' },
      { text: '16', scope: 'number' },
      { text: ';', scope: '' },
    ],
    [{ text: '}', scope: '' }],
  ];
</script>

<div class="native bat-preview" aria-label="bat preview">
  {#each backdrops as backdrop}
    <section
      class="bat-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      data-preview-background=""
      style:background={backdrop.background}
      style:color={backdrop.foreground}
    >
      <div class="backdrop-label">{backdrop.name}</div>
      <div
        class="bat-output"
        style:--gutter-color={batDisplay(palette[BAT_GUTTER], backdrop.foreground)}
      >
        <div class="bat-header"><span></span><span>File: <strong>main.rs</strong></span></div>
        {#each lines as line, i}
          {@const highlight = i === 2 && !!palette[BAT_HIGHLIGHT]}
          <div class="bat-line">
            <button
              class="native-inspect bat-number"
              data-preview-color={BAT_GUTTER}
              aria-label="Inspect bat line numbers">{i + 1}</button
            >
            <div
              class="bat-code"
              style:background={highlight
                ? batDisplay(palette[BAT_HIGHLIGHT], backdrop.background)
                : 'transparent'}
              data-preview-background={highlight ? BAT_HIGHLIGHT : ''}
            >
              {#if i === 2 && repairCheck}
                <button
                  class="native-inspect bat-token"
                  data-preview-color={repairCheck.foreground}
                  style:color={batDisplay(palette[repairCheck.foreground], backdrop.foreground)}
                  >{result.fields.find((field) => field.key === repairCheck.foreground)
                    ?.label}</button
                >
              {:else}{#each line as token}
                  {@const appearance = style(token.scope)}
                  <button
                    class="native-inspect bat-token"
                    data-preview-color={appearance.foreground}
                    style:color={batDisplay(palette[appearance.foreground], backdrop.foreground)}
                    style:font-weight={appearance.fontStyle.includes('bold') ? 700 : 400}
                    style:font-style={appearance.fontStyle.includes('italic') ? 'italic' : 'normal'}
                    style:text-decoration={appearance.fontStyle.includes('underline')
                      ? 'underline'
                      : 'none'}>{token.text}</button
                  >
                {/each}{/if}
            </div>
          </div>
        {/each}
      </div>
    </section>
  {/each}
</div>

<style>
  .bat-preview {
    overflow: hidden;
    border-radius: 5px;
    font:
      12px/1.65 ui-monospace,
      'DejaVu Sans Mono',
      monospace;
  }
  .bat-backdrop {
    padding: 10px 14px 14px;
  }
  .backdrop-label {
    font: 600 10px/1.4 var(--font-sans, sans-serif);
    margin-bottom: 8px;
  }
  .bat-output {
    overflow-x: auto;
    border-top: 1px solid var(--gutter-color);
    border-bottom: 1px solid var(--gutter-color);
  }
  .bat-header,
  .bat-line {
    display: grid;
    grid-template-columns: 4ch minmax(max-content, 1fr);
  }
  .bat-header {
    border-bottom: 1px solid var(--gutter-color);
  }
  .bat-header span:first-child,
  .bat-number {
    border-right: 1px solid var(--gutter-color);
  }
  .bat-header span:last-child {
    padding: 1px 1ch;
  }
  .bat-preview .bat-number {
    padding: 0 1ch 0 0;
    text-align: right;
    color: var(--gutter-color);
  }
  .bat-code {
    display: flex;
    align-items: stretch;
    padding: 0 1ch;
    white-space: pre;
  }
  .bat-preview button {
    font: inherit;
    min-height: 0;
    padding: 0;
    border-radius: 0;
  }
  .bat-token {
    white-space: pre;
    text-align: left;
  }
</style>
