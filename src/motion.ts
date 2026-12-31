const root = document.documentElement;
const key = root.dataset.motionKey!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export function motionPaused() {
  return root.classList.contains("motion-paused") || reduced.matches;
}

// Only explicit pauses are persisted. OS preferences and storage events are read-only.
export function bindMotion(
  button: HTMLButtonElement,
  update: (stop: boolean) => void,
) {
  let stopped: boolean;
  function apply(stop: boolean) {
    if (stop === stopped) return;
    stopped = stop;
    const label = stop ? "Continue motion" : "Pause motion";
    button.setAttribute("aria-label", label);
    button.title = label;
    update(stop);
  }
  function sync() {
    try {
      root.classList.toggle(
        "motion-paused",
        localStorage.getItem(key) === "true",
      );
    } catch {
      /* Keep the in-memory preference when storage is unavailable. */
    }
    apply(motionPaused());
  }
  button.hidden = false;
  button.onclick = () => {
    const stop = !stopped;
    root.classList.toggle("motion-paused", stop);
    try {
      if (stop) localStorage.setItem(key, "true");
      else localStorage.removeItem(key);
    } catch {
      /* The button still controls this document. */
    }
    apply(stop);
  };
  addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) sync();
  });
  addEventListener("pageshow", (event) => {
    if (event.persisted) sync();
  });
  reduced.addEventListener("change", sync);
  sync();
}
