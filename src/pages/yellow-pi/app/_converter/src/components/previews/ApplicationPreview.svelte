<script lang="ts">
  import { toCss } from '../../core/color';
  import type { NativePreviewProps } from './types';
  import GlowPreview from './GlowPreview.svelte';
  import HerdrPreview from './HerdrPreview.svelte';
  import HalloyPreview from './HalloyPreview.svelte';
  import NchatPreview from './NchatPreview.svelte';
  import PiAgentPreview from './PiAgentPreview.svelte';
  import RofiPreview from './RofiPreview.svelte';
  import ApplicationTerminalPreview from './ApplicationTerminalPreview.svelte';
  import DriftwmPreview from './DriftwmPreview.svelte';
  import WalkerPreview from './WalkerPreview.svelte';
  import YtmPlayerPreview from './YtmPlayerPreview.svelte';

  let { result, original = false, colors, repairCheck }: NativePreviewProps = $props();
  const fields = $derived(Object.fromEntries(result.fields.map((field) => [field.key, field])));
  const c = (key: string) =>
    toCss(original ? fields[key].original : (colors?.[key] ?? fields[key].color));
  const options = $derived(
    result.source.format === result.target ? result.source.applicationOptions : undefined,
  );
</script>

{#snippet token(key: string, text: string, background?: string)}
  <button
    class="native-inspect app-token"
    data-preview-color={key}
    data-preview-background={background}
    style:color={c(key)}
    style:background={background ? c(background) : undefined}
    style:font-weight={options?.halloyStyles?.[key]?.includes('bold') ? 'bold' : undefined}
    style:font-style={options?.halloyStyles?.[key]?.includes('italic') ? 'italic' : undefined}
    title={fields[key].label}>{text}</button
  >
{/snippet}

<div class="application-preview" data-preview-background="">
  {#if result.target === 'glow'}
    <GlowPreview {c} {token} />
  {:else if result.target === 'driftwm'}
    <DriftwmPreview {c} {token} />
  {:else if result.target === 'walker'}
    <WalkerPreview {c} {token} />
  {:else if result.target === 'ytm-player'}
    <YtmPlayerPreview {c} {token} />
  {:else if result.target === 'herdr'}
    <HerdrPreview {c} {token} />
  {:else if result.target === 'halloy'}
    <HalloyPreview {c} {token} />
  {:else if result.target === 'nchat'}
    <NchatPreview {c} {token} attributes={options?.attributes} />
  {:else if result.target === 'pi-agent'}
    <PiAgentPreview {c} {token} light={result.variant === 'light'} />
  {:else if result.target === 'rofi'}
    <RofiPreview {c} {token} />
  {:else if result.target === 'konsole' || result.target === 'rio'}
    <ApplicationTerminalPreview {c} {token} format={result.target} />
  {/if}
  {#if repairCheck}
    <div class="application-repair" style:background={c(repairCheck.background)}>
      {@render token(repairCheck.foreground, repairCheck.label, repairCheck.background)}
    </div>
  {/if}
</div>
