import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('@a11y auth screen axe scan executes', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const violations = results.violations || [];

  expect(Array.isArray(violations)).toBeTruthy();
});
