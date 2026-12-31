<script lang="ts">
  let { value = $bindable<'system' | 'light' | 'dark'>('system') } = $props();
  const next = $derived(value === 'system' ? 'light' : value === 'light' ? 'dark' : 'system');
  const label = $derived(value[0].toUpperCase() + value.slice(1));
</script>

<button
  class="appearance-button"
  aria-label={`Color scheme: ${label}. Switch to ${next}.`}
  title={`Color scheme: ${label}. Switch to ${next}.`}
  onclick={() => (value = next)}
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    {#if value === 'system'}
      <rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" />
    {:else if value === 'light'}
      <circle cx="12" cy="12" r="4" /><path
        d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
      />
    {:else}
      <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
    {/if}
  </svg>
</button>

<style>
  .appearance-button {
    border: none;
    box-shadow: none;
    width: 42px;
    height: 42px;
    padding: 10px;
    display: grid;
    place-items: center;
    background: transparent;
  }
  svg {
    width: 21px;
    height: 21px;
  }
</style>
