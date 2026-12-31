import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { selectFormat } from './select-format';
const cases = [
  { format: 'fzf', name: 'Fzf.conf', text: '/colors.ts' },
  { format: 'fastfetch', name: 'Fastfetch.jsonc', text: 'Linux' },
  { format: 'lazygit', name: 'Lazygit.yml', text: 'M colors.ts' },
  { format: 'tmux', name: 'Tmux.conf', text: 'selected text' },
  { format: 'yazi', name: 'Yazi.toml', text: 'src/' },
] as const;
for (const { format, name, text } of cases) {
  test(`${format} imports, edits both colors, undoes and downloads`, async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name,
      mimeType: 'text/plain',
      buffer: await readFile(new URL('../fixtures/' + name, import.meta.url)),
    });
    await selectFormat(page, 'To', format);
    const preview = page.locator('.preview-current');
    await expect(preview.locator('.tui-backdrop')).toHaveCount(
      format === 'fzf' || format === 'yazi' ? 1 : 3,
    );
    const white = preview.locator('.tui-backdrop').first();
    const color = white.getByRole('button', { name: text, exact: true });
    await color.click();
    await expect(page.locator('#background-color-title')).toBeVisible();
    await page.getByLabel('Hex color', { exact: true }).fill('#ABCDEF');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await page.getByLabel('Background color', { exact: true }).fill('#234567');
    await page.getByLabel('Background color', { exact: true }).press('Tab');
    await expect(color).toHaveCSS('color', 'rgb(171, 205, 239)');
    await expect(color).toHaveCSS('background-color', 'rgb(35, 69, 103)');
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: /^Download .*theme$/ }).click();
    expect((await pending).suggestedFilename()).toContain('-' + format + '.');
    await expect(page.locator('.install-panel')).toBeVisible();
  });
  test(`${format} fits its picker and preview on a narrow screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name,
      mimeType: 'text/plain',
      buffer: await readFile(new URL('../fixtures/' + name, import.meta.url)),
    });
    await selectFormat(page, 'To', format);
    await page
      .locator('.preview-current')
      .locator('.tui-backdrop')
      .first()
      .getByRole('button', { name: text, exact: true })
      .click();
    await page.getByRole('button', { name: 'Choose color', exact: true }).click();
    const box = (await page
      .getByRole('dialog', { name: 'Color picker', exact: true })
      .boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
    expect(box.y + box.height).toBeLessThanOrEqual(700);
    await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toHaveCount(0);
  });
}
