export function setupInstruments() {
  const crop = document.querySelector<HTMLInputElement>(".crop-control input");
  if (crop) {
    const sheet = document.querySelector<HTMLElement>(".selection")!;
    const reveal = () => sheet.style.setProperty("--cut", crop.value + "%");
    crop.oninput = reveal;
    const drag = (event: PointerEvent) => {
      const bounds = sheet.getBoundingClientRect();
      crop.value = String(
        (100 * (bounds.right - event.clientX)) / bounds.width,
      );
      reveal();
    };
    sheet.onpointerdown = (event) => {
      if (event.button !== 0) return;
      sheet.setPointerCapture(event.pointerId);
      drag(event);
    };
    sheet.onpointermove = (event) => {
      if (sheet.hasPointerCapture(event.pointerId)) drag(event);
    };
    reveal();
  }

  const machine = document.querySelector<HTMLElement>(".dispenser");
  if (machine) {
    const buttons = machine.querySelectorAll<HTMLButtonElement>(".jars button");
    const image = machine.querySelector("figure img")!;
    const caption = machine.querySelector("figcaption")!;
    caption.setAttribute("aria-live", "polite");
    const original = [
      image.getAttribute("src")!,
      image.getAttribute("alt")!,
      caption.textContent!,
    ];
    buttons.forEach(
      (button) =>
        (button.onclick = () => {
          const open = button.getAttribute("aria-pressed") === "false";
          buttons.forEach((b) =>
            b.setAttribute("aria-pressed", String(b === button && open)),
          );
          const [src, alt, text] = open
            ? [
                "/images/products/pantry/features/" +
                  button.dataset.image +
                  ".webp",
                button.dataset.alt!,
                button.innerText,
              ]
            : original;
          image.setAttribute("src", src);
          image.setAttribute("alt", alt);
          caption.textContent = text;
          const link = machine.querySelector<HTMLAnchorElement>(
            ".poster-links a:last-child",
          )!;
          link.href = open ? "#feature-" + button.dataset.image : "#features";
          link.textContent = open ? "Find on shelf ↓" : "See features";
        }),
    );
  }

  const sign = document.querySelector<HTMLFormElement>(".ticket form");
  if (sign) {
    const output =
      document.querySelector<HTMLOutputElement>(".billboard output")!;
    const title = document.querySelector<HTMLElement>(".billboard h1")!;
    sign.onsubmit = (e) => {
      e.preventDefault();
      const value = sign.querySelector("input")!.value.trim();
      title.classList.toggle("offstage", !!value);
      output.hidden = !value;
      output.textContent = value;
      document.querySelectorAll(".sign-reprise span").forEach((el) => {
        el.textContent = value || "Welcome home!";
      });
      output.style.fontSize =
        Math.min(15, 130 / Math.max(1, value.length)) + "cqw";
    };
  }

  const swatches = document.querySelectorAll<HTMLButtonElement>("[data-paint]");
  const choices =
    document.querySelectorAll<HTMLInputElement>(".paintbox input");
  choices.forEach((input, i) => {
    swatches[i].onclick = () => input.click();
    input.onchange = () =>
      swatches.forEach((button, j) =>
        button.setAttribute("aria-pressed", String(i === j)),
      );
  });

  const wall = document.querySelector<HTMLElement>(".pin-prints");
  if (wall) {
    const deck = document.querySelector<HTMLElement>(".pin-deck")!;
    const [opacity, angle] = document.querySelectorAll<HTMLInputElement>(
      ".print-controls input",
    );
    opacity.oninput = () =>
      deck.style.setProperty("--opacity", String(opacity.valueAsNumber / 100));
    angle.oninput = () =>
      deck.style.setProperty("--angle", angle.value + "deg");
    let z = 1;
    const prints = wall.querySelectorAll<HTMLElement>(".loose-print");
    for (const print of prints) {
      let x = 0,
        y = 0;
      const move = (dx: number, dy: number) => {
        const bounds = wall.getBoundingClientRect();
        const rect = print.getBoundingClientRect();
        x += Math.max(
          bounds.left - rect.left,
          Math.min(bounds.right - rect.right, dx),
        );
        y += Math.max(
          bounds.top - rect.top,
          Math.min(bounds.bottom - rect.bottom, dy),
        );
        print.style.translate = x + "px " + y + "px";
      };
      print.onpointerdown = (e) => {
        e.preventDefault();
        print.setPointerCapture(e.pointerId);
        print.style.zIndex = String(++z);
        let lastX = e.clientX,
          lastY = e.clientY;
        print.onpointermove = (ev) => {
          if (!print.hasPointerCapture(ev.pointerId)) return;
          move(ev.clientX - lastX, ev.clientY - lastY);
          lastX = ev.clientX;
          lastY = ev.clientY;
        };
      };
      print.onkeydown = (e) => {
        const steps: Record<string, number[]> = {
          ArrowUp: [0, -16],
          ArrowDown: [0, 16],
          ArrowLeft: [-16, 0],
          ArrowRight: [16, 0],
        };
        if (!steps[e.key]) return;
        e.preventDefault();
        print.style.zIndex = String(++z);
        move(steps[e.key][0], steps[e.key][1]);
      };
      function reset() {
        x = y = 0;
        print.style.removeProperty("translate");
        print.style.removeProperty("z-index");
      }
      document
        .querySelector(".pin-help button")!
        .addEventListener("click", reset);
      window.addEventListener("resize", reset);
    }
  }
}

export function setupTransport(movie: HTMLVideoElement) {
  const seek = document.querySelector<HTMLInputElement>(".seek")!;
  const button = document.querySelector<HTMLButtonElement>(".transport")!;
  const time = document.querySelector("output")!;
  const sequence = document.querySelector<HTMLElement>(".sequence")!;
  const update = () => {
    if (!movie.duration) return;
    const position = movie.currentTime / movie.duration;
    seek.value = String(Math.round(position * 1000));
    sequence.style.setProperty("--position", position * 100 + "%");
    time.textContent = movie.currentTime.toFixed(2) + " s";
  };
  let frame = 0;
  const tick = () => {
    update();
    if (!movie.paused) frame = requestAnimationFrame(tick);
  };
  movie.onplay = () => {
    button.textContent = "Pause";
    button.setAttribute("aria-label", "Pause preview");
    cancelAnimationFrame(frame);
    tick();
  };
  movie.onpause = () => {
    button.textContent = "Play";
    button.setAttribute("aria-label", "Play preview");
    cancelAnimationFrame(frame);
  };
  movie.onloadedmetadata = update;
  seek.oninput = () => {
    movie.pause();
    if (movie.duration)
      movie.currentTime = (seek.valueAsNumber / 1000) * movie.duration;
    update();
  };
  sequence.onpointerdown = (e) => {
    if (e.button !== 0) return;
    sequence.setPointerCapture(e.pointerId);
    const move = (event: PointerEvent) => {
      if (!sequence.hasPointerCapture(event.pointerId) || !movie.duration)
        return;
      movie.pause();
      const rect = sequence.getBoundingClientRect();
      movie.currentTime =
        movie.duration *
        Math.min(0.999, Math.max(0, (event.clientX - rect.left) / rect.width));
      update();
    };
    sequence.onpointermove = move;
    move(e);
  };
  button.onclick = () =>
    movie.paused ? movie.play().catch(() => {}) : movie.pause();
}
