import { selectFormat } from './select-format';
import { test, expect, type Page, type BrowserContext } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { parse } from 'smol-toml';
import { butterlight, midnight } from '../fixtures/themes';
import { textFile } from '../../src/core/input';
import { readStartupAssets } from '../../scripts/startup-assets.mjs';

async function ready(page: Page) {
  const response = await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  return response;
}
async function butter(page: Page) {
  await importFile(page, butterlight.name, butterlight.bytes);
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
}
async function applyAllRepairs(page: Page) {
  const colors = page.getByRole('complementary', { name: 'Destination colors' });
  const repairs = page.getByRole('button', { name: 'Preview repair', exact: true });
  await expect(repairs.first()).toBeEnabled();
  for (let step = 0; step < 17 && (await repairs.count()); step++) {
    await repairs.first().click();
    await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
    // The previous suggestions stay visible until the worker returns the new palette.
    await expect(colors).toHaveAttribute('aria-busy', 'false');
  }
  await expect(repairs).toHaveCount(0);
}
async function importFile(page: Page, name: string, bytes: Uint8Array) {
  await page
    .getByLabel('Choose theme files', { exact: true })
    .setInputFiles({ name, mimeType: 'text/plain', buffer: Buffer.from(bytes) });
}
async function nativeBytes(page: Page, target = 'Vicinae theme') {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: `Download ${target}`, exact: true }).click();
  const download = await pending;
  return { name: download.suggestedFilename(), bytes: await readFile((await download.path())!) };
}
async function networkMonitor(page: Page, context: BrowserContext) {
  const requests: string[] = [],
    sockets: string[] = [],
    failures: string[] = [];
  context.on('request', (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  page.on('websocket', (s) => sockets.push(s.url()));
  page.on('pageerror', (e) => failures.push(e.message));
  page.on('console', (message) => {
    if (/content.security.policy|violat|refused to/i.test(message.text()))
      failures.push(message.text());
  });
  return { requests, sockets, failures };
}

for (const target of ['vicinae', 'kde'] as const) {
  test(`${target} preview compares original and adjusted palettes with a draggable divider`, async ({
    page,
  }) => {
    await ready(page);
    await butter(page);
    await selectFormat(page, 'To', target);
    const current = page.locator('.preview-current > .native');
    const original = page.locator('.preview-original > .native');
    const slider = page.getByRole('slider', { name: 'Preview color comparison' });
    await expect(slider).toHaveCount(0);
    await expect(
      page.locator('.comparison-labels, .preview-footnote, .preview-original'),
    ).toHaveCount(0);
    await expect(current).toHaveClass(
      new RegExp(target === 'vicinae' ? 'launcher' : 'desktop-window'),
    );
    const baseline = await current.evaluate((element) => getComputedStyle(element).backgroundColor);
    await page
      .getByRole('button', {
        name: target === 'vicinae' ? /^Main background #/ : /^Window background #/,
      })
      .click();
    await page.getByLabel('Hex color').fill('#80112233');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    const outputName = target === 'vicinae' ? 'Vicinae theme' : 'KDE color scheme';
    const beforeDrag = await nativeBytes(page, outputName);
    await page.getByRole('tab', { name: 'Preview', exact: true }).click();
    await expect(original).toHaveCSS('background-color', baseline);
    await expect(current).toHaveCSS('background-color', /rgba\(17, 34, 51, 0\.5(?:02)?\)/);
    expect(await current.boundingBox()).toEqual(await original.boundingBox());
    await expect(page.locator('.preview-original')).toHaveAttribute('inert', '');
    await expect(slider).toHaveAttribute('aria-valuenow', '50');

    await slider.scrollIntoViewIfNeeded();
    const bounds = (await page.locator('.preview-comparison').boundingBox())!;
    await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    await page.mouse.down();
    await page.mouse.move(bounds.x + bounds.width * 0.75, bounds.y + bounds.height / 2, {
      steps: 8,
    });
    await page.mouse.up();
    await expect(slider).toHaveAttribute('aria-valuenow', '75');
    await expect(slider).toHaveAttribute(
      'aria-valuetext',
      '75% original colors, 25% current colors',
    );
    expect(await nativeBytes(page, outputName)).toEqual(beforeDrag);

    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(current).toHaveCSS('background-color', baseline);
    await expect(slider).toHaveCount(0);
    await expect(
      page.locator('.comparison-labels, .preview-footnote, .preview-original'),
    ).toHaveCount(0);
    await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
    await expect(current).toHaveCSS('background-color', /rgba\(17, 34, 51, 0\.5(?:02)?\)/);
    await expect(original).toHaveCSS('background-color', baseline);
    await expect(slider).toHaveAttribute('aria-valuenow', '75');
    await slider.press('Home');
    await expect(slider).toHaveAttribute('aria-valuenow', '0');
    await slider.press('End');
    await slider.press('Shift+ArrowLeft');
    await expect(slider).toHaveAttribute('aria-valuenow', '90');
    await page.getByRole('button', { name: 'Show original colors', exact: true }).click();
    await expect(slider).toHaveAttribute('aria-valuenow', '100');
    await page.getByRole('button', { name: 'Show current colors', exact: true }).click();
    await expect(slider).toHaveAttribute('aria-valuenow', '0');
    await page.getByRole('tab', { name: 'File', exact: true }).click();
    await page.getByRole('tab', { name: 'Preview', exact: true }).click();
    await expect(slider).toHaveAttribute('aria-valuenow', '0');

    await page.setViewportSize({ width: 320, height: 844 });
    for (const key of ['Home', 'End']) {
      await slider.press(key);
      const track = (await page.locator('.preview-comparison').boundingBox())!;
      const handle = (await slider.boundingBox())!;
      expect(handle.x).toBeGreaterThanOrEqual(track.x);
      expect(handle.x + handle.width).toBeLessThanOrEqual(track.x + track.width);
      expect(await current.boundingBox()).toEqual(await original.boundingBox());
      expect((await current.boundingBox())!.width).toBeLessThanOrEqual(track.width);
      if (target === 'vicinae') {
        const footer = (await current.locator('.launcher-footer').boundingBox())!;
        const actions = (await current.locator('.launcher-actions').boundingBox())!;
        expect(actions.x).toBeGreaterThanOrEqual(footer.x);
        expect(actions.x + actions.width).toBeLessThanOrEqual(footer.x + footer.width);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  });
}

test('KDE inactive subgroups import without replacing active colors', async ({ page }) => {
  await ready(page);
  const bytes = await readFile(new URL('../fixtures/inactive-header.colors', import.meta.url));
  await importFile(page, 'inactive-header.colors', bytes);
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await expect(page.getByRole('alert')).toHaveCount(0);
  expect(parse((await nativeBytes(page)).bytes.toString())).toMatchObject({
    meta: { name: 'Header states' },
    colors: {
      main_window: { footer: { background: '#FAFBFC' } },
      list: { item: { selection: { background: '#3DAEE9' } } },
      text: { selection: { background: '#315BEF' } },
    },
  });
  await expect(page.getByRole('tab')).toHaveText(['Preview', 'File']);
  await expect(page.getByText('Conversion notes', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Add inherited theme/ })).toHaveCount(0);
});

test('renaming keeps the current preview and download layout while output is pending', async ({
  page,
}) => {
  await ready(page);
  await butter(page);
  const preview = page.locator('.preview-current > .native');
  const previewBounds = await preview.boundingBox();
  const exportBounds = await page.locator('.workspace-toolbar').boundingBox();
  await page.getByLabel('Theme name', { exact: true }).fill('Renamed theme');
  await expect(page.locator('.waiting-view')).toHaveCount(0);
  await expect(preview).toBeVisible();
  expect(await preview.boundingBox()).toEqual(previewBounds);
  expect(await page.locator('.workspace-toolbar').boundingBox()).toEqual(exportBounds);
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  const output = await nativeBytes(page);
  expect(output.name).toBe('Renamed-theme-vicinae.toml');
  expect(output.bytes.toString()).toContain('name = "Renamed theme"');
});

test('automatic repairs keep ordinary labels muted and use independent selected and hovered row colors', async ({
  page,
}) => {
  await ready(page);
  const source = await readFile(
    new URL('../fixtures/shared-muted.colors', import.meta.url),
    'utf8',
  );
  const theme = textFile(
    'muted-labels.colors',
    `${source}\n[Colors:Header]\nBackgroundNormal=255,255,255\n`,
  );
  await importFile(page, theme.name, theme.bytes);
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  const current = page.locator('.preview-current');
  await expect(current.locator('.launcher-section').first()).toHaveCSS(
    'color',
    'rgb(120, 120, 120)',
  );
  await applyAllRepairs(page);
  await expect(current.locator('.launcher-section').first()).toHaveCSS(
    'color',
    'rgb(120, 120, 120)',
  );
  await expect(current.locator('.selected-row')).toHaveCSS('background-color', 'rgb(49, 91, 239)');
  await expect(current.locator('.selected-row .launcher-accessory')).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );
  await page.getByRole('button', { name: 'Show current colors', exact: true }).click();
  await current.locator('.selected-row').hover();
  await expect(current.locator('.selected-row .launcher-accessory')).toHaveCSS(
    'color',
    'rgb(255, 255, 255)',
  );
  await current.getByRole('button', { name: 'Search Files System files Command' }).hover();
  const hoveredSubtitle = await current
    .locator('.launcher-row-copy small')
    .evaluate((element) => getComputedStyle(element).color);
  await expect(
    current
      .getByRole('button', { name: 'Search Files System files Command' })
      .locator('.launcher-accessory'),
  ).toHaveCSS('color', hoveredSubtitle);
  await current.getByRole('button', { name: 'Actions Ctrl B' }).hover();
  await expect(current.locator('.launcher-secondary-action')).toHaveCSS('color', hoveredSubtitle);
  const output = parse((await nativeBytes(page)).bytes.toString());
  expect(output).toMatchObject({
    colors: {
      text: { muted: '#787878' },
      list: { item: { selection: { background: '#315BEF', secondary_foreground: '#FFFFFF' } } },
    },
  });
});

test('only custom declared parents offer an inherited theme file', async ({ page }) => {
  await ready(page);
  for (const parent of ['', 'inherits="vicinae-dark"']) {
    const source = textFile(
      'standalone.toml',
      `[meta]\nname="Standalone"\ndescription=""\nvariant="dark"\n${parent}\n[colors.core]\nforeground="#FFFFFF"`,
    );
    await importFile(page, source.name, source.bytes);
    await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
    await expect(page.getByRole('button', { name: /Add inherited theme/ })).toHaveCount(0);
  }
  const child = textFile(
    'child.toml',
    '[meta]\nname="Child"\ndescription=""\nvariant="dark"\ninherits="base"\n[colors.core]\nforeground="#FFFFFF"',
  );
  await importFile(page, child.name, child.bytes);
  await expect(
    page.getByRole('button', { name: 'Choose inherited theme file', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Use bundled base instead' }).click();
  await expect(page.getByRole('button', { name: /Add inherited theme/ })).toBeVisible();
  await expect(page.getByText('Inherits from base.toml.')).toBeVisible();
});

test('custom inherited themes resolve locally, and changing roots preserves adjustments until replacement', async ({
  page,
}) => {
  await ready(page);
  const child = textFile(
    'child.toml',
    '[meta]\nname="Child"\ndescription=""\nvariant="light"\ninherits="base"\n[colors.core]\nforeground="#123456"',
    'file-1',
  );
  await importFile(page, child.name, child.bytes);
  await expect(page.getByRole('alert')).toContainText('inherits');
  await page.getByLabel('Choose inherited theme files', { exact: true }).setInputFiles({
    name: 'base.toml',
    mimeType: 'text/plain',
    buffer: Buffer.from(
      '[meta]\nname="Base"\ndescription=""\nvariant="light"\n[colors.core]\nbackground="#EEDDCC"',
    ),
  });
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await expect(page.getByRole('button', { name: /Add inherited theme/ })).toBeVisible();
  await page
    .getByRole('button', { name: /^Accent #/ })
    .first()
    .click();
  await page.getByLabel('Hex color').fill('#010203');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByRole('button', { name: /^Accent #010203/ })).toBeVisible();
  await page.getByRole('radio', { name: 'base.toml' }).check();
  await expect(
    page.getByRole('button', { name: 'Replace current theme', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Keep current theme' }).click();
  await expect(page.getByRole('radio', { name: 'child.toml' })).toBeChecked();
  await expect(page.getByRole('button', { name: /^Accent #010203/ })).toBeVisible();

  await page.getByRole('button', { name: 'Edit theme text', exact: true }).click();
  const editor = page.getByRole('dialog', { name: 'Edit theme text' });
  await expect(editor).toBeVisible();
  await editor.getByLabel('Theme text', { exact: true }).fill('discard this draft');
  await page.keyboard.press('Escape');
  await expect(editor).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Edit theme text', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Edit theme text', exact: true }).click();
  const edited = new TextDecoder().decode(child.bytes).replace('Child', 'Edited child');
  await expect(editor.getByLabel('Theme text', { exact: true })).toHaveValue(
    new TextDecoder().decode(child.bytes),
  );
  await editor.getByLabel('Theme text', { exact: true }).fill(edited);
  await editor.getByRole('button', { name: 'Use this theme' }).click();
  await expect(editor).not.toBeVisible();
  await page.getByRole('button', { name: 'Replace current theme', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await expect(page.getByRole('radio', { name: 'child.toml' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'base.toml' })).toBeVisible();
  expect((await nativeBytes(page)).bytes.toString()).toContain('#EEDDCC');
  await expect(page.getByLabel('Theme name', { exact: true })).toHaveValue('Edited child');
  await expect(page.getByRole('button', { name: 'Undo last adjustment' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Redo last adjustment' })).toBeDisabled();
});

test('Escape restores focus to the color button during conversion', async ({ page }) => {
  await page.clock.install({ time: 0 });
  await ready(page);
  await butter(page);
  const accent = page.getByRole('button', { name: /^Accent #/ });
  await accent.click();
  const editor = page.getByLabel('Hex color', { exact: true });
  await expect(editor).toBeFocused();

  // Hold the pending rename so this also exercises a worker that hasn't replied yet.
  await page.clock.pauseAt(60_000);
  await page.getByLabel('Theme name', { exact: true }).fill('Evening');
  await expect(accent).toBeDisabled();
  await editor.press('Escape');
  await expect(accent).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(editor).toHaveCount(0);

  await page.clock.resume();
  await expect(accent).toBeEnabled();
  await expect(accent).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(editor).toBeFocused();
});

test('adjustment buttons and shortcuts undo and redo without taking text-editing shortcuts', async ({
  page,
}) => {
  await ready(page);
  await butter(page);
  const undo = page.getByRole('button', { name: 'Undo last adjustment' });
  const redo = page.getByRole('button', { name: 'Redo last adjustment' });
  const accent = (value: string) =>
    page.getByRole('button', { name: new RegExp(`^Accent ${value}`) });
  async function edit(value: string) {
    await page
      .getByRole('button', { name: /^Accent #/ })
      .first()
      .click();
    await page.getByLabel('Hex color').fill(value);
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await expect(accent(value)).toBeVisible();
  }
  await expect(undo).toBeDisabled();
  await expect(redo).toBeDisabled();
  await edit('#112233');
  await undo.click();
  await expect(accent('#315BEF')).toBeVisible();
  await redo.click();
  await expect(accent('#112233')).toBeVisible();
  for (const [undoKey, redoKey] of [
    ['Control+z', 'Control+Shift+z'],
    ['Meta+z', 'Meta+Shift+z'],
    ['Control+z', 'Control+y'],
  ]) {
    await page.getByRole('tab', { name: 'Preview', exact: true }).focus();
    await page.keyboard.press(undoKey);
    await expect(accent('#315BEF')).toBeVisible();
    await page.keyboard.press(redoKey);
    await expect(accent('#112233')).toBeVisible();
  }
  // Typing in the inline editor retains the browser's text history.
  await accent('#112233').click();
  const value = page.getByLabel('Hex color', { exact: true });
  await value.press('End');
  await page.keyboard.type('AA');
  await value.press('Control+z');
  await expect(value).toHaveValue('#112233');
  await expect(accent('#112233')).toBeVisible();
  await value.press('Escape');
  await expect(value).toHaveCount(0);
  await expect(accent('#112233')).toBeFocused();
  // Theme-name typing uses the browser's text history, without undoing palette edits.
  const name = page.getByLabel('Theme name', { exact: true });
  await name.focus();
  await page.keyboard.press('End');
  await page.keyboard.type(' draft');
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await page.keyboard.press('Control+z');
  await expect(name).toHaveValue('Butterlight');
  await expect(accent('#112233')).toBeVisible();
  await undo.click();
  await expect(accent('#315BEF')).toBeVisible();
  await edit('#445566');
  await expect(redo).toBeDisabled();
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(accent('#315BEF')).toBeVisible();
  await undo.click();
  await expect(accent('#445566')).toBeVisible();
  await redo.click();
  await expect(accent('#315BEF')).toBeVisible();
});

test('paste and drag/drop use the same local conversion path', async ({ page, context }) => {
  await ready(page);
  const monitor = await networkMonitor(page, context);
  await page.getByRole('button', { name: 'or paste theme text' }).click();
  await expect(page.getByRole('dialog', { name: 'Paste a theme' })).toBeVisible();
  await page
    .getByLabel('Theme text', { exact: true })
    .fill(new TextDecoder().decode(midnight.bytes));
  await page.getByLabel('Filename', { exact: true }).fill('Midnight.toml');
  await page.getByRole('button', { name: 'Use this theme' }).click();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await page.getByRole('button', { name: 'Clear session', exact: true }).click();
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const transfer = await page.evaluateHandle((text) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([text], 'Butterlight.colors', { type: 'text/plain' }));
    return transfer;
  }, new TextDecoder().decode(butterlight.bytes));
  await page.locator('.import-card').dispatchEvent('drop', { dataTransfer: transfer });
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  expect((await nativeBytes(page)).bytes.toString()).toContain('name = "Butterlight"');
  const replacement = await page.evaluateHandle((text) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([text], 'Midnight.toml', { type: 'text/plain' }));
    return transfer;
  }, new TextDecoder().decode(midnight.bytes));
  await page.locator('.preview-current').dispatchEvent('drop', { dataTransfer: replacement });
  await expect(page.getByLabel('Theme name', { exact: true })).toHaveValue('Midnight Crumb');
  expect((await nativeBytes(page)).bytes.toString()).toContain('name = "Midnight Crumb"');
  await page.getByRole('button', { name: /^Accent #/ }).click();
  await page.getByLabel('Hex color').fill('#AA3344');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await page.locator('.app-header').dispatchEvent('drop', { dataTransfer: transfer });
  await expect(
    page.getByRole('button', { name: 'Replace current theme', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: /^Accent #AA3344/ })).toBeVisible();
  await page.getByRole('button', { name: 'Replace current theme', exact: true }).click();
  await expect(page.getByLabel('Theme name', { exact: true })).toHaveValue('Butterlight');
  expect((await nativeBytes(page)).bytes.toString()).toContain('name = "Butterlight"');
  expect(monitor.requests).toEqual([]);
  expect(monitor.failures).toEqual([]);
});

test('native conversion and downloads stay offline and preserve destination edits', async ({
  page,
  context,
}) => {
  const monitor = await networkMonitor(page, context);
  const response = await ready(page);
  if (!response) throw new Error('Expected the built converter document');
  const startupAssets = await readStartupAssets(await response.text());
  const startupUrls = [
    response.url(),
    ...Array.from(startupAssets.keys(), (path) => new URL(path, response.url()).href),
  ];
  expect(monitor.requests.sort()).toEqual(startupUrls.sort());
  monitor.requests.length = 0;
  await context.setOffline(true);
  await butter(page);
  const original = await nativeBytes(page);
  expect(original.name).toBe('Butterlight-vicinae.toml');
  expect(original.bytes.toString()).toContain('#DCE5FF');
  await page.getByRole('button', { name: /^Accent #315BEF/ }).click();
  await page.getByLabel('Hex color').fill('#AA3344');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByRole('button', { name: /^Accent #AA3344/ })).toBeVisible();
  const changed = await nativeBytes(page);
  expect(changed.bytes.toString()).toContain('#AA3344');
  await selectFormat(page, 'To', 'kde');
  await expect(page.getByRole('button', { name: 'Download KDE color scheme' })).toBeEnabled();
  await selectFormat(page, 'To', 'vicinae');
  await expect(page.getByRole('button', { name: /^Accent #AA3344/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /project|report/i })).toHaveCount(0);
  const accepted = await page
    .getByLabel('Choose theme files', { exact: true })
    .getAttribute('accept');
  expect(accepted?.split(',')).toEqual(
    expect.arrayContaining(['.colors', '.toml', '.theme', 'text/plain']),
  );
  expect((await nativeBytes(page)).bytes).toEqual(changed.bytes);
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  expect((await nativeBytes(page)).bytes).toEqual(original.bytes);
  await expect(page.getByRole('button', { name: 'How it works' })).toHaveCount(0);
  await expect(page.getByRole('dialog', { name: 'How to convert a theme' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Clear session', exact: true }).click();
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await importFile(page, midnight.name, midnight.bytes);
  await selectFormat(page, 'To', 'kde');
  await expect(page.getByRole('button', { name: 'Download KDE color scheme' })).toBeEnabled();
  const kde = await nativeBytes(page, 'KDE color scheme');
  expect(kde.bytes.toString()).toContain('[Colors:Header]');
  expect(monitor.requests).toEqual([]);
  expect(monitor.sockets).toEqual([]);
  expect(monitor.failures).toEqual([]);
  expect(
    await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
      cookies: document.cookie,
    })),
  ).toEqual({ local: 0, session: 0, cookies: '' });
});

test('multiple files require a principal choice, custom parents resolve locally and hostile metadata is inert', async ({
  page,
  context,
}) => {
  await ready(page);
  const monitor = await networkMonitor(page, context);
  const base = Buffer.from(
    '[meta]\nname="Not the ID"\ndescription=""\nvariant="light"\n[colors.core]\nbackground="#EEDDCC"\n',
  );
  const child = Buffer.from(
    '[meta]\nname="<img src=https://invalid.test/image>"\ndescription="A local theme"\nvariant="light"\ninherits="base"\nicon="https://invalid.test/icon"\n[colors.core]\nforeground="#123456"\n',
  );
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles([
    { name: 'child.toml', mimeType: 'text/plain', buffer: child },
    { name: 'base.toml', mimeType: 'text/plain', buffer: base },
  ]);
  await expect(page.getByRole('heading', { name: 'Choose the theme to convert' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toHaveCount(0);
  await page.getByRole('radio', { name: 'child.toml' }).check();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  expect((await nativeBytes(page)).bytes.toString()).toContain('#EEDDCC');
  expect(await page.locator('img:not([src^="data:"])').count()).toBe(0);
  expect(monitor.requests).toEqual([]);
  expect(monitor.failures).toEqual([]);
});

test('invalid source, missing parent, invalid edit and pending replacement recover without stale downloads', async ({
  page,
}) => {
  await ready(page);
  await importFile(
    page,
    'bad.colors',
    new TextEncoder().encode('[Colors:Window]\nBackgroundNormal=300,0,0'),
  );
  await expect(page.getByRole('alert')).toContainText('between 0 and 255');
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toHaveCount(0);
  await importFile(
    page,
    'child.toml',
    new TextEncoder().encode(
      '[meta]\nname="Child"\ndescription=""\nvariant="light"\ninherits="missing"\n[colors.core]\nforeground="#123456"',
    ),
  );
  await expect(page.getByRole('alert')).toContainText('inherits');
  await page.getByRole('button', { name: 'Use bundled base instead' }).click();
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await page
    .getByRole('button', { name: /^Accent #/ })
    .first()
    .click();
  await page.getByLabel('Hex color').fill('url(https://invalid.test)');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByText('Enter a hex color such as')).toBeVisible();
  await page.getByLabel('Hex color').fill('#010203');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await importFile(page, 'Butterlight.colors', butterlight.bytes);
  await expect(
    page.getByRole('button', { name: 'Replace current theme', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Keep current theme' }).click();
  await expect(page.getByRole('button', { name: /^Accent #010203/ })).toBeVisible();
  await page.getByRole('button', { name: 'Undo last adjustment' }).click();
  await expect(page.getByRole('button', { name: /^Accent #010203/ })).toHaveCount(0);
});

test('converter opens from the product landing page and works after reload', async ({ page }) => {
  await page.goto('/yellow-pi/');
  await page.getByRole('link', { name: 'Open converter', exact: true }).first().click();
  await expect(page).toHaveURL('/yellow-pi/app/');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.reload();
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await butter(page);
  await selectFormat(page, 'To', 'kde');
  await selectFormat(page, 'To', 'vicinae');
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await page.getByRole('tab', { name: 'Preview', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'File', exact: true })).toBeFocused();
  await page.getByRole('link', { name: 'Yellow π', exact: true }).click();
  await expect(page).toHaveURL('/yellow-pi/');
});

test('desktop and narrow views reflow and produce reviewable screenshots', async ({
  page,
}, testInfo) => {
  await page.goto('/yellow-pi/');
  await page.screenshot({ path: testInfo.outputPath('landing-desktop.png'), fullPage: true });
  await ready(page);
  await butter(page);
  await page.screenshot({ path: testInfo.outputPath('converter-desktop.png'), fullPage: true });
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.getByRole('tab', { name: 'File', exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.getByRole('tab', { name: 'Preview', exact: true }).click();
    await page.screenshot({ path: testInfo.outputPath(`converter-${width}.png`), fullPage: true });
  }
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await expect(page.getByRole('button', { name: 'Download Vicinae theme' })).toBeEnabled();
  await page.emulateMedia({ forcedColors: 'none', colorScheme: 'dark' });
  await page.screenshot({ path: testInfo.outputPath('converter-dark.png'), fullPage: true });
});

test('Alacritty import, references, repair previews, comparison and native export', async ({
  page,
}) => {
  await ready(page);
  await importFile(
    page,
    'Terminal.toml',
    await readFile(new URL('../fixtures/terminal.toml', import.meta.url)),
  );
  await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
    'Detected: Alacritty',
  );
  await selectFormat(page, 'To', 'alacritty');
  const current = page.locator('.preview-current .alacritty-preview');
  await expect(current).toHaveCSS('background-color', 'rgb(23, 28, 40)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await expect(current.locator('.ansi-swatch')).toHaveCount(24);
  await expect(current.getByRole('button', { name: 'Inspect indexed color 255' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add inherited theme', exact: false })).toHaveCount(
    0,
  );

  const repair = page
    .locator('.contrast-row')
    .filter({ hasText: 'Dim text' })
    .getByRole('button', { name: 'Preview repair' });
  const before = await current
    .locator('.family-label')
    .first()
    .evaluate((el) => getComputedStyle(el).color);
  await repair.hover();
  await expect(current.locator('.family-label').first()).not.toHaveCSS('color', before);
  await expect(page.getByRole('button', { name: 'Undo last adjustment' })).toBeDisabled();
  await page.getByRole('heading', { name: 'Theme conversion' }).hover();
  await expect(current.locator('.family-label').first()).toHaveCSS('color', before);
  await repair.click();
  await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
  await expect(current.locator('.family-label').first()).toHaveCSS('color', 'rgb(105, 114, 135)');
  const slider = page.getByRole('slider', { name: 'Preview color comparison' });
  await slider.press('Home');
  // At an endpoint the divider handle must not block terminal cells along the whole edge.
  await current.getByRole('button', { name: 'Inspect cursor', exact: true }).click();
  const cursorText = page.locator('[data-color-key="cursor.text"]');
  const cursorFill = page.locator('[data-color-key="cursor.cursor"]');
  const background = cursorFill.getByLabel('Background color', { exact: true });
  await expect(cursorText.getByLabel('Hex color', { exact: true })).toHaveValue('#171C28');
  await expect(cursorText).toContainText('Uses the cell background');
  await expect(background).toHaveValue('#D8E2EF');
  await expect(cursorFill).toContainText('Uses the cell foreground');
  await background.fill('#80ABCDEF');
  await background.press('Tab');
  await expect(background).toHaveAttribute('aria-invalid', 'true');
  await expect(cursorFill.getByRole('alert')).toContainText('Alacritty palette colors are opaque');
  await background.fill('0x123456');
  await background.press('Tab');
  await expect(current.locator('.block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(18, 52, 86)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment' }).press('Control+z');
  await expect(current.locator('.block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(216, 226, 239)',
  );
  await page.getByRole('button', { name: 'Redo last adjustment' }).press('Control+Shift+z');
  await expect(current.locator('.block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(18, 52, 86)',
  );
  await cursorFill.getByRole('button', { name: 'Restore original background color' }).click();
  await page.getByRole('button', { name: 'Terminal text #D8E2EF', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#FFFFFF');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(current.locator('.block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(255, 255, 255)',
  );
  await expect(page.locator('.preview-original .block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(216, 226, 239)',
  );
  const download = await nativeBytes(page, 'Alacritty theme');
  expect(download.name).toBe('Terminal-alacritty.toml');
  expect(parse(download.bytes.toString())).toMatchObject({
    colors: {
      primary: { foreground: '#FFFFFF' },
      cursor: { cursor: 'CellForeground' },
      indexed_colors: [
        { index: 16, color: '#446688' },
        { index: 255, color: '#CCDDEE' },
      ],
    },
  });
  await expect(page.locator('.install-panel')).toContainText('[general]');
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await current.getByRole('button', { name: 'Inspect indexed color 255' }).click();
  await expect(page.getByLabel('Hex color', { exact: true })).toBeInViewport();
  for (const format of ['vicinae', 'kde', 'btop', 'alacritty'] as const) {
    await selectFormat(page, 'To', format);
    await expect(page.locator('.preview-current > .native')).toHaveCount(1);
    await expect(page.getByRole('alert')).toHaveCount(0);
  }
  await expect(current.locator('.block-cursor').first()).toHaveCSS(
    'background-color',
    'rgb(255, 255, 255)',
  );
});

test('btop themes import, preview, edit empty gradient stops and download native files', async ({
  page,
}) => {
  await ready(page);
  const bytes = await readFile(new URL('../fixtures/terminal.theme', import.meta.url));
  await importFile(page, 'Terminal.theme', bytes);
  await selectFormat(page, 'To', 'btop');
  await expect(
    page.getByRole('button', { name: 'Download btop theme', exact: true }),
  ).toBeEnabled();
  const current = page.locator('.preview-current .btop-preview');
  await expect(current).toHaveCSS('background-color', 'rgb(16, 24, 32)');
  await expect(current.locator('.process-selected')).toHaveCSS(
    'background-color',
    'rgb(40, 86, 122)',
  );
  await expect(page.locator('.app-footer, .mapping-summary')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Download btop theme', exact: true }),
  ).not.toContainText('↓');
  await page.getByRole('button', { name: /^Cpu mid #EDBB52/ }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByRole('button', { name: /^Cpu mid No gradient stop/ })).toBeVisible();
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Cpu mid #EDBB52/ })).toBeVisible();
  await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
  const downloaded = await nativeBytes(page, 'btop theme');
  expect(downloaded.name).toBe('Terminal-btop.theme');
  expect(downloaded.bytes.toString()).toContain('theme[cpu_mid]=""');
  await selectFormat(page, 'To', 'kde');
  await expect(page.getByRole('button', { name: 'Download KDE color scheme' })).toBeEnabled();
  await selectFormat(page, 'To', 'btop');
  await expect(page.getByRole('button', { name: /^Cpu mid No gradient stop/ })).toBeVisible();
  await page.getByRole('tab', { name: 'Preview', exact: true }).click();
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await current.boundingBox())!.width).toBeLessThanOrEqual(
    (await page.locator('.preview-comparison').boundingBox())!.width,
  );
});

test('contrast checks disappear when all pairs pass and return after undo', async ({ page }) => {
  await ready(page);
  await butter(page);
  await applyAllRepairs(page);
  await expect(page.locator('.readability')).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.locator('.readability')).toBeVisible();
  await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
  await expect(page.locator('.readability')).toHaveCount(0);
});

test('colors stay beside the preview and edit inline with native source paths', async ({
  page,
}) => {
  await ready(page);
  await butter(page);
  const sidebar = page.getByRole('complementary', { name: 'Destination colors' });
  const preview = page.locator('.preview-current > .native');
  await expect(page.getByRole('tab')).toHaveText(['Preview', 'File']);
  await expect(page.locator('.export-bar')).toHaveCount(0);
  await expect(
    page.locator('.workspace-toolbar').getByRole('button', { name: 'Download Vicinae theme' }),
  ).toBeVisible();
  expect((await sidebar.boundingBox())!.x).toBeGreaterThan(
    (await preview.boundingBox())!.x + (await preview.boundingBox())!.width,
  );
  for (const selector of ['.source-panel', '.result-panel', '.colors-panel'])
    await expect(page.locator(selector)).toHaveCSS('position', 'sticky');

  await sidebar.getByRole('button', { name: /^Accent #/ }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(sidebar.locator('.color-source')).toHaveText('Colors:View.DecorationFocus');
  await expect(sidebar).not.toContainText(/mapping\.kde|Source origin|file-1:|Original mapping/);
  await sidebar.getByRole('button', { name: /^Main background #/ }).click();
  await page.getByLabel('Filter colors').fill('Main background');
  await page.getByLabel('Hex color', { exact: true }).fill('#EFE3C0');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(preview).toHaveCSS('background-color', 'rgb(239, 227, 192)');
  await expect(page.getByLabel('Filter colors')).toHaveValue('Main background');
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#EFE3C0');
  await page.getByRole('button', { name: 'Undo last adjustment' }).click();
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#FFFCF5');
  await page.getByRole('button', { name: 'Redo last adjustment' }).click();
  await expect(preview).toHaveCSS('background-color', 'rgb(239, 227, 192)');
  await page.getByRole('button', { name: 'Close color editor' }).click();
  await page.getByLabel('Filter colors').fill('');

  const list = sidebar.locator('.colors-list');
  // Hover can scroll the page to bring the list into view. Measure the wheel action alone.
  await list.hover();
  const beforeScroll = await preview.boundingBox();
  const listOffset = await list.evaluate((element) => element.scrollTop);
  await page.mouse.wheel(0, 700);
  await expect
    .poll(() => list.evaluate((element) => element.scrollTop))
    .toBeGreaterThan(listOffset);
  expect(await preview.boundingBox()).toEqual(beforeScroll);
  await page.mouse.move(8, 300);
  await page.mouse.wheel(0, 500);
  await expect
    .poll(() =>
      page.locator('.result-panel').evaluate((element) => element.getBoundingClientRect().top),
    )
    .toBe(16);
  await expect
    .poll(() => sidebar.evaluate((element) => element.getBoundingClientRect().top))
    .toBe(16);
});

test('repair hover and keyboard focus are temporary, including when the original covers the preview', async ({
  page,
}) => {
  await ready(page);
  const bytes = await readFile(new URL('../fixtures/shared-muted.colors', import.meta.url));
  await importFile(page, 'shared-muted.colors', bytes);
  const repair = page
    .locator('.contrast-row')
    .filter({ hasText: 'Selected row secondary text' })
    .getByRole('button', { name: 'Preview repair' });
  const selected = page.locator('.preview-current .selected-row .launcher-accessory');
  const originalColor = 'rgb(135, 163, 239)';
  const originalOutput = (await nativeBytes(page)).bytes;
  await expect(selected).toHaveCSS('color', originalColor);
  await repair.hover();
  await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.getByRole('slider')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Undo last adjustment' })).toBeDisabled();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.mouse.move(8, 150);
  await expect(selected).toHaveCSS('color', originalColor);
  expect((await nativeBytes(page)).bytes).toEqual(originalOutput);

  // Enter via Tab, rather than mouse focus; leaving the button restores the palette.
  await repair.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(repair).toBeFocused();
  await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.keyboard.press('Tab');
  await expect(selected).toHaveCSS('color', originalColor);
  await repair.click();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(selected).toHaveCSS('color', originalColor);

  await page.getByRole('button', { name: /^Main background #/ }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#FFFFFE');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  const slider = page.getByRole('slider', { name: 'Preview color comparison' });
  await slider.press('End');
  await expect(slider).toHaveAttribute('aria-valuenow', '100');
  await repair.hover();
  await expect(page.locator('.preview-current')).toHaveCSS('clip-path', 'inset(0px 0px 0px 0%)');
  await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
  const hiddenDivider = page.locator('.repair-preview .preview-divider');
  await expect(hiddenDivider).toBeHidden();
  await expect(hiddenDivider).toHaveAttribute('aria-valuenow', '100');
  await page.mouse.move(8, 150);
  await expect(slider).toHaveAttribute('aria-valuenow', '100');
  await expect(page.locator('.preview-current')).toHaveCSS('clip-path', 'inset(0px 0px 0px 100%)');
  await expect(selected).toHaveCSS('color', originalColor);
  await page.getByRole('button', { name: 'Undo last adjustment' }).click();
  await expect(page.getByRole('button', { name: 'Undo last adjustment' })).toBeDisabled();
  await expect(page.locator('.preview-divider')).toHaveCount(0);

  await page
    .locator('.contrast-row')
    .filter({ hasText: 'Hovered button text' })
    .getByRole('button')
    .hover();
  await expect(page.locator('.launcher-repair-sample')).toHaveText('Open application');
  await selectFormat(page, 'To', 'btop');
  await expect(page.getByRole('button', { name: 'Download btop theme' })).toBeEnabled();
  await expect(page.locator('.repair-preview, .launcher-repair-sample')).toHaveCount(0);
});
