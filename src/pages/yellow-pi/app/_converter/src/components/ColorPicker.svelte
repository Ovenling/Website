<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { sameColor, toCss } from '../core/color';
  import type { Color } from '../core/types';
  import { anchoredPopover, positionPopover } from './anchored-popover';
  import { clampUnit, fromHsv, toHsv, type Hsv } from './picker-color';

  let {
    color,
    allowOpacity = false,
    disabled = false,
    label = 'Choose color',
    dialogLabel = 'Color picker',
    preview,
    commit,
  }: {
    color: Color;
    allowOpacity?: boolean;
    disabled?: boolean;
    label?: string;
    dialogLabel?: string;
    preview: (color: Color | null) => void;
    commit: (color: Color) => void;
  } = $props();
  const id = $props.id();
  let trigger: HTMLButtonElement, popup: HTMLDivElement;
  let open = $state(false),
    hsv = $state<Hsv>(toHsv(untrack(() => color))),
    alpha = $state(untrack(() => (allowOpacity ? color.a : 1)));
  type Control = 'plane' | 'hue' | 'alpha';
  let gesture = $state<{ before: Color; hsv: Hsv; alpha: number } | null>(null);
  let pointer: { id: number; element: HTMLElement; kind: Control } | null = null;
  const hueColor = $derived(toCss(fromHsv({ h: hsv.h, s: 1, v: 1 })));
  const opaqueColor = $derived(toCss(fromHsv(hsv)));
  $effect(() => {
    const next = color;
    if (!gesture) {
      hsv = toHsv(
        next,
        untrack(() => hsv.h),
      );
      alpha = allowOpacity ? next.a : 1;
    }
  });
  onDestroy(() => {
    if (gesture) cancel();
  });

  function begin() {
    gesture ??= { before: { ...color }, hsv: { ...hsv }, alpha };
  }
  function update(next: Hsv, opacity = alpha) {
    hsv = { h: Math.max(0, Math.min(360, next.h)), s: clampUnit(next.s), v: clampUnit(next.v) };
    alpha = allowOpacity ? clampUnit(opacity) : 1;
    preview(fromHsv(hsv, alpha));
  }
  function releasePointer() {
    const previous = pointer;
    pointer = null;
    if (previous?.element.hasPointerCapture(previous.id))
      previous.element.releasePointerCapture(previous.id);
  }
  function finish() {
    if (!gesture) return;
    const before = gesture.before;
    const next = fromHsv(hsv, alpha);
    gesture = null;
    releasePointer();
    // Only releasing a changed gesture commits. Pointer moves never touch history.
    if (sameColor(before, next)) preview(null);
    else commit(next);
  }
  function cancel() {
    if (!gesture) return;
    hsv = gesture.hsv;
    alpha = gesture.alpha;
    gesture = null;
    releasePointer();
    preview(null);
  }
  function move(event: PointerEvent) {
    if (!pointer || event.pointerId !== pointer.id) return;
    const bounds = pointer.element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = clampUnit((event.clientX - bounds.left) / bounds.width);
    const y = clampUnit((event.clientY - bounds.top) / bounds.height);
    if (pointer.kind === 'alpha') update(hsv, x);
    else update(pointer.kind === 'plane' ? { ...hsv, s: x, v: 1 - y } : { ...hsv, h: x * 360 });
  }
  function start(event: PointerEvent, kind: Control) {
    if (!event.isPrimary || event.button !== 0 || disabled || pointer) return;
    const element = event.currentTarget as HTMLElement;
    element.focus({ preventScroll: true });
    begin();
    pointer = { id: event.pointerId, element, kind };
    element.setPointerCapture(event.pointerId);
    event.preventDefault();
    move(event);
  }
  function stop(event: PointerEvent) {
    if (event.pointerId !== pointer?.id) return;
    move(event);
    finish();
  }
  function keys(event: KeyboardEvent, kind: Control) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      cancel();
      return;
    }
    if (
      ![
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
        'PageUp',
        'PageDown',
      ].includes(event.key)
    )
      return;
    event.preventDefault();
    if (disabled || pointer) return;
    begin();
    const step = event.shiftKey || event.key.startsWith('Page') ? 10 : 1;
    const direction = ['ArrowLeft', 'ArrowDown', 'PageDown'].includes(event.key) ? -1 : 1;
    if (kind === 'alpha')
      update(
        hsv,
        event.key === 'Home' ? 0 : event.key === 'End' ? 1 : alpha + (direction * step) / 100,
      );
    else if (kind === 'hue')
      update({
        ...hsv,
        h: event.key === 'Home' ? 0 : event.key === 'End' ? 360 : hsv.h + direction * step,
      });
    else if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key))
      update({
        ...hsv,
        s: event.key === 'Home' ? 0 : event.key === 'End' ? 1 : hsv.s + (direction * step) / 100,
      });
    else update({ ...hsv, v: hsv.v + (direction * step) / 100 });
  }
  function keyup(event: KeyboardEvent) {
    if (
      !pointer &&
      [
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Home',
        'End',
        'PageUp',
        'PageDown',
      ].includes(event.key)
    )
      finish();
  }
  function close() {
    cancel();
    popup.hidePopover();
    trigger.focus({ preventScroll: true });
  }
