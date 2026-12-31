<script lang="ts">
  let {
    title,
    border,
    shadow = 'transparent',
    focused = false,
    radius = 8,
    borderWidth = 3,
    omitTopEdge = false,
    showContentTitle = true,
    children,
    inspect,
  }: {
    title: string;
    border: string;
    shadow?: string;
    focused?: boolean;
    radius?: number;
    borderWidth?: number;
    omitTopEdge?: boolean;
    showContentTitle?: boolean;
    children?: import('svelte').Snippet;
    inspect: () => void;
  } = $props();
</script>

<article
  class="decoration-window"
  class:focused
  class:omit-top-edge={omitTopEdge}
  style:--decoration-border={border}
  style:--decoration-shadow={shadow}
  style:--decoration-radius={`${radius}px`}
  style:--decoration-inner-radius={`${Math.max(0, radius - borderWidth)}px`}
  style:--decoration-width={`${borderWidth}px`}
>
  <button class="decoration-border" aria-label={`Edit ${title} border`} onclick={inspect}></button>
  <div class="decoration-content">
    {#if children}{@render children()}{/if}
    <div class="placeholder-content" aria-label={`${title} application content`}>
      {#if showContentTitle}<span class="placeholder-title">{title}</span>{/if}
      {#if title === 'Terminal'}<pre><span>~/projects</span> $ ls
colors  documents  images

$ <span class="placeholder-cursor">▌</span></pre>
      {:else}<div class="placeholder-files">
          <span>▱ Documents</span><span>▱ Images</span><span>▱ Downloads</span>
        </div>{/if}
    </div>
  </div>
</article>

<style>
  .decoration-window {
    position: relative;
    isolation: isolate;
    min-width: 0;
    height: 100%;
    padding: var(--decoration-width);
    border-radius: var(--decoration-radius);
    background: var(--decoration-border);
    box-shadow: 0 8px 24px var(--decoration-shadow);
  }
  .decoration-border {
    position: absolute;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    border: 0;
    border-radius: inherit;
    background: none;
    cursor: pointer;
  }
  .decoration-border:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 4px;
  }
  .decoration-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--decoration-inner-radius);
    background: #252a31;
    pointer-events: none;
  }
  .decoration-content :global(button) {
    pointer-events: auto;
  }
  .omit-top-edge {
    padding-top: 0;
  }
  .omit-top-edge,
  .omit-top-edge .decoration-content {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
  .placeholder-content {
    flex: 1;
    min-height: 90px;
    padding: 18px;
    color: #cbd0d6;
    background: #252a31;
    font: 11px/1.8 monospace;
    overflow: hidden;
  }
  .placeholder-title {
    display: block;
    color: #a4abb5;
    margin-bottom: 22px;
    font: 11px/1.4 system-ui;
  }
  pre {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    font: inherit;
    white-space: pre-wrap;
  }
  pre span {
    color: #98b6c9;
  }
  .placeholder-files {
    display: flex;
    flex-direction: column;
    gap: 13px;
    color: #b7bfc9;
  }
</style>
