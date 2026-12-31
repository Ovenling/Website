import { selectFormat } from './select-format';
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('Helix imports, previews palette edits, undoes and downloads a standalone theme', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Harbor.toml',
    mimeType: 'text/plain',
    buffer: await readFile(new URL('../fixtures/Helix.toml', import.meta.url)),
  });
  await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
    'Detected: Helix',
  );
  await selectFormat(page, 'To', 'helix');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: '＋ Add inherited theme', exact: true }),
  ).toHaveCount(0);
  const preview = page.locator('.preview-current .helix-preview');
  await expect(preview).toBeVisible();
  await expect(preview).toHaveCSS('color', 'rgb(222, 229, 239)');
  await page.getByRole('button', { name: 'Palette text #DEE5EF', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#FAE0BE');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(preview).toHaveCSS('color', 'rgb(250, 224, 190)');
  await expect(page.locator('.preview-original .helix-preview')).toHaveCSS(
    'color',
    'rgb(222, 229, 239)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Redo last adjustment', exact: true })
    .press('Control+Shift+z');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Helix theme', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('Harbor-helix.toml');
  expect(await readFile((await download.path())!, 'utf8')).toContain('text = "#FAE0BE"');
  await expect(page.getByText('~/.config/helix/themes/', { exact: true })).toBeVisible();
});

test('Helix repair preview changes syntax colors without shifting the editor', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Low.toml',
    mimeType: 'text/plain',
    buffer: Buffer.from('"ui.background"={bg="#111111"}\n"ui.text"="#eeeeee"\ncomment="#222222"'),
  });
  await selectFormat(page, 'To', 'helix');
  const comment = page
    .locator('.preview-current .helix-preview')
    .getByRole('button', { name: '// Read a theme and display its colors', exact: true });
  await expect(comment).toHaveCSS('color', 'rgb(34, 34, 34)');
  const height = (await page.locator('.preview-current .helix-preview').boundingBox())!.height;
  await page.getByRole('searchbox', { name: 'Filter colors', exact: true }).press('Shift+Tab');
  await expect(comment).not.toHaveCSS('color', 'rgb(34, 34, 34)');
  expect((await page.locator('.preview-current .helix-preview').boundingBox())!.height).toBe(
    height,
  );
  await page.getByRole('button', { name: 'Download Helix theme', exact: true }).focus();
  await expect(comment).toHaveCSS('color', 'rgb(34, 34, 34)');
});
