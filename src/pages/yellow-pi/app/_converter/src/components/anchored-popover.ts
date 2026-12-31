// Popovers remain in the document's theme context, but use the top layer so
// sticky panels cannot clip them. Reposition when any scroll container moves.
export function positionPopover(panel: HTMLElement, anchor: HTMLElement) {
  if (!panel.matches(':popover-open')) return;
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  const width = viewport?.width ?? document.documentElement.clientWidth;
  const height = viewport?.height ?? document.documentElement.clientHeight;
  const bounds = anchor.getBoundingClientRect();
  panel.style.maxWidth = `${Math.max(0, width - 16)}px`;
  panel.style.setProperty('--popover-max-height', `${Math.max(0, height - 16)}px`);
  const popup = panel.getBoundingClientRect();
  const x = bounds.left;
  const below = bounds.bottom + 8;
  const above = bounds.top - popup.height - 8;
  const y = below + popup.height <= top + height - 8 || above < top + 8 ? below : above;
  panel.style.left = `${Math.max(left + 8, Math.min(x, left + width - popup.width - 8))}px`;
  panel.style.top = `${Math.max(top + 8, Math.min(y, top + height - popup.height - 8))}px`;
}

export function anchoredPopover(panel: HTMLElement, getAnchor: () => HTMLElement) {
  const position = () => {
    const anchor = getAnchor();
    if (anchor) positionPopover(panel, anchor);
  };
  panel.addEventListener('toggle', position);
  window.addEventListener('resize', position);
  window.addEventListener('scroll', position, true);
  window.visualViewport?.addEventListener('resize', position);
  window.visualViewport?.addEventListener('scroll', position);
  const observer = new ResizeObserver(position);
  observer.observe(panel);
  const anchor = getAnchor();
  if (anchor) observer.observe(anchor);
  return {
    destroy() {
      observer.disconnect();
      panel.removeEventListener('toggle', position);
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      window.visualViewport?.removeEventListener('resize', position);
      window.visualViewport?.removeEventListener('scroll', position);
    },
  };
}
