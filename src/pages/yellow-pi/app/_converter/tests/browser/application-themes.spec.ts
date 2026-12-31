import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { selectFormat } from './select-format';

const cases = [
  [
    'driftwm',
    'Driftwm.toml',
    'DriftWM preview',
    'Download DriftWM colors',
    '~/.config/driftwm/config.toml',
  ],
  [
    'walker',
    'Walker.css',
    'Walker preview',
    'Download Walker theme',
    '~/.config/walker/themes/yellow-pi/style.css',
  ],
  [
    'ytm-player',
    'YtmPlayer.toml',
    'ytm-player preview',
    'Download ytm-player theme',
    '~/.config/ytm-player/theme.toml',
  ],
  ['glow', 'Glow.json', 'Charm Glow preview', 'Download Charm Glow style', 'glow -s'],
  ['herdr', 'Herdr.toml', 'Herdr preview', 'Download Herdr theme', '~/.config/herdr/config.toml'],
  ['halloy', 'Halloy.toml', 'Halloy preview', 'Download Halloy theme', 'themes/'],
  [
    'konsole',
    'Konsole.colorscheme',
    'Konsole preview',
    'Download Konsole color scheme',
    '~/.local/share/konsole/',
  ],
  ['nchat', 'Nchat.conf', 'nchat preview', 'Download nchat theme', '~/.config/nchat/color.conf'],
  [
    'pi-agent',
    'PiAgent.json',
    'Pi agent preview',
    'Download Pi agent theme',
    '~/.pi/agent/themes/',
  ],
  ['rio', 'Rio.toml', 'Rio preview', 'Download Rio terminal theme', '~/.config/rio/themes/'],
  ['rofi', 'Rofi.rasi', 'Rofi preview', 'Download Rofi theme', 'rofi-theme-selector'],
] as const;
const inspected = {
  driftwm: 'decorations.fg_color',
  walker: 'theme_fg_color',
  'ytm-player': 'text',
  glow: 'link.color',
  herdr: 'mauve',
  halloy: 'text.primary',
  konsole: 'Color2',
  nchat: 'history_text_recv_group_color_fg',
  'pi-agent': 'syntaxKeyword',
  rio: 'green',
  rofi: 'element.selected.normal.text-color',
};

