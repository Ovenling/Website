import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { selectFormat } from './select-format';

for (const [format, title, key, path] of [
  ['gimp', 'GIMP', 'fg-color', '~/.config/GIMP/3.0/gimp.css'],
  ['inkscape', 'Inkscape', 'theme_text_color', '~/.config/inkscape/ui/user.css'],
] as const) {
  test(`${format} native preview edits, Undo, download, offline and responsive behavior`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await page.context().setOffline(true);
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: `${title}.css`,
      mimeType: 'text/css',
      buffer: await readFile(
        new URL(`../fixtures/${title === 'GIMP' ? 'Gimp' : title}.css`, import.meta.url),
      ),
    });
    await selectFormat(page, 'To', format);
    const preview = page
      .locator('.preview-current')
      .getByLabel(`${title} preview`, { exact: true });
    await expect(preview).toBeVisible();
    await expect(preview.getByRole('img')).toHaveCount(1);
    const artwork = await preview.locator('svg').innerHTML();
    const token = preview.locator(`[data-preview-color="${key}"]`).first();
    await token.click();
    await page.getByRole('textbox', { name: 'Hex color', exact: true }).fill('#123456');
    await page.getByRole('textbox', { name: 'Hex color', exact: true }).press('Tab');
    await expect(token).toHaveCSS('color', 'rgb(18, 52, 86)');
    expect(await preview.locator('svg').innerHTML()).toBe(artwork);
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(token).not.toHaveCSS('color', 'rgb(18, 52, 86)');
    await page.setViewportSize({ width: 1800, height: 1200 });
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}.png` });
    await page.setViewportSize({ width: 420, height: 920 });
    expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await expect(preview.locator('footer')).toBeVisible();
    await expect(preview.locator(format === 'gimp' ? '.layer-dock' : '.layer-list')).toBeVisible();
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}-narrow.png` });
    const downloadEvent = page.waitForEvent('download');
    await page.getByRole('button', { name: `Download ${title} theme`, exact: true }).click();
    const download = await downloadEvent;
    expect(download.suggestedFilename()).toMatch(/\.css$/);
    expect(await download.failure()).toBeNull();
    await expect(page.locator('.install-panel')).toContainText(path);
    expect(requests).toEqual([]);
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
    expect(await page.context().cookies()).toEqual([]);
  });
  for (const appearance of ['light', 'dark'] as const)
    test(`${format} renders ${appearance} conversion`, async ({ page }) => {
      await page.goto('./');
      await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
      await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
        name: 'theme.conf',
        mimeType: 'text/plain',
        buffer: Buffer.from(
          `background = ${appearance === 'light' ? '#f5f0e7' : '#202630'}\nforeground = ${appearance === 'light' ? '#252d38' : '#e5edf5'}\nselection-background = #386ca7\nselection-foreground = #ffffff`,
        ),
      });
      await selectFormat(page, 'From', 'ghostty');
      await selectFormat(page, 'To', format);
      await page.setViewportSize({ width: 1800, height: 1200 });
      const preview = page
        .locator('.preview-current')
        .getByLabel(`${title} preview`, { exact: true });
      await expect(preview).toBeVisible();
      await preview.screenshot({ path: `/tmp/yellow-pi-${format}-${appearance}.png` });
      if (format === 'inkscape') {
        const selected = preview.getByRole('button', { name: 'Inspect Select tool colors' });
        await expect(selected).toHaveAttribute('data-preview-color', 'accent_fg_color');
        await expect(selected).toHaveAttribute('data-preview-background', 'accent_bg_color');
      }
    });
}

test('GIMP resolves an explicitly uploaded CSS parent', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'Gimp.css',
    mimeType: 'text/css',
    buffer: Buffer.from(
      '@define-color fg-color @shared; @define-color bg-color #303030; @import "base.css";',
    ),
  });
  await expect(page.getByRole('button', { name: /inherited/i }).first()).toBeAttached();
  await page.getByLabel('Choose inherited theme files', { exact: true }).setInputFiles({
    name: 'base.css',
    mimeType: 'text/css',
    buffer: Buffer.from('@define-color shared #ddeeff;'),
  });
  await selectFormat(page, 'To', 'gimp');
  await expect(
    page.locator('.preview-current').getByLabel('GIMP preview', { exact: true }),
  ).toBeVisible();
});
