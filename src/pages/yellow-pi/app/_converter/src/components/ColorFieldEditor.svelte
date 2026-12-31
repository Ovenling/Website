<script lang="ts">
  import { untrack } from 'svelte';
  import ColorPicker from './ColorPicker.svelte';
  import { isGtk } from '../core/gtk-profile';
  import { btopCanBeEmpty } from '../core/btop-profile';
  import { colorOpacity } from '../core/color-capabilities';
  import { validateCava } from '../adapters/cava';
  import { nativeColorText, parseColorEdit } from '../adapters/registry';
  import type { Color, Conversion, Field, InputFile } from '../core/types';

  let {
    result,
    files,
    sourceId,
    current,
    editable,
    apply,
    preview,
    close,
    editing,
    layer,
  }: {
    result: Conversion;
    files: InputFile[];
    sourceId: string;
    current: boolean;
    editable: boolean;
    apply: (key: string, value?: string, group?: symbol) => void;
    preview: (key: string, color: Color | null) => void;
    close?: () => void;
    editing: Field;
    layer?: 'Foreground' | 'Background';
  } = $props();
  const prefix = $derived(layer === 'Background' ? 'background-color' : 'color');
  const restoreLabel = $derived(
    layer === 'Background' ? 'Restore original background color' : 'Restore original color',
  );

  let draft = $state(''),
    error = $state('');
  let editContext = '',
    lastApplied: string | undefined,
    editGroup: symbol | undefined;
  let pickerBefore: string | undefined;
  const format = $derived(result.target);
  const editingKey = $derived(editing.key);
  const opacity = $derived(colorOpacity(format, editingKey));
  const value = $derived(editing ? colorText(editing.key, editing.color) : '');
  const sources = $derived([
    ...new Set(
      (editing?.sourcePaths ?? [])
        .filter((path) => !path.startsWith('bundled:'))
        .map((path) => {
          const file = files.find((file) => path.startsWith(`${file.id}:`));
          return path.slice(file ? file.id.length + 1 : path.indexOf(':') + 1);
        }),
    ),
  ]);
  const proposedValue = $derived.by(() => {
    if (!editing) return null;
    try {
      return parseColorEdit(result.target, editing.key, draft);
    } catch {
      return null;
    }
  });
  const proposed = $derived(proposedValue?.color ?? null);
  const pickerColor = $derived(
    format === 'wezterm' &&
      editingKey === 'selection_fg' &&
      (proposedValue ? proposedValue.nativeLiteral === 'none' : editing.nativeLiteral === 'none')
      ? { ...editing.color, a: 0 }
      : (proposed ?? editing.color),
  );
  $effect(() => {
    const context = `${sourceId}\0${format}\0${editingKey ?? ''}`;
    const resolved = value;
    untrack(() => {
      if (context === editContext && pickerBefore !== undefined) return;
      // A worker response must not replace partial text or move the typing caret.
      if (context === editContext && lastApplied === resolved) lastApplied = undefined;
      else {
        editContext = context;
        lastApplied = undefined;
        editGroup = undefined;
        pickerBefore = undefined;
        draft = resolved;
        error = '';
      }
    });
  });
  function colorText(key: string, color: Color) {
    return nativeColorText(result.target, key, {
      color,
      nativeLiteral: result.fields.find((field) => field.key === key)?.nativeLiteral,
    });
  }
  function updateDraft(text: string) {
    draft = text;
    error = '';
    // Empty optional colors are committed on blur/Enter, so clearing the input to
    // type a replacement does not temporarily remove a gradient or background.
    if (text.trim()) save();
  }
  function parseDraft(text: string) {
    if (!editing) throw new Error('Choose a color to edit.');
    const parsed = parseColorEdit(result.target, editing.key, text);
    if (result.target === 'cava' && result.cavaOptions)
      validateCava(
        Object.fromEntries(
          result.fields.map((field) => [
            field.key,
            field.key === editing.key ? { ...field, ...parsed } : field,
          ]),
        ),
        result.cavaOptions,
      );
    return parsed;
  }
  function previewPicked(color: Color | null) {
    if (!editing) return;
    if (!color) {
      if (pickerBefore !== undefined) draft = pickerBefore;
      pickerBefore = undefined;
      preview(editing.key, null);
      return;
    }
    pickerBefore ??= draft;
    try {
      const text = nativeColorText(result.target, editing.key, { color });
      const parsed = parseDraft(text);
      draft = text;
      error = '';
      preview(editing.key, parsed.color);
    } catch (cause) {
      error = cause instanceof Error ? cause.message : 'Enter a valid color.';
    }
  }
  function commitPicked(color: Color) {
    if (!editing || !editable) {
      previewPicked(null);
      return;
    }
    try {
      const next = nativeColorText(
        result.target,
        editing.key,
        parseDraft(nativeColorText(result.target, editing.key, { color })),
      );
      if (next === (lastApplied ?? value)) {
        previewPicked(null);
        return;
      }
      pickerBefore = undefined;
      draft = next;
      error = '';
      editGroup = undefined;
      lastApplied = next;
      apply(editing.key, next, Symbol('color picker gesture'));
    } catch (cause) {
      previewPicked(null);
      error = cause instanceof Error ? cause.message : 'Enter a valid color.';
    }
  }
  function save(reportError = false) {
    if (!editing || !editable) return;
    if (lastApplied === undefined && draft === value) return;
    try {
      const parsed = parseDraft(draft);
      const next = nativeColorText(result.target, editing.key, parsed);
      error = '';
      if (next === (lastApplied ?? value)) return;
      editGroup ??= Symbol('color edit');
      lastApplied = next;
      apply(editing.key, next, editGroup);
    } catch (cause) {
      if (reportError) error = cause instanceof Error ? cause.message : 'Enter a valid color.';
    }
  }
  function finishEdit() {
    save(true);
    editGroup = undefined;
  }
  function restore() {
    if (!editing || !current) return;
    editGroup = undefined;
    lastApplied = undefined;
    error = '';
    draft = nativeColorText(result.target, editing.key, {
      color: editing.original,
      nativeLiteral: editing.originalNativeLiteral,
    });
    apply(editing.key);
  }
