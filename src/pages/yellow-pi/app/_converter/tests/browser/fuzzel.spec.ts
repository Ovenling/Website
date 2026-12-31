import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { selectFormat } from './select-format';

test('Fuzzel imports, previews, edits RGBA pairs, undoes, and downloads', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Fuzzel.ini',
    mimeType: 'text/plain',
    buffer: await readFile(new URL('../fixtures/Fuzzel.ini', import.meta.url)),
  });
  await selectFormat(page, 'To', 'fuzzel');

  const preview = page.locator('.preview-current').getByLabel('Fuzzel preview', { exact: true });
  await expect(preview).toHaveCSS('background-color', 'rgba(16, 24, 32, 0.9)');
  await expect(preview.locator('[data-preview-color="placeholder"]')).toHaveCount(0);
  await expect(preview.locator('[data-preview-color="match"]')).toHaveCount(3);
  await expect(preview.locator('.fuzzel-counter')).toHaveText('4/24');
  await page.getByRole('button', { name: 'Show empty input', exact: true }).click();
  await expect(preview.locator('[data-preview-color="input"]')).toHaveCount(0);
  await expect(preview.locator('[data-preview-color="placeholder"]')).toBeVisible();
  await page.getByRole('button', { name: 'Show matching results', exact: true }).click();
  await preview.screenshot({ path: '/tmp/yellow-pi-fuzzel.png' });
  const selected = preview.locator('.fuzzel-row.selected');
  await selected.click();
  await expect(page.locator('#color-title')).toHaveText('Selected entry text');
  await expect(page.locator('#background-color-title')).toHaveText('Selected entry background');
  await page.getByLabel('Hex color', { exact: true }).fill('abcdefcc');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await page.getByLabel('Background color', { exact: true }).fill('23456780');
  await page.getByLabel('Background color', { exact: true }).press('Tab');
  await expect(selected).toHaveCSS('color', 'rgba(171, 205, 239, 0.8)');
  await expect(selected).toHaveCSS('background-color', 'rgba(35, 69, 103, 0.5)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);

  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Fuzzel theme', exact: true }).click();
  expect((await pending).suggestedFilename()).toMatch(/-fuzzel\.ini$/);
  await expect(page.locator('.install-panel')).toContainText('~/.config/fuzzel/fuzzel.ini');
});
