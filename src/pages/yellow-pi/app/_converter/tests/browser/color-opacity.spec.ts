import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { type Format, type InputFile } from '../../src/core/types';
import { textFile } from '../../src/core/input';
import { butterlight } from '../fixtures/themes';
import { selectFormat } from './select-format';

const blender = textFile(
  'Harbor.xml',
  readFileSync(new URL('../fixtures/Blender.xml', import.meta.url), 'utf8'),
);
async function open(page: Page, target: Format, file: InputFile = butterlight) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: file.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(file.bytes),
  });
  await selectFormat(page, 'To', target);
}
async function field(page: Page, label: string) {
  const colors = page.getByRole('complementary', { name: 'Destination colors', exact: true });
  await expect(colors).toHaveAttribute('aria-busy', 'false');
  await colors
    .locator('.color-card')
    .filter({ has: page.getByText(label, { exact: true }) })
    .click();
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
}

for (const [format, supported, opaque] of [
  ['blender', 'View 3d grid', 'Properties window background'],
  ['foot', 'Background', 'Foreground'],
  ['wezterm', 'Selection bg', 'Foreground'],
  ['ghostty', 'Background', 'Foreground'],
  ['kitty', 'Background', 'Foreground'],
] as const) {
  test(`${format}: opacity is only offered on supported fields`, async ({ page }) => {
    await open(page, format);
    await field(page, supported);
    await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Close color picker', exact: true }).click();
    await field(page, opaque);
    await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toHaveCount(0);
  });
}

test('RGB picker gestures preserve Blender opacity and undo independently', async ({ page }) => {
  await open(page, 'blender', blender);
  await field(page, 'View 3d grid');
  const opacity = page.getByRole('slider', { name: 'Opacity', exact: true });
  const value = page.getByLabel('Hex color', { exact: true });
  await expect(value).toHaveValue('#62758880');
  await expect(opacity).toHaveAttribute('aria-valuenow', '50');
  await page.getByRole('slider', { name: 'Hue', exact: true }).press('Shift+ArrowRight');
  await expect(value).toHaveValue(/^#[0-9A-F]{6}80$/);
  await expect(value).not.toHaveValue('#62758880');
  await opacity.press('Shift+ArrowRight');
  await expect(opacity).toHaveAttribute('aria-valuenow', '60');
  await opacity.press('Escape');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(value).toHaveValue(/^#[0-9A-F]{6}80$/);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(value).toHaveValue('#62758880');
});

test('opacity drags preview live, commit on release, and cancel without changing history', async ({
  page,
}) => {
  await open(page, 'blender', blender);
  await field(page, 'View 3d grid');
  const opacity = page.getByRole('slider', { name: 'Opacity', exact: true });
  const value = page.getByLabel('Hex color', { exact: true });
  const undo = page.getByRole('button', { name: 'Undo last adjustment', exact: true });
  const bounds = (await opacity.boundingBox())!;
  const grid = page.locator('.preview-current .blender-grid g').first();
  const beforeStroke = await grid.getAttribute('stroke');
  await page.mouse.move(bounds.x + bounds.width * 0.2, bounds.y + bounds.height / 2);
  await page.mouse.down();
  await expect(value).not.toHaveValue('#62758880');
  await expect(grid).not.toHaveAttribute('stroke', beforeStroke!);
  await expect(undo).toBeDisabled();
  await page.mouse.move(bounds.x + bounds.width * 0.7, bounds.y + bounds.height / 2, { steps: 8 });
  await expect(undo).toBeDisabled();
  const after = await value.inputValue();
  await page.mouse.up();
  await expect(undo).toBeEnabled();
  await expect(value).toHaveValue(after);
  await opacity.press('Escape');
  await undo.click();
  await expect(value).toHaveValue('#62758880');
  await page.getByRole('button', { name: 'Choose color', exact: true }).click();
  const next = (await opacity.boundingBox())!;
  await page.mouse.move(next.x + next.width * 0.1, next.y + next.height / 2);
  await page.mouse.down();
  await expect(value).not.toHaveValue('#62758880');
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect(value).toHaveValue('#62758880');
  await expect(undo).toBeDisabled();
  await page.getByRole('button', { name: 'Redo last adjustment', exact: true }).click();
  await expect(value).toHaveValue(after);
});

test('Ghostty background uses a separate opacity setting in the downloaded file', async ({
  page,
}) => {
  await open(
    page,
    'ghostty',
    textFile(
      'Ghostty.conf',
      'background = #18212b\nforeground = #eeeeee\nbackground-opacity = 0.6',
    ),
  );
  await field(page, 'Background');
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#9918212B');
  await page.getByRole('slider', { name: 'Hue', exact: true }).press('Shift+ArrowRight');
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue(/^#99[0-9A-F]{6}$/);
  await page.getByRole('slider', { name: 'Opacity', exact: true }).press('Home');
  await page.getByRole('slider', { name: 'Opacity', exact: true }).press('Escape');
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /background = #[0-9A-F]{6}\n/,
  );
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /background-opacity = 0\.000000/,
  );
});

test('zero-opacity WezTerm selection text keeps its native cell behavior', async ({ page }) => {
  await open(page, 'wezterm');
  await field(page, 'Selection fg');
  const opacity = page.getByRole('slider', { name: 'Opacity', exact: true });
  await opacity.press('Home');
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('none');
  await expect(opacity).toHaveAttribute('aria-valuenow', '0');
  await opacity.press('Shift+ArrowRight');
  await expect(page.getByLabel('Hex color', { exact: true })).not.toHaveValue('none');
  await expect(opacity).toHaveAttribute('aria-valuenow', '10');
});

test('opacity controls fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, 'blender', blender);
  await field(page, 'View 3d grid');
  await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toBeInViewport();
  const bounds = (await page.getByRole('dialog', { name: 'Color picker' }).boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(8);
  expect(bounds.y).toBeGreaterThanOrEqual(8);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(312);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(632);
});
