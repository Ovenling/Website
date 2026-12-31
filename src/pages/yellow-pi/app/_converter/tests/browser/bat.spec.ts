import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { selectFormat } from './select-format';

async function open(page: Page) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Harbor.tmTheme',
    mimeType: 'application/xml',
    buffer: await readFile(new URL('../fixtures/Bat.tmTheme', import.meta.url)),
  });
  await selectFormat(page, 'To', 'bat');
}

test('bat previews three backdrops and edits the actual highlighted-line color pair', async ({
  page,
}) => {
  await open(page);
  const preview = page.locator('.preview-current .bat-preview');
  await expect(preview.locator('.bat-backdrop')).toHaveCount(3);
  for (const [index, rgb] of [
    [0, 'rgb(255, 255, 255)'],
    [1, 'rgb(128, 128, 128)'],
    [2, 'rgb(0, 0, 0)'],
  ] as const)
    await expect(preview.locator('.bat-backdrop').nth(index)).toHaveCSS('background-color', rgb);
  await preview.getByRole('button', { name: '"Harbor"', exact: true }).first().click();
  await expect(page.locator('#color-title')).toHaveText('String foreground');
  await expect(page.locator('#background-color-title')).toHaveText('Line Highlight');
  await page.getByLabel('Hex color', { exact: true }).fill('#AA66BB');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(preview.getByRole('button', { name: '"Harbor"', exact: true }).first()).toHaveCSS(
    'color',
    'rgb(170, 102, 187)',
  );
  await page.getByLabel('Background color', { exact: true }).fill('#223344');
  await page.getByLabel('Background color', { exact: true }).press('Tab');
  await expect(preview.locator('.bat-code').nth(2)).toHaveCSS(
    'background-color',
    'rgb(34, 51, 68)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByLabel('Background color', { exact: true })).toHaveValue('#243344');
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#AA66BB');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
  await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toHaveCount(0);
});

test('bat text on fixed terminal backdrops only opens a foreground editor', async ({ page }) => {
  await open(page);
  await page
    .locator('.preview-current')
    .getByRole('button', { name: '// A familiar palette', exact: true })
    .first()
    .click();
  await expect(page.locator('#color-title')).toHaveText('Comment foreground');
  await expect(page.locator('#background-color-title')).toHaveCount(0);
});

test('bat repair previews preserve layout and history', async ({ page }) => {
  await open(page);
  const preview = page.locator('.preview-current .bat-preview');
  const comment = preview
    .getByRole('button', { name: '// A familiar palette', exact: true })
    .first();
  const before = await comment.evaluate((el) => getComputedStyle(el).color);
  const height = (await preview.boundingBox())!.height;
  await page.getByRole('button', { name: 'Preview repair', exact: true }).first().hover();
  await expect(comment).not.toHaveCSS('color', before);
  expect((await preview.boundingBox())!.height).toBe(height);
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  await page.getByRole('button', { name: 'Download bat theme', exact: true }).hover();
  await expect(comment).toHaveCSS('color', before);
});

test('bat exports a native theme with installation guidance', async ({ page }) => {
  await open(page);
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download bat theme', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('Harbor-bat.tmTheme');
  expect(await readFile((await download.path())!, 'utf8')).toContain('<key>scope</key>');
  await expect(page.getByText('bat cache --build', { exact: true })).toBeVisible();
});

test('bat preview and picker stay inside narrow viewports', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await open(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const colors = page.getByRole('complementary', { name: 'Destination colors', exact: true });
  await expect(colors).toHaveAttribute('aria-busy', 'false');
  await colors
    .getByRole('searchbox', { name: 'Filter colors', exact: true })
    .fill('rules.2.foreground');
  await colors.locator('.color-card').click();
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
  const rect = (await page
    .getByRole('dialog', { name: 'Color picker', exact: true })
    .boundingBox())!;
  expect(rect.x).toBeGreaterThanOrEqual(8);
  expect(rect.x + rect.width).toBeLessThanOrEqual(312);
});
