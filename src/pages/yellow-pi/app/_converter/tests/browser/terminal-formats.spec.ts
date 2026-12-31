import { selectFormat } from './select-format';
import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { FORMAT_NAMES } from '../../src/core/types';

const formats = [
  ['ghostty', 'Ghostty.conf', 'Ghostty theme'],
  ['kitty', 'Kitty.conf', 'Kitty theme'],
  ['wezterm', 'Wezterm.toml', 'WezTerm color scheme'],
  ['starship', 'Starship.toml', 'Starship colors'],
] as const;
async function importTheme(page: Page, name: string) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name,
    mimeType: 'text/plain',
    buffer: await readFile(new URL('../fixtures/' + name, import.meta.url)),
  });
}
for (const [format, file, label] of formats)
  test(`${label} imports, renders and downloads locally`, async ({ page }) => {
    await importTheme(page, file);
    await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
      `Detected: ${FORMAT_NAMES[format]}`,
    );
    await selectFormat(page, 'To', format);
    await expect(page.locator(`.preview-current .${format}-preview`)).toBeVisible();
    if (format !== 'starship') {
      await expect(page.locator('.preview-current .terminal-command')).toHaveText('$ color');
      const cursor = (await page.locator('.preview-current .terminal-cursor').boundingBox())!;
      const suffix = (await page
        .locator('.preview-current .terminal-cursor + span')
        .boundingBox())!;
      expect(suffix.x).toBeCloseTo(cursor.x + cursor.width, 1);
    }
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: `Download ${label}`, exact: true }).click();
    const fileResult = await pending;
    expect(fileResult.suggestedFilename()).toMatch(new RegExp(`-${format}\\.(conf|toml)$`));
    expect(await readFile((await fileResult.path())!, 'utf8')).toContain(
      format === 'starship'
        ? '[palettes.harbor]'
        : format === 'wezterm'
          ? '[colors]'
          : 'foreground',
    );
  });
test('Ghostty references follow edits, keyboard undo and the original comparison', async ({
  page,
}) => {
  await importTheme(page, 'Ghostty.conf');
  await selectFormat(page, 'To', 'ghostty');
  await page.getByRole('button', { name: 'Foreground #E4EAF0', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#f1dcc6');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  await expect(page.locator('.preview-current .terminal-cursor')).toHaveCSS(
    'background-color',
    'rgb(241, 220, 198)',
  );
  await expect(page.locator('.preview-original .terminal-cursor')).toHaveCSS(
    'background-color',
    'rgb(228, 234, 240)',
  );
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).press('Control+z');
  await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Redo last adjustment', exact: true })
    .press('Control+Shift+z');
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /^cursor-color = cell-foreground$/m,
  );
});
test('Starship repairs preview immediately and preserve configuration on export', async ({
  page,
}) => {
  await importTheme(page, 'Starship.toml');
  await selectFormat(page, 'To', 'starship');
  for (const [name, background] of [
    ['White', 'rgb(255, 255, 255)'],
    ['Gray', 'rgb(128, 128, 128)'],
    ['Black', 'rgb(0, 0, 0)'],
  ]) {
    const sample = page.getByRole('group', { name: `${name} terminal background`, exact: true });
    await expect(sample).toHaveCSS('background-color', background);
    await expect(
      sample.getByRole('button', { name: 'on main', exact: true }).first(),
    ).toBeVisible();
  }
  await expect(page.getByText('Unknown backdrop', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Contrast checks', exact: true })).toHaveCount(0);
  await page
    .getByRole('searchbox', { name: 'Filter colors', exact: true })
    .fill('directory style foreground');
  await page.getByRole('button', { name: 'Directory style foreground blue', exact: true }).click();
  await page.getByLabel('Hex color', { exact: true }).fill('#18212b');
  await page.getByLabel('Hex color', { exact: true }).press('Tab');
  const sample = page
    .locator('.preview-current .starship-preview')
    .getByRole('button', { name: '~/colors', exact: true })
    .first();
  await expect(sample).toHaveCSS('color', 'rgb(24, 33, 43)');
  await page.getByRole('button', { name: 'Preview repair', exact: true }).first().hover();
  await expect(sample).not.toHaveCSS('color', 'rgb(24, 33, 43)');
  await page.getByRole('heading', { name: 'Theme conversion', exact: true }).hover();
  await expect(sample).toHaveCSS('color', 'rgb(24, 33, 43)');
  await page.getByRole('tab', { name: 'File', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Native theme file' })).toHaveValue(
    /^truncation_length = 3$/m,
  );
});