</script>

<svelte:window onblur={cancel} />
<button
  type="button"
  class="picker-swatch"
  bind:this={trigger}
  {disabled}
  aria-label={label}
  title={label}
  aria-haspopup="dialog"
  aria-expanded={open}
  aria-controls={id}
  style:--swatch-color={toCss(color)}
  onclick={() => {
    if (open) close();
    else {
      popup.showPopover();
      positionPopover(popup, trigger);
      popup.querySelector<HTMLElement>('[role="slider"]')?.focus({ preventScroll: true });
    }
  }}><span aria-hidden="true"></span></button
>
<div
  {id}
  bind:this={popup}
  class="color-picker"
  popover="auto"
  role="dialog"
  aria-label={dialogLabel}
  use:anchoredPopover={() => trigger}
  ontoggle={(event) => {
    open = event.newState === 'open';
    if (!open) cancel();
  }}
  onkeydown={(event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }}
  tabindex="-1"
>
  <div class="picker-heading">
    <span>Choose color</span><button
      class="quiet-button"
      type="button"
      aria-label="Close color picker"
      onclick={close}>×</button
    >
  </div>
  <div
    class="picker-plane"
    role="slider"
    tabindex="0"
    aria-label="Saturation and brightness"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow={Math.round(hsv.s * 100)}
    aria-valuetext={`${Math.round(hsv.s * 100)}% saturation, ${Math.round(hsv.v * 100)}% brightness`}
    aria-describedby={`${id}-keys`}
    style:--hue-color={hueColor}
    onpointerdown={(event) => start(event, 'plane')}
    onpointermove={move}
    onpointerup={stop}
    onpointercancel={cancel}
    onlostpointercapture={() => {
      if (pointer) cancel();
    }}
    onkeydown={(event) => keys(event, 'plane')}
    onkeyup={keyup}
    onblur={() => {
      if (!pointer) finish();
    }}
  >
    <span
      class="picker-thumb"
      style:left={`${hsv.s * 100}%`}
      style:top={`${(1 - hsv.v) * 100}%`}
      style:background={toCss(fromHsv(hsv))}
    ></span>
  </div>
  <div class="picker-hue-row">
    <span id={`${id}-hue`}>Hue</span>
    <div
      class="picker-hue"
      role="slider"
      tabindex="0"
      aria-labelledby={`${id}-hue`}
      aria-valuemin="0"
      aria-valuemax="360"
      aria-valuenow={Math.round(hsv.h)}
      aria-valuetext={`${Math.round(hsv.h)} degrees`}
      onpointerdown={(event) => start(event, 'hue')}
      onpointermove={move}
      onpointerup={stop}
      onpointercancel={cancel}
      onlostpointercapture={() => {
        if (pointer) cancel();
      }}
      onkeydown={(event) => keys(event, 'hue')}
      onkeyup={keyup}
      onblur={() => {
        if (!pointer) finish();
      }}
    >
      <span class="picker-thumb" style:left={`${hsv.h / 3.6}%`} style:background={hueColor}></span>
    </div>
  </div>
  {#if allowOpacity}
    <div class="picker-opacity-heading">
      <span id={`${id}-opacity`}>Opacity</span><span>{Math.round(alpha * 100)}%</span>
    </div>
    <div
      class="picker-opacity"
      role="slider"
      tabindex="0"
      aria-labelledby={`${id}-opacity`}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.round(alpha * 100)}
      aria-valuetext={`${Math.round(alpha * 100)}% opacity`}
      style:--opaque-color={opaqueColor}
      onpointerdown={(event) => start(event, 'alpha')}
      onpointermove={move}
      onpointerup={stop}
      onpointercancel={cancel}
      onlostpointercapture={() => {
        if (pointer) cancel();
      }}
      onkeydown={(event) => keys(event, 'alpha')}
      onkeyup={keyup}
      onblur={() => {
        if (!pointer) finish();
      }}
    >
      <span
        class="picker-thumb"
        style:left={`${alpha * 100}%`}
        style:background={toCss(fromHsv(hsv, alpha))}
      ></span>
    </div>
  {/if}
  <span id={`${id}-keys`} class="sr-only"
    >Use the left and right arrow keys for saturation and the up and down arrows for brightness.
    Hold Shift for larger steps. Press Escape to cancel a drag.</span
  >
