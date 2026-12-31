import { expect, type Page } from '@playwright/test';
import { FORMAT_NAMES, type Format } from '../../src/core/types';

export async function selectFormat(page: Page, label: 'From' | 'To', format: Format) {
  const input = page.getByRole('combobox', { name: label, exact: true });
  await input.fill(FORMAT_NAMES[format]);
  await page.getByRole('option', { name: FORMAT_NAMES[format], exact: true }).click();
  await expect(input).toHaveValue(FORMAT_NAMES[format]);
}
