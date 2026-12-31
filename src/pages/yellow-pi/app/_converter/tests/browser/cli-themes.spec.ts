import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { selectFormat } from './select-format';

async function open(page: Page, format: 'claude-code' | 'codex') {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const name = format === 'codex' ? 'Codex.tmTheme' : 'ClaudeCode.json';
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name,
    mimeType: 'text/plain',
    buffer: await readFile(new URL('../fixtures/' + name, import.meta.url)),
  });
  await selectFormat(page, 'From', format);
  await selectFormat(page, 'To', format);
}
for (const format of ['claude-code', 'codex'] as const) {
  test(`${format} has three backdrops, paired editing, and independent Undo`, async ({ page }) => {
    await open(page, format);
    const preview = page.locator('.preview-current');
    const white = preview.getByRole('region', { name: 'White terminal background', exact: true });
    for (const [name, color] of [
      ['White', '255, 255, 255'],
      ['Gray', '128, 128, 128'],
      ['Black', '0, 0, 0'],
    ])
      await expect(
        preview.getByRole('region', { name: `${name} terminal background`, exact: true }),
      ).toHaveCSS('background-color', `rgb(${color})`);
    await white
      .getByRole('button', {
        name: format === 'codex' ? '"Hello, colors!"' : 'Give this palette a fresh setting.',
        exact: true,
      })
      .click();
    await expect(page.locator('#color-title')).toHaveText(
      format === 'codex' ? 'String foreground' : 'Message text',
    );
    await expect(page.locator('#background-color-title')).toHaveText(
      format === 'codex' ? 'Added background' : 'Your message background',
    );
    await page.getByLabel('Hex color', { exact: true }).fill('#ABCDEF');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await page.getByLabel('Background color', { exact: true }).fill('#234567');
    await page.getByLabel('Background color', { exact: true }).press('Tab');
    const row =
      format === 'codex' ? white.locator('.cli-diff').last() : white.locator('.cli-message');
    await expect(row).toHaveCSS('background-color', 'rgb(35, 69, 103)');
    await expect(
      white.getByRole('button', {
        name: format === 'codex' ? '"Hello, colors!"' : 'Give this palette a fresh setting.',
        exact: true,
      }),
    ).toHaveCSS('color', 'rgb(171, 205, 239)');
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    await expect(
      page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
    ).toBeDisabled();
  });
  test(`${format} keeps its RGB picker within a narrow viewport`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await open(page, format);
    const white = page
      .locator('.preview-current')
      .getByRole('region', { name: 'White terminal background' });
    await white
      .getByRole('button', {
        name: format === 'codex' ? '// A familiar palette' : '✳ Claude Code',
        exact: true,
      })
      .click();
    await page.getByRole('button', { name: 'Choose color', exact: true }).click();
    const bounds = (await page
      .getByRole('dialog', { name: 'Color picker', exact: true })
      .boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(700);
    await expect(page.getByRole('slider', { name: 'Opacity', exact: true })).toHaveCount(0);
  });
  test(`${format} downloads a native theme and explains where to place it`, async ({ page }) => {
    await open(page, format);
    const pending = page.waitForEvent('download');
    await page
      .getByRole('button', {
        name: format === 'codex' ? 'Download Codex theme' : 'Download Claude Code theme',
        exact: true,
      })
      .click();
    const download = await pending;
    expect(download.suggestedFilename()).toMatch(
      format === 'codex' ? /-codex\.tmTheme$/ : /-claude-code\.json$/,
    );
    await expect(page.locator('.install-panel')).toContainText(
      format === 'codex' ? '~/.codex/themes/' : '~/.claude/themes/',
    );
    await expect(page.locator('.install-panel')).toContainText('/theme');
  });
}