for (const [format, filename, previewLabel, downloadLabel, guidance] of cases)
  test(`${format} imports, previews, and downloads its native theme`, async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: filename,
      mimeType: 'text/plain',
      buffer: await readFile(new URL('../fixtures/' + filename, import.meta.url)),
    });
    await selectFormat(page, 'To', format);
    const preview = page.locator('.preview-current').getByLabel(previewLabel, { exact: true });
    await expect(preview).toBeVisible();
    const token = preview.locator(`[data-preview-color="${inspected[format]}"]`).first();
    await token.click();
    await page.getByLabel('Hex color', { exact: true }).fill('#123456');
    await page.getByLabel('Hex color', { exact: true }).press('Tab');
    await expect(token).toHaveCSS('color', 'rgb(18, 52, 86)');
    await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
    if (format === 'konsole' || format === 'rio') {
      await expect(preview.locator('.swatch')).toHaveCount(24);
      await expect(preview).toContainText('user@workstation');
      await expect(preview).not.toContainText('yanli');
    }
    if (format === 'herdr') {
      for (const pane of await preview.locator('.pane').all()) {
        const title = pane.locator('.pane-label');
        await expect(title).toHaveCSS(
          'background-color',
          await preview.evaluate((el) => getComputedStyle(el).backgroundColor),
        );
        const titleBox = (await title.boundingBox())!;
        const contentBox = (await pane.locator(':scope > :nth-child(2)').boundingBox())!;
        expect(titleBox.y + titleBox.height).toBeLessThan(contentBox.y);
      }
      const badge = preview.getByRole('button', { name: 'VITE', exact: true });
      await expect(badge).toHaveAttribute('data-preview-background', 'green');
      await expect(badge).toHaveAttribute('data-preview-color', 'panel_bg');
      for (const line of await preview.locator('.transcript-line').all()) {
        const tokens = await line.locator('.app-token').all();
        expect(
          Math.abs((await tokens[0].boundingBox())!.y - (await tokens[1].boundingBox())!.y),
        ).toBeLessThan(2);
      }
    }
    if (format === 'glow')
      await expect(preview.getByRole('link', { name: 'Open Glow documentation' })).toHaveAttribute(
        'href',
        'https://github.com/charmbracelet/glow',
      );
    if (format === 'pi-agent')
      await expect(preview.locator('pre')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    if (format === 'halloy')
      await expect(preview.locator('.server-event')).toHaveCSS(
        'background-color',
        'rgba(0, 0, 0, 0)',
      );
    if (format === 'ytm-player') {
      await expect(
        preview.getByRole('table', { name: 'Playlist tracks' }).locator('tbody tr'),
      ).toHaveCount(10);
      await expect(preview.locator('thead')).toContainText('Album');
      const paneBox = (await preview.locator('main').boundingBox())!;
      const workspaceBox = (await preview.locator('.workspace').boundingBox())!;
      expect(paneBox.x + paneBox.width).toBeCloseTo(workspaceBox.x + workspaceBox.width, 0);
      const markerBox = (await preview.locator('.playing-marker .app-token').boundingBox())!;
      const markerCell = (await preview.locator('tr.playing td').nth(1).boundingBox())!;
      expect(markerBox.x).toBeGreaterThanOrEqual(markerCell.x);
      await expect(preview.locator('footer')).toContainText('Library');
      await expect(preview.locator('.lyrics')).toHaveCount(0);
      await preview.getByRole('button', { name: 'Show lyrics in ytm-player preview' }).click();
      await expect(preview.locator('.lyrics')).toBeVisible();
      await preview.getByRole('button', { name: 'Show lyrics in ytm-player preview' }).click();
    }
    if (format === 'walker') {
      await expect(preview.locator('.item')).toHaveCount(7);
      await expect(preview).toHaveCSS('border-radius', '0px');
      await expect(preview.locator('footer')).toContainText('new instance');
      await expect(preview.locator('.error')).toHaveCount(0);
      await page
        .locator('.preview-current')
        .getByRole('button', { name: 'Show provider error' })
        .click();
      await expect(preview.locator('.error')).toBeVisible();
      await page
        .locator('.preview-current')
        .getByRole('button', { name: 'Show provider error' })
        .click();
    }
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}.png` });
    await page.setViewportSize({ width: 420, height: 920 });
    await expect(preview).toBeVisible();
    expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await preview.screenshot({ path: `/tmp/yellow-pi-${format}-narrow.png` });
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: downloadLabel, exact: true }).click();
    expect((await pending).suggestedFilename()).toContain(format);
    await expect(page.locator('.install-panel')).toContainText(guidance);
  });

test('new desktop adapters convert and download offline without storage or network activity', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.context().setOffline(true);
  for (const [format, filename, previewLabel, downloadLabel] of cases.slice(0, 3)) {
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: filename,
      mimeType: 'text/plain',
      buffer: await readFile(new URL('../fixtures/' + filename, import.meta.url)),
    });
    await selectFormat(page, 'From', format);
    await selectFormat(page, 'To', format);
    await expect(
      page.locator('.preview-current').getByLabel(previewLabel, { exact: true }),
    ).toBeVisible();
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: downloadLabel, exact: true }).click();
    expect(await (await pending).failure()).toBeNull();
  }
  expect(requests).toEqual([]);
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length })),
  ).toEqual({ local: 0, session: 0 });
  expect(await page.context().cookies()).toEqual([]);
});

for (const variant of ['light', 'dark'] as const)
  test(`application previews render a complete ${variant} palette without errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('./');
    await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
    await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
      name: 'terminal.conf',
      mimeType: 'text/plain',
      buffer: Buffer.from(
        `background = ${variant === 'light' ? '#f5f0e7' : '#101820'}\nforeground = ${variant === 'light' ? '#242b36' : '#e4eaf0'}\npalette = 2=#439065\npalette = 4=#427bc0\npalette = 6=#258790\nselection-background = #365c86\nselection-foreground = #ffffff`,
      ),
    });
    await selectFormat(page, 'From', 'ghostty');
    for (const [format, , label] of cases) {
      await selectFormat(page, 'To', format);
      const preview = page.locator('.preview-current').getByLabel(label, { exact: true });
      await expect(preview).toBeVisible();
      await preview.screenshot({ path: `/tmp/yellow-pi-${format}-${variant}.png` });
    }
    expect(errors).toEqual([]);
  });
