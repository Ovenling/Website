export interface PreviewColorLayer {
  color?: string | null;
  background?: string | null;
}

// Layers are ordered from the clicked element out to the preview surface.
// An empty background explicitly marks a surface without an editable backdrop.
export function previewColorTarget(layers: PreviewColorLayer[]) {
  const foreground = layers.find((layer) => layer.color)?.color;
  if (!foreground) return undefined;
  const background = layers.find((layer) => layer.background != null)?.background;
  return {
    foreground,
    background: background && background !== foreground ? background : undefined,
  };
}

export function colorInspection(
  node: HTMLElement,
  inspect: (key: string, background?: string) => void,
) {
  function target(event: MouseEvent | KeyboardEvent) {
    const layers: PreviewColorLayer[] = [];
    for (const element of event.composedPath()) {
      if (element === node) break;
      if (!(element instanceof Element)) continue;
      const hover = element.matches(':hover') || !!element.closest('.repair-hover');
      layers.push({
        color:
          (hover && element.getAttribute('data-preview-hover-color')) ||
          element.getAttribute('data-preview-color'),
        background:
          (hover ? element.getAttribute('data-preview-hover-background') : null) ??
          element.getAttribute('data-preview-background'),
      });
    }
    return previewColorTarget(layers);
  }
  function click(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0) return;
    const colors = target(event);
    if (!colors) return;
    event.preventDefault();
    event.stopPropagation();
    inspect(colors.foreground, colors.background);
  }
  function keydown(event: KeyboardEvent) {
    // Real buttons keep their native Enter/Space activation. Custom button roles
    // use the same color pair as a pointer click.
    if (
      event.defaultPrevented ||
      !['Enter', ' '].includes(event.key) ||
      !(event.target instanceof HTMLElement) ||
      !event.target.matches('button[data-preview-color], [role="button"][data-preview-color]') ||
      event.target.matches('button')
    )
      return;
    const colors = target(event);
    if (!colors) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) inspect(colors.foreground, colors.background);
  }
  node.addEventListener('click', click, true);
  node.addEventListener('keydown', keydown);
  return {
    update(next: typeof inspect) {
      inspect = next;
    },
    destroy() {
      node.removeEventListener('click', click, true);
      node.removeEventListener('keydown', keydown);
    },
  };
}
