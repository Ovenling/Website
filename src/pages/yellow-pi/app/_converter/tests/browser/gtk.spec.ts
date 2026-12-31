import { selectFormat } from './select-format';
import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function openGtk(page: Page, major: 3 | 4) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: `gtk${major}.css`,
    mimeType: 'text/css',
    buffer: await readFile(new URL(`../fixtures/gtk${major}.css`, import.meta.url)),
  });
  await selectFormat(page, 'To', `gtk${major}`);
  await expect(page.locator(`.preview-current .gtk${major}-preview`)).toBeVisible();
}
async function download(page: Page, major: 3 | 4) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: `Download GTK ${major} colors`, exact: true }).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe(`gtk${major}-gtk${major}.css`);
  return readFile((await file.path())!, 'utf8');
}

test('GTK 4 variables, alpha, source variants and keyboard history stay synchronized', async ({
  page,
}) => {
  await openGtk(page, 4);
  const entry = page.locator('.preview-current .gtk-entry');
  await expect(entry).toHaveCSS('color', 'rgb(36, 40, 46)');
  await page.getByRole('button', { name: 'Window text #24282E', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#17395580');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(entry).toHaveCSS('color', 'rgba(23, 57, 85, 0.5)');
  await expect(page.locator('.preview-original .gtk-entry')).toHaveCSS('color', 'rgb(36, 40, 46)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(entry).toHaveCSS('color', 'rgb(36, 40, 46)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Redo last adjustment', exact: true })
    .press('Control+Shift+z');
  await page.getByLabel('Source palette', { exact: true }).selectOption('dark');
  await expect(entry).toHaveCSS('color', 'rgb(232, 236, 242)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByLabel('Source palette', { exact: true })).toHaveValue('light');
  await expect(entry).toHaveCSS('color', 'rgba(23, 57, 85, 0.5)');
  const css = await download(page, 4);
  expect(css).toContain('--view-fg-color: rgba(23, 57, 85, 0.502);');
  expect(css).toContain('--window-fg-color: rgba(23, 57, 85, 0.502);');
});

test('GTK repair previews keep layout and history unchanged until applied', async ({ page }) => {
  await openGtk(page, 4);
  const preview = page.locator('.preview-current .gtk4-preview');
  const muted = preview.getByRole('button', { name: 'Choose how the app looks.', exact: true });
  const before = await muted.evaluate((el) => getComputedStyle(el).color);
  const height = (await preview.boundingBox())!.height;
  await page.getByRole('button', { name: 'Preview repair', exact: true }).first().hover();
  await expect(muted).toHaveCSS('color', 'rgba(36, 40, 46, 0.573)');
  expect((await preview.boundingBox())!.height).toBe(height);
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  await page.getByRole('heading', { name: 'Theme conversion', exact: true }).hover();
  await expect(muted).toHaveCSS('color', before);
  await page.getByRole('button', { name: 'Preview repair', exact: true }).first().click();
  await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
  await expect(muted).toHaveCSS('color', 'rgba(36, 40, 46, 0.573)');
  await expect(page.getByRole('heading', { name: 'Contrast checks', exact: true })).toHaveCount(0);
  expect(await download(page, 4)).toContain('--dim-color: rgba(36, 40, 46, 0.5725);');
});

test('GTK 3 named references update both preview and downloaded CSS', async ({ page }) => {
  await openGtk(page, 3);
  const entry = page.locator('.preview-current .gtk-entry');
  await page.getByRole('button', { name: 'Window text #E8ECF2', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('rgba(210, 235, 255, 0.8)');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(entry).toHaveCSS('color', 'rgba(210, 235, 255, 0.8)');
  await expect(page.locator('.preview-original .gtk-entry')).toHaveCSS(
    'color',
    'rgb(232, 236, 242)',
  );
  const css = await download(page, 3);
  expect(css).toContain('@define-color theme_text_color rgba(210, 235, 255, 0.8);');
  expect(css).toContain('@define-color headerbar_fg_color rgba(210, 235, 255, 0.8);');
  expect(css).not.toContain('url(');
});
