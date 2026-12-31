import { selectFormat } from './select-format';
import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { compositorFixtures } from '../fixtures/compositors';
import { FORMAT_LABELS, FORMAT_NAMES } from '../../src/core/types';

for (const format of ['hyprland', 'labwc', 'mango', 'niri'] as const) {
  test(`${format} imports, previews, edits, undoes and downloads native colors`, async ({
    page,
  }) => {
    const fixture = compositorFixtures[format];
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: fixture.name,
      mimeType: 'text/plain',
      buffer: Buffer.from(fixture.bytes),
    });
    await expect(page.getByLabel('From', { exact: true })).toHaveValue(
      `Detected: ${FORMAT_NAMES[format]}`,
    );
    await selectFormat(page, 'To', format);
    await expect(
      page.getByRole('button', { name: `Download ${FORMAT_LABELS[format]}`, exact: true }),
    ).toBeEnabled();
    const preview = page.locator(`.preview-current .${format}-preview`);
    await expect(preview).toBeVisible();
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
    await preview
      .getByRole('button', {
        name: format === 'labwc' ? 'Edit Files border' : 'Edit Terminal border',
        exact: true,
      })
      .press('Enter');
    await page.getByLabel('Hex color', { exact: true }).fill('#fa8844');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toBeVisible();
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
    expect(text.toLowerCase()).toContain('fa8844');
    expect(text).not.toMatch(/exec-once|spawn-at-startup|hl\.exec_cmd/);
  });
}

test('Mango renders and exports its group-bar border and native inherited defaults', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'mango.conf',
    mimeType: 'text/plain',
    buffer: Buffer.from('focuscolor=12345678\ngroup_bar_decorate_border_color=ff00ffff # border'),
  });
  await selectFormat(page, 'To', 'mango');
  const downloadButton = page.getByRole('button', { name: 'Download Mango colors', exact: true });
  await expect(downloadButton).toBeEnabled();
  const preview = page.locator('.preview-current .mango-preview');
  for (const width of [1440, 600]) {
    await page.setViewportSize({ width, height: 1080 });
    for (const tab of await preview.locator('.mango-tabs button').all()) {
      await expect(tab).toHaveCSS('border-color', 'rgb(255, 0, 255)');
      await expect(tab).toHaveCSS('border-width', '4px');
    }
    await expect(preview.locator('.mango-tabs button').first()).toHaveCSS(
      'background-color',
      'rgb(78, 69, 60)',
    );
    await expect(preview.locator('.mango-tabs button').first()).toHaveCSS(
      'color',
      'rgb(237, 166, 180)',
    );
    await preview.screenshot({ path: `/tmp/yellow-pi-mango-fixed-${width}.png` });
  }
  const pending = page.waitForEvent('download');
  await downloadButton.click();
  const download = await pending;
  const output = (await readFile((await download.path())!, 'utf8')).toLowerCase();
  expect(output).toContain('focuscolor=0x12345678');
  expect(output).toContain('group_bar_decorate_border_color=0xff00ffff');
  expect(output).toContain('dropcolor=0xd5899d80');
  expect(output).toContain('jump_label_decorate_bg_color=0x323232ff');
});

test('Labwc clips square titlebars and uses square menu rows', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: 'corners.themerc',
    mimeType: 'text/plain',
    buffer: Buffer.from(
      'window.*.title.bg.color: #315bef\nwindow.*.border.color: #315bef\nmenu.items.bg.color: #ffffff\nmenu.items.active.bg.color: #315bef\nmenu.title.bg.color: #315bef',
    ),
  });
  await selectFormat(page, 'To', 'labwc');
  const preview = page.locator('.preview-current .labwc-preview');
  for (const element of await preview.locator('.decoration-title, .desktop-menu button').all())
    await expect(element).toHaveCSS('border-radius', '0px');
  for (const content of await preview.locator('.decoration-content').all())
    await expect(content).toHaveCSS('overflow', 'hidden');
  await expect(preview.locator('.menu-selected')).toHaveText('File manager');
});

test('Niri insertion hint stays outside the focused column at narrow and wide sizes', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const fixture = compositorFixtures.niri;
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: fixture.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(fixture.bytes),
  });
  await selectFormat(page, 'To', 'niri');
  for (const width of [1562, 900, 600]) {
    await page.setViewportSize({ width, height: 1100 });
    const preview = page.locator('.preview-current .niri-preview');
    const column = (await preview.locator('.active-column').boundingBox())!;
    const hint = (await preview
      .getByRole('button', { name: 'Edit Niri insertion hint' })
      .boundingBox())!;
    expect(hint.x + hint.width).toBeLessThan(column.x);
    expect(column.x - hint.x - hint.width).toBeCloseTo(7.5, 0);
  }
});