</div>

<style>
  .picker-swatch {
    width: 46px;
    height: 46px;
    flex: 0 0 46px;
    padding: 0;
    overflow: hidden;
    background: repeating-conic-gradient(#fff 0% 25%, #ccc 0% 50%) 0 0 / 12px 12px;
  }
  .picker-swatch:hover:not(:disabled) {
    filter: none;
  }
  .picker-swatch span {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--swatch-color);
  }
  .color-picker {
    position: fixed;
    inset: auto;
    margin: 0;
    width: 270px;
    max-height: var(--popover-max-height, calc(100dvh - 16px));
    padding: 14px;
    overflow: auto;
    border: 1px solid var(--rule);
    border-radius: 10px;
    background: var(--paper);
    color: var(--ink);
    box-shadow: 0 12px 36px #0004;
  }
  .picker-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: -4px -4px 10px 0;
    font-size: 12px;
    font-weight: 600;
  }
  .picker-heading button {
    font-size: 20px;
    padding: 0;
    width: 28px;
    height: 28px;
    min-height: 0;
  }
  .picker-plane {
    position: relative;
    height: 176px;
    border-radius: 5px;
    background:
      linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent),
      var(--hue-color);
  }
  .picker-plane,
  .picker-hue,
  .picker-opacity {
    touch-action: none;
    user-select: none;
    cursor: crosshair;
  }
  .picker-thumb {
    pointer-events: none;
    position: absolute;
    width: 14px;
    height: 14px;
    border: 2px solid white;
    border-radius: 50%;
    box-shadow: 0 0 0 1px #0009;
    transform: translate(-50%, -50%);
  }
  .picker-hue-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 20px;
    margin-bottom: 4px;
    padding-right: 2px;
    font-size: 11px;
  }
  .picker-hue {
    flex: 1;
    position: relative;
    height: 12px;
    border-radius: 8px;
    background: linear-gradient(to right, red, #ff0, #0f0, #0ff, #00f, #f0f, red);
  }
  .picker-opacity-heading {
    display: flex;
    justify-content: space-between;
    margin: 18px 0 10px;
    font-size: 11px;
  }
  .picker-opacity {
    position: relative;
    height: 12px;
    border-radius: 8px;
    margin-bottom: 5px;
    background:
      linear-gradient(to right, transparent, var(--opaque-color)),
      repeating-conic-gradient(#fff 0% 25%, #ccc 0% 50%) 0 0 / 12px 12px;
  }
  .picker-hue .picker-thumb,
  .picker-opacity .picker-thumb {
    top: 50%;
  }
</style>
