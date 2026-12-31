import { setupJelly } from "./jelly";
import { bindMotion, motionPaused } from "./motion";
import { setupKitchen, updateKitchen } from "./kitchen";
import { createTunnel } from "./syrup";
const surface = document.querySelector<HTMLCanvasElement>("#syrup")!;
const render = createTunnel(surface);
surface.hidden = !render;
const tunnel = document.querySelector<HTMLImageElement>(".vortex img")!;
const canvas = document.querySelector<HTMLCanvasElement>("#sprinkles")!;
const ctx = canvas.getContext("2d")!;
const sweets = document.querySelector<HTMLElement>(".sweets")!;
const motion = document.querySelector<HTMLButtonElement>("#motion")!;
const jelly = setupJelly(
  document.querySelector<HTMLButtonElement>(".wordmark")!,
);
const apps = [...document.querySelectorAll("article")];
let paused = motionPaused();
let time = 0,
  last = 0,
  frame = 0,
  depth = 0;
const colors = ["#ff2287", "#ffcb28", "#68ffcb", "#ff5712", "#a481ff"];
const sprinkles = Array.from({ length: 108 }, (_, i) => ({
  angle: i * 2.4,
  phase: Math.random(),
  color: colors[i % colors.length],
  speed: 0.12 + Math.random() * 0.16,
}));

const pastries = [...sweets.querySelectorAll("img")];
let aimX = 0,
  aimY = 0,
  x = 0,
  y = 0,
  boost = 0;
const bursts: { x: number; y: number; start: number }[] = [];

function paint() {
  const w = canvas.width,
    h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  // Stagger the flybys so the central headline stays clear.
  for (let i = 0; i < pastries.length; i++) {
    const img = pastries[i];
    if (!img.naturalWidth) continue;
    const t = (time * 0.135 + depth * 0.43 + i * 0.25) % 1;
    const a = i * 1.57 + t * 1.8 + time * 0.23;
    const distance = 0.18 + 0.82 * t ** 3;
    const width = Math.min(w, h) * (0.04 + 0.62 * t ** 5);
    const height = (width * img.naturalHeight) / img.naturalWidth;
    ctx.save();
    ctx.translate(
      w * (0.5 + distance * Math.cos(a)),
      h * (0.5 + distance * Math.sin(a)),
    );
    ctx.rotate(t * 7 + i);
    ctx.globalAlpha = Math.min(0.96, t * 3);
    ctx.drawImage(img, -width / 2, -height / 2, width, height);
    ctx.restore();
  }
  for (const s of sprinkles) {
    const z = (s.phase + time * s.speed + depth * 0.55) % 1;
    const angle = s.angle + time * 0.38 + depth * 0.35;
    const radius = 0.12 + 0.7 * z * z;
    const size = (Math.max(w, h) / 150) * (0.55 + 2 * z * z);
    ctx.save();
    ctx.translate(
      w * (0.5 + Math.cos(angle) * radius),
      h * (0.5 + Math.sin(angle) * radius),
    );
    ctx.rotate(angle + time * 0.4);
    ctx.globalAlpha = Math.min(1, z * 6, (1 - z) * 9);
    ctx.lineCap = "round";
    ctx.strokeStyle = s.color;
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(size, 0);
    ctx.stroke();
    ctx.strokeStyle = "#ffffffaa";
    ctx.lineWidth = size * 0.2;
    ctx.translate(0, -size * 0.23);
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(size * 0.7, 0);
    ctx.stroke();
    ctx.restore();
  }
  const now = performance.now();
  while (bursts.length && now - bursts[0].start > 950) bursts.shift();
  for (const burst of bursts) {
    const t = (now - burst.start) / 950;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    for (let i = 0; i < 64; i++) {
      const a = i * 2.4,
        distance = (1 - (1 - t) ** 3) * (55 + ((i * 37) % 270));
      ctx.save();
      ctx.translate(
        burst.x + Math.cos(a) * distance,
        burst.y + Math.sin(a) * distance + 180 * t * t,
      );
      ctx.rotate(a + t * 8);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(-9, -4, 18, 8);
      ctx.restore();
    }
    ctx.restore();
  }
}

