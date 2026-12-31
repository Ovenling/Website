import { selectFormat } from './select-format';
import { expect, test, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function openQt(page: Page, unreadable = false) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const text = await readFile(new URL('../fixtures/Qt.conf', import.meta.url), 'utf8');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Qt.conf',
    mimeType: 'text/plain',
    buffer: Buffer.from(
      unreadable ? text.replace('#FF2D70B3, #FFFFFFFF', '#FF2D70B3, #FF2D70B3') : text,
    ),
  });
  await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
    'Detected: Qt',
  );
  await selectFormat(page, 'To', 'qt');
  await expect(page.locator('.preview-current .qt-preview')).toBeVisible();
}

test('Qt edits one state live, compares original colors, undoes and exports a native palette', async ({
  page,
}) => {
  await openQt(page);
  const current = page.locator('.preview-current .qt-preview');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await expect(current.locator('.qt-inactive')).toHaveCSS('background-color', 'rgb(232, 237, 244)');
  await expect(current.locator('.qt-tooltip')).toHaveCSS('background-color', 'rgb(30, 41, 59)');
  await current.getByRole('button', { name: 'Inspect disabled Qt text', exact: true }).click();
  const input = page.getByLabel('Hex color', { exact: true });
  await expect(input).toHaveValue('#A0A9B5');
  await input.fill('#123456');
  await input.press('Tab');
  await expect(current.locator('.qt-disabled .qt-entry')).toHaveCSS('color', 'rgb(18, 52, 86)');
  await expect(page.locator('.preview-original .qt-disabled .qt-entry')).toHaveCSS(
    'color',
    'rgb(160, 169, 181)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Redo last adjustment', exact: true })
    .press('Control+Shift+z');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Qt 5 / Qt 6 colors', exact: true }).click();
  const download = await pending;
  const output = await readFile((await download.path())!, 'utf8');
  expect(output).toContain('[ColorScheme]');
  expect(
    output
      .match(/^disabled_colors=(.*)$/m)![1]
      .split(',')
      .map((s) => s.trim())[6],
  ).toBe('#FF123456');
  await expect(page.locator('.install-panel')).toContainText('~/.config/qt5ct/colors/');
  await expect(page.locator('.install-panel')).toContainText('~/.config/qt6ct/colors/');
});

test('Qt repair focus updates the rendered selection immediately and leaves export unchanged', async ({
  page,
}) => {
  await openQt(page, true);
  const selected = page.locator('.preview-current .qt-selected');
  const repair = page
    .locator('.contrast-row')
    .filter({ hasText: 'Active selected row text' })
    .getByRole('button', { name: 'Preview repair' });
  await expect(selected).toHaveCSS('color', 'rgb(45, 112, 179)');
  const height = (await page.locator('.preview-current .qt-preview').boundingBox())!.height;
  await repair.hover();
  await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
  expect((await page.locator('.preview-current .qt-preview').boundingBox())!.height).toBe(height);
  await page.getByRole('heading', { name: 'Theme conversion', exact: true }).hover();
  await expect(selected).toHaveCSS('color', 'rgb(45, 112, 179)');
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /#FF2D70B3, #FF2D70B3/,
  );
  await page.getByRole('tab', { name: 'Preview', exact: true }).click();
  await repair.click();
  await page.getByRole('button', { name: 'Apply repair', exact: true }).click();
  await expect(selected).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(selected).toHaveCSS('color', 'rgb(45, 112, 179)');
});

test('Qt preview fits narrow and desktop screens', async ({ page }) => {
  await openQt(page);
  for (const width of [1562, 900, 600, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const preview = page.locator('.preview-current .qt-preview');
    const bounds = (await preview.boundingBox())!;
    expect(bounds.width).toBeGreaterThan(200);
    const overflow = await preview.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
    expect(overflow).toBe(false);
    expect(await page.locator('html').evaluate((el) => el.scrollWidth > window.innerWidth)).toBe(
      false,
    );
  }
});
