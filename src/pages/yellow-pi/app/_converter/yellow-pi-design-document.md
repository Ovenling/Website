# Yellow π — Product and technical design

**A color theme converter by Ovenling**  
Pronounced **Yellow Pie**. Plain-text name: **Yellow Pi**. Repository and URL slug: **yellow-pi**.

| Document property | Value |
| --- | --- |
| Version | 1.0 |
| Date | 12 September 2026 |
| Status | Design proposal ready for implementation; no application has been built or deployed as part of this document |
| Product form | A Svelte website distributed entirely as static files |
| First supported conversion | KDE color schemes ↔ Vicinae themes |
| Core promise | Theme files and conversion work stay on the user's device |

### Contents

| Area | Sections |
| --- | --- |
| Product | [Decision](#1-product-decision) · [Problem and outcomes](#2-problem-audience-and-outcomes) · [Scope](#3-release-scope) |
| Experience | [Main workflow](#4-main-user-experience) · [Visual identity and accessibility](#5-visual-identity-and-accessibility) · [Previews](#13-preview-design) · [Diagnostics](#16-diagnostics-and-product-copy) |
| Architecture | [Application](#6-application-architecture) · [Privacy](#7-privacy-and-network-contract) · [Shared model](#8-shared-model-and-adapter-contract) · [State and recovery](#15-state-concurrency-and-failure-recovery) |
| Conversion | [Import and detection](#9-input-handling-and-format-detection) · [Native formats](#10-native-format-requirements) · [Mapping policy](#11-conversion-policy) · [Color evaluation](#12-color-evaluation-and-readability) · [Exports and projects](#14-export-formats-and-persistence) |
| Delivery | [Static hosting](#17-static-build-and-hosting) · [Browser support and performance](#18-browser-support-and-performance) · [Verification](#19-verification-strategy) · [Milestones](#20-delivery-plan) |
| Future and evidence | [Extension strategy](#21-extension-strategy-and-settled-boundaries) · [Evidence and limits](#22-document-evidence-and-limits) |

## 1. Product decision

Yellow π lets someone take a color theme they already like and use it in another application. They select or drop a theme file, confirm its source when necessary, choose a destination, inspect the result, and download an importable file.

The website uses **Svelte 5, TypeScript, and Vite**. A production build produces HTML, JavaScript, CSS, and any bundled static assets in `dist/`. There is no application server, database, account system, API, server-rendered route, edge function, or hosted conversion service. The same build can be served by GitHub Pages or another ordinary static host.

**All theme processing happens in the browser.** Reading files, detecting formats, resolving inherited colors, converting roles, checking contrast, rendering previews, and generating downloads require no network communication.

There is one necessary distinction in the hosting requirement: a hosted website must initially transfer its own static application files to the browser. That initial delivery contains no imported theme data. Once the application reports that it is ready, normal operation must make **zero network requests**, including requests for additional parsers, templates, fonts, or preview assets. A first visit with literally no incoming bytes cannot be delivered by a remote website.

The product's “universal” ambition means an extensible collection of supported formats. It does not mean arbitrary software themes can be converted perfectly. The interface always identifies the actual supported formats and explains any limitations of a particular conversion.

### 1.1 Decisions at a glance

| Area | Decision |
| --- | --- |
| Framework | Svelte with Vite; SvelteKit is unnecessary for this application |
| Delivery | Static `dist/`, with relative asset paths and one application entry point |
| Computation | A bundled browser worker containing the conversion engine and adapters |
| Network | Initial static asset delivery only; no requests during application use |
| Initial adapters | KDE `.colors` and Vicinae `.toml`, both import and export |
| Conversion model | Native source representation → rich shared color-role model → destination representation |
| Fidelity | Preserve supplied colors by default; disclose generated and unused information |
| Readability changes | Explicit, inspectable, reversible user actions |
| Preview | Browser approximation driven by the exact destination model used for export |
| Storage | Memory by default; optional user-downloaded project files |
| Installation | Download files and show instructions; the website does not modify application configuration |
| Offline operation | The loaded session remains fully usable offline; offline reopening is not a v1 guarantee |

## 2. Problem, audience, and outcomes

Applications describe colors differently. A KDE scheme might distinguish window, view, header, selection, and tooltip colors. A launcher might distinguish selected list rows, search inputs, footer backgrounds, and shortcut borders. Moving the same appearance between them currently requires understanding both formats and making manual decisions where they differ.

Yellow π makes these decisions repeatable and visible. It should be useful to desktop customization enthusiasts, theme authors, and people who simply want their launcher to resemble their desktop.

The primary job is:

> “I have a theme for application A. Give me a usable version for application B, and tell me where it had to change.”

Secondary jobs are to inspect the colors in an unfamiliar theme, repair a few conversion problems before exporting, and reuse one source theme for several destinations without repeatedly translating it through intermediate formats.

### 2.1 Product principles

1. **Start from the user's theme.** Do not replace it with a newly generated aesthetic without an explicit choice.
2. **Map meanings, not positions in a palette.** Selection text is not interchangeable with ordinary text just because both are light.
3. **Keep the common path short.** Most users should need only a file, a destination, and a download.
4. **Explain uncertainty where it matters.** Show a missing parent or an unmapped state, rather than an unexplained confidence percentage.
5. **Make changes reversible.** Preserve original input and distinguish it from user overrides.
6. **Keep the interface readable.** An imported theme can recolor previews, never the application's controls.
7. **Earn compatibility claims.** A parseable output, a browser preview, and a native application check are different kinds of evidence.

### 2.2 Success criteria

For a supported standalone theme, a user can reach a valid download without editing configuration syntax. Every exported color has an identifiable source or generation rule. Every known loss of source information is available in a report. The complete workflow succeeds with networking disabled after startup.

Measure these outcomes through fixture tests, local performance runs, and usability sessions. The production website has no analytics or usage collection.

## 3. Release scope

### 3.1 Version 1

| Capability | Required behavior |
| --- | --- |
| File import | Drag and drop, a standard file picker, and an optional paste-text input |
| Detection | Inspect contents; use the filename only as a hint |
| Source choice | Show or correct the detected application; resolve ambiguity explicitly |
| Dependencies | Accept explicitly selected local parent-theme files when inheritance requires them |
| Destination choice | KDE color scheme or Vicinae theme |
| Conversion | Both directions, with documented mappings and reproducible defaults |
| Inspection | Source palette, destination preview, mapping details, and output text |
| Adjustment | Edit destination colors, restore defaults, and undo changes |
| Readability | Check relevant text/background pairs and offer optional repairs |
| Output | A native theme file, optional conversion report, and optional Yellow π project file |
| Reuse | Change destination while retaining the original source model |
| Help | Bundled format notes and platform-specific installation guidance |
| Privacy | No theme persistence unless the user explicitly downloads a file |

The first release handles one principal theme at a time. Multiple selected files can supply its dependencies; they are not silently treated as a batch conversion.

### 3.2 Outside version 1

Batch queues, multiple simultaneous output destinations, additional adapters, and reusable user mapping presets can follow once the two initial adapters are reliable.

Executable themes, arbitrary JavaScript/Lua evaluation, full KDE global-theme archives, icon themes, fonts, wallpapers, widget geometry, and application settings unrelated to colors are outside the initial format contract. A KDE `.colors` scheme is a different input from a complete Plasma global theme.

URL imports, cloud storage, remote inheritance resolution, AI services, theme sharing links, external conversion APIs, telemetry, and runtime plugin downloads are outside the local-only product architecture. Adding formats means shipping a new static application build.

## 4. Main user experience

### 4.1 First visit

The initial screen leads with the tool:

> **Yellow π**  
> Bring your colors to another app.  
> Drop a theme file, or choose one from your device.

Below the input, show **“Processed on your device. Your theme files are never uploaded.”** List the currently supported inputs without claiming broader coverage. A small **Try an example** action loads an original sample already bundled with the application.

Do not call file selection “upload.” Do not require an account, permission to access a directory, or onboarding before conversion.

Before accepting files, the application initializes its worker, adapters, bundled defaults, and help content. If startup fails, explain that the tool has not loaded successfully and leave import disabled.

### 4.2 Import and detect

1. The user selects a `.colors` file, a `.toml` file, or pastes text.
2. Yellow π validates the input size and encoding locally.
3. Adapters inspect its structure and recognized keys.
4. A single strong match is selected automatically and displayed as an editable source choice.
5. Ambiguous input produces a small source chooser with reasons, such as “Contains KDE color groups.”
6. Invalid input shows a useful location and explanation while retaining the selected file.

Example source summary:

> **MacSonomaLight**  
> KDE color scheme · Light appearance  
> Change source format

If several files are dropped, list them and ask which is the principal theme. Treat the remainder only as possible local dependencies. Never choose a root based on arbitrary filesystem ordering.

### 4.3 Choose destination

Show a searchable destination selector. With only two supported formats, ordinary labeled options are sufficient; the component should accommodate more later.

Selecting Vicinae triggers conversion immediately. A settings drawer exposes the compatibility profile, missing-color policy, and advanced options, but the default path requires no configuration.

For same-format input and output, offer a clearly labeled inspect/re-export mode. It must not be presented as an exact file-preserving operation.

### 4.4 Review the result

The workspace contains the source summary, destination controls, destination preview, and export action. Its secondary views are **Colors**, **Changes**, and **File**.

The preview is immediately usable. The user can switch representative states, inspect a color, and compare an unchanged conversion with their adjustments. Selecting a swatch or a preview role opens its details:

- Human-readable role name and current value.
- Source role or fallback rule.
- Original mapped value when the user has changed it.
- Relevant contrast checks and affected preview elements.
- Edit, reset, and undo controls.

The ordinary interface uses labels such as “Selected row background.” Native keys belong in the details view, where they help someone understand or repair a conversion.

### 4.5 Export

The primary action is **Download Vicinae theme** or **Download KDE color scheme**. The user can edit the theme's display name and see the filename before downloading.

After starting the browser download, show the destination's bundled installation instructions and an option to convert the same source for another application. Say **“Download started”**, not “Installed” or “Saved successfully”; the website cannot prove that the browser completed a save or that an application loaded the result.

Warnings do not create a repeated confirmation dialog. They remain visible next to the export summary. Errors that prevent valid output disable export until resolved.

### 4.6 Layout

Desktop layout, approximately 1,200 pixels and wider:

```text
Yellow π · by Ovenling                        Help   Appearance

Source: MacSonomaLight           Convert to: Vicinae
KDE color scheme · Light         [Destination options]

┌──────────────────────┬────────────────────────────────────────┐
│ Source colors        │ Preview   Colors   Changes   File       │
│                      │                                        │
│ Backgrounds          │ Search field                           │
│ Text                 │ Normal row                             │
│ Selection            │ Selected row + secondary text          │
│ Accents              │ Hovered row                            │
│                      │ Buttons, tooltip, footer               │
│ Conversion summary   │                                        │
└──────────────────────┴────────────────────────────────────────┘

Some destination colors use defaults.      [Download Vicinae theme]
View conversion details                    More download options
```

This wireframe defines hierarchy and behavior, not a finalized illustration or logo.

Between roughly 768 and 1,199 pixels, source information can collapse into a compact panel. On narrow screens, use a single column: source, destination, preview, adjustments, export. The file viewer may scroll within its own region; the page must not overflow horizontally.

Keep the export action easy to reach without covering controls, validation messages, mobile browser chrome, or the on-screen keyboard.

## 5. Visual identity and accessibility

Yellow π belongs to Ovenling's warm bakery visual family. Use a paper-like background, dark ink, and a restrained yellow accent. The ingredient-label idea can appear in the wordmark and a few decorative details; instructions and controls use ordinary product language.

Proposed starting tokens:

| Token | Initial value | Use |
| --- | --- | --- |
| Paper | `#FFFCF5` | Main light surface |
| Ink | `#081C30` | Text and strong outlines |
| Yellow | `#F5C352` | Brand accent and emphasized actions with dark text |
| Panel | `#FFFFFF` | Preview framing and editable surfaces |
| Rule | `#DDD7CA` | Decorative separators, not the sole indicator of an interactive boundary |
| Danger | `#B42318` | Error text and error icons, accompanied by a label |

These are design proposals and require contrast validation in the actual interface. Yellow should not be used for small text on white. Light and dark application chrome can follow the system preference, with an in-session override. Chrome appearance is independent of the imported theme's light/dark variant.

Use system fonts in v1 to remove font downloads entirely. A serif treatment can distinguish the wordmark, with a familiar system sans-serif for controls and a system monospace stack for values and file contents. Verify that π renders correctly; provide an accessible name of “Yellow Pi.” Any later custom fonts must be bundled, licensed, and included in the initial asset-loading contract.

The interface targets WCAG 2.2 AA. Every drag action has a keyboard alternative. Swatches include text labels and values, and status is communicated with words and symbols as well as color. Dialogs restore focus to their trigger; tabs follow normal keyboard conventions. Processing updates use a restrained live region. Respect reduced motion and forced-colors modes.

Controls remain usable at 200% zoom and at narrow reflow widths. Touch targets should generally be at least 44 by 44 CSS pixels. Native color inputs may supplement, but never replace, an editable text value. An inaccessible imported palette remains confined to a labeled preview; it cannot make the tool itself inaccessible.

Contrast checks on an exported palette are not proof that the destination application meets WCAG. The relevant text and non-text criteria are documented by [W3C for text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [W3C for non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## 6. Application architecture

### 6.1 Stack

Svelte compiles components into browser JavaScript, while Vite builds an application bundle suitable for static hosting. Neither requires an application server for this design. See the [Svelte overview](https://svelte.dev/docs/svelte/overview) and [Vite production build documentation](https://vite.dev/guide/build).

| Layer | Responsibility |
| --- | --- |
| Svelte components | Accessible interaction, view state, previews, file selection, download initiation |
| Session controller | Input identity, target selection, overrides, undo, job revisions, worker lifecycle |
| Conversion worker | Parsing, native resolution, mapping, color checks, serialization, reports |
| Core engine | Framework-independent TypeScript functions and types |
| Format adapters | Detection, native semantics, defaults, mapping, output validation, help metadata |
| Bundled data | Versioned profiles, default palettes, examples, named-color tables, local help |
| Build tooling | Type checking, tests, CSP injection, static asset inspection, release packaging |

SvelteKit would also be able to generate a static site, but its routing and server-oriented features are unnecessary here. A single Svelte application makes the deployed runtime boundary straightforward.

### 6.2 Data flow

```mermaid
flowchart LR
    F[User-selected files or pasted text] --> I[Local input validation]
    I --> D[Format detection]
    D --> N[Native parse and dependency resolution]
    N --> M[Shared color-role model]
    M --> T[Destination mapping and explicit overrides]
    T --> V[Destination validation and readability checks]
    V --> P[Browser preview]
    V --> E[Native serialization]
    E --> R[Reparse and semantic comparison]
    R --> O[Local file download]
```

All processing boxes run within the browser. The preview receives a bounded, typed projection of the validated destination model. Export uses the same destination model, rather than reconstructing colors from rendered CSS.

### 6.3 Worker packaging

Bundle the worker into the application using Vite's inline-worker support, such as an import ending in `?worker&inline`. Create it during startup. Its production code and dependencies must be self-contained, with no runtime imports or separate worker fetches. [Vite documents inline workers](https://vite.dev/guide/features#web-workers).

Use a Blob-backed worker in the production build, and verify that the bundler's emitted wrapper supports the selected browsers and CSP. Do not rely on a data-URL fallback that has not been explicitly allowed and tested. If the standard wrapper cannot meet that contract, generate a small controlled wrapper around the bundled worker text during the build.

The worker boundary prevents parsing from blocking the interface. It is not, by itself, a security sandbox: browser workers can ordinarily use network APIs. The network policy and input handling still apply inside it.

No service worker is registered in v1. Service-worker installation, caching, and update checks would introduce another network lifecycle. The loaded session can work offline without one.

### 6.4 Suggested source organization

```text
index.html
vite.config.ts
src/
  main.ts
  App.svelte
  ui/                 controls, dialogs, preview components
  session/            state, undo, worker bridge, download helpers
  engine/
    model/            colors, roles, provenance, diagnostics
    pipeline/         detection, resolution, mapping, validation
    color/            compositing, color spaces, contrast
    formats/
      kde/            parser, resolver, mapper, serializer
      vicinae/        parser, resolver, mapper, serializer
    project/          project schema and migrations
    worker.ts
  data/               bundled profiles, defaults, examples, help
  styles/             application chrome and scoped preview styles
tests/
  fixtures/           licensed or original native-format examples
  unit/               parsers, mappings, color mathematics
  integration/        adapter and serialization contracts
  browser/            workflows, network contract, deployment paths
  native/             reference-app verification harnesses
scripts/              build inspection and fixture maintenance
```

The core engine has no Svelte, DOM, Node filesystem, or network dependency. Tests can call it directly, and a future CLI could reuse it without changing the website's architecture.

## 7. Privacy and network contract

### 7.1 Allowed and forbidden communication

| Phase or operation | Policy |
| --- | --- |
| Initial navigation | Retrieve the application's fixed static HTML, JavaScript, and CSS |
| Initial dependency loading | Eagerly load all application modules before enabling import |
| Import, conversion, preview, adjustment | No network requests |
| Theme inheritance | Resolve from bundled data or explicitly selected local files only |
| Output generation | Create local bytes and a Blob download |
| Examples and help | Already bundled; no request on opening them |
| Error handling | Local messages only; no error-reporting endpoint |
| Update discovery | No polling, remote version check, or background update |
| App navigation | Local view state; no remote routes or theme-bearing URLs |
| Build and CI | May retrieve dependencies and publish static app assets; never receives end-user theme files |

The application must contain no production use of `fetch`, XMLHttpRequest, WebSocket, EventSource, beacon/ping transmission, external resource embedding, or WebRTC. No analytics, advertisements, remote fonts, CDN imports, remote icon lookup, crash reporting, or link-preview service may be included.

Use inline SVG for the product's own icons and a data-URL favicon. Do not render image paths or URLs from imported metadata. Help is part of the application. V1 may display source/repository addresses as plain text that can be copied; it does not need outbound navigation inside the conversion workspace.

The static host necessarily sees requests for its application assets and ordinary request metadata. Theme names, filenames, contents, colors, hashes, and reports must never be placed in URLs, query parameters, fragments, request bodies, or headers. Browser extensions, operating-system behavior, and a maliciously modified application build are outside the claim that this application's intended behavior is local.

### 7.2 Data lifetime

Input files, parsed models, overrides, and reports remain in memory. V1 writes no theme data to localStorage, sessionStorage, IndexedDB, Cache Storage, cookies, or browser history. Appearance preferences can also remain in memory to keep the default behavior simple.

The **Clear session** action drops references to inputs and models, terminates the worker, revokes unused object URLs, and clears undo history. A new worker starts from its already bundled code. JavaScript cannot promise forensic secure erasure; the product should say that session data is cleared, not that memory has been securely wiped.

The only intentional durable copies are files the user chooses to download. A project download explicitly includes source material; a normal theme download does not silently include the original source file.

### 7.3 Content Security Policy

Inject an enforced production CSP early in `index.html`, before executable or resource-loading elements. A starting policy is:

```text
default-src 'none';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src data:;
font-src 'none';
connect-src 'none';
worker-src blob:;
object-src 'none';
frame-src 'none';
media-src 'none';
manifest-src 'none';
base-uri 'none';
form-action 'none';
```

`connect-src 'none'` blocks common script-based communication interfaces. The controlled inline-style allowance supports generated preview color properties; it does not authorize inserting user-provided CSS. [MDN describes the interfaces governed by connect-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src).

A separately fetched worker is not generally governed by its creator document's CSP. A Blob-backed worker inherits the creator's policy, which is why the packaging choice matters for hosts that cannot configure response headers. Verify this in the actual release build. [MDN documents CSP behavior in workers](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy#csp_in_workers).

Where a host supports headers, also deliver an equivalent CSP header and `frame-ancestors 'none'`. The latter cannot be enforced by a CSP meta tag, so anti-framing is additional hardening rather than a dependency for generic static hosting. Include a `no-referrer` referrer policy. Do not configure CSP reporting endpoints.

CSP is defense in depth, not a proof of zero communication. Same-origin script loading remains necessary, and CSP does not govern every conceivable browser channel. The dependency review, safe data handling, fixed asset inventory, and network acceptance tests are equally required.

### 7.4 Untrusted input rules

Imported themes are data. Never evaluate scripts, execute commands, import code from a theme, expand environment variables, or resolve paths outside the selected file set. Never insert raw theme strings through Svelte's HTML insertion mechanism or into stylesheets.

Only validated numeric colors may become preview CSS properties. Escape metadata through ordinary text rendering. Use explicit schemas and `Map` or prototype-safe records instead of merging arbitrary parsed objects into application state. Keys such as `__proto__` must remain inert data or be rejected.

A theme's author, description, and icon fields are not trusted HTML, URLs, or file-access instructions. A name containing newlines must not inject another field into exported INI or TOML.

## 8. Shared model and adapter contract

### 8.1 Preserve semantic richness

Do not reduce imported themes to a fixed 16-color palette. Keep distinct surfaces, text roles, interaction states, and native extras. A compact palette is useful for presentation, but it is not the storage model.

The model has four related parts:

| Part | Contents |
| --- | --- |
| Original input | Original bytes, selected filename, encoding, and dependency relationships |
| Native interpretation | Parsed declarations, references, defaults, effects, and unknown fields |
| Shared roles | Resolved meanings such as window background, selected-row text, and tooltip foreground |
| Destination result | Chosen native keys, explicit values, overrides, diagnostics, and serialization settings |

Source-only information remains available in the session and optional project file. It is not inserted into a destination theme through undocumented keys in an attempt to make every conversion reversible.

Example shared-role families:

```text
surface.window.{background,foreground}
surface.view.{background,foreground,alternateBackground}
surface.button.{background,foreground}
surface.tooltip.{background,foreground,border}
surface.header.{background,foreground}
text.{primary,muted,placeholder,link,visitedLink}
selection.row.{background,foreground,secondaryForeground}
selection.text.{background,foreground}
interaction.{focus,hoverBorder}
status.{negative,neutral,positive}
palette.{red,orange,yellow,green,cyan,blue,purple,magenta}
```

These illustrate the vocabulary. The checked-in registry also records applicable states such as normal, hovered, selected, disabled, and inactive. A role only exists when its meaning is defined; adding an arbitrary string does not automatically make an adapter support it.

### 8.2 Color representation and provenance

Use unpremultiplied, encoded-sRGB channels and alpha as finite numbers in `[0, 1]`. Keep enough precision for calculation; quantize only when writing a destination format. Preserve original representations separately for source recovery and diagnostics.

Illustrative TypeScript types:

```ts
interface Color {
  space: 'srgb';
  r: number;
  g: number;
  b: number;
  a: number;
}

interface ColorValue {
  color: Color;
  origin: 'explicit' | 'inherited' | 'source-derived'
        | 'mapped' | 'generated' | 'user-adjusted';
  sourcePaths: string[];
  ruleId?: string;
  assumptions: string[];
}

interface Diagnostic {
  code: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  sourceFileId?: string;
  nativePath?: string;
  line?: number;
  relatedRoles: string[];
  remedy?: string;
}
```

The implementation should use a registered role type instead of unrestricted role strings at internal API boundaries. Source paths are identifiers within selected files, not absolute operating-system paths.

### 8.3 Adapter interface

Each adapter owns both directions between its native format and the shared model:

```ts
interface ThemeAdapter<NativeTheme> {
  id: string;
  profiles: readonly CompatibilityProfile[];
  probe(input: ProbeInput): DetectionEvidence;
  parse(input: InputFile, profile: string): ParseResult<NativeTheme>;
  resolve(theme: NativeTheme, context: LocalResolutionContext): ResolvedTheme;
  toShared(theme: ResolvedTheme): SharedTheme;
  fromShared(theme: SharedTheme, options: MappingOptions): DestinationResult;
  validate(result: DestinationResult): Diagnostic[];
  serialize(result: DestinationResult): ExportFile;
}
```

`LocalResolutionContext` contains only explicitly supplied files and bundled profiles. It has no URL resolver or network client. All failures return structured diagnostics rather than raw stack traces to the interface.

Each compatibility profile records its ID, schema family, upstream revision or release, accepted native keys, supported syntax, default rules, preview assumptions, native verification evidence, and license/provenance information for any bundled material.

A new adapter is accepted only when detection, parsing, mapping, serialization, local-only operation, and representative target behavior have been tested. Import support and export support are separately declared; support for one never implies the other.

## 9. Input handling and format detection

### 9.1 Browser input

Use standard file inputs and drag-and-drop APIs. The user explicitly selects the files that become available to the application. Read them through the File/Blob APIs; do not require the File System Access API or directory access. [MDN describes local file selection and reading](https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications).

V1 accepts UTF-8 text, with or without a UTF-8 BOM, and both LF and CRLF line endings. Reject malformed UTF-8, binary input, and archives with an explanation. Encoding conversion and archive expansion can be added later as separate, bounded features.

Proposed limits, to be confirmed by performance tests:

| Resource | Limit |
| --- | --- |
| Individual native theme | 1 MiB |
| Selected native files | 8 files, 8 MiB combined |
| Yellow π project | 16 MiB, with the same decoded-input limits |
| Parsed declarations | 10,000 per theme |
| Parser/reference nesting | 32 levels |
| Theme inheritance chain | 8 levels, including bundled parents |
| A conversion job | 5-second watchdog before offering a controlled failure |

Reject oversized inputs before reading them fully. The worker also enforces decoded sizes, nesting, operation budgets, and graph cycle detection. A user changing a filename must not bypass any limit.

### 9.2 Detection rules

Detection runs in stages: bounded lexical inspection, structural parsing of plausible candidates, then schema evidence. Evidence includes native section names, required metadata, recognized color keys, value shapes, and parser success. File extensions and MIME types are weak hints.

For KDE, several recognized `[Colors:...]` groups containing valid color-role keys are strong evidence. For Vicinae, a valid `[meta]` table together with recognized `colors.*` keys is strong evidence. Generic INI or TOML syntax alone is not enough.

Report **Recognized**, **Needs source choice**, or **Unsupported**, with short reasons. Do not display a percentage as if detection scores were calibrated probabilities. If inspection of an unusually structured file is inconclusive, a manual format choice allows the full bounded parser to attempt it.

A manual selection changes which parser runs; it never suppresses that parser's validation. If the selected source does not match the file, explain the mismatch and keep the file available.

### 9.3 Recovery

Show invalid fields with a native key and line number where available. A pasted input can be corrected in place. A selected file can be replaced or pasted into the editor explicitly; never silently rewrite the original file.

Unsupported formats receive a local explanation and the current supported-format list. Do not offer to send the file elsewhere for analysis. Legacy Vicinae formats and complete KDE theme packages must not be mislabeled as successfully supported native inputs.

## 10. Native format requirements

### 10.1 KDE color schemes

Treat `.colors` as a schema-specific KConfig format, rather than assuming any generic INI parser reproduces its behavior. The adapter recognizes the supported color groups, metadata, widget settings, and color effects for its pinned profile.

The initial group inventory covers Window, View, Button, Selection, Tooltip, Complementary, and Header where supported by the profile. `ForegroundInactive` means subdued text in a color set; it must not be confused with an entire window's inactive state. KDE documents these distinctions in its [color-scheme overview](https://develop.kde.org/docs/plasma/theme/theme-details/) and [KColorScheme API](https://api.kde.org/kcolorscheme.html).

The parser must define handling for RGB component lists, supported alpha representations, whitespace, repeated groups, duplicate keys, escaped strings, localized metadata, and recognized KConfig key flags. Validate numeric ranges before using colors. Export a conservative, canonical syntax verified against the target profile.

Do not expand environment-backed values or execute any KConfig-related dynamic behavior. If a dynamic or unsupported construct affects a color needed for conversion, report it as unresolved. Unknown inert fields can be retained in the project representation with a warning, while supported fields continue through the conversion.

`ColorEffects:Disabled` and `ColorEffects:Inactive` describe behavior beyond a palette of base colors. Preserve their source definitions and evaluate supported effects for the relevant state previews. If an effect cannot be reproduced, label that state as approximate or unavailable. Conversion to an application with no matching effect loses that behavior and must report the loss.

For missing KDE entries, use a versioned, bundled reference profile rather than colors from the visitor's desktop. Generated KDE output explicitly fills the supported color inventory and writes a deliberate state-effects policy; it must not depend accidentally on whichever desktop scheme was active before installation.

### 10.2 Vicinae themes

The reference format is TOML, with metadata, semantic color keys, inherited themes, and color references. Use the accepted key inventory from the [Vicinae parser](https://github.com/vicinaehq/vicinae/blob/main/src/server/src/theme/theme-parser.cpp), not just the [example template](https://github.com/vicinaehq/vicinae/blob/main/extra/theme-template.toml). The inspected parser includes input backgrounds, tooltip colors, and other entries omitted from the example template.

Validate metadata types and known variants explicitly. An export contains `meta.name`, `meta.description`, a supported light/dark variant, and the appropriate built-in base identifier. Do not invent a `meta.version` requirement merely because another tool has emitted such a field.

Resolve color references and theme inheritance using the profile's own order of precedence. Handle missing parents, repeated names, cycles, and implicit defaults. A parent name is a lookup key within the user's selected set or bundled built-ins; it is never a URL to fetch.

For the inspected Vicinae profile, custom theme IDs come from the filename stem, not the display name in `meta.name`. Resolve dependencies with those native IDs and the profile's case rules. If selected files produce duplicate IDs, ask the user to resolve the ambiguity rather than choosing whichever file was read first.

If a custom parent is absent, ask the user to select that local file. An alternative **Use a bundled base instead** action must explain that inherited colors will change and mark those values as generated. Export stays blocked until necessary values are resolved or an explicit replacement has been chosen.

Resolve the built-in light and dark profiles from bundled, versioned rules. The [native resolver](https://github.com/vicinaehq/vicinae/blob/main/src/server/src/theme/theme-file.cpp) is the reference for fallback behavior. A naïve dictionary merge is insufficient because some missing roles are derived from other roles before parent fallback.

Color values can be literals, references, or supported transformation tables. The inspected implementation treats some transformations differently for literals and references, including opacity and lighter/darker operations. Reproduce the selected profile's behavior through reference tests; do not replace it with generic CSS brightness or opacity calculations.

Use a maintained browser-capable TOML parser and serializer. `smol-toml` is a candidate, but its current documentation describes TOML 1.1 support. The selected parser release and emitted syntax must match the TOML grammar supported by the pinned Vicinae profile. Preserve integer/float distinctions where native semantics require them. [Parser project documentation](https://github.com/squirrelchat/smol-toml).

### 10.3 Compatibility evidence

Research for this document included a local Vicinae checkout reporting revision `def25a330d5b5dc6ccef78b3be7949ce9bb74881`, as well as the upstream parser, resolver, template, and Qt documentation. This is a starting point for a compatibility profile, not a claim of verification against every installed Vicinae version.

Before releasing an adapter, pin the actual native version/revision and record fixture results. The profile registry must not use a floating `latest` identifier. Unknown future keys are surfaced without pretending that the tool understands them.

## 11. Conversion policy

### 11.1 Pipeline

1. Validate input and identify the source adapter/profile.
2. Parse declarations while retaining original input and diagnostic locations.
3. Resolve references, parents, and native defaults into a complete source interpretation.
4. Populate shared roles without collapsing meaningful distinctions.
5. Apply the destination adapter's ordered mapping rules.
6. Fill genuinely missing destination roles using the selected, versioned fallback policy.
7. Apply explicit user overrides to the destination model.
8. Validate every destination field and evaluate relevant readability pairs.
9. Serialize the output, parse it again, and compare its resolved destination semantics.
10. Offer the native file and an explanation of the transformation.

Switching destinations reruns mapping from the original shared source. Never convert KDE → Vicinae → another format internally when KDE → the other format can use the source directly.

### 11.2 Mapping precedence

For each destination role, use the first applicable rule:

1. An explicit user override for that destination and profile.
2. A directly corresponding source role.
3. A documented mapping from a related source role.
4. A deterministic derivation from known source colors.
5. A named bundled destination default.

If none is valid, mark the role unresolved. Required unresolved values block export. A source color that exists but has poor contrast is not “missing” and must not be replaced through this fallback chain.

Each rule has a stable identifier and version. Tie-breaks are deterministic. Do not choose colors randomly, depend on locale-specific sort order, or use the current time in mapping decisions.

Implement this as a sparse mapped overlay followed by destination-native resolution: apply the mapping inventory to known source roles, evaluate the selected destination profile's defaults under that overlay, and freeze the complete supported result for export. Vicinae's derived roles therefore see the mapped core colors. KDE's reference profile supplies deliberate per-group values and state-effect settings. Any value supplied by this completion step remains identified as generated; an unresolved value never becomes transparent black by accident.

### 11.3 KDE → Vicinae starting mappings

The following table proposes the default policy; it is not a claim that the applications render these roles identically. All Vicinae paths below are relative to `colors`.

| KDE source | Vicinae destination | Treatment |
| --- | --- | --- |
| Window.BackgroundNormal | core.background | Main window surface |
| Window.ForegroundNormal | core.foreground | General foreground |
| View.BackgroundNormal | input.background, grid.item.background | Shared view surface reused for two controls |
| View.ForegroundNormal | text.default | Primary content text |
| View.ForegroundInactive | text.muted, text.placeholder | Shared subdued text reused for two roles |
| Selection.BackgroundNormal | list.item.selection.background, text.selection.background | Row and text selection start from one source role |
| Selection.ForegroundNormal | list.item.selection.foreground, text.selection.foreground | Primary selected text |
| Selection.ForegroundInactive | list.item.selection.secondary_foreground | Use only when supplied/resolved meaningfully; otherwise use selected primary text |
| Button.BackgroundNormal / ForegroundNormal | button.primary.background / foreground | Button colors |
| View.DecorationFocus | input.border_focus, core.accent | Focus used as the proposed accent source |
| View.ForegroundLink / ForegroundVisited | text.links.default / visited | Link colors |
| View.ForegroundNegative / ForegroundPositive | text.danger / success | Status semantics |
| Tooltip.BackgroundNormal / ForegroundNormal | tooltip.background / foreground | Tooltip colors where supported by the selected profile |

The adapter must also define explicit rules for footer, secondary surface, borders, hover states, grids, loading indicators, and any other accepted target key. These rules belong in a complete mapping inventory, with tests for every exported key.

Named palette slots such as blue or magenta are not interchangeable with semantic statuses or accents. A yellow focus color must not automatically become `accents.blue`. Where KDE supplies no corresponding palette slot, use the selected fallback palette and disclose it; users can override it. A later palette-generation feature can offer a separately labeled alternative.

### 11.4 Vicinae → KDE starting mappings

| KDE destination | Vicinae source priority | Consequence |
| --- | --- | --- |
| Window background / foreground | core.background / core.foreground | Direct surface mapping |
| View background | input.background, then core.secondary_background | Grid background may differ and is retained only in project data |
| View normal / inactive foreground | text.default / text.muted | Primary and subdued text |
| Selection background / normal foreground | Selected list-row background / foreground | Text selection may have different colors that KDE cannot represent independently here |
| Selection inactive foreground | Selected list-row secondary_foreground | Preserve distinct secondary text where the KDE profile supports it |
| Button background / foreground | Primary button background / foreground | Direct control mapping |
| Tooltip background / foreground | tooltip.background / tooltip.foreground | Use resolved values from the selected source profile |
| Focus decoration | input.border_focus, then core.accent | Preserve focus before generic accent fallback |
| Link / visited / negative / positive text | Matching text roles | Map by meaning |
| Header and complementary surfaces | Related surfaces, then bundled defaults | Generated where the source has no explicit equivalent |

A required rule is how to collapse conflicting states. For example, if Vicinae's selected rows and selected text use different backgrounds, the default KDE scheme uses selected-row colors. Show the conflict and allow the user to choose the text-selection pair instead. Keep each foreground/background pair together; do not combine unrelated members just to maximize the number of copied values.

Populate the full supported KDE role inventory with a documented policy. A single global text color copied into every group is not sufficient. Inactive/disabled effects and other KDE-specific properties use explicit profile defaults unless source-project data provides a compatible original value that the user chooses to restore.

### 11.5 Reporting fidelity

The report distinguishes:

| Label | Meaning |
| --- | --- |
| Mapped | A source role supplied the destination value |
| Inherited | The value came from a resolved parent or native source default |
| Generated | A related-role rule, derivation, or destination default supplied it |
| Adjusted | The user changed it, directly or through a repair action |
| Unused | Source information has no representation in this destination |
| Unresolved | Required information is missing or unsupported |

Track source origin and destination mapping separately. A mapped value can itself originate in an inherited source color. Counts represent fields and documented operations; they are not a percentage guarantee of visual similarity.

### 11.6 Round trips

Native conversion is generally lossy. KDE → Vicinae → KDE cannot recover KDE-specific distinctions that were absent from the intermediate file. Do not advertise lossless round trips.

A Yellow π project retains original inputs and user choices, enabling recovery of the source and reproducible conversions with matching profiles. That is a separate promise from reversibility through native theme files. A native export does not secretly carry the complete source as comments or custom metadata.

## 12. Color evaluation and readability

### 12.1 Parsing colors correctly

Adapters own color syntax. The shared engine receives validated channels, never an untrusted CSS expression.

Qt supports ARGB hexadecimal notation `#AARRGGBB`; CSS commonly uses alpha at the end in eight-digit hex. For example, Qt `#80FF0000` represents translucent red. It must not be passed directly to CSS as if its channel order were the same. Generate explicit `rgba(...)` values for browser previews. [Qt documents its color formats](https://doc.qt.io/qt-6/qcolor.html).

Support the native profile's accepted hexadecimal widths, named colors, and transformations using tested rules. Reject unsupported color syntax instead of asking the browser to interpret it. Preserve alpha; do not silently discard it on import.

When a destination cannot represent alpha, composite against a documented destination surface, mark the value as generated, and report the flattening. If that surface is unknown, require a backing-color choice or leave the affected result unresolved.

Define quantization per output field. For an eight-bit component, compare reparsed output with the intentionally rounded eight-bit expectation; do not use a broad color-distance tolerance that could hide swapped channels or lost transparency. Report precision loss when a higher-precision source cannot be retained by the selected output representation.

### 12.2 Contrast calculations

Calculate contrast for actual foreground/background relationships in a destination profile, including primary text, muted text, selected-row primary and secondary text, selected text, buttons, links, tooltips, and input placeholders.

Resolve transparency against the known underlying surfaces first. For the standard preview path, composite encoded-sRGB channels using source-over alpha, then linearize the resulting opaque colors for relative luminance:

```text
linear(c) = c / 12.92                         when c <= 0.04045
          = ((c + 0.055) / 1.055) ^ 2.4       otherwise

L = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
contrast = (max(L1, L2) + 0.05) / (min(L1, L2) + 0.05)
```

Use 4.5:1 as the default diagnostic threshold for ordinary text and 3:1 where the relevant large-text or essential non-text criterion applies. Do not round a failing value up to a passing threshold. Disabled controls are not automatically scored as ordinary enabled text. If the backing surface or text presentation is unknown, label the check as conditional or unassessed.

Native alpha compositing and color transformations must be checked against the chosen native profile. Native-resolution rules and the browser's display calculations are separate modules; one must not silently stand in for the other.

### 12.3 Optional repairs

The default conversion preserves mapped source colors, even when a contrast warning exists. Offer focused actions such as **Darken selected text**, **Lighten selection background**, or **Choose a different muted text color**.

Before applying a repair, show the before/after colors, contrast change, and all roles affected by a shared value. Prefer a deterministic adjustment in a perceptual space such as OKLCH while preserving hue where practical. Keep the search bounded, clamp to sRGB predictably, and verify the resulting contrast after gamut mapping and serialization.

If no adjustment can satisfy all relevant surfaces within the chosen constraints, report the conflict. Do not silently change several unrelated colors or declare the whole theme “accessible.” Every repair is one undoable action.

### 12.4 Required regression example

The earlier MacSonomaLight conversion provides a concrete development case: secondary text could remain unreadable on a saturated blue selected row even when dedicated selection foregrounds were set. The previous adjustment used a pale `#DCE5FF` row background and `#606060` muted text while keeping the `#315BEF` accent.

Use those relationships in an original synthetic fixture and recheck them against the selected Vicinae version. Some inspected native components use the general muted-text role inside selected content. The preview and contrast dependency graph must account for that where the profile says it applies. The previous conversion is a historical regression lead, not a new claim of native runtime verification.

## 13. Preview design

Provide two kinds of preview: a neutral component sheet for comparing palettes, and a destination-specific representation. Both use the validated destination model and the same profile's state relationships.

The Vicinae preview includes a main surface, search input, normal row, hovered row, selected row with secondary text, shortcut badge, primary button, tooltip, and footer. The KDE preview includes a window/header, view, alternating rows, buttons, selection, tooltip, links, status text, and supported inactive/disabled states.

Use original sample content. Do not populate previews with the user's running applications, files, clipboard, or desktop information. Preview assets and text ship with the website.

The preview is explicitly labeled **“Approximate preview”**. It demonstrates palette and state relationships; it does not reproduce the native renderer, fonts, widget style, compositor, blur, wallpaper, display profile, or every application-specific use of a role.

Offer normal, hovered, selected, inactive, and disabled examples only where the profile can model them meaningfully. A simulated selected-text patch should use the resolved selection colors directly; it must not rely solely on the browser's own active-selection behavior.

Keep application chrome and preview styling separate. Scope generated CSS variables to the preview root. A malformed or nearly invisible theme must not change the theme selector, error messages, color editor, or download controls.

Readability warnings link to the relevant example and role details. Do not cover the preview with warning overlays that prevent the user from seeing the original problem.

## 14. Export formats and persistence

### 14.1 Native theme download

The primary output is a single UTF-8 file:

| Destination | Extension | Content |
| --- | --- | --- |
| KDE color scheme | `.colors` | Canonical supported KConfig color-scheme fields |
| Vicinae theme | `.toml` | Valid metadata and explicit supported semantic colors |

Serialize in a stable key order with a final newline. Use real serializers or schema-specific escaping rules, never unescaped string concatenation. Do not embed timestamps in native theme files; identical inputs, profiles, and overrides should produce identical bytes.

Vicinae exports explicitly write the resolved supported color inventory. A built-in base identifier can remain for native compatibility, but the exported supported colors must not unexpectedly change with an unrelated custom parent. Omit icon paths and dependencies on files that the export does not include. KDE exports similarly populate their supported inventory and deliberate effect settings.

Exported metadata uses the user-visible theme name and preserves supported attribution from the source. Do not invent authorship or a license. Reports identify Yellow π as the conversion tool separately from the theme's original author.

Derive a safe filename from the theme name and destination, such as `Butterlight-vicinae.toml`. Strip path separators, control characters, misleading directional controls, invalid platform characters, and reserved filename forms. Limit the length and use `theme` as a fallback. Show the result and allow editing before download.

Create the output using `Blob`, an object URL, and a download anchor. Revoke the URL after it is no longer needed, taking browser download timing into account. A **Copy file contents** action is optional; where clipboard access is unavailable, offer a selectable text view without blocking downloads.

The file viewer may cap displayed text for performance, but must clearly label truncation. Copy and download operate on the complete validated output, not the shortened display.

### 14.2 Validation before download

Export is available only when all of the following hold:

1. Required source dependencies are resolved or explicitly replaced.
2. Required destination fields have valid values.
3. Destination metadata is valid for the selected profile.
4. Serialization completes within resource limits.
5. The serialized result parses through the destination adapter.
6. Resolving that result reproduces the intended destination values within the format's declared precision.
7. The result belongs to the current source, target, and override revision.

This catches malformed output and unintended changes caused by alpha order, escaping, rounding, or default evaluation. It does not replace independent native verification.

### 14.3 Conversion report

An optional `.yellow-pi-report.json` download contains the report schema version, engine version, source/destination profile IDs, mapping-rule versions, metadata, field counts, per-role provenance, adjustments, unused source roles, and diagnostics.

The human-readable **Changes** view presents the same information without requiring a download. Report generation and download happen locally. The report is a diagnostic artifact, not an automatically transmitted bug report.

### 14.4 Yellow π project

An optional `.yellow-pi.json` project preserves work for later. The save action explains that it includes the original selected theme files and any supplied parents.

The project contains:

- A fixed format discriminator, `yellow-pi-project`, and schema version.
- Original input bytes encoded as base64, selected filenames, and dependency IDs.
- Source/destination compatibility profile IDs and rule versions.
- Destination-specific user overrides and chosen fallback policies.
- User-facing theme name and relevant session choices.

Do not store executable code, arbitrary plugin definitions, remote dependencies, filesystem access handles, or absolute source paths. Do not trust a saved normalized model or cached diagnostics on import: reparse inputs and regenerate the result.

On opening a project, validate the envelope and decoded sizes before processing its contents. A project cannot bypass ordinary input budgets. If its schema is newer or its compatibility profile is unavailable, explain the limitation. Any migration that may change output requires an explicit local choice; it must not download an old engine or silently claim byte-identical reproduction.

With the same engine/profile versions and choices, reopening a project must reproduce the same native export. Independent recovery of the original input must preserve its original bytes.

### 14.5 Installation guidance

Show concise instructions for the selected destination and platform. Bundle this content and version it alongside the adapter. The website does not launch the destination app, invoke a shell, or edit its configuration.

For Linux, guidance should account for XDG data directories. Typical user locations are `~/.local/share/color-schemes/` for KDE schemes and `~/.local/share/vicinae/themes/` for Vicinae themes, with the appropriate alternative when `XDG_DATA_HOME` is set. Verify these instructions against the supported application releases before publication. Do not assume that all platforms use the Linux directory.

## 15. State, concurrency, and failure recovery

### 15.1 Session state

The session controller owns the principal input, dependency set, detected source/profile, original shared model, destination/profile, overrides, undo history, diagnostics, and last validated export.

Use explicit states rather than inferring readiness from whether a preview happens to exist:

```text
booting → empty → importing
                  ├─ needs-source-choice
                  ├─ needs-dependency
                  ├─ input-error
                  └─ source-ready → converting
                                      ├─ conversion-error
                                      └─ result-ready → download-started
```

Import cancellation leaves the current session unchanged. Selecting a new source when adjustments exist offers a clear **Replace current theme** action, without prompting again for ordinary destination changes or downloads.

Changing the destination preserves the source and keeps separate overrides for each destination/profile. Returning to a previous destination restores its adjustments. Edits never mutate the original normalized source.

### 15.2 Worker protocol

Every request has a job ID and a monotonically increasing session revision. Worker responses include both identifiers. The controller discards stale responses when the user changes source, target, or colors.

Use structured-clone-safe messages. Files can be passed to the worker as File/Blob objects; large buffers can be transferred when their ownership is clear. Do not accidentally detach the only remaining copy of original input or a buffer still used by the file viewer.

Synchronous parsers may not process a cancel message promptly. Cancellation and watchdog recovery therefore terminate and recreate the worker when necessary. Recreating it must use the in-memory bundled code and trigger no network fetch.

Debounce rapid color-picker changes, initially around 120 milliseconds, and compute only the latest requested revision. Preview feedback can update immediately for the direct color edit while export remains disabled until that revision has passed validation.

### 15.3 Undo and reset

One manual color edit, one mapping-choice change, or one repair action is one undoable operation. Preserve a bounded history of at most 100 operations. **Reset adjustments** restores the deterministic initial destination conversion, and **Clear session** removes the source as well.

If processing fails, keep the original input and completed user choices available for retry or project download where safe. Never offer an older export under a newly selected destination without labeling it as stale. The primary export action always refers to the current validated result.

## 16. Diagnostics and product copy

Use stable internal error codes and concise explanations. Technical details can expand below the main message.

| Condition | Severity | Example message and action |
| --- | --- | --- |
| Unknown format | Error | “This file does not match a supported theme format.” Choose the source or inspect the file. |
| Invalid TOML/KConfig | Error | “This value could not be read at line 18.” Show the key and expected form. |
| Missing parent | Error | “This theme inherits from ‘Example Base’.” Select that local file or choose a replacement base. |
| Reference cycle | Error | “These colors refer back to each other.” List the shortest useful cycle. |
| Invalid color | Error | “Expected a valid color for selected-row text.” Preserve the entered text for correction. |
| Unsupported active expression | Error | “This color requires a feature this profile cannot evaluate.” Select a supported profile or supply a value. |
| Unknown inert field | Warning | “This setting is not used by the selected profile.” Retain it in project data. |
| Missing optional destination color | Warning | “This color uses the Vicinae light default.” Link to the role. |
| Collapsed state | Warning | “KDE uses one selection pair here; this export uses your selected-row colors.” Offer the alternate pair. |
| Low contrast | Warning | “Secondary text may be difficult to read on selected rows.” Show the measured pair and optional fixes. |
| Approximate native effect | Warning | “This inactive-state effect is not represented in the destination.” Show the affected state. |
| Resource limit | Error | “This file is larger or more complex than Yellow π can process.” State the relevant limit. |
| Worker failure | Error | “Conversion stopped before a result was produced.” Retry without losing the source. |
| Browser limitation | Error or info | Explain the missing capability; a clipboard limitation must not prevent downloading. |

Do not display a generic “success” badge when known important roles remain unresolved. Conversely, a warning about a valid but imperfect mapping does not need to prevent the user from obtaining the file.

## 17. Static build and hosting

### 17.1 Build shape

An illustrative Vite configuration is:

```ts
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  base: './',
  worker: { format: 'iife' },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
```

The implementation also adds production CSP insertion and build inspection. Exact dependency versions belong in a committed lockfile. The configuration above describes the intended build, not a tested application scaffold.

Vite supports relative base paths, allowing generated asset URLs to resolve beneath an initially unknown hosting path. Use imports and build-generated URLs consistently; do not hardcode `/assets/` or assume the website lives at the domain root. [Vite's relative-base documentation](https://vite.dev/guide/build#relative-base).

The output should resemble:

```text
dist/
  index.html
  assets/
    app-[hash].js
    app-[hash].css
    ...any additional eagerly loaded static chunks
```

Worker code, adapters, defaults, help, and samples are included in those assets. Generate a release asset inventory with byte sizes and hashes outside the application's runtime data path. The application must not fetch that inventory after startup.

### 17.2 Routing and paths

Use one page with in-memory view state. Help can open in a dialog or local panel. If fragments are used, limit them to fixed identifiers such as `#help`; never encode themes or filenames into them.

No server rewrite rule or SPA fallback is required. Verify the same build at `/`, `/yellow-pi/`, and a deeper directory such as `/tools/yellow-pi/`. Reloading the canonical directory URL and opening help must work at each path. Use a trailing-slash directory URL or the host's ordinary index-file behavior.

Opening `index.html` directly through `file://` is not a supported v1 distribution mode; browser module and origin restrictions make it a separate requirement. Ordinary static HTTP(S) delivery requires no application process. The core workflow should not rely on optional secure-context-only features such as clipboard writing.

### 17.3 GitHub Pages example

The build-and-publish pipeline is:

1. Check out the chosen repository revision.
2. Install the locked dependencies using `npm ci` on the pinned supported Node version.
3. Run type checks, engine tests, browser tests, and the production build.
4. Verify the static artifact and its asset/network contract.
5. Upload only `dist/` as the GitHub Pages artifact.
6. Deploy through GitHub Pages, and run a non-sensitive sample smoke check against the published URL.

Use the official Pages workflow and pin action versions during implementation. For branch-based publication, include `.nojekyll` where appropriate. The documented GitHub Pages flow is available in [Vite's static deployment guide](https://vite.dev/guide/static-deploy#github-pages).

Other hosts receive the same directory. They need only serve index files and JavaScript/CSS with correct content types. Custom response headers, serverless functions, environment variables, a database, and cross-origin-isolation headers are not required for the basic application.

Node, the Vite development server, and any local test HTTP server are build/development tools. They are not shipped runtime requirements. Users visiting the deployed site do not run or connect to a Yellow π application server.

### 17.4 Cache and update behavior

Use hashed asset names. Where the host permits it, allow long-lived caching of hashed assets while revalidating `index.html`. Correctness must not depend on configurable cache headers being available on every host.

Load the entire usable application before accepting input, which also avoids late imports of removed chunks after a deployment changes. Do not automatically reload an active session on a preload error or a new release. A user reload retrieves the new static application in the normal way; the current session otherwise continues using its loaded engine and profiles.

Offline use means **the already-loaded tab works without networking**. HTTP caching alone is not a promise that closing the browser and reopening the URL offline will succeed. Persistent offline installation is a separate future distribution decision and must preserve the same no-background-communication requirement if adopted.

## 18. Browser support and performance

The release test matrix targets the current and previous major desktop versions of Chromium, Firefox, and Safari at release time, with current Android Chrome and iOS Safari for the file-picker workflow. Record exact tested versions rather than relying on a moving statement of support.

Required features are ordinary JavaScript modules, File/Blob reading, workers, object URLs, and downloads. Drag and drop and clipboard writing are progressive enhancements. Feature detection must produce a useful limitation message rather than failing silently.

Playwright's browser engines are useful automated coverage, but its WebKit build is not proof of behavior in shipping Safari. Include an actual Safari/iOS check for file selection, Blob workers, and downloads before claiming those platforms are supported.

Initial engineering budgets:

| Measure | Target |
| --- | --- |
| Total compressed startup assets | At most 1 MiB for the two-adapter release |
| Import + resolve + convert, 100 KiB ordinary fixture | p95 below 250 ms on a documented reference desktop |
| Same workflow on documented mobile test device | p95 below 1 second |
| UI response during worker processing | No parsing-related main-thread task over 50 ms |
| Extra working memory for ordinary fixtures | Target below 64 MiB; measure larger inputs up to configured limits |
| Worker completion | Bounded by the watchdog and resource budgets |

These are proposed acceptance targets, not measurements already achieved. Benchmark the production build, record hardware/browser versions, and distinguish simulated CPU throttling from real mobile-device evidence.

Prefer small native controls and plain text output views over a large code-editor dependency. Virtualize long inspection tables only if profiling justifies it. Bundle only the parsers and profiles that are actually supported.

## 19. Verification strategy

### 19.1 Engine and format tests

Use original or appropriately licensed fixtures covering light and dark themes, complete and sparse declarations, inherited themes, references, transparent colors, Unicode metadata, line endings, duplicate/unknown keys, malformed values, and conflicting selection states.

Test behavior rather than snapshots of the implementation's own data structures. Useful assertions include exact resolved values, source-role preservation, deterministic fallback choices, accurate diagnostics, and destination validity.

Property tests should cover color parse/serialize stability within declared precision, bounded termination, reference cycles, alpha-order distinctions, metadata escaping, and the requirement that arbitrary input never becomes executable markup or code.

Every output must be reparsed and semantically compared. Additionally, use an independent native oracle: a Qt/KDE/Vicinae fixture harness or the relevant application's parser at the recorded revision. Two matching bugs in the browser parser and serializer must not pass as compatibility proof.

### 19.2 Native behavior checks

In an isolated test environment, load representative generated themes in the actual target application and inspect the relevant states. Record the application version, Qt/KDE version where relevant, operating system, fixture, screenshots, and known deviations.

Prioritize selected primary/secondary text, normal and alternate views, tooltips, buttons, input focus, alpha behavior, and inactive/disabled states. A native parser check alone does not prove these rendering relationships.

The native harness belongs in development/CI. No native executable, VM, Qt runtime, or native-test service is required by the deployed website. Never test by modifying the developer's active desktop scheme without a separate deliberate test setup.

### 19.3 Network-contract test

Test the production `dist/` artifact from a plain static file server in a clean browser context:

1. Record all initial requests and match them to the exact release asset inventory.
2. Wait for document loading and the worker-ready handshake; then expose the application-ready state.
3. Disable networking and exercise both conversion directions, custom local parents, previews, repairs, undo, help, project save/reopen, and native downloads.
4. Repeat with networking enabled while asserting that no post-ready HTTP(S), WebSocket, or other outbound application requests are attempted.
5. Include adversarial input containing remote icon URLs, parent names resembling URLs, CSS-like values, HTML, and request-looking strings in metadata.
6. Restart the worker and retry failures; these actions must also produce no network requests.
7. Observe CSP violations in the document and worker and fail on attempted forbidden activity, even when the browser successfully blocks it.

Tests should distinguish local Blob URLs from network transfers. Monitor worker activity as well as the page. Inspect the built dependency graph and output strings for forbidden network features; static scans complement, but cannot replace, browser observations.

The test baseline has no extensions or unrelated service workers. A dev-server session with hot reload is not evidence for the production network contract.

### 19.4 UI and deployment tests

Automate the main file-picker path, drag/drop, ambiguous detection, wrong source choice, missing dependencies, failed parsing, rapid target switching, stale-worker responses, color editing, undo, clear-session behavior, and correct download bytes/filenames.

Cover keyboard navigation, focus restoration, screen-reader labels, contrast of application controls, reduced motion, forced colors, 200% zoom, and narrow-width reflow. Include manual checks where automation cannot establish usability.

Run the identical built artifact at root and nested paths with no rewrites, custom API routes, or server functions. Check refresh behavior, correct MIME handling, early CSP placement, worker startup, and the absence of lazy resource requests.

### 19.5 Release acceptance matrix

| ID | Requirement | Release evidence |
| --- | --- | --- |
| A1 | Static deployment only | `dist/` runs on a plain static server; no runtime backend artifact |
| A2 | No theme transfer | Production network-contract tests pass in page and worker |
| A3 | KDE → Vicinae | Complete/sparse/light/dark fixtures produce native-validated outputs |
| A4 | Vicinae → KDE | Equivalent coverage, including conflicting source states |
| A5 | Correct inheritance | Local parents, bundled defaults, missing parents, and cycles tested |
| A6 | Correct color interpretation | Alpha notation, references, native modifiers, and quantization checked against reference behavior |
| A7 | Honest loss reporting | Every generated/unused/unresolved role appears accurately in the report |
| A8 | Preview/export agreement | Both derive from one validated destination revision |
| A9 | Reversible user edits | Undo/reset restore expected values without modifying original source |
| A10 | Project recovery | Original bytes recover; same profiles reproduce identical native output |
| A11 | Safe failure | Limits, malformed metadata, hostile values, and worker termination handled without execution or requests |
| A12 | Usable interface | Accessibility and responsive workflow checks completed |
| A13 | Portable hosting | Root and nested-path production tests pass |
| A14 | Practical performance | Measured results meet the documented budget or an explicitly revised release budget |
| A15 | Native appearance evidence | Representative real-app state checks recorded; limitations stated |

## 20. Delivery plan

### Milestone 1 — Format contracts and fixtures

Pin the initial KDE and Vicinae compatibility profiles. Create the full accepted-key inventories, fallback/default rules, and mapping tables. Select a browser-compatible TOML implementation with the required grammar and type behavior. Establish native-reference fixtures for alpha, inheritance, modifiers, and selection states.

**Exit condition:** profile contracts are explicit, fixtures have independent expected results, and unsupported cases produce defined diagnostics.

### Milestone 2 — Conversion engine

Implement bounded input parsing, reference resolution, the shared model, both mappings, deterministic serialization, reports, and reparse verification. Keep the engine independent of UI code.

**Exit condition:** both directions pass the engine and native-parser fixture suites, including deliberate lossy cases and malformed input.

### Milestone 3 — Svelte workflow

Implement import, source selection, destination choice, the session controller, worker protocol, previews, inspection, adjustments, and download behavior. Add bundled examples and local help.

**Exit condition:** a user can complete the entire workflow by mouse, touch, or keyboard, and stale work cannot be exported.

### Milestone 4 — Local-only guarantees and persistence

Finalize worker packaging, enforced CSP, eager asset loading, production dependency inspection, network tests, report downloads, and project save/reopen. Test resource limits and recovery.

**Exit condition:** all normal and adversarial workflows operate without post-startup network activity, and project recovery is reproducible.

### Milestone 5 — Release validation

Complete native appearance checks, accessibility review, performance measurements, cross-browser checks, nested-path deployment tests, and installation guidance. Package `dist/` for static hosting.

**Exit condition:** the release acceptance matrix is satisfied, the supported-profile list is accurate, and remaining visual differences are documented.

These milestones are engineering checkpoints. They do not require repeated user approvals for ordinary implementation work. Publishing to a chosen account or changing a repository is a separate action from writing this document.

## 21. Extension strategy and settled boundaries

After KDE ↔ Vicinae is reliable, add formats according to demonstrated demand and the quality of their published specifications. Terminal theme formats and editor themes are possible next families, but neither is an adopted roadmap item in this document.

A format with executable configuration needs a restricted declarative import strategy or a separately generated data export. The browser must never run an arbitrary theme script to discover colors. A format requiring remote assets must accept those assets as explicitly supplied local input or report the dependency as unsupported.

Future work can include batch conversion, multi-target downloads, user-saved mapping presets, additional state previews, and optional generation of missing palette colors. Every feature must preserve the same local-processing and static-hosting contract.

The remaining implementation decisions are narrow: the exact pinned native revisions, parser release, fixture licensing, browser-version matrix, and final logo/typographic artwork. They do not reopen the central architecture. Yellow π is a static Svelte application, its conversion engine runs on the user's device, and its output is a file the user can inspect and download.

## 22. Document evidence and limits

This design was informed by the linked primary documentation for Svelte, Vite, browser file APIs and CSP, KDE color roles, Vicinae's parser/resolver/template, Qt colors, and W3C contrast criteria. Those technical references were consulted on 12 September 2026. The public upstream links may change; implementation profiles must record immutable revisions.

The existing local Ovenling website informed the proposed paper/ink palette and family identity. The earlier MacSonomaLight conversion informed a regression scenario, while current source inspection showed why template-only compatibility assumptions are insufficient.

This document specifies intended behavior and verification work. It does not claim that Yellow π has already been implemented, that the proposed performance budgets have been measured, or that a new native conversion has been tested in a running application.
