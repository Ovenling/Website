import { apps, filenames } from "./downloads.mjs";
import bundled from "./downloads.json";

type Slug = keyof typeof bundled;
type Release = { tag: string; date: string; sizes: Record<string, number> };
const index: Record<Slug, Release> = bundled;
const labels: Record<string, string> = {
  windows: "Windows 11",
  android: "Android",
  ubuntu: "Ubuntu 26.04",
  debian: "Debian 13",
  fedora: "Fedora 44",
};
const dialog = document.querySelector<HTMLDialogElement>("#downloads")!;
const mb = (size: number) => (size / 1e6).toFixed(1) + " MB";
const repo = (slug: Slug) => "https://github.com/Ovenling/" + apps[slug][0];
const assets = (slug: Slug) =>
  repo(slug) + "/releases/download/" + index[slug].tag + "/";

function setPrimary() {
  const el = document.querySelector<HTMLElement>("[data-app]");
  if (!el) return;
  const slug = el.dataset.app as Slug;
  const { tag, sizes } = index[slug];
  const files: Record<string, string> = filenames(slug, tag);
  const link = el.querySelector("a")!;
  const ua = navigator.userAgent;
  const platform = /Android/i.test(ua)
    ? "android"
    : /Windows/i.test(ua)
      ? "windows"
      : "";
  const direct = files[platform];
  const linux = !platform && /Linux/i.test(ua) && sizes.ubuntu;
  let detail = tag;
  if (direct) {
    link.href = assets(slug) + direct;
    delete link.dataset.choose;
    link.removeAttribute("aria-haspopup");
    el.querySelector("button")!.hidden = false;
    detail +=
      " · " +
      (platform === "windows" ? "x64" : "APK") +
      " · " +
      mb(sizes[platform]);
  } else {
    detail +=
      slug === "toast"
        ? " · Android"
        : " · Linux · Windows" + (sizes.android ? " · Android" : "");
  }
  link.querySelector("span")!.textContent = direct
    ? "Download for " + labels[platform]
    : linux
      ? "Download for Linux"
      : "Download";
  el.querySelector("small")!.textContent = detail;
}

function choose(slug: Slug) {
  const [repository, chapter] = apps[slug];
  const { tag, date, sizes } = index[slug];
  dialog.querySelector("h2")!.textContent =
    "Download " + repository.replaceAll("-", " ");
  dialog.querySelector(".release-info")!.textContent =
    tag +
    " · " +
    new Date(date).toLocaleDateString("en", {
      dateStyle: "medium",
      timeZone: "UTC",
    });
  const list = dialog.querySelector(".packages")!;
  list.replaceChildren();
  const files: Record<string, string> = filenames(slug, tag);
  const ua = navigator.userAgent;
  const preferred = /Android/i.test(ua)
    ? ["android"]
    : /Linux/i.test(ua)
      ? ["ubuntu", "debian", "fedora"]
      : ["windows"];
  for (const key of Object.keys(files).sort(
    (a, b) => Number(preferred.includes(b)) - Number(preferred.includes(a)),
  )) {
    const row = dialog
      .querySelector("template")!
      .content.firstElementChild!.cloneNode(true) as HTMLAnchorElement;
    row.href = assets(slug) + files[key];
    row.querySelector("strong")!.textContent = labels[key];
    const format = files[key].split(".").pop()!.toUpperCase();
    row.querySelector("small")!.textContent =
      (key === "android" ? "" : "x64 · ") + format + " · " + mb(sizes[key]);
    list.append(row);
  }
  const nix = dialog.querySelector<HTMLAnchorElement>(".nix-install")!;
  nix.hidden = chapter === null;
  if (chapter !== null)
    nix.href = "/" + slug + "/docs/" + chapter + "#install-on-nixos";
  dialog.querySelector<HTMLAnchorElement>(".notes")!.href =
    repo(slug) + "/releases/tag/" + tag;
  dialog.querySelector<HTMLAnchorElement>(".verify")!.href =
    assets(slug) + "SHA256SUMS";
  dialog.querySelector<HTMLAnchorElement>(".source")!.href =
    repo(slug) + "/tree/" + tag;
  dialog.querySelector<HTMLAnchorElement>(".releases")!.href =
    repo(slug) + "/releases";
  dialog.showModal();
}

// The coffee switch moves the other home edition out of a template.
document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const trigger = (event.target as Element).closest<HTMLElement>(
    "[data-choose]",
  );
  if (!trigger || !dialog.showModal) return;
  choose(trigger.dataset.choose as Slug);
  event.preventDefault();
});
setPrimary();

// Static deployments remain usable offline or if GitHub is unreachable.
async function refresh() {
  const response = await fetch(
    "https://raw.githubusercontent.com/Ovenling/Website/download-index/downloads.json",
    {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) return;
  const latest = await response.json();
  for (const slug of Object.keys(index) as Slug[]) {
    const item = latest?.[slug];
    if (
      typeof item?.tag !== "string" ||
      !/^v\d+\.\d+\.\d+$/.test(item.tag) ||
      typeof item.date !== "string" ||
      !(Date.parse(item.date) > Date.parse(index[slug].date))
    )
      continue;
    if (
      Object.keys(filenames(slug, item.tag)).every(
        (key) => Number.isSafeInteger(item.sizes?.[key]) && item.sizes[key] > 0,
      )
    )
      index[slug] = item;
  }
  setPrimary();
}
refresh().catch(() => {
  /* Keep the bundled release links. */
});
