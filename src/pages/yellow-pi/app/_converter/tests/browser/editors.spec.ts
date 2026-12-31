import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import { selectFormat } from './select-format';

for (const [format, title, filename, key, guidance] of [
  ['vscode', 'VS Code', 'AntigravityIDE.json', 'colors.editor.foreground', 'Install from VSIX'],
  ['zed', 'Zed', 'Zed.json', 'text', '~/.config/zed/themes/'],
  ['neovim', 'Neovim', 'Neovim.lua', 'Normal.fg', '~/.config/nvim/colors/'],
] as const) {
  test(`${format}: offline import, inspection, editing, Undo, native download and responsive layout`, async ({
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
      buffer: await readFile(new URL('../fixtures/' + filename, import.meta.url)),
    });
    await selectFormat(page, 'To', format);
    const preview = page
      .locator('.preview-current')
      .getByLabel(`${title} preview`, { exact: true });
    await expect(preview).toBeVisible();
    const token = preview.locator(`[data-preview-color="${key}"]`).first();
    await token.click();
    const input = page.getByRole('textbox', { name: 'Hex color', exact: true });
    await input.fill('#abcdef');
    await input.press('Tab');
    await expect(token).toHaveCSS('color', 'rgb(171, 205, 239)');
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(token).not.toHaveCSS('color', 'rgb(171, 205, 239)');
    await page.setViewportSize({ width: 1800, height: 1200 });
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}-editor.png` });
    await page.setViewportSize({ width: 420, height: 920 });
    expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}-editor-narrow.png` });
    const downloading = page.waitForEvent('download');
    await page.getByRole('button', { name: `Download ${title} theme`, exact: true }).click();
    const download = await downloading;
    expect(await download.failure()).toBeNull();
    await expect(page.locator('.install-panel')).toContainText(guidance);
    const output = await readFile((await download.path())!);
    if (format === 'vscode') {
      expect(download.suggestedFilename()).toMatch(/-vscode\.vsix$/);
      expect(output.readUInt32LE(0)).toBe(0x04034b50);
      expect(output.toString()).toContain('extension/package.json');
    } else if (format === 'zed') expect(JSON.parse(output.toString()).themes).toHaveLength(2);
    else expect(output.toString()).toContain('vim.api.nvim_set_hl');
    expect(errors).toEqual([]);
    expect(requests).toEqual([]);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
    expect(await context.cookies()).toEqual([]);
  });
  for (const appearance of ['light', 'dark'] as const)
    test(`${format}: generated ${appearance} preview`, async ({ page }) => {
      await page.goto('./');
      await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
      await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
        name: 'theme.conf',
        mimeType: 'text/plain',
        buffer: Buffer.from(
          `background = ${appearance === 'light' ? '#f5f0e7' : '#202630'}\nforeground = ${appearance === 'light' ? '#252d38' : '#e5edf5'}\nselection-background = #386ca7\nselection-foreground = #ffffff`,
        ),
      });
      await selectFormat(page, 'To', format);
      const preview = page
        .locator('.preview-current')
        .getByLabel(`${title} preview`, { exact: true });
      await expect(preview).toBeVisible();
      await preview.screenshot({ path: `/tmp/yellow-pi-${format}-${appearance}.png` });
    });
}
test('Zed family-member selection is undoable and keeps the other member untouched', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page
    .getByLabel('Choose theme files', { exact: true })
    .setInputFiles(fileURLToPath(new URL('../fixtures/Zed.json', import.meta.url)));
  await selectFormat(page, 'To', 'zed');
  await expect(page.getByRole('button', { name: 'Download Zed theme', exact: true })).toBeEnabled();
  const chooser = page.getByRole('combobox', { name: 'Theme in family', exact: true });
  await chooser.selectOption('Harbor Light');
  const preview = page.locator('.preview-current').getByLabel('Zed preview', { exact: true });
  await expect(preview.locator('.editor')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(chooser).toHaveValue('Harbor Dark');
  await expect(preview.locator('.editor')).toHaveCSS('background-color', 'rgb(24, 33, 44)');
});
