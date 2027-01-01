# Ovenling

The website at [ovenl.ing](https://ovenl.ing), built with Astro and plain CSS.
Astro generates the portfolio, eight product pages, six documentation sections,
and the Yellow π converter routes in a single static site. Fonts, artwork, and
screenshots are served locally.

## Development

Use Node.js 24.13 or later in the 24.x series and npm from the repository root.

```sh
npm ci
npm run dev
```

The local site runs at `http://localhost:3000`. Each product landing page has
its own directory under `src/pages/`. Products with documentation link to it at
`/<product>/docs/`. The Yellow π landing page is at
`/yellow-pi/` and the converter runs at `/yellow-pi/app/`.

```sh
npm run check
npm run build
npm run preview
```

`npm run dev:yellow-pi` opens the converter in the same Astro development server.
See the [Yellow π development guide](src/pages/yellow-pi/app/_converter/README.md#development)
for its type checks, tests, and formatting checks.

## Editing

The coffee cup on the homepage switches between classic and animated editions.
The choice carries over to all eight product pages at the same URLs. Documentation
and the Yellow π converter each have a single edition.

- `src/pages/index.astro` and `src/home-apps.json` contain the classic and
  animated homepage copy respectively. Keep the two versions in sync.
- `src/pages/<product>/index.astro` contains the classic landing page and the
  `guide` slot shared by both editions. The animated sections live in
  `src/components/animated/`. Edit shared gallery descriptions and chapter
  links in `src/features/`.
- `src/coffee.ts` switches editions. `src/motion.ts` handles the pause button
  and the system’s reduced-motion preference. Check both editions after
  changing a product page, including the links into its guide.
- `src/content/product-docs/<product>/` holds the Markdown chapters. `overview.md`
  is the documentation home. Other filenames become chapter URLs. Each file has
  a `title`, `description`, and numeric `order` in its frontmatter.
  Layercake chapters set `navigation.section` to `guides`, `reference`, or
  `demos` and `navigation.label` to the shorter sidebar label. When renaming
  a heading, use `anchorRedirects` to map the old fragment to the new URL.
- `src/pages/docs/search-index.json.ts` builds the search index from rendered
  chapters. Check new headings with **Ctrl+K** on a documentation page.
- `src/components/Note.astro` renders handwritten notes. `src/styles/` contains
  the responsive styles and local font declarations.
- `src/components/PageMetadata.astro` sets document metadata and Open Graph tags
  for the site and the Yellow π converter. Store 1200 × 630 JPEG previews in
  `public/images/og/` and set their alt text in the component. Product pages
  and their documentation share the image named after the product slug.
- `src/layouts/SiteLayout.astro` sets font preloads. `src/layouts/ProductLayout.astro`
  provides the product masthead and footer.
- `public/images/` holds the illustrations and wordmark. Keep icons and
  screenshots in `public/images/products/` and fonts and licenses in `public/fonts/`.
- `src/pages/yellow-pi/app/` contains the converter route and license notices
  endpoint. Its `_converter/` directory holds the source, assets, and tests.

## Text references

`public/llms.txt` links to the eight projects. The short guides in
`public/<product>/llms.txt` cover Layercake, Pantry, Rolling Pin, Cookie Cutter,
and Swirl. Edit those files to update the summaries and quick examples.

Astro serves each summary with its reference chapters at
`/<product>/llms-full.txt` and combines all five at `/llms-full.txt`.
`src/lib/llms.ts` selects the desktop settings chapters and includes every
Layercake chapter in navigation order. Edit the original Markdown to change
the full guides.

## Hosting

The production build is the static `dist/` directory. `npm run build` runs Astro
once to generate the site and text references, then checks the Layercake
download and FFmpeg links and the Yellow π converter’s production output.

For Cloudflare Workers Builds, use `npm run build` as the build command and
`npx wrangler deploy` as the deploy command. The root `wrangler.jsonc` serves
`dist/` as static assets. Keep its `name` aligned with the Worker name in
Cloudflare. The site needs no server entry point or Astro Cloudflare adapter.

After building, run `npx wrangler deploy --dry-run` to check the configuration
without publishing.

## Downloads

Both editions use the same release links. GitHub Actions checks all seven
stable releases hourly and on manual dispatch. It publishes a small
`downloads.json` on the `download-index` branch only when metadata changes.
Installers stay on GitHub Releases. The browser uses the bundled snapshot
until a newer index is available. Without JavaScript, download links open
the latest release on GitHub.

Run `node scripts/update-downloads.mjs` to refresh the bundled snapshot
before a site build. If a package name or supported platform changes, update
`src/downloads.mjs` and the corresponding label in `src/downloads.ts`.
The index refresh fails if an expected package or checksum file is missing.
