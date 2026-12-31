import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import {
  buildOutput,
  readStartupAssets,
} from "../src/pages/yellow-pi/app/_converter/scripts/startup-assets.mjs";

const appOutput = new URL("yellow-pi/app/", buildOutput);
assert.deepEqual(
  (await readdir(appOutput)).sort(),
  ["index.html", "third-party-notices.txt"],
  "Unexpected files in the Yellow π route output",
);

const page = await readFile(new URL("index.html", appOutput));
const html = page.toString();
const cspPosition = html.indexOf("Content-Security-Policy");
assert(
  cspPosition >= 0 && cspPosition < html.indexOf("<script"),
  "Yellow π CSP must precede scripts",
);
assert(
  html.includes("connect-src 'none'") && html.includes("worker-src blob:"),
  "Yellow π is missing its production CSP",
);

const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map(([tag]) => tag);
assert(
  scripts.length > 0 &&
    scripts.every((tag) => /\bsrc="\/_astro\/[^"\s]+\.js"/.test(tag)),
  "Yellow π must use same-origin external scripts",
);

const forbidden =
  /\b(?:fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|importScripts\s*\(|import\s*\()/;
let compressed = gzipSync(page).length;
for (const [path, asset] of await readStartupAssets(html)) {
  if (path.endsWith(".js")) {
    const script = asset.toString();
    assert(
      !forbidden.test(script),
      `Unexpected network or lazy import API in ${path}`,
    );
    assert(
      !script.includes("sourceMappingURL="),
      "Yellow π ships no production source maps",
    );
  }
  compressed += gzipSync(asset).length;
}
const notices = await readFile(new URL("third-party-notices.txt", appOutput));
const sourceNotices = await readFile(
  new URL(
    "../src/pages/yellow-pi/app/_converter/assets/third-party-notices.txt",
    import.meta.url,
  ),
);
assert.deepEqual(notices, sourceNotices);
compressed += gzipSync(notices).length;
assert(
  compressed <= 1024 * 1024,
  "Yellow π startup assets exceed 1 MiB compressed",
);
console.log(`Verified Yellow π at /yellow-pi/app/ (${compressed} gzip bytes).`);
