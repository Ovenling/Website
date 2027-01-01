import { writeFile } from "node:fs/promises";
import { apps, filenames } from "../src/downloads.mjs";

const index = {};
for (const [slug, [repo]] of Object.entries(apps)) {
  const headers = { "User-Agent": "Ovenling-Website" };
  if (process.env.GITHUB_TOKEN)
    headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
  const response = await fetch(
    "https://api.github.com/repos/Ovenling/" + repo + "/releases/latest",
    { headers, signal: AbortSignal.timeout(30000) },
  );
  if (!response.ok)
    throw Error(repo + " release lookup failed with " + response.status);
  const {
    tag_name: tag,
    published_at: date,
    assets,
    draft,
    prerelease,
  } = await response.json();
  if (draft || prerelease || !/^v\d+\.\d+\.\d+$/.test(tag) || !Date.parse(date))
    throw Error("Invalid release for " + repo);
  const sizes = {};
  const expected = { ...filenames(slug, tag), checksums: "SHA256SUMS" };
  for (const [platform, name] of Object.entries(expected)) {
    const asset = assets.find((a) => a.name === name && a.state === "uploaded");
    if (
      !asset?.size ||
      asset.browser_download_url !==
        "https://github.com/Ovenling/" +
          repo +
          "/releases/download/" +
          tag +
          "/" +
          name
    )
      throw Error("Missing or invalid asset " + repo + " " + name);
    if (platform !== "checksums") sizes[platform] = asset.size;
  }
  index[slug] = { tag, date, sizes };
  console.log(repo, tag, Object.keys(sizes).join(", "));
}
await writeFile(
  new URL("../src/downloads.json", import.meta.url),
  JSON.stringify(index, null, 2) + "\n",
);
