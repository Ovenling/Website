<script lang="ts">
  import ColorFieldEditor from './ColorFieldEditor.svelte';
  import { toCss } from '../core/color';
  import { nativeColorText } from '../adapters/registry';
  import type { Color, Conversion, InputFile } from '../core/types';

  let {
    result,
    files,
    sourceId,
    current,
    editable,
    selection,
    selectionChanged,
    inspect,
    apply,
    preview,
    close,
    editingKeys,
  }: {
    result: Conversion;
    files: InputFile[];
    sourceId: string;
    current: boolean;
    editable: boolean;
    selection: 'row' | 'text';
    selectionChanged: (value: 'row' | 'text') => void;
    inspect: (key: string) => void;
    apply: (key: string, value?: string, group?: symbol) => void;
    preview: (key: string, color: Color | null) => void;
    close: () => void;
    editingKeys: string[];
  } = $props();

  let query = $state('');
  const format = $derived(result.target);
  const editingFields = $derived(
    editingKeys.flatMap((key) => result.fields.filter((field) => field.key === key)),
  );
  const visibleFields = $derived(
    result.fields.filter((field) =>
      `${field.label} ${field.key} ${field.treatment}`.toLowerCase().includes(query.toLowerCase()),
    ),
  );
  $effect(() => {
    format;
    sourceId;
    query = '';
  });
  function colorLabel(key: string, color: Color) {
    return (
      nativeColorText(result.target, key, {
        color,
        nativeLiteral: result.fields.find((field) => field.key === key)?.nativeLiteral,
      }) || (key === 'main_bg' ? 'Terminal default' : 'No gradient stop')
    );
  }
</script>

<aside class="colors-panel panel" aria-label="Destination colors" aria-busy={!current}>
  <div class="colors-heading">
    <h3>Colors</h3>
    <label
      ><span class="sr-only">Filter colors</span><input
        type="search"
        bind:value={query}
        placeholder="Find a color…"
      /></label
    >
  </div>
  {#if editingFields.length}
    <div id="color-editor" class="color-editor" class:paired={editingFields.length > 1}>
      {#each editingFields as field, index (`${sourceId}\0${result.target}\0${index}\0${field.key}`)}
        <ColorFieldEditor
          {result}
          {files}
          {sourceId}
          {current}
          {editable}
          {apply}
          {preview}
          editing={field}
          layer={editingFields.length > 1 ? (index === 0 ? 'Foreground' : 'Background') : undefined}
          close={index === 0 ? close : undefined}
        />
      {/each}
    </div>
  {/if}
  <div class="colors-list">
    {#if result.source.format === 'vicinae' && result.target === 'kde'}
      <fieldset class="selection-policy" disabled={!current}>
        <legend>KDE selection colors</legend>
        <label
          ><input
            type="radio"
            name="selection-pair"
            checked={selection === 'row'}
            onchange={() => selectionChanged('row')}
          />Use selected-row colors</label
        >
        <label
          ><input
            type="radio"
            name="selection-pair"
            checked={selection === 'text'}
            onchange={() => selectionChanged('text')}
          />Use selected-text colors</label
        >
      </fieldset>
    {/if}
    <div class="color-grid">
      {#each visibleFields as field (field.key)}
        <!-- Escape can return focus here while a conversion is still in progress. -->
        <button
          class="color-card"
          class:editing={editingKeys.includes(field.key)}
          aria-expanded={editingKeys.includes(field.key)}
          aria-controls={editingKeys.includes(field.key) ? 'color-editor' : undefined}
          aria-disabled={!current}
          tabindex={current ? undefined : -1}
          onclick={() => current && inspect(field.key)}
        >
          <span class="color-chip" style:background={toCss(field.color)}></span>
          <span
            ><strong>{field.label}</strong><code>{colorLabel(field.key, field.color)}</code></span
          >
          {#if field.treatment === 'adjusted'}<small class="adjusted">Edited</small>{/if}
        </button>
      {/each}
    </div>
    {#if !visibleFields.length}<p class="muted">No matching colors.</p>{/if}
  </div>
</aside>
