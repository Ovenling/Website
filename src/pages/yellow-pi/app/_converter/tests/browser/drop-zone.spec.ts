import { expect, test } from '@playwright/test';

for (const width of [1440, 390]) {
  test(`drop zone describes supported categories at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1080 });
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    const card = page.getByRole('region', { name: 'Import a theme', exact: true });
    const categories = card.locator('.supported-categories');
    await expect(categories).toBeVisible();
    for (const category of [
      'Desktop themes',
      'Window managers',
      'Editors',
      'AI tools',
      'Terminals',
      'Shell prompts',
      'Launchers',
      'Browsers',
      'Chat apps',
      'Media players',
      'Creative tools',
    ])
      await expect(categories).toContainText(category);
    await expect(card.getByRole('button', { name: 'Choose a file' })).toBeEnabled();
    await expect(card.getByRole('button', { name: 'or paste theme text' })).toBeEnabled();
    const copyBounds = (await categories.boundingBox())!;
    const buttonBounds = (await card.getByRole('button', { name: 'Choose a file' }).boundingBox())!;
    expect(copyBounds.x).toBeGreaterThanOrEqual(0);
    expect(copyBounds.x + copyBounds.width).toBeLessThanOrEqual(width);
    expect(copyBounds.y + copyBounds.height).toBeLessThan(buttonBounds.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await card.screenshot({ path: `/tmp/yellow-pi-drop-zone-${width}.png` });
  });
}
