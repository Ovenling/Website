// Sample the story once per scroll frame before applying any visual changes.
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const select = <T extends HTMLElement = HTMLElement>(query: string) =>
  document.querySelector<T>(query);
const list = (query: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(query));

export function setupStories() {
  const markers = list(
    "main section, .proof-strip, .track-bed, .sign-reprise, .pin-controls > div, .pantry-recipe li, .cookie-guide li, .cake-reference > div, .print-proof, .feature-beat, .theme-grid li, .return-scene, .editing-bench, .cake-process > div, .color-score dl > div, .yellow-guide li, .toast-steps li, .notebook-links > div",
  );
  const features = list(".feature-beat");
  const dial = select(".flower");
  const spokes = list(".flower a");
  const pins = list(".pin-deck img");
  const strip = select(".toast-features .gallery-run");
  const signs = select(".toast-features dl");
  const lights = list(".sign-lights span");
  const bench = select(".editing-bench");
  const playhead = select<HTMLInputElement>(".playhead");
  const paintbox = select(".paintbox");
  const wide = matchMedia("(min-width: 860px) and (min-height: 650px)");
  let moving = false,
    frame = 0,
    scrubbing = false;

  function seek(value: number) {
    if (!bench || !playhead) return;
    playhead.value = String(Math.round(value * 100));
    bench.style.setProperty("--frame-time", String(value));
  }
  if (playhead) {
    playhead.hidden = false;
    playhead.oninput = () => {
      scrubbing = true;
      seek(playhead.valueAsNumber / 100);
    };
    playhead.onblur = () => {
      scrubbing = false;
    };
    seek(2);
  }
  if (paintbox) {
    paintbox.hidden = false;
    paintbox.addEventListener("change", (event) => {
      document.body.dataset.pigment = (event.target as HTMLInputElement).value;
    });
  }
  // When tabbing through the marquee, bring the focused sign into view.
  strip?.addEventListener("focusin", (event) => {
    const link = event.target as HTMLElement;
    if (!moving || !wide.matches || !link.matches(":focus-visible")) return;
    const item = link.closest<HTMLElement>(".feature-beat");
    if (!item || !signs) return;
    const distance = strip.offsetHeight - signs.offsetHeight;
    const fraction = features.indexOf(item) / (features.length - 1);
    scrollBy({
      top: strip.getBoundingClientRect().top - 75 + fraction * distance,
      behavior: "instant",
    });
  });
  function render() {
    frame = 0;
    const h = innerHeight;
    // Read untransformed layout boxes so folding and rotating a panel can't
    // feed back into its own progress on the next frame.
    const geometry = markers.map((el) => {
      let top = -scrollY;
      for (
        let node: HTMLElement | null = el;
        node;
        node = node.offsetParent as HTMLElement | null
      )
        top += node.offsetTop;
      const height = el.offsetHeight;
      return { top, height, bottom: top + height };
    });
    const reels = strip && signs && moving && wide.matches;
    const run = strip?.getBoundingClientRect();
    const trackWidth = signs?.clientWidth ?? 0;
    const pitch = reels ? features[1].offsetLeft - features[0].offsetLeft : 0;
    const first = features[0]?.offsetWidth ?? 0;
    const travel =
      reels && run
        ? clamp((75 - run.top) / Math.max(1, run.height - signs.offsetHeight))
        : 0;
    let nearest = 0,
      turn = 0,
      min = Infinity;
    for (let i = 0; i < markers.length; i++) {
      const el = markers[i],
        rect = geometry[i];
      if (!rect.height) continue;
      const progress = clamp((h - rect.top) / (h + rect.height));
      const enter = clamp((rect.top - h * 0.47) / (h * 0.53));
      if (moving && rect.bottom >= -h * 0.25 && rect.top <= h * 1.25) {
        el.style.setProperty("--journey", progress.toFixed(4));
        el.style.setProperty("--entry", enter.toFixed(4));
        if (el === bench && !scrubbing)
          seek(4 * clamp((progress - 0.28) / 0.44));
      }
      if (el.classList.contains("feature-beat")) {
        const center = rect.top + rect.height / 2 - h * 0.52;
        const offset = Math.abs(center);
        if (dial) turn += clamp(0.5 - center / (rect.height + h * 0.12));
        if (offset < min) {
          min = offset;
          nearest = features.indexOf(el);
        }
      }
    }
    if (reels) {
      const place = travel * (features.length - 1);
      signs.style.setProperty(
        "--pan",
        trackWidth / 2 - first / 2 - place * pitch + "px",
      );
      features.forEach((el, i) =>
        el.style.setProperty(
          "--distance",
          String(Math.min(1, Math.abs(i - place))),
        ),
      );
      lights.forEach((el, i) =>
        el.classList.toggle("lit", i === Math.round(place)),
      );
    }
    if (dial) {
      dial.style.setProperty("--step", moving ? String(turn) : "0");
      spokes.forEach((link, i) =>
        link.toggleAttribute("data-selected", i === nearest && min < h * 0.65),
      );
    }
    if (moving || !pins.some((img) => img.classList.contains("on-top")))
      pins.forEach((img, i) => img.classList.toggle("on-top", nearest === i));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("pageshow", schedule);
  document.addEventListener("change", schedule);
  document.fonts.ready.then(schedule);
  return (stop: boolean) => {
    // Keep the same sign under the reader when switching to a static gallery.
    const before = strip?.getBoundingClientRect();
    const current = lights.findIndex((light) =>
      light.classList.contains("lit"),
    );
    const within =
      before && before.top < innerHeight / 2 && before.bottom > innerHeight / 2;
    const anchor =
      before && before.bottom <= innerHeight / 2 ? before.bottom : null;
    const changed = moving === stop;
    moving = !stop;
    document.body.classList.toggle("story-motion", moving);
    if (stop) {
      for (const el of markers) {
        el.style.removeProperty("--journey");
        el.style.removeProperty("--entry");
      }
    }
    if (strip && signs && changed && wide.matches) {
      if (anchor !== null) {
        scrollBy({
          top: strip.getBoundingClientRect().bottom - anchor,
          behavior: "instant",
        });
      } else if (within && stop && current >= 0) {
        features[current].scrollIntoView({
          block: "center",
          behavior: "instant",
        });
      } else if (within && !stop && current >= 0) {
        scrollBy({
          top:
            strip.getBoundingClientRect().top -
            75 +
            (current / (features.length - 1)) *
              (strip.offsetHeight - signs.offsetHeight),
          behavior: "instant",
        });
      }
    }
    render();
  };
}
