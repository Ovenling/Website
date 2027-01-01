// File names are part of the release contract. Never accept arbitrary URLs
// from the remote index, even when a visitor loads an older site build.
export const apps = /** @type {const} */ ({
  "cookie-cutter": ["Cookie-Cutter", "configuration/"],
  swirl: ["Swirl", "configuration/"],
  layercake: ["Layercake", ""],
  parchment: ["Parchment", "getting-started/"],
  "rolling-pin": ["Rolling-Pin", "configuration/"],
  pantry: ["Pantry", "settings-and-storage/"],
  toast: ["Toast", null],
});

export function filenames(slug, tag) {
  const version = tag.slice(1);
  /** @type {Record<string, string>} */
  const files = {};
  if (slug !== "toast") {
    files.windows = apps[slug][0] + "-" + version + "-x64-setup.exe";
    files.ubuntu = slug + "_" + version + "-1-ubuntu2604_amd64.deb";
    if (slug !== "layercake")
      files.debian = slug + "_" + version + "-1-debian13_amd64.deb";
    files.fedora = slug + "-" + version + "-1.fc44.x86_64.rpm";
  }
  if (slug === "parchment" || slug === "toast")
    files.android = slug + "-" + version + ".apk";
  return files;
}
