<script lang="ts">
  import { toCss } from '../../core/color';
  import { terminalPalette } from '../../core/terminal-profile';
  import type { StarshipStyle } from '../../core/types';
  import type { NativePreviewProps } from './types';
  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const palette = $derived(terminalPalette(result.fields, colors, original));
  const styles = $derived(result.starshipOptions?.styles ?? []);
  const sample = (style: StarshipStyle) =>
    style.path[0] === 'directory'
      ? '~/colors'
      : style.path[0] === 'git_branch'
        ? 'on main'
        : style.path[0] === 'git_status'
          ? '[+1]'
          : style.path[0] === 'character'
            ? '❯'
            : style.path[0] === 'cmd_duration'
              ? 'took 2s'
              : style.path[0] === 'python'
                ? 'Python 3.13'
                : style.path[0] === 'rust'
                  ? 'Rust 1.88'
                  : style.path[0] === 'nodejs'
                    ? 'Node.js 24'
                    : 'Prompt text';
  const c = (key: string) => toCss(palette[key]);
  const text = (style: StarshipStyle, foreground: string) =>
    palette[style.key + '.foreground'].a === 0 ? foreground : c(style.key + '.foreground');
  const active = $derived(
    styles.find((style) => repairCheck?.foreground === style.key + '.foreground'),
  );
  const backdrops = [
    { name: 'White', background: '#ffffff', foreground: '#000000' },
    { name: 'Gray', background: '#808080', foreground: '#ffffff' },
    { name: 'Black', background: '#000000', foreground: '#ffffff' },
  ];
</script>

{#snippet terminal(foreground: string)}
  <div class="terminal-line">
    {#each styles
      .filter((style) => ['directory', 'git_branch', 'git_status'].includes(String(style.path[0])))
      .slice(0, 4) as style}<button
        data-preview-background={style.key + '.background'}
        class="native-inspect prompt-style"
        style:color={text(style, foreground)}
        style:background={c(style.key + '.background')}
        style:font-weight={style.attributes.includes('bold') ? 'bold' : 'normal'}
        data-preview-color={style.key + '.foreground'}>{sample(style)}</button
      >{/each}
  </div>
  <div class="terminal-line">
    {#each styles.filter((style) => style.path[0] === 'character').slice(0, 1) as style}<button
        data-preview-background={style.key + '.background'}
        class="native-inspect prompt-style"
        style:color={text(style, foreground)}
        style:background={c(style.key + '.background')}
        data-preview-color={style.key + '.foreground'}>❯</button
      >{/each}<span>git status --short</span>
  </div>
  <div class="prompt-samples" aria-label="Prompt style samples">
    {#each active ? [active, ...styles
            .filter((style) => style.key !== active.key)
            .slice(0, 5)] : styles.slice(0, 6) as style}
      <button
        data-preview-background={style.key + '.background'}
        class="native-inspect prompt-style"
        title={style.path.join('.')}
        style:color={text(style, foreground)}
        style:background={c(style.key + '.background')}
        style:font-weight={style.attributes.includes('bold') ? 'bold' : 'normal'}
        style:font-style={style.attributes.includes('italic') ? 'italic' : 'normal'}
        data-preview-color={style.key + '.foreground'}>{sample(style)}</button
      >{/each}
    {#if !styles.length}{#each result.fields
        .filter((field) => field.key.startsWith('palette.'))
        .slice(0, 6) as field}
        <button class="native-inspect" style:color={c(field.key)} data-preview-color={field.key}
          >{decodeURIComponent(field.key.slice(8))}</button
        >
      {/each}{/if}
  </div>
{/snippet}

<div class="native terminal-sample starship-preview">
  {#each backdrops as backdrop}
    <div
      class="starship-backdrop"
      role="group"
      aria-label={`${backdrop.name} terminal background`}
      style:background={backdrop.background}
      style:color={backdrop.foreground}
    >
      <div class="backdrop-label">{backdrop.name}</div>
      {@render terminal(backdrop.foreground)}
    </div>
  {/each}
</div>

<style>
  .starship-backdrop {
    flex: 1;
    padding: 14px 24px 18px;
  }
  .backdrop-label {
    font: 600 10px/1.4 var(--font-sans, sans-serif);
    margin-bottom: 12px;
  }
  .prompt-samples {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6ch 1.5ch;
    margin-top: 12px;
  }
  @container native-preview (max-width: 420px) {
    .starship-backdrop {
      padding: 12px 14px 16px;
    }
  }
</style>
