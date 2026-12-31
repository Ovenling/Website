import { selectFormat } from './select-format';
import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function openFixture(page: Page, name: string, target: 'cava' | 'emacs' | 'foot') {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name,
    mimeType: 'text/plain',
    buffer: await readFile(new URL(`../fixtures/${name}`, import.meta.url)),
  });
  await selectFormat(page, 'To', target);
  await expect(page.locator(`.preview-current .${target}-preview`)).toBeVisible();
}

async function downloadText(page: Page, format: string) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: `Download ${format}`, exact: true }).click();
  const download = await pending;
  return {
    name: download.suggestedFilename(),
    text: await readFile((await download.path())!, 'utf8'),
  };
}

test('Cava bars retain their height through edits, comparison and narrow layouts', async ({
  page,
}) => {
  await openFixture(page, 'Spectrum.conf', 'cava');
  const current = page.locator('.preview-current .cava-preview');
  const bars = current.locator('.spectrum-bar');
  await expect(bars).toHaveCount(40);
  expect((await current.boundingBox())!.height).toBeGreaterThanOrEqual(360);
  expect((await bars.first().boundingBox())!.height).toBeGreaterThan(30);
  await expect(page.locator('.readability')).toHaveCount(0);
  const baseline = await bars.first().evaluate((el) => getComputedStyle(el).backgroundImage);
  await bars.first().click();
  await page.getByLabel('Hex color', { exact: true }).fill('#FF8833');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(bars.first()).not.toHaveCSS('background-image', baseline);
  await expect(page.locator('.preview-original .spectrum-bar').first()).toHaveCSS(
    'background-image',
    baseline,
  );
  expect(await current.boundingBox()).toEqual(
    await page.locator('.preview-original .cava-preview').boundingBox(),
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(bars.first()).toHaveCSS('background-image', baseline);
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Redo last adjustment', exact: true })
    .press('Control+Shift+z');
  const downloaded = await downloadText(page, 'Cava colors');
  expect(downloaded.name).toBe('Spectrum-cava.conf');
  expect(downloaded.text).toContain("gradient_color_1 = '#FF8833'");
  await page.setViewportSize({ width: 320, height: 844 });
  expect((await current.boundingBox())!.height).toBeGreaterThanOrEqual(260);
  expect((await bars.first().boundingBox())!.height).toBeGreaterThan(30);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Foot palette switching preserves undo history and exports only the selected palette', async ({
  page,
}) => {
  await openFixture(page, 'Terminal.ini', 'foot');
  const current = page.locator('.preview-current .foot-preview');
  await expect(current).toHaveCSS('background-color', 'rgb(18, 24, 36)');
  await page.getByRole('button', { name: 'Foreground E3EAF4', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('FFFFFF');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await page.getByLabel('Source palette', { exact: true }).selectOption('light');
  await expect(current).toHaveCSS('background-color', 'rgb(250, 248, 242)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByLabel('Source palette', { exact: true })).toHaveValue('dark');
  await expect(current).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(1);
  await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
  const downloaded = await downloadText(page, 'Foot colors');
  expect(downloaded.name).toBe('Terminal-foot.ini');
  expect(downloaded.text).toContain('[colors-light]');
  expect(downloaded.text).not.toContain('[colors-dark]');
  expect(downloaded.text).toContain('background=faf8f2');
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Emacs face backgrounds follow the selected palette and default color edits', async ({
  page,
}) => {
  await openFixture(page, 'palette-theme.el', 'emacs');
  const current = page.locator('.preview-current .emacs-preview');
  const keyword = current.getByRole('button', { name: 'defun', exact: true });
  await expect(keyword).toHaveCSS('background-color', 'rgb(18, 24, 36)');
  await expect(keyword).toHaveCSS('font-weight', '700');
  await page.getByLabel('Source palette', { exact: true }).selectOption('light');
  await expect(keyword).toHaveCSS('background-color', 'rgb(250, 248, 242)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await page.getByRole('button', { name: 'Default background #121824', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#010203');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(keyword).toHaveCSS('background-color', 'rgb(1, 2, 3)');
  await expect(
    page
      .locator('.preview-original .emacs-preview')
      .getByRole('button', { name: 'defun', exact: true, includeHidden: true }),
  ).toHaveCSS('background-color', 'rgb(18, 24, 36)');
  const downloaded = await downloadText(page, 'Emacs theme');
  expect(downloaded.name).toBe('palette-theme.el');
  expect(downloaded.text).toContain("(provide-theme 'palette)");
  expect(downloaded.text).toContain('my-face');
  expect(downloaded.text).toContain('#010203');
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Emacs repair hover restores the applied preview and leaves export and history untouched', async ({
  page,
}) => {
  await openFixture(page, 'Spectrum.conf', 'emacs');
  const current = page.locator('.preview-current .emacs-preview');
  const repair = page
    .locator('.contrast-row')
    .filter({ hasText: 'header line' })
    .getByRole('button', { name: 'Preview repair' });
  const before = await downloadText(page, 'Emacs theme');
  const header = current.getByRole('button', { name: 'palette.el', exact: true });
  const original = await header.evaluate((el) => getComputedStyle(el).color);
  await repair.hover();
  await expect(header).not.toHaveCSS('color', original);
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  await page.getByRole('heading', { name: 'Theme conversion' }).hover();
  await expect(header).toHaveCSS('color', original);
  expect(await downloadText(page, 'Emacs theme')).toEqual(before);
  await repair.click();
  await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
  await expect(header).not.toHaveCSS('color', original);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(header).toHaveCSS('color', original);
});
