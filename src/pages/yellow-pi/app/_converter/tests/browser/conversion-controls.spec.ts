import { expect, test } from '@playwright/test';
import { FORMATS, FORMAT_NAMES } from '../../src/core/types';

// Browser fixtures stay independent of the worker's parser/module graph.
const niri = {
  name: 'Harbor.kdl',
  bytes: Buffer.from('layout { focus-ring { active-color "#80aadd"; inactive-color "#485563"; } }'),
};

test('both software dropdowns are alphabetical, keeping automatic detection first', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: niri.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(niri.bytes),
  });
  await expect(page.getByRole('combobox', { name: 'From', exact: true })).toHaveValue(
    'Detected: Niri',
  );
  const alphabetical = FORMATS.map((f) => FORMAT_NAMES[f]).sort((a, b) =>
    a.localeCompare(b, 'en', { sensitivity: 'base' }),
  );
  expect(alphabetical[0]).toBe('Alacritty');
  expect(alphabetical.at(-1)).toBe('Zed');
  const optionLabels = () =>
    page.getByRole('option').evaluateAll((options) =>
      options.map((option) =>
        Array.from(option.childNodes)
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent)
          .join('')
          .trim(),
      ),
    );
  for (const label of ['From', 'To']) {
    const dropdown = page.getByRole('combobox', { name: label, exact: true });
    await dropdown.fill('');
    await expect
      .poll(optionLabels)
      .toEqual(label === 'From' ? ['Detected: Niri', ...alphabetical] : alphabetical);
    await dropdown.fill('c');
    await expect
      .poll(optionLabels)
      .toEqual(
        (label === 'From' ? ['Detected: Niri', ...alphabetical] : alphabetical).filter((name) =>
          name.toLowerCase().includes('c'),
        ),
      );
    await dropdown.press('Escape');
  }
});

test('appearance uses an icon button and cycles system, light and dark', async ({ page }) => {
  await page.goto('./');
  const button = page.getByRole('button', { name: /^Color scheme:/ });
  for (const theme of ['light', 'dark', 'system']) {
    await button.click();
    await expect(page.locator('.app')).toHaveAttribute('data-theme', theme);
    await expect(button.locator('svg')).toBeVisible();
  }
  await expect(page.getByRole('combobox', { name: 'App appearance' })).toHaveCount(0);
});

test('From and To filter software by typing, support keyboard selection and cancel unknown text', async ({
  page,
}) => {
  await page.goto('./');
  await expect(page.locator('.app')).toHaveAttribute('data-ready', 'true');
  await page.getByLabel('Choose theme files', { exact: true }).setInputFiles({
    name: niri.name,
    mimeType: 'text/plain',
    buffer: Buffer.from(niri.bytes),
  });
  const source = page.getByRole('combobox', { name: 'From', exact: true });
  const target = page.getByRole('combobox', { name: 'To', exact: true });
  await source.fill('nIrI');
  await expect(page.getByRole('option')).toHaveCount(2);
  await expect(page.getByRole('option', { name: 'Detected: Niri', exact: true })).toBeVisible();
  await expect(page.getByRole('option', { name: 'Niri', exact: true })).toBeVisible();
  await source.press('ArrowDown');
  await source.press('Enter');
  await expect(source).toHaveValue('Niri');
  await target.fill('wez');
  await expect(page.getByRole('option')).toHaveText(['WezTerm']);
  await target.press('Enter');
  await expect(target).toHaveValue('WezTerm');
  await expect(page.locator('.preview-current .wezterm-preview')).toBeVisible();
  await target.fill('unknown software');
  await expect(
    page.getByRole('status', { name: '' }).filter({ hasText: 'No matching software.' }),
  ).toBeVisible();
  await target.press('Escape');
  await expect(target).toHaveValue('WezTerm');
  await source.fill('nonsense');
  await source.press('Tab');
  await expect(source).toHaveValue('Niri');
});
