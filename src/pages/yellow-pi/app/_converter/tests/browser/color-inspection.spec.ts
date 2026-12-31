import { expect, test, type Page } from '@playwright/test';
import { textFile } from '../../src/core/input';
import type { Format, InputFile } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';
import { selectFormat } from './select-format';

async function openPreview(page: Page, target: Format, file: InputFile = butterlight) {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: file.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(file.bytes),
  });
  await selectFormat(page, 'To', target);
}

const pairs: { format: Format; selector: string; foreground: string; background?: string }[] = [
  {
    format: 'blender',
    selector: '.blender-selected-object',
    foreground: 'Outliner text highlight',
    background: 'Outliner active highlight',
  },
  {
    format: 'kde',
    selector: '.file-row:nth-of-type(3)',
    foreground: 'Selection text',
    background: 'Selection background',
  },
  {
    format: 'vicinae',
    selector: '.selected-row .launcher-accessory',
    foreground: 'Selected row secondary text',
    background: 'Selected row background',
  },
  {
    format: 'btop',
    selector: '.process-selected .process-name',
    foreground: 'Selected process text',
    background: 'Selected process background',
  },
  {
    format: 'alacritty',
    selector: '.selected-text',
    foreground: 'Selection text',
    background: 'Selection background',
  },
  {
    format: 'cava',
    selector: '.spectrum-bar',
    foreground: 'Gradient color 1',
    background: 'Background',
  },
  {
    format: 'emacs',
    selector: '.header-line',
    foreground: 'Header-line foreground',
    background: 'Header-line background',
  },
  {
    format: 'foot',
    selector: '.selection',
    foreground: 'Selection-foreground',
    background: 'Selection-background',
  },
  {
    format: 'gtk3',
    selector: '.gtk-selected',
    foreground: 'Selected row text',
    background: 'Selected row background',
  },
  {
    format: 'gtk4',
    selector: '.gtk-setting .gtk-muted',
    foreground: 'Muted text',
    background: 'Card background',
  },
  {
    format: 'qt',
    selector: '.qt-active .qt-selected-name',
    foreground: 'Active selected row text',
    background: 'Active selected row background',
  },
  {
    format: 'ghostty',
    selector: '.terminal-selection',
    foreground: 'Selection-foreground',
    background: 'Selection-background',
  },
  {
    format: 'kitty',
    selector: '.terminal-tabs button',
    foreground: 'Active tab foreground',
    background: 'Active tab background',
  },
  {
    format: 'starship',
    selector: '.prompt-style',
    foreground: 'Directory style foreground',
    background: 'Directory style background',
  },
  {
    format: 'wezterm',
    selector: '.terminal-tabs button',
    foreground: 'Tab bar active tab fg color',
    background: 'Tab bar active tab bg color',
  },
  {
    format: 'helix',
    selector: '.statusline',
    foreground: 'Ui statusline foreground',
    background: 'Ui statusline background',
  },
  {
    format: 'hyprland',
    selector: '.groupbar button',
    foreground: 'Group tab text',
  },
  {
    format: 'labwc',
    selector: '.menu-selected',
    foreground: 'Menu items active text',
    background: 'Menu items active background',
  },
  {
    format: 'mango',
    selector: '.jump-label',
    foreground: 'Jump label focus text',
    background: 'Jump label focus background',
  },
  {
    format: 'niri',
    selector: '.niri-tabs button',
    foreground: 'Tab indicator active',
  },
  {
    format: 'sway',
    selector: '.sway-title',
    foreground: 'Focused text',
    background: 'Focused background',
  },
  {
    format: 'scroll',
    selector: '.scroll-jump',
    foreground: 'Jump label text',
    background: 'Jump label background',
  },
  {
    format: 'umbriel',
    selector: '.window-badge',
    foreground: 'Overview badge',
    background: 'Panel background',
  },
];

for (const { format, selector, foreground, background } of pairs) {
  test(`${format}: click shows both color editors and descriptions`, async ({ page }) => {
    await openPreview(page, format);
    const target = page.locator(`.preview-current ${selector}`).first();
    await target.click();
    await expect(page.locator('#color-title')).toHaveText(foreground);
    if (background) {
      await expect(page.locator('#background-color-title')).toHaveText(background);
      await expect(page.locator('.color-layer-label')).toHaveText(['Foreground', 'Background']);
      await expect(page.getByLabel('Hex color', { exact: true })).toBeVisible();
      await expect(page.getByLabel('Background color', { exact: true })).toBeVisible();
    } else {
      await expect(page.locator('.color-field-editor')).toHaveCount(1);
      await expect(page.getByLabel('Background color', { exact: true })).toHaveCount(0);
    }
    await expect(
      page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
    ).toBeDisabled();
    await expect(page.getByRole('slider', { name: 'Preview color comparison' })).toHaveCount(0);
  });
}

test('hovered nested text uses the hover foreground and background', async ({ page }) => {
  await openPreview(page, 'vicinae');
  const secondary = page
    .locator('.preview-current .launcher-row:not(.selected-row) .launcher-accessory')
    .first();
  await secondary.click();
  await expect(page.locator('#color-title')).toHaveText('Hovered row secondary foreground');
  await expect(page.locator('#background-color-title')).toHaveText('Hovered row background');
  await selectFormat(page, 'To', 'gtk3');
  const button = page.getByRole('button', { name: 'Inspect GTK 3 button', exact: true });
  await button.click();
  await expect(page.locator('#color-title')).toHaveText('Hovered button text');
  await expect(page.locator('#background-color-title')).toHaveText('Hovered button background');
});

