const select = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const cookie = select("#cookie-cutter");
const press = select<HTMLButtonElement>(".press");
const wheel = select(".wheel");
const toggle = select<HTMLButtonElement>(".wheel button");
const scrub = select<HTMLInputElement>(".stack input");
const opacity = select<HTMLInputElement>(".roll input");
const message = select<HTMLFormElement>(".popper");
const cutter = select<HTMLImageElement>(".press img");
let stamped = false;
let manual = false;

const kitchen = select("#projects");
const smooth = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

// Use the natural positions of the artwork, independent of its animated transform.
const scenes = Array.from(kitchen.querySelectorAll("article"), (chapter) => ({
  chapter,
  art: chapter.querySelector<HTMLElement>(".art")!,
  stage: chapter.querySelector<HTMLElement>(".stage")!,
  paper: getComputedStyle(chapter).getPropertyValue("--paper"),
}));

// Cut through the shared backdrop, keeping both sets of controls outside the mask.
function punch(progress: number, rotation: number) {
  const backdrop = document.body.classList.contains("playing")
    ? kitchen
    : cookie;
  if (progress <= 0) {
    backdrop.style.removeProperty("--portal");
    return;
  }
  // Trace the metal band in the source image. The transparent opening shows
  // through, while the opaque rim conceals the edge of the cut.
  const rim = [
    [35, 216],
    [40, 193],
    [156, 148],
    [202, 40],
    [223, 25],
    [244, 32],
    [313, 114],
    [330, 125],
    [418, 114],
    [446, 125],
    [454, 147],
    [395, 249],
    [390, 266],
    [431, 354],
    [418, 387],
    [277, 364],
    [182, 429],
    [151, 416],
    [135, 301],
    [35, 216],
  ];
  const box = cutter.getBoundingClientRect();
  const angle = (rotation * Math.PI) / 180;
  const w = cutter.naturalWidth || 480,
    h = cutter.naturalHeight || 460;
  const scale =
    (progress * box.width) /
    (w * Math.abs(Math.cos(angle)) + h * Math.abs(Math.sin(angle)));
  const cx = box.left + box.width / 2;
  const cy =
    box.top +
    box.height / 2 -
    (backdrop === cookie
      ? cookie.getBoundingClientRect().top
      : Math.max(0, kitchen.getBoundingClientRect().top));
  const points = rim.map(([x, y]) => {
    x -= w / 2;
    y -= h / 2;
    return (
      cx +
      scale * (x * Math.cos(angle) - y * Math.sin(angle)) +
      "px " +
      (cy + scale * (x * Math.sin(angle) + y * Math.cos(angle))) +
      "px"
    );
  });
  backdrop.style.setProperty(
    "--portal",
    "polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0," + points.join(",") + ")",
  );
}

