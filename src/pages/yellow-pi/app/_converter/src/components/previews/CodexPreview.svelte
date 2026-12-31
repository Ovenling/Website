<script lang="ts">
  import { BAT_SAMPLE_SCOPES, batDisplay, batPalette, batStyle } from '../../core/bat-profile';
  import { codexDiffFallback, codexDiffKey } from '../../core/codex-profile';
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(batPalette(result.fields, colors, original));
  const style = (scope: string) =>
    batStyle(
      result.batOptions,
      BAT_SAMPLE_SCOPES[scope as keyof typeof BAT_SAMPLE_SCOPES] ?? ['source.rust'],
    );
  const backdrops = [
    { name: 'White', background: '#FFFFFF', foreground: '#000000', light: true },
    { name: 'Gray', background: '#808080', foreground: '#FFFFFF', light: false },
    { name: 'Black', background: '#000000', foreground: '#FFFFFF', light: false },
  ];
</script>

{#snippet token(scope: string, text: string, fallback: string)}
  {@const appearance = style(scope)}
  <button
    class="native-inspect cli-token"
    data-preview-color={appearance.foreground}
    style:color={batDisplay(palette[appearance.foreground], fallback)}
    style:font-weight={appearance.fontStyle.includes('bold') ? 700 : 400}
    style:font-style={appearance.fontStyle.includes('italic') ? 'italic' : 'normal'}
    style:text-decoration={appearance.fontStyle.includes('underline') ? 'underline' : 'none'}
    >{text}</button
  >
{/snippet}

<div class="native cli-preview codex-preview" aria-label="Codex preview">
  {#each backdrops as backdrop}
    <section
      class="cli-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      data-preview-background=""
      style:background={backdrop.background}
      style:color={backdrop.foreground}
    >
      <div class="cli-backdrop-label">{backdrop.name}</div>
      <div class="cli-line cli-heading">Codex<span class="cli-context">~/colors</span></div>
      <div class="cli-line">• Updated the greeting in main.rs.</div>
      <div class="cli-code-block">
        <div class="cli-code-line">
          {@render token('comment', '// A familiar palette', backdrop.foreground)}
        </div>
        <div class="cli-code-line">
          {@render token('storage', 'fn ', backdrop.foreground)}{@render token(
            'function',
            'main',
            backdrop.foreground,
          )}{@render token('', '() {', backdrop.foreground)}
        </div>
        {#each ['deleted', 'inserted'] as kind, i}
          {@const background = codexDiffKey(result.batOptions, kind as 'inserted' | 'deleted')}
          <div
            class="cli-diff"
            data-preview-background={background ?? ''}
            style:background={background
              ? toCss(palette[background])
              : codexDiffFallback(kind as 'inserted' | 'deleted', backdrop.light)}
          >
            <span
              class="cli-line-number"
              style:color={backdrop.light ? '#1F2328' : '#9A9A9A'}
              style:background={backdrop.light ? (i ? '#ACEEBB' : '#FFCECB') : backdrop.background}
              >3</span
            ><span style:color={i ? '#4C9D52' : '#D15C58'}>{i ? '+ ' : '− '}</span>
            {#if repairCheck && repairCheck.background === background}
              <button
                class="native-inspect cli-token"
                data-preview-color={repairCheck.foreground}
                style:color={batDisplay(palette[repairCheck.foreground], backdrop.foreground)}
                >{result.fields.find((f) => f.key === repairCheck.foreground)?.label}</button
              >
            {:else}
              {@render token('', '  ', backdrop.foreground)}{@render token(
                'function',
                'println!',
                backdrop.foreground,
              )}{@render token('', '(', backdrop.foreground)}{@render token(
                'string',
                i ? '"Hello, colors!"' : '"Hello, world!"',
                backdrop.foreground,
              )}{@render token('', ');', backdrop.foreground)}
            {/if}
          </div>
        {/each}
        <div class="cli-code-line">{@render token('', '}', backdrop.foreground)}</div>
      </div>
      <div class="cli-input">› Ask a follow-up</div>
      <div class="cli-line cli-context">? for shortcuts</div>
    </section>
  {/each}
</div>