test('keyboard activation opens the same pair for buttons and custom roles', async ({ page }) => {
  await openPreview(page, 'qt');
  const selected = page.getByRole('button', {
    name: 'Inspect active Qt selected row',
    exact: true,
  });
  for (const key of ['Enter', 'Space']) {
    await selected.press(key);
    await expect(page.locator('#color-title')).toHaveText('Active selected row text');
    await expect(page.locator('#background-color-title')).toHaveText(
      'Active selected row background',
    );
  }
  await selectFormat(page, 'To', 'vicinae');
  const section = page.locator('.preview-current .launcher-section').first();
  await section.press('Enter');
  await expect(page.locator('#color-title')).toHaveText('Muted text');
  await expect(page.locator('#background-color-title')).toHaveText('Main background');
});

test('Helix reversed styles edit the displayed foreground and background', async ({ page }) => {
  await openPreview(
    page,
    'helix',
    textFile(
      'Reversed.toml',
      '"ui.background"={bg="#111111"}\n"ui.text"="#eeeeee"\n"ui.statusline"={fg="#223344", bg="#ddeeff", modifiers=["reversed"]}',
    ),
  );
  const status = page.locator('.preview-current .statusline');
  await status.click();
  await expect(page.getByLabel('Hex color', { exact: true })).toHaveValue('#DDEEFF');
  await expect(page.getByLabel('Background color', { exact: true })).toHaveValue('#223344');
});

test('background edits stay live and undoable while the original comparison stays inert', async ({
  page,
}) => {
  await openPreview(page, 'wezterm');
  const current = page.locator('.preview-current .terminal-selection');
  const original = page.locator('.preview-original .terminal-selection');
  const baseline = await current.evaluate((el) => getComputedStyle(el).backgroundColor);
  await current.click();
  await page.getByLabel('Background color', { exact: true }).fill('#123456');
  await page.getByLabel('Background color', { exact: true }).press('Tab');
  await expect(current).toHaveCSS('background-color', 'rgb(18, 52, 86)');
  await expect(original).toHaveCSS('background-color', baseline);
  await page.getByRole('button', { name: 'Show original colors', exact: true }).click();
  await page.getByRole('button', { name: 'Close color editor', exact: true }).click();
  // A physical click on the inert original must not open the editor.
  await original.click({ force: true });
  await expect(page.locator('#color-editor')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show current colors', exact: true }).click();
  await current.click();
  await expect(page.locator('#color-title')).toHaveText('Selection fg');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(current).toHaveCSS('background-color', baseline);
});

test('each color has independent edits, partial input, restore and undo', async ({ page }) => {
  await openPreview(page, 'qt');
  await page.getByRole('button', { name: 'Inspect active Qt selected row', exact: true }).click();
  const foreground = page.getByLabel('Hex color', { exact: true });
  const background = page.getByLabel('Background color', { exact: true });
  const beforeForeground = await foreground.inputValue();
  const beforeBackground = await background.inputValue();
  await foreground.fill('#123456');
  await foreground.press('Tab');
  await background.fill('#ABCDEF');
  await background.press('Tab');
  await expect(foreground).toHaveValue('#123456');
  await expect(background).toHaveValue('#ABCDEF');
  // An incomplete sibling input is not overwritten by a worker result.
  await background.fill('#ABCDE');
  await foreground.fill('#654321');
  await foreground.press('Tab');
  await expect(background).toHaveValue('#ABCDE');
  await background.fill('#ABCDEF');
  await background.press('Tab');
  await page
    .getByRole('button', { name: 'Restore original background color', exact: true })
    .click();
  await expect(background).toHaveValue(beforeBackground);
  await expect(foreground).toHaveValue('#654321');
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(background).toHaveValue('#ABCDEF');
  await page.getByRole('button', { name: 'Restore original color', exact: true }).click();
  await expect(foreground).toHaveValue(beforeForeground);
  await expect(background).toHaveValue('#ABCDEF');
  await page.getByRole('button', { name: 'Close color editor', exact: true }).click();
  await expect(page.locator('#color-editor')).toHaveCount(0);
  // Choosing a single sidebar swatch leaves the paired editor context behind.
  await page.getByRole('searchbox', { name: 'Filter colors' }).fill('Active.Highlight');
  await page.locator('.color-card').first().click();
  await expect(page.locator('.color-field-editor')).toHaveCount(1);
  await foreground.fill('#123ABC');
  await foreground.press('Tab');
  await expect(page.getByRole('searchbox', { name: 'Filter colors' })).toHaveValue(
    'Active.Highlight',
  );
});

test('both editors and the background picker fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await openPreview(page, 'qt');
  await page.getByRole('button', { name: 'Inspect active Qt selected row', exact: true }).click();
  await expect(page.getByLabel('Hex color', { exact: true })).toBeInViewport();
  await expect(page.getByLabel('Background color', { exact: true })).toBeInViewport();
  await page.getByRole('button', { name: 'Choose background color', exact: true }).click();
  const picker = page.getByRole('dialog', { name: 'Background color picker', exact: true });
  const bounds = (await picker.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(8);
  expect(bounds.y).toBeGreaterThanOrEqual(8);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(312);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(712);
  const before = await page.getByLabel('Background color', { exact: true }).inputValue();
  await picker.getByRole('slider', { name: 'Saturation and brightness' }).press('Shift+ArrowDown');
  await picker.getByRole('slider', { name: 'Saturation and brightness' }).press('Escape');
  await expect(page.getByLabel('Background color', { exact: true })).not.toHaveValue(before);
  await page.getByRole('button', { name: 'Undo last adjustment', exact: true }).click();
  await expect(page.getByLabel('Background color', { exact: true })).toHaveValue(before);
  await expect(
    page.getByRole('button', { name: 'Undo last adjustment', exact: true }),
  ).toBeDisabled();
});