function animate(now: number) {
  const dt = Math.min(64, now - last) / 1000;
  boost *= Math.exp(-dt * 3);
  time += dt * (1 + boost);
  x += (aimX - x) * Math.min(1, dt * 6);
  y += (aimY - y) * Math.min(1, dt * 6);
  last = now;
  if (document.body.classList.contains("in-chapter")) {
    frame = 0;
    return;
  }
  if (render) {
    render(time * 0.52 + depth * 1.6, depth * 0.19 + time * 0.026, x, y);
  } else {
    const tilt = Math.sin(time * 0.28 + depth * 2) * 5;
    const zoom =
      1.06 +
      Math.abs(Math.sin((tilt * Math.PI) / 180)) *
        Math.max(innerWidth / innerHeight, innerHeight / innerWidth) +
      0.25 * Math.sin(depth * Math.PI) ** 2;
    tunnel.style.transform = `scale(${zoom}) rotate(${tilt}deg)`;
  }
  paint();
  frame = requestAnimationFrame(animate);
}

function scrollScene() {
  if (!surface.isConnected) return;
  updateKitchen(paused);
  const inChapter = apps[0].getBoundingClientRect().bottom <= 0;
  document.body.classList.toggle("in-chapter", inChapter);
  if (paused) return;
  if (!inChapter && !frame) frame = requestAnimationFrame(animate);
  depth = Math.max(0, scrollY / innerHeight);
  sweets.style.scale = String(1 + Math.min(1, depth) * 1.4);
}
function resize() {
  if (!surface.isConnected) return;
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  scrollScene();
  paint();
}
function setMotion(stop: boolean) {
  if (!surface.isConnected) return;
  const current = apps.find((app) => {
    const r = app.getBoundingClientRect();
    return r.top <= innerHeight / 2 && r.bottom > innerHeight / 2;
  });
  const oldTop = current?.getBoundingClientRect().top;
  const changed = paused !== stop;
  paused = stop;
  jelly(stop);
  document.body.classList.toggle("still", stop);
  document.body.classList.toggle("playing", !stop);

  if (
    changed &&
    current &&
    oldTop !== undefined &&
    scrollY >= apps[0].offsetTop
  ) {
    const top =
      current.offsetTop -
      Math.min(0, Math.max(oldTop, innerHeight - current.offsetHeight));
    window.scrollTo({ top, behavior: "instant" });
  }
  cancelAnimationFrame(frame);
  frame = 0;
  if (stop) {
    bursts.length = 0;
    for (const effect of document.getAnimations()) {
      if (effect.id === "bounce" || effect.id === "launch") effect.cancel();
    }
    paint();
    scrollScene();
    sweets.style.scale = "1";
    sweets.style.translate = "none";
  } else {
    scrollScene();
  }
}
sweets.addEventListener("pointermove", (event) => {
  if (!paused && event.pointerType === "mouse") {
    sweets.style.translate = `${(event.clientX / innerWidth - 0.5) * 32}px ${(event.clientY / innerHeight - 0.5) * 26}px`;
  }
});
addEventListener("pointermove", (e) => {
  aimX = e.clientX / innerWidth - 0.5;
  aimY = e.clientY / innerHeight - 0.5;
});
addEventListener("pointerdown", (e) => {
  if (paused || (e.target as Element).closest("nav")) return;
  boost = 5;
  bursts.push({ x: e.clientX, y: e.clientY, start: performance.now() });
  if (bursts.length > 5) bursts.shift();
});
setupKitchen(scrollScene);
addEventListener("scroll", scrollScene, { passive: true });
addEventListener("resize", resize);
resize();
render?.(0, 0, 0, 0);
bindMotion(motion, setMotion);

export function suspend() {
  cancelAnimationFrame(frame);
  frame = 0;
  paused = true;
  bursts.length = 0;
  jelly(true);
}
export function resume() {
  resize();
  setMotion(motionPaused());
}
