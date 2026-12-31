<script lang="ts">
  import { isTui, tuiLabel } from './core/tui-profile';
  import { editorExtension } from './core/theme-extension';
  import { editorLabel } from './core/editor-profile';
  import { batLabel } from './core/bat-profile';
  import { claudeLabel } from './core/claude-code-profile';
  import { braveLabel, isBrave } from './core/brave-profile';
  import { onMount, tick } from 'svelte';
  import ColorSidebar from './components/ColorSidebar.svelte';
  import AppearanceButton from './components/AppearanceButton.svelte';
  import SearchSelect from './components/SearchSelect.svelte';
  import ThemePreview from './components/ThemePreview.svelte';
  import { isGtk } from './core/gtk-profile';
  import { nativeColorText } from './adapters/registry';
  import { toCss, toHex } from './core/color';
  import { suggestRepair, type ColorRepair } from './core/repair';
  import { textFile } from './core/input';
  import { labelFor } from './core/profiles';
  import { btopCanBeEmpty } from './core/btop-profile';
  import {
    emptyOverrides,
    FORMAT_EXTENSIONS,
    FORMAT_LABELS,
    FORMAT_NAMES,
    FORMATS,
    LIMITS,
    TEXT_CONTRAST_TARGET,
    type Color,
    type ContrastCheck,
    type Conversion,
    type Diagnostic,
    type Format,
    type InputFile,
    type Job,
    type Options,
    type Overrides,
    type Variant,
  } from './core/types';
  import { WorkerClient } from './session/worker-client';
  import {
    adjustmentShortcut,
    emptyHistory,
    recordAdjustment,
    travelHistory,
    type AdjustmentState,
  } from './session/adjustment-history';

  let { aboutHref }: { aboutHref?: string } = $props();

  const softwareOptions = FORMATS.map((format) => ({
    value: format,
    label: FORMAT_NAMES[format],
  })).sort((a, b) => a.label.localeCompare(b.label, 'en', { sensitivity: 'base' }));

  type Phase =
    | 'booting'
    | 'empty'
    | 'needs-source-choice'
    | 'needs-dependency'
    | 'needs-root'
    | 'input-error'
    | 'converting'
    | 'result-ready';
  let phase = $state<Phase>('booting'),
    workerReady = $state(false);
  let files = $state.raw<InputFile[]>([]),
    rootId = $state(''),
    source = $state<Options['source']>('auto'),
    target = $state<Format>('vicinae');
  let themeName = $state(''),
    nameTouched = $state(false),
    selection = $state<'row' | 'text'>('row'),
    replaceParent = $state(false);
  let overrides = $state.raw<Overrides>(emptyOverrides());
  let sourceVariant = $state<Variant | undefined>(undefined);
  let sourceTheme = $state<string | undefined>(undefined);
  let history = $state.raw(emptyHistory());
  let result = $state.raw<Conversion | null>(null),
    sourceSummary = $state.raw<Conversion['source'] | null>(null),
    error = $state.raw<Diagnostic | null>(null);
  let pending = $state.raw<InputFile[] | null>(null);
  let pendingRootId = $state('');
  let rootChoice = $state('');
  let tab = $state('Preview'),
    previewSplit = $state(50),
    status = $state('Starting Yellow π…');
  let paste = $state(''),
    pasteName = $state('pasted-theme.colors'),
    editingPaste = $state(false),
    pasteError = $state('');
  let appearance = $state<'system' | 'light' | 'dark'>('system'),
    showInstall = $state(false),
    reading = $state(false);
  let fileInput: HTMLInputElement,
    parentInput: HTMLInputElement,
    pasteInput: HTMLTextAreaElement,
    repairDialog: HTMLDialogElement,
    pasteDialog: HTMLDialogElement;
  let repair = $state.raw<ColorRepair | null>(null),
    repairCheck = $state.raw<ContrastCheck | null>(null);
  let inspection = $state<{ key: string; background?: string } | null>(null);
  const editingKey = $derived(inspection?.key ?? null);
  const editingKeys = $derived(
    inspection ? [inspection.key, ...(inspection.background ? [inspection.background] : [])] : [],
  );
  let liveColor = $state.raw<{
    key: string;
    color: Color;
    target: Format;
    committed: boolean;
  } | null>(null);
  const previewColors = $derived(
    liveColor && liveColor.target === target && editingKeys.includes(liveColor.key)
      ? { [liveColor.key]: liveColor.color }
      : undefined,
  );
  let inspectorTrigger: HTMLElement | null = null;
  let hoveredRepair = $state<string | null>(null),
    focusedRepair = $state<string | null>(null),
    repairOpen = $state(false);
  // One cache per conversion; a preview never enters the adjustment history or export.
  const repairSuggestions = $derived.by(() => {
    const suggestions = new Map<string, ColorRepair | null>();
    if (result)
      for (const check of result.checks.filter((check) => check.passes === false).slice(0, 5))
        suggestions.set(check.id, suggestRepair(result, check.id));
    return suggestions;
  });
  $effect(() => {
    repairSuggestions;
  });
  const current = $derived(phase === 'result-ready' && result?.target === target && !reading);
  const colorEditable = $derived(
    workerReady &&
      !reading &&
      result?.target === target &&
      (phase === 'result-ready' || phase === 'converting'),
  );
  const visibleChecks = $derived(
    (result && isTui(result.target)) ||
      result?.target === 'starship' ||
      result?.target === 'bat' ||
      result?.target === 'codex' ||
      result?.target === 'claude-code'
      ? result.checks.filter((check) => check.passes !== null)
      : (result?.checks ?? []),
  );
  const previewCheck = $derived(
    current && !repairOpen
      ? (result?.checks.find((check) => check.id === (hoveredRepair ?? focusedRepair)) ?? null)
      : null,
  );
  const previewRepairColors = $derived(
    previewCheck ? (repairSuggestions.get(previewCheck.id) ?? null) : null,
  );
  let client: WorkerClient;
  let fileSequence = 0,
    importRevision = 0,
    debounce: ReturnType<typeof setTimeout> | undefined;
  const downloads = new Map<string, ReturnType<typeof setTimeout>>();
  const hasAdjustments = $derived(Object.values(overrides).some((o) => Object.keys(o).length > 0));
  const adjustedCount = $derived(Object.keys(overrides[target]).length);
  const job = (): Job => ({
    files,
    rootId,
    options: {
      source,
      sourceVariant,
      sourceTheme,
      target,
      name: nameTouched ? themeName : undefined,
      selection,
      replaceParent,
      overrides: { ...overrides[target] },
    },
  });

  onMount(() => {
    client = new WorkerClient((response) => {
      if (response.type === 'ready') {
        workerReady = true;
        if (files.length && rootId) run();
        else {
          phase = files.length ? 'needs-root' : 'empty';
          status = 'Ready to open a theme. Your files stay in your browser.';
        }
      } else if (response.type === 'error') {
        result = null;
        sourceSummary = null;
        error = response.diagnostic;
        phase =
          error.code === 'MISSING_PARENT'
            ? 'needs-dependency'
            : ['UNKNOWN_FORMAT', 'AMBIGUOUS_SOURCE'].includes(error.code)
              ? 'needs-source-choice'
              : 'input-error';
        if (error.code === 'WORKER_FAILURE') workerReady = false;
        status = error.message;
      } else if (response.type === 'result') {
        result = response.result;
        if (liveColor?.committed) liveColor = null;
        sourceSummary = result.source;
        if (!nameTouched) themeName = result.name;
        phase = 'result-ready';
        error = null;
        status = `Ready to download ${FORMAT_LABELS[target]}.`;
      }
    });
    client.start();
    return () => {
      client.stop();
      clearTimeout(debounce);
      for (const [url, timer] of downloads) {
        clearTimeout(timer);
        URL.revokeObjectURL(url);
      }
    };
  });
  function run() {
    clearRepairPreview();
    clearTimeout(debounce);
    client.invalidate();
    error = null;
    showInstall = false;
    if (!files.length || !rootId || !workerReady) return;
    phase = 'converting';
    status = 'Converting and checking your theme…';
    client.submit({ type: 'convert', job: job() });
  }
  function scheduleName() {
    clearRepairPreview();
    nameTouched = true;
    phase = 'converting';
    client.invalidate();
    clearTimeout(debounce);
    debounce = setTimeout(run, 180);
  }
  function acceptFiles(next: InputFile[], principalId = '') {
    inspection = null;
    pendingRootId = '';
    pending = null;
    files = next;
    rootId = principalId || (next.length === 1 ? next[0].id : '');
    rootChoice = rootId;
    source = 'auto';
    sourceVariant = undefined;
    sourceTheme = undefined;
    overrides = emptyOverrides();
    history = emptyHistory();
    previewSplit = 50;
    nameTouched = false;
    replaceParent = false;
    error = null;
    if (rootId) run();
    else {
      client.invalidate();
      result = null;
      sourceSummary = null;
      themeName = '';
      phase = 'needs-root';
      status = 'Choose the theme to convert. It can use colors from the other files.';
    }
  }
  function stageFiles(next: InputFile[], principalId = '') {
    if (hasAdjustments) {
      pending = next;
      pendingRootId = principalId;
      status = 'Replacing this theme will discard your color edits.';
    } else acceptFiles(next, principalId);
  }
  async function readFiles(list: FileList | File[] | null, adding = false) {
    if (!list?.length) return;
    const revision = ++importRevision;
    reading = true;
    clearRepairPreview();
    try {
      const selected = Array.from(list);
      if (
        selected.length + (adding ? files.length : 0) > LIMITS.files ||
        selected.some((f) => f.size > LIMITS.file)
      )
        throw new Error('Choose up to eight files, no larger than 1 MiB each.');
      if (
        selected.reduce(
          (n, f) => n + f.size,
          adding ? files.reduce((n, f) => n + f.bytes.length, 0) : 0,
        ) > LIMITS.total
      )
        throw new Error('Choose files that add up to 8 MiB or less.');
      const next = await Promise.all(
        selected.map(async (f) => ({
          id: nextFileId(),
          name: f.name,
          bytes: new Uint8Array(await f.arrayBuffer()),
        })),
      );
      if (revision !== importRevision) return;
      if (adding) {
        files = [...files, ...next];
        run();
      } else stageFiles(next);
    } catch (e) {
      error = {
        code: 'FILE_READ',
        severity: 'error',
        message: e instanceof Error ? e.message : 'Couldn’t read this file. Try opening it again.',
      };
      status = error.message;
    } finally {
      if (revision === importRevision) reading = false;
      if (fileInput) fileInput.value = '';
      if (parentInput) parentInput.value = '';
    }
  }
  function allowFileDrop(event: DragEvent) {
    if (!event.dataTransfer?.types.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  }
  function dropThemeFiles(event: DragEvent) {
    if (!event.dataTransfer?.files.length) return;
    event.preventDefault();
    pasteDialog.close();
    repairDialog.close();
    void readFiles(event.dataTransfer.files);
  }
  function replaceCurrent() {
    if (pending) acceptFiles(pending, pendingRootId);
    else if (pendingRootId) changeRoot(pendingRootId);
  }
  function nextFileId() {
    let id: string;
    do {
      id = `file-${++fileSequence}`;
    } while (files.some((file) => file.id === id));
    return id;
  }
  function changeRoot(id: string) {
    inspection = null;
    rootId = id;
    rootChoice = id;
    pendingRootId = '';
    source = 'auto';
    sourceVariant = undefined;
    sourceTheme = undefined;
    nameTouched = false;
    replaceParent = false;
    overrides = emptyOverrides();
    history = emptyHistory();
    previewSplit = 50;
    run();
  }
  function chooseRoot(id: string) {
    if (id === rootId) return;
    if (hasAdjustments) {
      pendingRootId = id;
      pending = null;
    } else changeRoot(id);
  }
  function openPaste(edit = false) {
    editingPaste = edit;
    pasteError = '';
    if (edit) {
      const file = files.find((f) => f.id === rootId);
      if (!file) return;
      paste = new TextDecoder().decode(file.bytes);
      pasteName = file.name;
    }
    pasteDialog.showModal();
    pasteInput.focus();
  }
  function usePaste() {
    if (!paste.trim()) return;
    const original = editingPaste ? files.find((f) => f.id === rootId) : undefined;
    const input = textFile(
      pasteName || 'pasted-theme.colors',
      paste,
      original?.id ?? `paste-${++fileSequence}`,
    );
    if (input.bytes.length > LIMITS.file) {
      pasteError = 'The pasted text is too long. Paste up to 1 MiB.';
      return;
    }
    stageFiles(
      original ? files.map((file) => (file.id === original.id ? input : file)) : [input],
      input.id,
    );
    pasteDialog.close();
  }
  function adjust(next: AdjustmentState, group?: symbol) {
    if (!(group ? colorEditable : current)) return;
    next = { sourceVariant, sourceTheme, ...next };
    const recorded = recordAdjustment(
      history,
      { overrides, selection, target, sourceVariant, sourceTheme },
      next,
      group,
    );
    if (recorded === history) return;
    history = recorded;
    restoreAdjustment(next);
  }
  function restoreAdjustment(state: AdjustmentState) {
    if (
      target !== state.target ||
      sourceVariant !== state.sourceVariant ||
      sourceTheme !== state.sourceTheme
    )
      inspection = null;
    overrides = state.overrides;
    selection = state.selection;
    target = state.target;
    sourceVariant = state.sourceVariant;
    sourceTheme = state.sourceTheme;
    run();
  }
  function applyOverride(key: string, value?: string, group?: symbol) {
    if (!colorEditable || !result?.fields.some((field) => field.key === key)) return;
    if (liveColor?.key === key) liveColor = { ...liveColor, committed: true };
    applyOverrides({ [key]: value }, group);
  }
  function previewColor(key: string, color: Color | null) {
    clearRepairPreview();
    if (color && colorEditable) liveColor = { key, color, target, committed: false };
    else if (liveColor?.key === key) liveColor = null;
  }
  function applyOverrides(values: Record<string, string | undefined>, group?: symbol) {
    const next = { ...overrides[target] };
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined) next[key] = value;
      else delete next[key];
    }
    adjust({ overrides: { ...overrides, [target]: next }, selection, target }, group);
  }
  function undo() {
    navigateHistory('undo');
  }
  function redo() {
    navigateHistory('redo');
  }
  function navigateHistory(direction: 'undo' | 'redo') {
    if (!current) return;
    liveColor = null;
    const change = travelHistory(history, direction);
    if (!change) return;
    history = change.history;
    restoreAdjustment(change.state);
  }
  function historyKeys(event: KeyboardEvent) {
    if (event.defaultPrevented) return;
    if (event.key === 'Escape' && editingKey && !document.querySelector('dialog[open]')) {
      event.preventDefault();
      closeInspector();
      return;
    }
    const action = adjustmentShortcut(event);
    if (!action || !current || document.querySelector('dialog[open]')) return;
    const element = event.target;
    if (
      element instanceof HTMLElement &&
      (element.isContentEditable ||
        element.closest('textarea, select, [role="textbox"]') ||
        (element instanceof HTMLInputElement &&
          ![
            'button',
            'checkbox',
            'radio',
            'range',
            'color',
            'submit',
            'reset',
            'file',
            'image',
          ].includes(element.type)))
    )
      return;
    if (!(action === 'undo' ? history.past : history.future).length) return;
    event.preventDefault();
    navigateHistory(action);
  }
  function reset() {
    adjust({ overrides: { ...overrides, [target]: {} }, selection: 'row', target });
  }
  function selectionChanged(value: 'row' | 'text') {
    adjust({ overrides, selection: value, target });
  }
  function colorLabel(format: Format, key: string, color: Color, literal?: string): string {
    if (literal) return literal;
    if (format === 'btop' && btopCanBeEmpty(key) && color.a === 0)
      return key === 'main_bg' ? 'Terminal default' : 'No gradient stop';
    return nativeColorText(format, key, { color });
  }
  async function inspect(key: string, background?: string) {
    if (!current || !result?.fields.some((field) => field.key === key)) return;
    clearRepairPreview();
    inspectorTrigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    liveColor = null;
    inspection = {
      key,
      background:
        background !== key && result.fields.some((field) => field.key === background)
          ? background
          : undefined,
    };
    tab = 'Preview';
    await tick();
    document.getElementById('color-value')?.focus({
      preventScroll: window.matchMedia('(min-width: 701px)').matches,
    });
  }
  function closeInspector() {
    liveColor = null;
    inspection = null;
    inspectorTrigger?.focus({ preventScroll: true });
  }
  function clearRepairPreview() {
    hoveredRepair = null;
    focusedRepair = null;
  }
  function previewRepair(check: ContrastCheck) {
    if (!result || !current) return;
    repairCheck = check;
    repair = repairSuggestions.get(check.id) ?? null;
    clearRepairPreview();
    repairOpen = true;
    repairDialog.showModal();
  }
  function applyRepair() {
    if (!repair || !current) return;
    applyOverrides(
      Object.fromEntries(
        repair.changes.map((change) => [
          change.key,
          nativeColorText(target, change.key, { color: change.after }),
        ]),
      ),
    );
    repairDialog.close();
  }
  function clearSession() {
    importRevision++;
    reading = false;
    clearTimeout(debounce);
    client.stop();
    workerReady = false;
    files = [];
    rootId = '';
    rootChoice = '';
    result = null;
    sourceSummary = null;
    overrides = emptyOverrides();
    history = emptyHistory();
    previewSplit = 50;
    themeName = '';
    nameTouched = false;
    source = 'auto';
    sourceVariant = undefined;
    sourceTheme = undefined;
    target = 'vicinae';
    selection = 'row';
    replaceParent = false;
    pending = null;
    pendingRootId = '';
    error = null;
    paste = '';
    pasteName = 'pasted-theme.colors';
    editingPaste = false;
    pasteError = '';
    pasteDialog.close();
    showInstall = false;
    inspection = null;
    clearRepairPreview();
    repair = null;
    repairCheck = null;
    tab = 'Preview';
    for (const [url, timer] of downloads) {
      clearTimeout(timer);
      URL.revokeObjectURL(url);
    }
    downloads.clear();
    status = 'Session cleared. Restarting Yellow π…';
    phase = 'booting';
    client.start();
  }
  function download(
    text: string | Uint8Array,
    filename: string,
    type = 'text/plain;charset=utf-8',
  ) {
    const url = URL.createObjectURL(new Blob([text as BlobPart], { type }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    downloads.set(
      url,
      setTimeout(() => {
        URL.revokeObjectURL(url);
        downloads.delete(url);
      }, 30_000),
    );
  }
  function exportTheme() {
    if (!current || !result) return;
    if ((result.target === 'antigravity-ide' || result.target === 'vscode') && result.editorOptions)
      download(
        editorExtension(result.name, result.text, result.editorOptions),
        result.filename.replace(/\.json$/, '.vsix'),
        'application/vsix',
      );
    else download(result.text, result.filename);
    status = 'Download started.';
    showInstall = true;
  }
  function tabKeys(event: KeyboardEvent) {
    const tabs = ['Preview', 'File'],
      index = tabs.indexOf(tab);
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    tab =
      event.key === 'Home'
        ? tabs[0]
        : event.key === 'End'
          ? tabs.at(-1)!
          : tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    document.getElementById(`tab-${tab}`)?.focus();
  }
</script>

<svelte:window onkeydown={historyKeys} ondragover={allowFileDrop} ondrop={dropThemeFiles} />

<div class="app" data-theme={appearance} data-ready={workerReady ? 'true' : 'false'}>
  <a class="skip-link" href="#workspace">Skip to converter</a>
  <header class="app-header">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">π</span>
      <div>
        <h1 aria-label="Yellow Pi">
          {#if aboutHref}<a href={aboutHref}>Yellow π</a>{:else}Yellow π{/if}
        </h1>
        <span class="maker">BY OVENLING</span>
      </div>
    </div>
    <nav aria-label="Application">
      <AppearanceButton bind:value={appearance} />
    </nav>
  </header>
  <main id="workspace">
    <input
      class="sr-only"
      tabindex="-1"
      aria-label="Choose theme files"
      type="file"
      multiple
      accept=".yml,.yaml,.colors,.toml,.theme,.tmTheme,.conf,.ini,.el,.css,.ghostty,.lua,.vim,.kdl,.themerc,.xml,.json,.jsonc,application/json,application/xml,text/xml,text/css,text/plain"
      bind:this={fileInput}
      onchange={(e) => readFiles(e.currentTarget.files)}
    />
    <input
      class="sr-only"
      tabindex="-1"
      aria-label="Choose inherited theme files"
      type="file"
      multiple
      accept=".toml,.colors,.conf,.lua,.kdl,.themerc,text/plain"
      bind:this={parentInput}
      onchange={(e) => readFiles(e.currentTarget.files, true)}
    />
    {#if !files.length}
      <section class="intro">
        <h2>Convert color themes</h2>
        <p>Use your editor’s colors in your terminal, browser, or another app.</p>
      </section>
      <section class="import-card" aria-label="Import a theme">
        <div class="swatch-strip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="drop-icon" aria-hidden="true">↧</div>
        <h3>Drop a theme file here</h3>
        <p class="supported-categories">
          Desktop themes · Window managers · Editors · AI tools · Terminals · Shell prompts ·
          Launchers · Browsers · Chat apps · Media players · Creative tools
        </p>
        <button class="primary" disabled={!workerReady || reading} onclick={() => fileInput.click()}
          >Choose a file<span aria-hidden="true">↗</span></button
        ><button class="text-button" disabled={!workerReady} onclick={() => openPaste()}
          >or paste theme text</button
        >
        <div class="privacy">
          <span aria-hidden="true">◉</span> Your files stay in your browser. Once the page loads, you
          can work offline without an account.
        </div>
      </section>
      <div class="principles">
        <div>
          <span>01</span>
          <h3>Choose an app</h3>
          <p>
            Check that <strong>From</strong> shows the right app. Under <strong>To</strong>, choose
            the app you want to use.
          </p>
        </div>
        <div>
          <span>02</span>
          <h3>Try the colors</h3>
          <p>Click the preview to edit a color. Yellow π flags text that may be hard to read.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Download your theme</h3>
          <p>Once the download starts, Yellow π shows you how to install the theme in your app.</p>
        </div>
      </div>
    {/if}
    {#if pending || pendingRootId}<div class="notice">
        <strong>Replace the current theme?</strong>
        <p>Replacing this theme will discard your color edits.</p>
        <div class="button-row">
          <button class="primary" onclick={replaceCurrent}>Replace current theme</button><button
            onclick={() => {
              pending = null;
              pendingRootId = '';
              rootChoice = rootId;
            }}>Keep current theme</button
          >
        </div>
      </div>{/if}
    {#if error}<div class="error-panel" role="alert">
        <strong>{error.message}</strong>{#if error.file || error.nativePath || error.line}<p>
            {error.file ?? ''}
            {error.nativePath ?? ''}
            {error.line ? `· line ${error.line}` : ''}
          </p>{/if}{#if phase === 'needs-dependency'}<div class="button-row">
            <button onclick={() => parentInput.click()}>Choose inherited theme file</button><button
              onclick={() => {
                replaceParent = true;
                run();
              }}>Use bundled base instead</button
            >
          </div>
          <small>The built-in theme will supply the missing colors. They may look different.</small
          >{/if}{#if !workerReady}<button
            onclick={() => {
              phase = 'booting';
              error = null;
              client.start();
            }}>Retry converter</button
          >{/if}
      </div>{/if}
    {#if files.length}
      <div class="workspace-heading">
        <div>
          <h2>Theme conversion</h2>
        </div>
        <div class="button-row">
          <button
            class="quiet-button"
            disabled={!workerReady || reading}
            onclick={() => fileInput.click()}>Choose another file</button
          ><button class="quiet-button" onclick={clearSession}>Clear session</button>
        </div>
      </div>
      <section class="conversion-controls panel" aria-label="Conversion settings">
        <SearchSelect
          id="source-format"
          label="From"
          value={source}
          options={[
            {
              value: 'auto',
              label: sourceSummary
                ? `Detected: ${FORMAT_NAMES[sourceSummary.format]}`
                : 'Detect automatically',
            },
            ...softwareOptions,
          ]}
          onchange={(value) => {
            source = value as Options['source'];
            inspection = null;
            run();
          }}
        />
        <span class="conversion-arrow" aria-hidden="true">→</span>
        <SearchSelect
          id="destination"
          label="To"
          value={target}
          options={softwareOptions}
          onchange={(value) => {
            target = value as Format;
            inspection = null;
            run();
          }}
        />
        <div class="theme-name">
          <label for="theme-name">Theme name</label><input
            id="theme-name"
            bind:value={themeName}
            oninput={scheduleName}
            maxlength="256"
            placeholder="Enter a theme name"
          />
        </div>
      </section>
      {#if files.length > 1 || !rootId}<section class="file-chooser panel">
          <h3>Choose the theme to convert</h3>
          <p>Yellow π uses the other files only if this theme refers to them.</p>
          <div class="file-options">
            {#each files as file}<label
                ><input
                  type="radio"
                  name="principal"
                  value={file.id}
                  bind:group={rootChoice}
                  onchange={() => chooseRoot(file.id)}
                /><span>{file.name}</span></label
              >{/each}
          </div>
        </section>{/if}
      <div class="workspace-grid">
        <aside class="source-panel panel" aria-label="Source colors">
          <h3>
            {sourceSummary?.name ?? files.find((f) => f.id === rootId)?.name ?? 'Choose a source'}
          </h3>
          <p class="source-meta">
            {sourceSummary
              ? `${FORMAT_LABELS[sourceSummary.format]} · ${sourceSummary.variant} appearance`
              : `${files.length} local file${files.length > 1 ? 's' : ''}`}
          </p>
          {#if sourceSummary?.availableThemes?.length}<label
              >Theme in family<select
                aria-label="Theme in family"
                value={sourceSummary.name}
                onchange={(event) =>
                  adjust({
                    overrides: emptyOverrides(),
                    selection,
                    target,
                    sourceTheme: event.currentTarget.value,
                  })}
                >{#each sourceSummary.availableThemes as name}<option value={name}>{name}</option
                  >{/each}</select
              ></label
            >{/if}
          {#if sourceSummary?.availableVariants?.length}
            <label for="source-palette">Source palette</label>
            <select
              id="source-palette"
              value={sourceSummary.variant}
              disabled={!current}
              onchange={(event) =>
                adjust({
                  overrides: emptyOverrides(),
                  selection,
                  target,
                  sourceVariant: event.currentTarget.value as Variant,
                })}
            >
              {#each sourceSummary.availableVariants as variant}<option value={variant}
                  >{variant === 'light' ? 'Light' : 'Dark'}</option
                >{/each}
            </select>
          {/if}
          {#if sourceSummary}<div class="source-palette">
              {#each Object.entries(sourceSummary.colors)
                .filter(([, v]) => v.origin === 'explicit')
                .slice(0, 12) as [key, value]}<div class="source-color">
                  <span class="color-chip" style:background={toCss(value.color)}></span><span
                    ><span class="source-color-name" title={key}
                      >{isBrave(sourceSummary.format)
                        ? braveLabel(key)
                        : sourceSummary.format === 'antigravity-ide' ||
                            sourceSummary.format === 'vscode'
                          ? editorLabel(key, sourceSummary.editorOptions)
                          : isTui(sourceSummary.format)
                            ? tuiLabel(key)
                            : sourceSummary.format === 'claude-code'
                              ? claudeLabel(key)
                              : sourceSummary.format === 'bat' || sourceSummary.format === 'codex'
                                ? batLabel(key, sourceSummary.batOptions)
                                : labelFor(key)}</span
                    ><code
                      >{colorLabel(
                        sourceSummary.format,
                        key,
                        value.color,
                        value.nativeLiteral,
                      )}</code
                    ></span
                  >
                </div>{/each}
            </div>{/if}
          <div class="source-actions">
            {#if sourceSummary?.inherits && !(sourceSummary.format === 'vicinae' ? ['vicinae-light', 'vicinae-dark'] : sourceSummary.format === 'helix' ? ['default', 'base16_default'] : []).includes(sourceSummary.inherits)}
              <button
                class="text-button"
                disabled={!workerReady}
                onclick={() => parentInput.click()}>＋ Add inherited theme</button
              >
              {#if sourceSummary.format === 'vicinae' || sourceSummary.format === 'helix'}
                <small>Inherits from {sourceSummary.inherits}.toml.</small>
              {:else}
                <small>Uses colors from {sourceSummary.inherits}.</small>
              {/if}
            {/if}
            <button
              class="text-button"
              disabled={!rootId || !workerReady}
              onclick={() => openPaste(true)}>Edit theme text</button
            >
          </div>
        </aside>
        <section
          class="result-panel panel"
          aria-label="Converted theme"
          aria-busy={phase === 'converting'}
        >
          <div class="workspace-toolbar">
            <div role="tablist" tabindex="-1" aria-label="View the theme" onkeydown={tabKeys}>
              {#each ['Preview', 'File'] as name}<button
                  role="tab"
                  id={`tab-${name}`}
                  aria-selected={tab === name}
                  aria-controls="result-content"
                  tabindex={tab === name ? 0 : -1}
                  onclick={() => (tab = name)}>{name}</button
                >{/each}
            </div>
            <div class="undo-controls">
              <button
                class="history-button"
                title="Undo last adjustment (Ctrl/Cmd+Z)"
                aria-label="Undo last adjustment"
                aria-keyshortcuts="Control+z Meta+z"
                disabled={!history.past.length || !current}
                onclick={undo}>↶</button
              ><button
                class="history-button"
                title="Redo last adjustment (Ctrl/Cmd+Shift+Z or Ctrl+Y)"
                aria-label="Redo last adjustment"
                aria-keyshortcuts="Control+Shift+z Meta+Shift+z Control+y"
                disabled={!history.future.length || !current}
                onclick={redo}>↷</button
              ><button
                class="quiet-button"
                disabled={(!adjustedCount && selection === 'row') || !current}
                onclick={reset}>Reset</button
              >
              {#if result}<button
                  class="primary download-button"
                  disabled={!current}
                  aria-label={`Download ${FORMAT_LABELS[target]}`}
                  title={result.target === 'antigravity-ide' || result.target === 'vscode'
                    ? result.filename.replace(/\.json$/, '.vsix')
                    : result.filename}
                  onclick={exportTheme}>Download</button
                >{/if}
            </div>
          </div>
          <div
            id="result-content"
            class:scroll-preview={['blender', 'vscode', 'zed', 'neovim'].includes(target) &&
              tab === 'Preview'}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            tabindex="0"
          >
            {#if result}
              {#if tab === 'Preview'}
                <ThemePreview
                  {result}
                  {inspect}
                  repair={previewRepairColors}
                  repairCheck={previewCheck}
                  liveColors={previewColors}
                  bind:split={previewSplit}
                />
                {#if visibleChecks.some((check) => check.passes !== true)}<div class="readability">
                    <div class="section-title">
                      <div>
                        <span class="eyebrow">READABILITY</span>
                        <h3>Contrast checks</h3>
                      </div>
                      <span
                        >{visibleChecks.filter((c) => c.passes).length}/{visibleChecks.length} pairs
                        pass</span
                      >
                    </div>
                    <p>
                      Yellow π checks regular text against its background for a contrast ratio of at
                      least {TEXT_CONTRAST_TARGET}:1. The check covers color contrast only.
                    </p>
                    <div class="contrast-list">
                      {#each visibleChecks
                        .filter((c) => c.passes !== true)
                        .slice(0, 5) as check}<div class="contrast-row">
                          <span class="contrast-symbol" aria-hidden="true">△</span><span
                            >{check.label}<small
                              >{check.ratio === null
                                ? 'Unknown backdrop'
                                : `${check.ratio.toFixed(2)}:1 · below ${TEXT_CONTRAST_TARGET}:1`}</small
                            ></span
                          >{#if check.ratio !== null}<button
                              class="text-button"
                              disabled={!current}
                              onpointerenter={() => (hoveredRepair = check.id)}
                              onpointerleave={() => (hoveredRepair = null)}
                              onfocus={(event) => {
                                if (event.currentTarget.matches(':focus-visible'))
                                  focusedRepair = check.id;
                              }}
                              onblur={() => (focusedRepair = null)}
                              onclick={() => previewRepair(check)}>Preview repair</button
                            >{/if}
                        </div>{/each}
                    </div>
                  </div>{/if}
              {:else}<div class="file-view">
                  <div class="section-title">
                    <h3>Exported theme</h3>
                    <span class="file-extension">.{FORMAT_EXTENSIONS[target]}</span>
                  </div>
                  <p>
                    {result.filename} · {new TextEncoder()
                      .encode(result.text)
                      .length.toLocaleString()} bytes · UTF-8
                  </p>
                  <textarea
                    class="native-file"
                    aria-label="Native theme file"
                    readonly
                    value={result.text}
                    rows="26"
                    wrap="off"
                  ></textarea>
                </div>{/if}
            {:else if phase !== 'converting' && phase !== 'booting'}<div class="waiting-view">
                <span class="waiting-mark" aria-hidden="true">π</span>
                <h3>
                  {phase === 'needs-root'
                    ? 'Choose a file to preview'
                    : 'Couldn’t convert this theme'}
                </h3>
                <p>
                  {error
                    ? 'Check the message above, then try again.'
                    : 'Select the theme you want to convert from the list above.'}
                </p>
                {#if workerReady && rootId}<button onclick={run}>Retry conversion</button>{/if}
              </div>{/if}
          </div>
        </section>
        {#if result}<ColorSidebar
            {result}
            {files}
            sourceId={rootId}
            {current}
            editable={colorEditable}
            {selection}
            {selectionChanged}
            {inspect}
            apply={applyOverride}
            preview={previewColor}
            close={closeInspector}
            {editingKeys}
          />{/if}
      </div>
      {#if showInstall}<section class="install-panel panel">
          <span class="eyebrow">DOWNLOAD STARTED</span>
          <h3>Install the theme</h3>
          {#if isBrave(target)}<p>
              Put the downloaded file in its own folder and name it <code>manifest.json</code>. Open
              <code>brave://extensions</code>, enable Developer mode, choose Load unpacked, and
              select that folder. The same theme works in Brave and Brave Origin on desktop.
            </p>
          {:else if target === 'antigravity-ide' || target === 'vscode'}<p>
              In {target === 'vscode' ? 'VS Code' : 'Antigravity IDE'}, run
              <code>Extensions: Install from VSIX…</code>, choose the downloaded file, then select
              <strong>{result?.name}</strong>
              under
              <code>Preferences: Color Theme</code>.
            </p>
          {:else if target === 'neovim'}<p>
              Save the downloaded Lua file in <code>~/.config/nvim/colors/</code>, then select it
              with <code>:colorscheme {result?.filename.replace(/\.lua$/, '')}</code>. Yellow π
              reads global highlight settings written directly in the file. It never runs your Lua
              or Vimscript.
            </p>
          {:else if target === 'zed'}<p>
              Save the JSON file in <code>~/.config/zed/themes/</code>. Open Zed’s theme selector
              with <code>Ctrl+K Ctrl+T</code> (Linux/Windows) or
              <code>Cmd+K Cmd+T</code>
              (macOS), then choose <strong>{result?.name}</strong>. If you imported a family of
              themes, the download includes the other themes too. Your original files stay
              unchanged.
            </p>
          {:else if target === 'driftwm'}<p>
              Copy the color settings into the existing <code>[decorations]</code> and
              <code>[output.outline]</code> sections of <code>~/.config/driftwm/config.toml</code>.
              Keep your other settings and use each section heading only once. Check the file with
              <code>driftwm --check-config</code>. DriftWM reloads changes automatically. To see
              borders, set <code>border_width</code> above zero. Title bars appear only on windows that
              let DriftWM draw them. The theme leaves both settings unchanged.
            </p>
          {:else if target === 'walker'}<p>
              Save as <code>~/.config/walker/themes/yellow-pi/style.css</code>, then set
              <code>theme = "yellow-pi"</code> in <code>~/.config/walker/config.toml</code> and restart
              Walker. Yellow π imports Walker’s standard named colors. The new theme uses Walker’s default
              XML layouts and leaves out custom CSS and layouts.
            </p>
          {:else if target === 'ytm-player'}<p>
              Save as <code>~/.config/ytm-player/theme.toml</code> and restart ytm-player. The file
              changes 21 colors in your current Textual theme. You can leave
              <code>config.toml</code>, sign-in details, and playback settings alone. The preview
              fills in missing colors with examples from ytm-dark.
            </p>
          {:else if target === 'fzf'}<p>
              Save the options file, then point <code>FZF_DEFAULT_OPTS_FILE</code> to it, or add its
              <code>--color</code> option to your existing fzf options.
            </p>
          {:else if target === 'fuzzel'}<p>
              Merge the downloaded <code>[colors]</code> section into
              <code>~/.config/fuzzel/fuzzel.ini</code>, or save it separately and add an absolute
              <code>include</code> path in the main section of your Fuzzel configuration. Restart Fuzzel
              to apply it.
            </p>
          {:else if target === 'glow'}<p>
              Save the JSON file, then try it with <code>glow -s {result?.filename} README.md</code
              >. This Glamour style changes how Glow displays Markdown. The rest of the terminal
              keeps its colors.
            </p>
          {:else if target === 'herdr'}<p>
              Merge the downloaded <code>[theme]</code> and <code>[theme.custom]</code> sections
              into <code>~/.config/herdr/config.toml</code>, then reopen Herdr.
            </p>
          {:else if target === 'halloy'}<p>
              Save the TOML file in the <code>themes/</code> folder inside Halloy’s configuration
              directory. Set the top-level <code>theme</code> option to the filename without
              <code>.toml</code>.
            </p>
          {:else if target === 'konsole'}<p>
              Save the file in <code>~/.local/share/konsole/</code>. Edit your Konsole profile and
              select the color scheme under Appearance.
            </p>
          {:else if target === 'nchat'}<p>
              Quit nchat and back up <code>~/.config/nchat/color.conf</code>. Replace it with the
              downloaded file and reopen nchat. Colors for individual users in group chats stay in
              <code>usercolor.conf</code>.
            </p>
          {:else if target === 'pi-agent'}<p>
              Save the JSON file in <code>~/.pi/agent/themes/</code>, then select
              <strong>{result?.name}</strong> with <code>/settings</code> in Pi. If you edit the active
              theme file, Pi reloads it automatically.
            </p>
          {:else if target === 'rio'}<p>
              Save the TOML file in <code>~/.config/rio/themes/</code>. Set
              <code>theme = {JSON.stringify(result?.filename.replace(/\.toml$/, ''))}</code> at the
              top level of <code>~/.config/rio/config.toml</code>.
            </p>
          {:else if target === 'rofi'}<p>
              Save the Rasi file in <code>~/.local/share/rofi/themes/</code>, then launch with
              <code>rofi -show drun -theme {result?.filename}</code> or select it from
              <code>rofi-theme-selector</code>.
            </p>
          {:else if target === 'fastfetch'}<p>
              Merge these color settings into <code>~/.config/fastfetch/config.jsonc</code>, or use
              the downloaded file with <code>fastfetch --config</code>. Your terminal controls the
              background.
            </p>
          {:else if target === 'lazygit'}<p>
              Merge the YAML into your lazygit config, or add it after your existing config with <code
                >lazygit --use-config-file=base.yml,theme.yml</code
              >. Your terminal controls the background.
            </p>
          {:else if target === 'tmux'}<p>
              Save the file and add a <code>source-file</code> line for it in
              <code>~/.tmux.conf</code>. Reload your tmux configuration to apply it.
            </p>
          {:else if target === 'yazi'}<p>
              Merge these settings into <code>~/.config/yazi/theme.toml</code>. Restart Yazi to
              apply them. Referenced flavors and syntax themes are separate files.
            </p>
          {:else if target === 'claude-code'}<p>
              Save the JSON file in <code>~/.claude/themes/</code>, then select
              <strong>{result?.name}</strong> with <code>/theme</code> in Claude Code. Custom themes
              require version 2.1.118 or later. Restart once if you just created the themes folder. Your
              terminal controls the overall background.
            </p>
          {:else if target === 'codex'}<p>
              Save the file in <code>~/.codex/themes/</code> (or <code>$CODEX_HOME/themes/</code>),
              then select it with <code>/theme</code> in Codex CLI. The theme colors code blocks and
              diffs. Your terminal controls the surrounding interface.
            </p>
          {:else if target === 'bat'}<p>
              Save the file in <code>$(bat --config-dir)/themes/</code>, run
              <code>bat cache --build</code>, then select it with
              <code>bat --theme="{result?.filename.replace(/\.tmTheme$/i, '') ?? 'theme'}"</code>.
              You can also set the theme in bat’s configuration file.
            </p>
          {:else if target === 'blender'}<p>
              In Blender, open Edit → Preferences → Themes, choose Install, and select the
              downloaded XML file.
            </p>
          {:else if target === 'qt'}<p>
              Save the .conf file in <code>~/.config/qt5ct/colors/</code> or
              <code>~/.config/qt6ct/colors/</code>. In qt5ct or qt6ct, open Appearance, enable a
              custom color scheme, and select the file. Use qt5ct 1.9+ or qt6ct.
            </p>
          {:else if target === 'hyprland'}<p>
              Save the file beside <code>~/.config/hypr/hyprland.lua</code> and add
              <code>require({JSON.stringify((result?.filename ?? '').replace(/\.lua$/, ''))})</code>
              after your other color settings. This export uses Hyprland 0.55+ Lua configuration.
            </p>
          {:else if target === 'labwc'}<p>
              Use the downloaded colors in <code>~/.config/labwc/themerc-override</code>, or save
              them as <code>themerc</code> in a Labwc theme directory. Reload Labwc to apply them.
            </p>
          {:else if target === 'mango'}<p>
              Save the file beside <code>~/.config/mango/config.conf</code> and add
              <code>source=./{result?.filename}</code> after your other color settings.
            </p>
          {:else if target === 'niri'}<p>
              Save the file beside <code>~/.config/niri/config.kdl</code> and add
              <code>include {JSON.stringify(result?.filename)}</code> after your other layout colors.
            </p>
          {:else if target === 'sway' || target === 'scroll'}<p>
              Save the file beside <code>~/.config/{target}/config</code> and add
              <code>include {JSON.stringify(result?.filename)}</code> after your other color
              settings and bar definitions. Reload {FORMAT_NAMES[target]} to apply the colors.
            </p>
          {:else if target === 'umbriel'}<p>
              Save the file beside <code>~/.config/umbriel/config.toml</code> and add its filename
              to the <code>files</code> list under <code>[include]</code>. If a color also appears
              under <code>[colors]</code> in the main file, remove that entry to use the theme’s value.
            </p>
          {:else if target === 'helix'}<p>
              Save the file in <code>~/.config/helix/themes/</code>, then set
              <code>theme = {JSON.stringify(result?.filename.replace(/\.toml$/, ''))}</code>
              in <code>~/.config/helix/config.toml</code>. Use
              <code>:theme {result?.filename.replace(/\.toml$/, '')}</code> to try it in Helix.
            </p>
          {:else if target === 'ghostty'}<p>
              Save the file in <code>~/.config/ghostty/themes/</code>, then set
              <code>theme = {result?.filename}</code> in your Ghostty configuration.
            </p>
          {:else if target === 'kitty'}<p>
              Save the file alongside <code>kitty.conf</code> and add
              <code>include {result?.filename}</code>. Reload Kitty’s configuration.
            </p>
          {:else if target === 'wezterm'}<p>
              Save the TOML file in <code>~/.config/wezterm/colors/</code>, then set
              <code>config.color_scheme = {JSON.stringify(result?.name)}</code> in your WezTerm configuration.
            </p>
          {:else if target === 'starship'}<p>
              Merge the palette and prompt styles into <code>~/.config/starship.toml</code>. If you
              started with a Starship configuration, the download keeps its other settings.
            </p>
          {:else if target === 'vicinae'}<p>
              On Linux, place the .toml file in <code>$XDG_DATA_HOME/vicinae/themes/</code> (usually
              <code>~/.local/share/vicinae/themes/</code>). Open Vicinae’s theme picker and choose
              your theme.
            </p>{:else if target === 'btop'}<p>
              Place the .theme file in <code>$XDG_CONFIG_HOME/btop/themes/</code> (usually
              <code>~/.config/btop/themes/</code>). In btop, open Options and select your color
              theme.
            </p>{:else if target === 'alacritty'}<p>
              Save the .toml file alongside your Alacritty configuration, then add its path to
              <code>import = ["theme.toml"]</code> in the <code>[general]</code> table of
              <code>alacritty.toml</code>. Keep any existing import paths.
            </p>{:else if target === 'cava'}<p>
              Copy the [color] section into your Cava configuration, or start Cava with
              <code>cava -p {result?.filename}</code>.
            </p>{:else if target === 'foot'}<p>
              Save the .ini file alongside your Foot configuration. Add
              <code>include=~/.config/foot/{result?.filename}</code> before any sections in
              <code>foot.ini</code>. The download includes the palette you selected.
            </p>{:else if target === 'heroic'}<p>
              In Heroic, open Accessibility → Custom Themes Path. Save the CSS file in that folder,
              then choose it under Select Theme. To reload changes, switch away from the theme and
              back. Keep your original files. The download uses fixed color values and leaves out
              custom layouts, gradients, and remote assets.
            </p>{:else if target === 'prism'}<p>
              In Prism Launcher, open Folders → Widget Themes. Create a new theme folder and save
              this download inside it as <code>theme.json</code>. Restart Prism and select the theme
              under Settings → Launcher → User Interface → Widgets. Keep the new folder separate
              from existing themes so their <code>themeStyle.css</code> files can’t override your colors.
              You don’t need a QSS file or an icon pack.
            </p>{:else if target === 'gimp'}<p>
              In GIMP 3, add the CSS to <code>~/.config/GIMP/3.0/gimp.css</code> or the
              <code>gimp.css</code> file in your profile folder. Keep your existing customizations
              and leave the generated <code>theme.css</code> alone. Choose Preferences → Interface →
              Theme → Reload Current Theme or restart GIMP. Only the interface colors change. Your
              images, canvas padding, brushes, and <code>.gpl</code> palettes stay the same. This file
              won’t work with GIMP 2 GTKRC themes.
            </p>{:else if target === 'inkscape'}<p>
              For Inkscape 1.4 (GTK 3), add the CSS to <code>~/.config/inkscape/ui/user.css</code>
              and restart Inkscape. If your settings live elsewhere, find User config under Preferences
              → System. Keep your existing customizations. The download includes only interface colors.
              Your SVG artwork, page backgrounds, icons, and drawing palettes stay the same.
            </p>{:else if isGtk(target)}<p>
              Save the CSS file in <code
                >~/.config/{target === 'gtk3' ? 'gtk-3.0' : 'gtk-4.0'}/</code
              >. Add <code>@import url("{result?.filename}");</code> at the start of that folder’s
              <code>gtk.css</code>, keeping existing content, then reopen the app.
              {#if target === 'gtk4'}The export uses GTK 4.16+ CSS variables, including libadwaita
                color variables.{/if}
            </p>{:else if target === 'emacs'}<p>
              Save the -theme.el file in your <code>custom-theme-directory</code>, then use
              <code>M-x load-theme</code> to select it.
            </p>{:else}<p>
              On Linux, use KDE System Settings → Colors &amp; Themes → Colors → Install from File,
              or place the .colors file in <code>$XDG_DATA_HOME/color-schemes/</code> (usually
              <code>~/.local/share/color-schemes/</code>), then select it in Colors.
            </p>{/if}
          <p class="muted">
            After installing the theme, check it in the app. Fonts, colors, and effects can look
            different from the preview.
          </p>
        </section>{/if}
    {/if}
    <p class="sr-only" role="status" aria-live="polite">{status}</p>
  </main>
</div>

<dialog
  bind:this={pasteDialog}
  class="paste-dialog"
  data-theme={appearance}
  aria-labelledby="paste-title"
>
  <div class="dialog-heading">
    <h2 id="paste-title">{editingPaste ? 'Edit theme text' : 'Paste a theme'}</h2>
    <button aria-label="Close text editor" onclick={() => pasteDialog.close()}>×</button>
  </div>
  <form
    onsubmit={(event) => {
      event.preventDefault();
      usePaste();
    }}
  >
    <label>Filename <input bind:value={pasteName} maxlength="255" /></label>
    <label
      >Theme text<textarea
        bind:this={pasteInput}
        bind:value={paste}
        rows="14"
        spellcheck="false"
        placeholder="Paste your theme text here…"
        aria-describedby={pasteError ? 'paste-error' : undefined}
      ></textarea></label
    >
    {#if pasteError}<p id="paste-error" class="error-text" role="alert">{pasteError}</p>{/if}
    <div class="dialog-actions">
      <button type="button" onclick={() => pasteDialog.close()}>Cancel</button>
      <button type="submit" class="primary" disabled={!workerReady || !paste.trim()}
        >Use this theme</button
      >
    </div>
  </form>
</dialog>

<dialog
  bind:this={repairDialog}
  class="color-dialog"
  data-theme={appearance}
  aria-labelledby="repair-title"
  onclose={() => {
    repairOpen = false;
    clearRepairPreview();
  }}
>
  <div class="dialog-heading">
    <span class="eyebrow">READABILITY REPAIR</span>
    <button aria-label="Close repair preview" onclick={() => repairDialog.close()}>×</button>
  </div>
  <h2 id="repair-title">{repairCheck?.label ?? 'Repair readability'}</h2>
  {#if repair}
    <p>
      {repair.changes.some((change) => change.key !== repairCheck?.foreground)
        ? 'This repair adjusts one background so the text meets the contrast target on every background Yellow π checked.'
        : `The new text color reaches at least ${TEXT_CONTRAST_TARGET}:1 on every background Yellow π checked. All other pairs that passed still meet the target.`}
    </p>
    {#each repair.changes as change}
      <h3>
        {result?.fields.find((field) => field.key === change.key)?.label ?? labelFor(change.key)}
      </h3>
      <code class="native-key">{change.key}</code>
      <div class="color-comparison">
        <div>
          <span class="large-swatch" style:background={toCss(change.before)}></span><small
            >Current · {nativeColorText(target, change.key, { color: change.before })}</small
          >
        </div>
        <div>
          <span class="large-swatch" style:background={toCss(change.after)}></span><small
            >Proposed · {nativeColorText(target, change.key, { color: change.after })}</small
          >
        </div>
      </div>
    {/each}
    <div class="editor-checks">
      {#each repair.checks.filter((check) => check.ratio !== result?.checks.find((before) => before.id === check.id)?.ratio) as check}
        <div>
          <span>{check.label}</span><strong
            >{result?.checks.find((before) => before.id === check.id)?.ratio?.toFixed(2) ?? '?'}:1 → {check.ratio?.toFixed(
              2,
            ) ?? '?'}:1</strong
          >
        </div>
      {/each}
    </div>
    <div class="dialog-actions">
      <button onclick={() => repairDialog.close()}>Cancel</button>
      <button class="primary" onclick={applyRepair}>Apply repair</button>
    </div>
  {:else}
    <p>
      Yellow π couldn’t find a change that works on every background. Try adjusting both the text
      and background in the Colors panel.
    </p>
    <button onclick={() => repairDialog.close()}>Back to my colors</button>
  {/if}
</dialog>
