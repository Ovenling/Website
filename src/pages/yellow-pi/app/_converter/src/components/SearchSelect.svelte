<script lang="ts">
  import { tick } from 'svelte';
  import { anchoredPopover, positionPopover } from './anchored-popover';

  let {
    id,
    label,
    value,
    options,
    onchange,
  }: {
    id: string;
    label: string;
    value: string;
    options: { value: string; label: string }[];
    onchange: (value: string) => void;
  } = $props();
  let input: HTMLInputElement, popup: HTMLDivElement, container: HTMLDivElement;
  let open = $state(false),
    query = $state(''),
    active = $state(0);
  const selected = $derived(options.find((option) => option.value === value)?.label ?? '');
  const filtered = $derived(
    options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase())),
  );

  async function reveal() {
    if (open) return;
    query = '';
    active = Math.max(
      0,
      options.findIndex((option) => option.value === value),
    );
    open = true;
    popup.style.width = `${input.getBoundingClientRect().width}px`;
    popup.showPopover();
    positionPopover(popup, input);
    await scrollActive();
  }
  function dismiss() {
    open = false;
    query = '';
    popup.hidePopover();
  }
  async function choose(option: (typeof options)[number]) {
    dismiss();
    if (option.value !== value) onchange(option.value);
    await tick();
    input.select();
  }
  async function scrollActive() {
    await tick();
    popup.querySelector(`#${id}-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }
  function keys(event: KeyboardEvent) {
    if (event.isComposing) return;
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      dismiss();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        void reveal();
        return;
      }
      active =
        (active + (event.key === 'ArrowDown' ? 1 : -1) + filtered.length) % (filtered.length || 1);
      void scrollActive();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (!open) void reveal();
      else if (filtered[active]) choose(filtered[active]);
    } else if (event.key === 'Tab') dismiss();
  }
</script>

<svelte:window
  onpointerdown={(event) => {
    if (open && !container.contains(event.target as Node)) dismiss();
  }}
/>
<div class="search-select" bind:this={container}>
  <label for={id}>{label}</label>
  <div class="search-select-control">
    <input
      {id}
      bind:this={input}
      role="combobox"
      aria-autocomplete="list"
      aria-expanded={open}
      aria-controls={`${id}-options`}
      aria-activedescendant={open && filtered[active] ? `${id}-option-${active}` : undefined}
      autocomplete="off"
      spellcheck="false"
      value={open ? query : selected}
      placeholder={selected}
      onfocus={reveal}
      onclick={reveal}
      oninput={(event) => {
        query = event.currentTarget.value;
        active = 0;
        if (!open) {
          open = true;
          popup.showPopover();
        }
        positionPopover(popup, input);
      }}
      onkeydown={keys}
      onblur={dismiss}
    />
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"
      ><path d="m6 8 4 4 4-4" /></svg
    >
  </div>
  <div
    id={`${id}-options`}
    bind:this={popup}
    popover="manual"
    role="listbox"
    aria-label={label === 'From' ? 'Original app' : 'Destination app'}
    class="search-options"
    use:anchoredPopover={() => input}
  >
    {#each filtered as option, index (option.value)}
      <button
        type="button"
        role="option"
        tabindex="-1"
        id={`${id}-option-${index}`}
        aria-selected={option.value === value}
        class:active={index === active}
        onpointerdown={(event) => event.preventDefault()}
        onclick={() => choose(option)}
      >
        {option.label}<span aria-hidden="true">{option.value === value ? '✓' : ''}</span>
      </button>
    {:else}<p role="status">No matching software.</p>{/each}
  </div>
</div>

<style>
  .search-select {
    min-width: 0;
  }
  .search-select-control {
    position: relative;
  }
  input {
    width: 100%;
    min-width: 0;
    padding-right: 32px;
  }
  svg {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    width: 18px;
    height: 18px;
    pointer-events: none;
  }
  .search-options {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 5px;
    max-height: min(320px, var(--popover-max-height, calc(100dvh - 16px)));
    overflow: auto;
    border: 1px solid var(--rule);
    border-radius: 8px;
    background: var(--paper);
    color: var(--ink);
    box-shadow: 0 12px 32px #0003;
  }
  .search-options button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 9px 10px;
    border: 0;
    border-radius: 4px;
    background: transparent;
    text-align: left;
    font-size: 13px;
    box-shadow: none;
  }
  .search-options button.active,
  .search-options button:hover {
    background: var(--soft);
    filter: none;
  }
  .search-options p {
    padding: 10px;
    font-size: 12px;
    color: var(--muted);
  }
</style>
