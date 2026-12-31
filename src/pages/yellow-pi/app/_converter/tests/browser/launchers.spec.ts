import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { selectFormat } from './select-format';

for (const [format, title, filename, key, guidance] of [
  ['heroic', 'Heroic', 'Heroic.css', '--text-default', 'Custom Themes Path'],
  ['prism', 'Prism Launcher', 'Prism.json', 'colors.WindowText', 'Widget Themes'],
] as const) {
  test(`${format}: offline import, editing, Undo, download and responsive preview`, async ({
    page,
    context,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    const requests: string[] = [];
    page.on('request', (r) => requests.push(r.url()));
    await context.setOffline(true);
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: filename,
      mimeType: 'text/plain',
      buffer: await readFile(new URL(`../fixtures/${filename}`, import.meta.url)),
    });
    await selectFormat(page, 'To', format);
    const preview = page
      .locator('.preview-current')
      .getByLabel(`${title} preview`, { exact: true });
    await expect(preview).toBeVisible();
    const art = preview.locator(format === 'heroic' ? '.cover img' : '.block').first();
    const artSource = format === 'heroic' ? await art.getAttribute('src') : null;
    const artColor = await art.evaluate((el) => getComputedStyle(el).backgroundColor);
    const token = preview.locator(`[data-preview-color="${key}"]`).first();
    await token.click();
    const input = page.getByRole('textbox', { name: 'Hex color', exact: true });
    await input.fill('#abcdef');
    await input.press('Tab');
    await expect(token).toHaveCSS('color', 'rgb(171, 205, 239)');
    expect(await art.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(artColor);
    if (format === 'heroic') expect(await art.getAttribute('src')).toBe(artSource);
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(token).not.toHaveCSS('color', 'rgb(171, 205, 239)');
    await page.setViewportSize({ width: 1800, height: 1200 });
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}.png` });
    await page.setViewportSize({ width: 420, height: 920 });
    expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}-narrow.png` });
    if (format === 'prism') await expect(preview.locator('footer')).toBeVisible();
    else await expect(preview.locator('.tools')).toBeVisible();
    const downloading = page.waitForEvent('download');
    await page.getByRole('button', { name: `Download ${title} theme`, exact: true }).click();
    const download = await downloading;
    expect(await download.failure()).toBeNull();
    await expect(page.locator('.install-panel')).toContainText(guidance);
    const output = await readFile((await download.path())!, 'utf8');
    if (format === 'prism') {
      const native = JSON.parse(output);
      expect(native.widgets).toBe('Fusion');
      expect(native.colors.fadeAmount).toBe(0.4);
      expect(native.qssFilePath).toBeUndefined();
    } else {
      // Only generated fixture output is loaded into this isolated CSS parser oracle.
      const oracle = await context.newPage();
      await oracle.setContent(
        '<!doctype html><style>' +
          output +
          '</style><div id="probe" style="color:var(--text-default);background:var(--body-background)">fixture</div>',
      );
      await expect(oracle.locator('#probe')).toHaveCSS('color', 'rgb(228, 237, 244)');
      await expect(oracle.locator('#probe')).toHaveCSS('background-color', 'rgb(24, 33, 44)');
      const invalid = await oracle.evaluate(() =>
        Array.from(document.styleSheets[0].cssRules).flatMap((rule) =>
          'style' in rule
            ? Array.from((rule as CSSStyleRule).style).filter(
                (key) =>
                  key.startsWith('--') &&
                  !CSS.supports('color', getComputedStyle(document.body).getPropertyValue(key)),
              )
            : [],
        ),
      );
      expect(invalid).toEqual([]);
      await oracle.close();
    }
    expect(errors).toEqual([]);
    expect(requests).toEqual([]);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
    expect(await context.cookies()).toEqual([]);
  });
  for (const appearance of ['light', 'dark'] as const)
    test(`${format}: ${appearance} palette preview`, async ({ page }) => {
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
      if (format === 'prism') await expect(preview.locator('.log-line')).toHaveCount(6);
      else {
        await expect(preview.locator('.games article')).toHaveCount(18);
        await expect(preview.getByRole('button', { name: 'ADD GAME', exact: true })).toBeVisible();
        expect(
          await preview
            .locator('.games')
            .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
        ).toBe(6);
        expect(
          await preview
            .locator('.cover img')
            .evaluateAll((images) =>
              images.every(
                (image) =>
                  (image as HTMLImageElement).complete &&
                  (image as HTMLImageElement).naturalWidth > 0,
              ),
            ),
        ).toBe(true);
      }
    });
}