export function updateKitchen(paused: boolean) {
  if (paused && !manual) scrub.value = "50";
  const rects = scenes.map(({ chapter }) => chapter.getBoundingClientRect());
  const height = innerHeight;
  const current = Math.max(
    0,
    rects.filter((rect) => rect.top <= height / 2).length - 1,
  );
  const boundary = rects.findIndex(
    (rect, i) => i > 0 && rect.top > 0 && rect.top < height,
  );
  const next = paused || boundary < 0 ? current : boundary;
  const prev = paused || boundary < 0 ? current : boundary - 1;
  const t = next === prev ? 0 : smooth(1 - rects[next].top / height);
  const arc = Math.sin(t * Math.PI);
  const centers = [prev, next].map((i) => {
    const { art, stage } = scenes[i];
    return {
      x: stage.offsetLeft + art.offsetLeft + art.offsetWidth / 2,
      y: art.offsetTop + art.offsetHeight / 2,
    };
  });
  const dx = centers[1].x - centers[0].x;
  const dy = centers[1].y - centers[0].y;
  const direction = prev % 2 === 0 ? 1 : -1;
  const stacked = centers[0].x === centers[1].x;
  const bend = Math.min(height, innerWidth) * (stacked ? -0.12 : 0.07) * arc;
  const folding = scenes[prev].chapter.id === "parchment";
  const portal = scenes[prev].chapter === cookie;
  const shelf =
    scenes[prev].chapter.id === "pantry" ||
    scenes[next].chapter.id === "pantry";
  const turn = folding ? 11 : direction * (shelf ? 16 : 48);
  // The next object grows in front of its predecessor before the latter recedes.
  const cover = smooth((t - 0.28) / 0.37);
  const recede = smooth((t - 0.38) / 0.31);
  kitchen.style.setProperty("--from", scenes[prev].paper);
  kitchen.style.setProperty("--to", scenes[next].paper);
  kitchen.style.setProperty("--mix", t * 100 + "%");
  kitchen.style.setProperty("--light", centers[0].x + dx * t + "px");

  scenes.forEach(({ chapter, stage }, i) => {
    chapter.toggleAttribute("data-current", i === current);
    // Reset stale transforms after a fast scroll or direct anchor jump.
    if (paused || (i !== prev && i !== next)) {
      if (chapter.hasAttribute("data-active")) {
        chapter.removeAttribute("data-active");
        chapter.removeAttribute("data-readable");
        stage.removeAttribute("style");
      }
      return;
    }
    chapter.toggleAttribute("data-active", true);
    const rect = rects[i];
    const entering = i === next && next !== prev;
    const arrive = entering ? 1 - t : 0;
    const depart = entering ? 0 : t;
    const shift = depart - arrive;
    const run = Math.max(1, rect.height - height);
    const progress = clamp(-rect.top / run);
    const style = stage.style;
    // Counteract the native scroll only while two scenes share the stage.
    const lift = entering
      ? -rect.top
      : next === prev
        ? 0
        : height - rect.bottom;
    style.setProperty("--lift", lift + "px");
    style.setProperty("--progress", String(progress));
    style.setProperty("--arrive", String(arrive));
    style.setProperty("--depart", String(depart));
    if (chapter.id === "toast") {
      // Wait until the toaster arrives, then spring up and settle.
      const rise = smooth((0.3 - arrive) / 0.18);
      const settle = smooth((0.12 - arrive) / 0.12);
      style.setProperty("--toast-rise", String(1.26 * rise - 0.26 * settle));
    }
    style.setProperty(
      "--travel-x",
      dx * shift + direction * bend * 0.32 + "px",
    );
    style.setProperty("--travel-y", dy * shift - bend + "px");
    style.setProperty("--turn", turn * shift + "deg");
    const zoom = folding
      ? 1
      : entering
        ? cover * (1 + arc * (shelf ? 0.04 : 0.32))
        : portal
          ? 1 + arc * 0.46
          : (1 - recede * 0.92) * (1 + arc * 0.14);
    const alpha = folding
      ? entering
        ? smooth((t - 0.45) / 0.18)
        : 1 - smooth((t - 0.34) / 0.14)
      : entering
        ? smooth((t - 0.28) / 0.1)
        : 1 - smooth((t - 0.5) / 0.18);
    style.setProperty("--zoom", String(zoom));
    style.setProperty("--art-alpha", String(alpha));
    const readable = 1 - smooth(Math.abs(shift) / 0.34);
    style.setProperty("--copy-alpha", String(readable));
    chapter.toggleAttribute("data-readable", readable > 0.25);
    if (chapter.id === "layercake" && !manual)
      scrub.value = String(Math.round(progress * 100));
  });
  // The bun emerges through the moving star, which closes as the wheel opens.
  const hole = portal ? Math.max(stamped ? 1 - t : 0, arc ** 3 * 3.4) : 0;
  punch(hole, turn * t);
}
export function setupKitchen(refresh: () => void) {
  // Keyboard navigation can cross a boundary without a scroll gesture.
  kitchen.addEventListener("focusin", (event) => {
    const target = event.target as HTMLElement;
    const chapter = target.closest("article");
    if (
      document.body.classList.contains("playing") &&
      chapter &&
      target.matches(":focus-visible") &&
      !target.closest(".preview") &&
      (!chapter.hasAttribute("data-current") ||
        Number(
          chapter
            .querySelector<HTMLElement>(".stage")!
            .style.getPropertyValue("--copy-alpha"),
        ) < 0.9)
    ) {
      chapter.scrollIntoView({ behavior: "instant", block: "start" });
      refresh();
    }
  });
  press.onclick = () => {
    stamped = !stamped;
    cookie.classList.toggle("punched", stamped);
    press.querySelector("span")!.textContent = stamped ? "Reset" : "Cut a star";
    press.setAttribute("aria-pressed", String(stamped));
    refresh();
  };
  const caption = wheel.querySelector("output")!;
  toggle.onclick = () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    caption.textContent = open ? "Pick an app" : "Open menu";
  };
  const spokes = [...wheel.querySelectorAll("a")];
  let target: HTMLAnchorElement | undefined;
  toggle.onpointerdown = (event) => {
    if (event.button !== 0 || toggle.getAttribute("aria-expanded") !== "true")
      return;
    toggle.setPointerCapture(event.pointerId);
  };
  toggle.onpointermove = (event) => {
    if (!toggle.hasPointerCapture(event.pointerId)) return;
    const rect = wheel.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.top - rect.height / 2;
    const distance = Math.hypot(dx, dy) / rect.width;
    // Spokes start at twelve o'clock and run clockwise.
    const sector = Math.round(
      (Math.atan2(dx, -dy) * spokes.length) / (2 * Math.PI),
    );
    target?.classList.remove("aimed");
    target =
      distance > 0.21 && distance < 0.62
        ? spokes[(sector + spokes.length) % spokes.length]
        : undefined;
    target?.classList.add("aimed");
    caption.textContent = target?.title ?? "Pick an app";
  };
  toggle.onpointerup = () => target?.click();
  toggle.onlostpointercapture = () => {
    target?.classList.remove("aimed");
    target = undefined;
    caption.textContent =
      toggle.getAttribute("aria-expanded") === "true"
        ? "Pick an app"
        : "Open menu";
  };
  for (const link of spokes) {
    link.onpointerenter = link.onfocus = () => {
      caption.textContent = link.title;
    };
    link.onpointerleave = link.onblur = () => {
      caption.textContent = "Pick an app";
    };
  }
  scrub.oninput = () => {
    manual = true;
    select(".stack").style.setProperty(
      "--split",
      String(scrub.valueAsNumber / 100),
    );
  };
  opacity.oninput = () => {
    select(".photo").style.opacity = String(opacity.valueAsNumber / 100);
  };
  for (const jar of document.querySelectorAll<HTMLButtonElement>(
    ".shelf button",
  )) {
    jar.onclick = () =>
      jar.setAttribute(
        "aria-pressed",
        String(jar.getAttribute("aria-pressed") !== "true"),
      );
  }
  message.onsubmit = (e) => {
    e.preventDefault();
    const value = message.querySelector("input")!.value.trim();
    if (!value) return;
    const sign = message.querySelector("output")!;
    sign.textContent = value;
    sign.style.fontSize =
      "min(90px," + Math.min(26, 202 / value.length) + "cqw)";
    if (document.body.classList.contains("playing")) {
      sign.animate(
        [
          { transform: "translateY(110%) scale(.48)" },
          { transform: "translateY(-34cqw) scale(1.13) rotate(-12deg)" },
          { transform: "translateY(-22cqw) rotate(-9deg)" },
        ],
        { id: "launch", duration: 580, easing: "ease-out" },
      );
    }
  };
}
