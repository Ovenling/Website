import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { selectFormat } from './select-format';

async function open(page: Page, format: 'Brave' | 'Brave Origin' | 'Antigravity IDE') {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const name = format === 'Antigravity IDE' ? 'AntigravityIDE.json' : 'Brave.json';
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name,
    mimeType: 'application/json',
    buffer: await readFile(new URL('../fixtures/' + name, import.meta.url)),
  });
  await selectFormat(
    page,
    'To',
    format === 'Antigravity IDE'
      ? 'antigravity-ide'
      : format === 'Brave Origin'
        ? 'brave-origin'
        : 'brave',
  );
  await expect(
    page.getByRole('button', { name: `Download ${format} theme`, exact: true }),
  ).toBeEnabled();
}

for (const format of ['Brave', 'Brave Origin'] as const) {
  test(`${format} edits address foreground/background independently and undoes comparison`, async ({
    page,
  }) => {
    await open(page, format);
    const preview = page.locator('.preview-current .brave-preview');
    await expect(preview.getByRole('button', { name: format, exact: true })).toBeVisible();
    await expect(preview.locator('.browser-tab.active')).toHaveCSS(
      'background-color',
      'rgb(34, 47, 61)',
    );
    await expect(preview.locator('.browser-tab.active')).toHaveCSS('min-height', '0px');
    await preview.getByRole('button', { name: 'Search or enter address', exact: true }).click();
    await expect(page.locator('#color-title')).toHaveText('Address bar text');
    await expect(page.locator('#background-color-title')).toHaveText('Address bar background');
    await page.getByLabel('Hex color', { exact: true }).fill('#AABBCC');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await page.getByLabel('Background color', { exact: true }).fill('#80112233');
    await page.getByLabel('Background color', { exact: true }).press('Tab');
    await expect(preview.locator('.address-text')).toHaveCSS('color', 'rgb(170, 187, 204)');
    await expect(preview.locator('.address-bar')).toHaveCSS(
      'background-color',
      'rgba(17, 34, 51, 0.5)',
    );
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#AABBCC');
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  });

  test(`${format} downloads a native manifest with installation guidance`, async ({ page }) => {
    await open(page, format);
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: `Download ${format} theme`, exact: true }).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(
      `Harbor-${format === 'Brave' ? 'brave' : 'brave-origin'}.json`,
    );
    const doc = JSON.parse(await readFile((await download.path())!, 'utf8'));
    expect(doc.manifest_version).toBe(3);
    expect(doc.theme.colors.toolbar).toEqual([34, 47, 61]);
    await expect(page.locator('.install-panel')).toContainText('brave://extensions');
    await expect(page.locator('.install-panel')).toContainText('Load unpacked');
  });
}

test('Antigravity IDE displays TextMate and semantic styling with paired inspection and RGBA editing', async ({
  page,
}) => {
  await open(page, 'Antigravity IDE');
  const preview = page.locator('.preview-current .editor-preview');
  const comment = preview.getByRole('button', { name: '// A familiar palette.', exact: true });
  await expect(comment).toHaveCSS('font-style', 'italic');
  await expect(preview.getByRole('button', { name: 'colors', exact: true })).toHaveCSS(
    'font-weight',
    '700',
  );
  await expect(preview.getByRole('button', { name: 'colors', exact: true })).toHaveCSS(
    'color',
    'rgb(247, 140, 108)',
  );
  await comment.click();
  await expect(page.locator('#color-title')).toHaveText('Comment foreground');
  await expect(page.locator('#background-color-title')).toHaveText('editor · background');
  await page.getByLabel('Hex color', { exact: true }).fill('#AABBCC80');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(comment).toHaveCSS('color', 'rgba(170, 187, 204, 0.5)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
});

test('Antigravity IDE repair hover changes the preview without moving it or adding history', async ({
  page,
}) => {
  await open(page, 'Antigravity IDE');
  const preview = page.locator('.preview-current .editor-preview');
  const comment = preview.getByRole('button', { name: '// A familiar palette.', exact: true });
  const before = await comment.evaluate((node) => getComputedStyle(node).color);
  const height = (await preview.boundingBox())!.height;
  // This fixture's comment is the last failed text pair.
  await page.getByRole('button', { name: 'Preview repair', exact: true }).last().hover();
  await expect(comment).not.toHaveCSS('color', before);
  await expect(comment).not.toHaveCSS('color', 'rgb(255, 255, 255)');
  expect((await preview.boundingBox())!.height).toBe(height);
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  await page.getByRole('searchbox', { name: 'Filter colors', exact: true }).hover();
  await expect(comment).toHaveCSS('color', before);
});

test('Antigravity IDE downloads a theme-only VSIX', async ({ page }) => {
  await open(page, 'Antigravity IDE');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Antigravity IDE theme', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('Harbor-antigravity-ide.vsix');
  const bytes = await readFile((await download.path())!);
  expect(bytes.subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  expect(bytes.includes(Buffer.from('extension/themes/palette.json'))).toBe(true);
  await expect(page.locator('.install-panel')).toContainText('Extensions: Install from VSIX');
});

for (const format of ['Brave', 'Brave Origin', 'Antigravity IDE'] as const)
  test(`${format} contains its opacity picker at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await open(page, format);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
    await page
      .getByRole('searchbox', { name: 'Filter colors', exact: true })
      .fill(
        format === 'Antigravity IDE'
          ? 'colors.editor.selectionBackground'
          : 'theme.colors.omnibox_background',
      );
    await expect(page.locator('.color-card')).toHaveCount(1);
    await page.locator('.color-card').click();
    await page.getByRole('button', { name: 'Choose color', exact: true }).click();
    await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toBeVisible();
    const rect = (await page
      .getByRole('dialog', { name: 'Color picker', exact: true })
      .boundingBox())!;
    expect(rect.x).toBeGreaterThanOrEqual(8);
    expect(rect.x + rect.width).toBeLessThanOrEqual(312);
  });
