import { motionPaused } from "./motion";

declare function switchEdition(): void;
declare function mountEditionImages(): void;

const root = document.documentElement;
const active = () => root.classList.contains("coffee");
let dive: typeof import("./dive") | undefined;
let busy = false;

async function startDive() {
  if (dive) dive.resume();
  else dive = await import("./dive");
}

// The old and new page occupy the same URL. Leave the other edition inert
// between switches, preserving its controls and the user's scroll interactions.
async function setEdition(enabled: boolean, clicked?: HTMLElement) {
  if (busy || enabled === active()) return;
  busy = true;
  const change = async () => {
    if (!enabled) dive?.suspend();
    root.classList.toggle("coffee", enabled);
    switchEdition();
    if (!enabled) mountEditionImages();
    if (clicked) {
      if (location.hash)
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
      scrollTo({ top: 0, behavior: "instant" });
      try {
        if (enabled) localStorage.setItem("ovenling.coffee", "true");
        else localStorage.removeItem("ovenling.coffee");
      } catch {
        /* The switch remains usable without storage. */
      }
    }
    if (enabled) await startDive();
    if (clicked)
      document
        .querySelector<HTMLElement>("[data-coffee-switch]")
        ?.focus({ preventScroll: true });
  };
  try {
    if (!clicked || motionPaused() || !document.startViewTransition) {
      await change();
      return;
    }
    const box = clicked.getBoundingClientRect();
    root.style.setProperty("--cup-x", box.left + box.width / 2 + "px");
    root.style.setProperty("--cup-y", box.top + box.height * 0.68 + "px");
    root.classList.add("brewing");
    const transition = document.startViewTransition(async () => {
      await change();
      const images = document.querySelectorAll<HTMLImageElement>("#top img");
      await Promise.race([
        Promise.allSettled([...images].map((img) => img.decode())),
        new Promise((resolve) => setTimeout(resolve, 450)),
      ]);
    });
    await transition.finished;
  } finally {
    root.classList.remove("brewing");
    busy = false;
  }
}
document.addEventListener("click", (e) => {
  const button = (e.target as Element).closest<HTMLElement>(
    "[data-coffee-switch]",
  );
  if (button) void setEdition(!active(), button);
});
if (active()) {
  busy = true;
  startDive().finally(() => {
    busy = false;
  });
}
function syncEdition() {
  try {
    void setEdition(localStorage.getItem("ovenling.coffee") === "true");
  } catch {
    /* Storage may be unavailable. */
  }
}
addEventListener("pageshow", (e) => {
  if (e.persisted) syncEdition();
});
addEventListener("storage", (e) => {
  if (!e.key || e.key === "ovenling.coffee") syncEdition();
});
