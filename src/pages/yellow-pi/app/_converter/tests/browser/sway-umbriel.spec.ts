import { selectFormat } from './select-format';
import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { compositorFixtures } from '../fixtures/compositors';
import { FORMAT_LABELS, FORMAT_NAMES } from '../../src/core/types';

for (const format of ['sway', 'scroll', 'umbriel'] as const) {
  test(`${format} imports, previews, edits, compares, undoes and downloads`, async ({ page }) => {
    const fixture = compositorFixtures[format];
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: fixture.name,
      mimeType: 'text/plain',
      buffer: Buffer.from(fixture.bytes),
    });
    await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
      `Detected: ${FORMAT_NAMES[format]}`,
    );
    await selectFormat(page, 'To', format);
    const preview = page.locator(`.preview-current .${format}-preview`);
    await expect(preview).toBeVisible();
    if (format !== 'umbriel') {
      await expect(preview.locator('.sway-title').first()).toHaveCSS('min-height', '0px');
      await expect(preview.locator('.sway-bar .status')).toHaveCSS('min-height', '0px');
      const window = (await preview.locator('.sway-window').first().boundingBox())!;
      const title = (await preview.locator('.sway-titlebar').first().boundingBox())!;
      expect(title.x).toBe(window.x);
      expect(title.width).toBe(window.width);
    }
    if (format === 'sway') {
      await expect(preview.locator('.sway-parent .sway-titlebar')).toHaveCount(0);
      await expect(preview.locator('.sway-tabs button')).toHaveCount(2);
    } else if (format === 'scroll') {
      await expect(preview.locator('.scroll-jump')).toHaveCount(3);
      await expect(preview.getByRole('button', { name: 'Edit Scroll workspace name' })).toHaveText(
        '1',
      );
      for (const column of await preview.locator('.scroll-column').all()) {
        const bounds = (await column.boundingBox())!;
        const jump = (await column.locator('.scroll-jump').boundingBox())!;
        expect(jump.x + jump.width / 2).toBeCloseTo(bounds.x + bounds.width / 2, 0);
        expect(jump.y + jump.height / 2).toBeCloseTo(bounds.y + bounds.height / 2, 0);
      }
    } else {
      await expect(preview.locator('.umbriel-window .window-badge')).toHaveCount(2);
      await expect(preview.locator('.umbriel-workspace > button')).toHaveCount(0);
      for (const window of await preview.locator('.umbriel-window').all()) {
        const bounds = (await window.boundingBox())!;
        const badge = (await window.locator('.window-badge').boundingBox())!;
        expect(badge.x).toBeGreaterThan(bounds.x);
        expect(badge.y).toBeGreaterThan(bounds.y);
        expect(badge.x + badge.width).toBeLessThan(bounds.x + bounds.width);
      }
    }
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    await preview.getByRole('button', { name: 'Edit Terminal border', exact: true }).press('Enter');
    await page.getByLabel('Hex color', { exact: true }).fill('#fa8844');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toBeVisible();
    if (format === 'scroll') await expect(preview.locator('.scroll-jump')).toHaveCount(3);
    if (format === 'umbriel') await expect(preview.locator('.window-badge')).toHaveCount(2);
    await page
      .getByRole('button', { name: 'Undo last adjustment', exact: true })
      .press('Control+z');
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    await page
      .getByRole('button', { name: 'Redo last adjustment', exact: true })
      .press('Control+Shift+z');
    const pending = page.waitForEvent('download');
    await page
      .getByRole('button', { name: `Download ${FORMAT_LABELS[format]}`, exact: true })
      .click();
    const download = await pending;
    const text = await readFile((await download.path())!, 'utf8');
    expect(text.toLowerCase()).toContain('#fa8844');
    expect(text).not.toMatch(/autostart|status_command|exec\s|bindsym/);
  });
}

test('shared Sway syntax offers an explicit source choice', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'config',
    mimeType: 'text/plain',
    buffer: Buffer.from('client.focused #315bef #315bef #ffffff'),
  });
  await selectFormat(page, 'From', 'sway');
  await selectFormat(page, 'To', 'sway');
  await expect(page.locator('.sway-preview')).toBeVisible();
});

test('Umbriel repair preview changes the panel text without committing or changing preview height', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'palette.toml',
    mimeType: 'text/plain',
    buffer: Buffer.from('[colors]\nbackground="#ffffff"\ntext_primary="#eeeeee"'),
  });
  await selectFormat(page, 'To', 'umbriel');
  const preview = page.locator('.preview-current .umbriel-preview');
  const text = preview.getByRole('button', { name: 'Open terminal', exact: true });
  const before = (await preview.boundingBox())!;
  await expect(text).toHaveCSS('color', 'rgb(238, 238, 238)');
  const repair = page.getByRole('button', { name: 'Preview repair', exact: true }).first();
  await repair.hover();
  await expect(text).toHaveCSS('color', 'rgb(0, 0, 0)');
  expect((await preview.boundingBox())!.height).toBe(before.height);
  await page.getByLabel('Theme name', { exact: true }).hover();
  await expect(text).toHaveCSS('color', 'rgb(238, 238, 238)');
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
  for (const width of [900, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const windows = preview.locator('.umbriel-window');
    const left = (await windows.nth(0).boundingBox())!;
    const right = (await windows.nth(1).boundingBox())!;
    const hint = (await preview
      .getByRole('button', { name: 'Edit Umbriel insertion hint' })
      .boundingBox())!;
    expect(hint.x).toBeGreaterThan(left.x + left.width);
    expect(hint.x + hint.width).toBeLessThan(right.x);
    expect(
      await page.locator('html').evaluate((element) => element.scrollWidth <= element.clientWidth),
    ).toBe(true);
  }
});
