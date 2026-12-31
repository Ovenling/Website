import { readFile } from 'node:fs/promises';
import { test, expect, type Page } from '@playwright/test';
import { selectFormat } from './select-format';

async function openBlender(page: Page) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const xml = await readFile(new URL('../fixtures/Blender.xml', import.meta.url), 'utf8');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Harbor.xml',
    mimeType: 'application/xml',
    buffer: Buffer.from(xml),
  });
  await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
    'Detected: Blender',
  );
  await selectFormat(page, 'To', 'blender');
  await expect(page.locator('.preview-current .blender-preview')).toBeVisible();
}

test('Blender imports XML, edits foreground/background together, undoes and downloads', async ({
  page,
}) => {
  await openBlender(page);
  const current = page.locator('.preview-current'),
    row = current.locator('.blender-selected-object');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await expect(current.locator('.blender-viewport')).toHaveCSS(
    'background-image',
    /linear-gradient/,
  );
  await row.click();
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#18212B');
  await expect(page.locator('.color-field-editor').first().locator('.color-source')).toHaveText(
    'outliner.space.text_hi',
  );
  await expect(page.getByLabel('Background color', { exact: true })).toHaveValue('#80AADD');
  await page.getByLabel('Background color', { exact: true }).fill('#315BEF');
  await page.getByLabel('Background color', { exact: true }).press('Tab');
  await expect(row).toHaveCSS('background-color', 'rgb(49, 91, 239)');
  await expect(row).toHaveCSS('color', 'rgb(24, 33, 43)');
  await expect(page.locator('.preview-original .blender-selected-object')).toHaveCSS(
    'background-color',
    'rgb(128, 170, 221)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(row).toHaveCSS('background-color', 'rgb(128, 170, 221)');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await current
    .getByRole('button', { name: 'Inspect Blender location X', exact: true })
    .press('Enter');
  await expect(page.locator('.color-field-editor').nth(1).locator('.color-source')).toHaveText(
    'user_interface.wcol_num.inner',
  );
  await expect(page.getByLabel('Background color', { exact: true })).toHaveValue('#18212BFF');
  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Blender theme', exact: true }).click();
  const download = await downloaded,
    text = await readFile((await download.path())!, 'utf8');
  expect(download.suggestedFilename()).toBe('Harbor-blender.xml');
  expect(text).toContain('<bpy>');
  expect(text).toContain('<ThemeStyle/>');
  expect(text).toContain('background_type="LINEAR"');
  expect(text).not.toContain('points="14"');
  await expect(page.locator('.install-panel')).toContainText('Edit → Preferences → Themes');
});

test('Blender repair hover is transient and repairs only the selected text', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 712 });
  await openBlender(page);
  const row = page.locator('.preview-current .blender-selected-object');
  await row.click();
  await page.getByLabel('Hex color', { exact: true }).fill('#80AADD');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  const repair = page
    .locator('.contrast-row')
    .filter({ hasText: 'Selected object text' })
    .getByRole('button', { name: 'Preview repair' });
  await repair.hover();
  await expect(row).not.toHaveCSS('color', 'rgb(128, 170, 221)');
  await expect(row).toHaveCSS('background-color', 'rgb(128, 170, 221)');
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /text_hi="#80AADD"/,
  );
  await page.getByRole('tab', { name: 'Preview', exact: true }).click();
  await expect(row).toHaveCSS('color', 'rgb(128, 170, 221)');
  await repair.click();
  await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
  await expect(row).not.toHaveCSS('color', 'rgb(128, 170, 221)');
});

test('Blender preview fits desktop and narrow screens without horizontal page overflow', async ({
  page,
}) => {
  await openBlender(page);
  for (const width of [1562, 900, 600, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const preview = page.locator('.preview-current .blender-preview');
    expect(await preview.evaluate((el) => el.scrollWidth > el.clientWidth + 1)).toBe(false);
    expect(await page.locator('html').evaluate((el) => el.scrollWidth > window.innerWidth)).toBe(
      false,
    );
    await expect(preview.locator('.blender-selected-object')).toBeVisible();
  }
});
