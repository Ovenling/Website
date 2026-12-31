import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const releases = "https://github.com/Ovenling/Layercake/releases/latest";
for (const path of ["layercake", "layercake/docs"]) {
  const html = await readFile(new URL(`../dist/${path}/index.html`, import.meta.url), "utf8");
  for (const href of [releases, "https://ffmpeg.org/", "https://www.gnu.org/licenses/lgpl-3.0.html",
    `${releases}/download/ffmpeg-source.tar.gz`]) {
    assert(html.includes(`href="${href}"`), `Missing ${href} on /${path}/`);
  }
  assert.match(html, /GNU LGPL version 3 or later/);
}
