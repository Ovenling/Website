<script lang="ts">
  import { FORMAT_LABELS, type Color, type ContrastCheck, type Conversion } from '../core/types';
  import type { ColorRepair } from '../core/repair';
  import NativeThemePreview from './NativeThemePreview.svelte';
  import { colorInspection } from './previews/color-inspection';

  let {
    result,
    inspect,
    split = $bindable(50),
    repair = null,
    repairCheck = null,
    liveColors,
  }: {
    result: Conversion;
    inspect: (key: string, background?: string) => void;
    split?: number;
    repair?: ColorRepair | null;
    repairCheck?: ContrastCheck | null;
    liveColors?: Record<string, Color>;
  } = $props();
  const hasOverrides = $derived(result.fields.some((field) => field.treatment === 'adjusted'));
  const colors = $derived(
    liveColors ??
      (repair
        ? Object.fromEntries(repair.changes.map((change) => [change.key, change.after]))
        : undefined),
  );
  let comparison: HTMLDivElement;
  let dragging = $state(false);
  let pointerId: number | null = null;
  let pointerOffset = 0;

  function setSplit(value: number) {
    split = Math.max(0, Math.min(100, value));
  }
  function startDrag(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    const control = event.currentTarget as HTMLButtonElement;
    const bounds = comparison.getBoundingClientRect();
    pointerOffset = event.clientX - (bounds.left + (bounds.width * split) / 100);
    pointerId = event.pointerId;
    control.setPointerCapture(event.pointerId);
    control.focus({ preventScroll: true });
    dragging = true;
    event.preventDefault();
  }
  function moveDrag(event: PointerEvent) {
    if (event.pointerId !== pointerId) return;
    const bounds = comparison.getBoundingClientRect();
    if (bounds.width)
      setSplit(((event.clientX - pointerOffset - bounds.left) / bounds.width) * 100);
  }
  function stopDrag(event: PointerEvent) {
    if (event.pointerId !== pointerId) return;
    if (event.type === 'pointerup') moveDrag(event);
    pointerId = null;
    dragging = false;
    const control = event.currentTarget as HTMLButtonElement;
    if (control.hasPointerCapture(event.pointerId)) control.releasePointerCapture(event.pointerId);
  }
  function dividerKeys(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = event.shiftKey ? 10 : 1;
    const next = {
      ArrowLeft: split - step,
      ArrowDown: split - step,
      ArrowRight: split + step,
      ArrowUp: split + step,
      PageDown: split - 10,
      PageUp: split + 10,
      Home: 0,
      End: 100,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSplit(next);
  }
  function revealFocusedColor(event: FocusEvent) {
    // Keep keyboard inspection visible when its control lies on the original side.
    if (
      hasOverrides &&
      event.target instanceof HTMLElement &&
      event.target.matches(':focus-visible')
    ) {
      const bounds = comparison.getBoundingClientRect();
      const left = event.target.getBoundingClientRect().left;
      if (bounds.width) setSplit(Math.min(split, ((left - bounds.left - 4) / bounds.width) * 100));
    }
  }
</script>

<div class="preview-stage">
  <div class="preview-caption">
    <span class="eyebrow">{FORMAT_LABELS[result.target].toUpperCase()}</span>
    <span class="approximation">{repair ? 'Repair preview' : 'Approximate preview'}</span>
  </div>
  {#if hasOverrides}<div class="comparison-labels">
      <button class="quiet-button" aria-label="Show original colors" onclick={() => setSplit(100)}
        >Original</button
      >
      <span>Drag to compare</span>
      <button class="quiet-button" aria-label="Show current colors" onclick={() => setSplit(0)}
        >Current</button
      >
    </div>{/if}
  <div
    class="preview-comparison"
    class:has-comparison={hasOverrides}
    class:repair-preview={!!repair}
    class:live-preview={!!liveColors}
    class:dragging
    bind:this={comparison}
    style:--preview-split={`${repair || liveColors ? 0 : split}%`}
  >
    <div class="preview-layers">
      {#if hasOverrides}<div class="preview-layer preview-original" aria-hidden="true" inert>
          <NativeThemePreview {result} {inspect} original />
        </div>{/if}
      <div
        class="preview-layer preview-current"
        onfocusin={revealFocusedColor}
        use:colorInspection={inspect}
      >
        <NativeThemePreview {result} {inspect} {colors} repairCheck={repair ? repairCheck : null} />
      </div>
    </div>
    {#if hasOverrides}<button
        type="button"
        class="preview-divider"
        class:at-edge={split === 0 || split === 100}
        role="slider"
        aria-label="Preview color comparison"
        aria-describedby="comparison-help"
        aria-orientation="horizontal"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${Math.round(split)}% original colors, ${100 - Math.round(split)}% current colors`}
        title="Drag or use the arrow keys to compare colors. Press Home for current colors or End for original colors."
        onpointerdown={startDrag}
        onpointermove={moveDrag}
        onpointerup={stopDrag}
        onpointercancel={stopDrag}
        onlostpointercapture={stopDrag}
        onkeydown={dividerKeys}
      >
        <span class="divider-handle" aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
          </svg>
        </span>
      </button>{/if}
  </div>
  {#if hasOverrides}<p class="preview-footnote" id="comparison-help">
      Original shows the converted theme before your edits. Click a color under Current to edit it.
      Fonts and effects may look different in the app.
    </p>{/if}
</div>
