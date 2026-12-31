<script lang="ts">
  import { batPalette } from '../../core/bat-profile';
  import { claudeKey } from '../../core/claude-code-profile';
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(batPalette(result.fields, colors, original));
  const key = (token: string) => (palette[claudeKey(token)] ? claudeKey(token) : '');
  const color = (token: string, fallback: string) =>
    palette[claudeKey(token)] ? toCss(palette[claudeKey(token)]) : fallback;
  const backdrops = [
    { name: 'White', background: '#FFFFFF', foreground: '#000000' },
    { name: 'Gray', background: '#808080', foreground: '#FFFFFF' },
    { name: 'Black', background: '#000000', foreground: '#FFFFFF' },
  ];
</script>

{#snippet token(name: string, text: string, fallback: string)}
  {#if key(name)}<button
      class="native-inspect cli-token"
      data-preview-color={key(name)}
      style:color={color(name, fallback)}>{text}</button
    >
  {:else}<span style:color={fallback}>{text}</span>{/if}
{/snippet}

<div class="native cli-preview claude-code-preview" aria-label="Claude Code preview">
  {#each backdrops as backdrop}
    <section
      class="cli-backdrop"
      aria-label={`${backdrop.name} terminal background`}
      data-preview-background=""
      style:background={backdrop.background}
      style:color={backdrop.foreground}
    >
      <div class="cli-backdrop-label">{backdrop.name}</div>
      <div class="cli-line cli-heading">
        {@render token('claude', '✳ Claude Code', backdrop.foreground)}<span class="cli-context"
          >~/colors</span
        >
      </div>
      <div
        class="cli-message"
        data-preview-background={key('userMessageBackground')}
        style:background={color('userMessageBackground', 'transparent')}
      >
        {@render token('briefLabelYou', '❯ ', backdrop.foreground)}{@render token(
          'text',
          'Give this palette a fresh setting.',
          backdrop.foreground,
        )}
      </div>
      <div class="cli-line">
        {@render token('success', '● ', backdrop.foreground)}{@render token(
          'text',
          'Updated palette.ts',
          backdrop.foreground,
        )}
      </div>
      {#each ['diffRemoved', 'diffAdded'] as diff, i}
        <div
          class="cli-diff"
          data-preview-background={key(diff)}
          style:background={color(diff, 'transparent')}
        >
          {@render token('inactive', i ? ' 12 +' : ' 12 −', backdrop.foreground)}
          {#if repairCheck?.background === claudeKey(diff)}
            <button
              class="native-inspect cli-token"
              data-preview-color={repairCheck.foreground}
              style:color={toCss(palette[repairCheck.foreground])}
            >
              const palette = "Harbor";</button
            >
          {:else}{@render token(
              'text',
              i ? ' const palette = "Harbor";' : ' const palette = "Default";',
              backdrop.foreground,
            )}{/if}
        </div>
      {/each}
      <div
        class="cli-input"
        style:border-color={color('promptBorder', 'currentColor')}
        data-preview-color={key('promptBorder')}
      >
        {@render token('text', '❯ ', backdrop.foreground)}{@render token(
          'inactive',
          'Ask a follow-up',
          backdrop.foreground,
        )}
      </div>
      <div class="cli-line">
        {@render token('planMode', 'plan mode', backdrop.foreground)}<span> · </span>{@render token(
          'inactive',
          '? for shortcuts',
          backdrop.foreground,
        )}
      </div>
    </section>
  {/each}
</div>