</script>

<section
  class="color-field-editor"
  data-color-key={editing.key}
  aria-labelledby={`${prefix}-title`}
>
  <div class="editor-heading">
    <div class="color-field-heading">
      {#if layer}<span class="color-layer-label">{layer}</span>{/if}
      <h3 id={`${prefix}-title`}>{editing.label}</h3>
    </div>
    <div class="editor-tools">
      <button
        class="quiet-button"
        aria-label={restoreLabel}
        title={restoreLabel}
        disabled={!current || editing.treatment !== 'adjusted'}
        onclick={restore}
        ><svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6" /></svg
        ></button
      >
      {#if close}<button
          class="quiet-button"
          aria-label="Close color editor"
          title="Close color editor"
          onclick={close}>×</button
        >{/if}
    </div>
  </div>
  <form
    onsubmit={(event) => {
      event.preventDefault();
      finishEdit();
    }}
  >
    <label for={`${prefix}-value`} class="sr-only"
      >{layer === 'Background' ? 'Background color' : 'Hex color'}</label
    >
    <div class="color-input-row">
      {#key `${sourceId}\0${format}\0${editingKey}`}<ColorPicker
          label={layer === 'Background' ? 'Choose background color' : 'Choose color'}
          dialogLabel={layer === 'Background' ? 'Background color picker' : 'Color picker'}
          color={pickerColor}
          allowOpacity={opacity !== 'none'}
          disabled={!editable}
          preview={previewPicked}
          commit={commitPicked}
        />{/key}
      <input
        id={`${prefix}-value`}
        value={draft}
        oninput={(event) => updateDraft(event.currentTarget.value)}
        onblur={finishEdit}
        spellcheck="false"
        maxlength="40"
        aria-invalid={!!error}
        aria-describedby={error ? `${prefix}-error` : undefined}
        disabled={!editable}
      />
    </div>
    {#if result.target === 'btop' && btopCanBeEmpty(editing.key)}
      <p class="muted">
        {editing.key === 'main_bg'
          ? 'Leave empty to use the terminal background.'
          : 'Leave empty to omit this gradient stop.'}
      </p>
    {:else if result.target === 'alacritty'}
      {#if editing.cellReference}<p class="muted">
          Uses the cell {editing.cellReference === 'CellForeground' ? 'foreground' : 'background'}.
          Choose a fixed color to stop following the cell’s color.
        </p>{/if}
    {:else if result.target === 'cava'}
      <p class="muted">
        {editing.key.includes('gradient_color_')
          ? 'Leave this stop blank to skip it. Keep the stops you use together, with no gaps.'
          : 'Use #RRGGBB, default, or a terminal ANSI color name.'}
      </p>
    {:else if opacity === 'setting' || (result.target === 'foot' && editing.key.startsWith('csd.'))}
      <p class="muted">To set opacity, put the alpha value first (#AARRGGBB).</p>
    {:else if result.target === 'wezterm' && editing.key === 'selection_fg'}
      <p class="muted">Set opacity to 0% to use the cell’s text color.</p>
    {:else if result.target === 'fuzzel'}
      <p class="muted">Use RRGGBBAA for Fuzzel. If you start with #, use #AARRGGBB.</p>
    {:else if isGtk(result.target)}
      <p class="muted">
        {result.target === 'gtk3'
          ? 'Use rgba() to set opacity.'
          : 'To set opacity, use #RRGGBBAA or rgba().'}
      </p>
    {:else if result.target === 'kde' || result.target === 'vicinae' || result.target === 'qt'}
      <p class="muted">To set opacity, put the alpha value first (#AARRGGBB).</p>
    {/if}
    {#if error}<p id={`${prefix}-error`} class="error-text" role="alert">{error}</p>{/if}
    <div class="color-source">
      {#each sources as path}<code>{path}</code>{:else}<span>Default color</span>{/each}
    </div>
  </form>
</section>
