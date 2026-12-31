import { selectFormat } from './select-format';
import { expect, test, type Page } from '@playwright/test';
import { niri } from '../fixtures/compositors';

async function openColor(page: Page) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: niri.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(niri.bytes),
  });
  await selectFormat(page, 'To', 'niri');
  await page.getByRole('button', { name: 'Edit Niri desktop color', exact: true }).press('Enter');
}

test('typing applies live, keeps partial input and groups undo without an Apply button', async ({
  page,
}) => {
  await openColor(page);
  const input = page.getByLabel('Hex color', { exact: true });
  const preview = page.locator('.preview-current .niri-preview');
  const restore = page.getByRole('button', { name: 'Restore original color', exact: true });
  await expect(page.getByRole('button', { name: 'Apply color' })).toHaveCount(0);
  await expect(restore).toBeDisabled();
  await input.fill('#123');
  await expect(preview).toHaveCSS('background-color', 'rgb(17, 34, 51)');
  await expect(input).toHaveValue('#123');
  await expect(input).toBeFocused();
  await input.fill('#12345');
  await expect(preview).toHaveCSS('background-color', 'rgb(17, 34, 51)');
  await expect(input).toHaveValue('#12345');
  await input.press('End');
  await input.press('6');
  await expect(preview).toHaveCSS('background-color', 'rgb(18, 52, 86)');
  await expect(input).toHaveValue('#123456');
  await expect(input).toBeFocused();
  expect(await input.evaluate((element: HTMLInputElement) => element.selectionStart)).toBe(7);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(preview).toHaveCSS('background-color', 'rgb(24, 33, 43)');
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
  await expect(input).toHaveValue('#123456');
  await restore.click();
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await expect(input).toHaveValue('#18212B');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(preview).toHaveCSS('background-color', 'rgb(18, 52, 86)');
});

test('picker drags preview live, defer history until release, and undo in one step', async ({
  page,
}) => {
  await openColor(page);
  const preview = page.locator('.preview-current .niri-preview');
  const undo = page.getByRole('button', { name: 'Undo last adjustment', exact: true });
  const redo = page.getByRole('button', { name: 'Redo last adjustment', exact: true });
  const input = page.getByLabel('Hex color', { exact: true });
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
  const plane = page.getByRole('slider', { name: 'Saturation and brightness' });
  const bounds = (await plane.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width * 0.2, bounds.y + bounds.height * 0.2);
  await page.mouse.down();
  await expect(preview).not.toHaveCSS('background-color', 'rgb(24, 33, 43)');
  const firstColor = await preview.evaluate((element) => getComputedStyle(element).backgroundColor);
  await expect(undo).toBeDisabled();
  await page.mouse.move(bounds.x + bounds.width * 0.7, bounds.y + bounds.height * 0.4, {
    steps: 12,
  });
  await expect(preview).not.toHaveCSS('background-color', firstColor);
  await expect(undo).toBeDisabled();
  const finalColor = await preview.evaluate((element) => getComputedStyle(element).backgroundColor);
  const finalHex = await input.inputValue();
  await page.mouse.up();
  await expect(undo).toBeEnabled();
  await expect(preview).toHaveCSS('background-color', finalColor);
  await plane.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Color picker' })).toBeHidden();
  await expect(input).toBeVisible();
  await undo.click();
  await expect(preview).toHaveCSS('background-color', 'rgb(24, 33, 43)');
  await expect(undo).toBeDisabled();
  await redo.click();
  await expect(input).toHaveValue(finalHex);
  await expect(preview).toHaveCSS('background-color', finalColor);
});

test('cancelling a picker drag preserves the original color and redo history', async ({ page }) => {
  await openColor(page);
  const input = page.getByLabel('Hex color', { exact: true });
  const undo = page.getByRole('button', { name: 'Undo last adjustment', exact: true });
  const redo = page.getByRole('button', { name: 'Redo last adjustment', exact: true });
  await input.fill('#123456');
  await undo.click();
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
  const plane = page.getByRole('slider', { name: 'Saturation and brightness' });
  const bounds = (await plane.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  await page.mouse.down();
  await expect(input).not.toHaveValue('#18212B');
  await expect(undo).toBeDisabled();
  await expect(redo).toBeEnabled();
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect(input).toHaveValue('#18212B');
  await expect(undo).toBeDisabled();
  await redo.click();
  await expect(input).toHaveValue('#123456');
});

test('picker stays inside a narrow viewport and supports keyboard color changes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openColor(page);
  const swatch = page.getByRole('button', { name: 'Choose color', exact: true });
  await expect(swatch).toHaveCSS('padding', '0px');
  await expect(page.locator('input[type="color"]')).toHaveCount(0);
  await swatch.click();
  const picker = page.getByRole('dialog', { name: 'Color picker' });
  const bounds = (await picker.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(8);
  expect(bounds.y).toBeGreaterThanOrEqual(8);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(312);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(632);
  const plane = page.getByRole('slider', { name: 'Saturation and brightness' });
  await plane.press('Shift+ArrowUp');
  await expect(page.getByLabel('Hex color', { exact: true })).not.toHaveValue('#18212B');
  await plane.press('Escape');
  await expect(swatch).toBeFocused();
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#18212B');
});

test('removing a required Cava stop keeps the previous valid theme and reports the error inline', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'gradient.conf',
    mimeType: 'text/plain',
    buffer: Buffer.from(
      '[color]\ngradient=1\ngradient_color_1=#112233\ngradient_color_2=#ABCDEF\n',
    ),
  });
  await selectFormat(page, 'To', 'cava');
  const colors = page.getByRole('complementary', { name: 'Destination colors', exact: true });
  await expect(colors).toHaveAttribute('aria-busy', 'false');
  await colors.getByRole('button', { name: 'Gradient color 1 #112233', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.getByRole('alert')).toContainText('Active gradient stops must be consecutive');
  await expect(
    page.getByRole('button', { name: 'Download Cava colors', exact: true }),
  ).toBeEnabled();
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /gradient_color_1.*#112233/,
  );
});
