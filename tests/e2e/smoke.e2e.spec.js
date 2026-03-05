import { test, expect } from '@playwright/test';

test('@e2e app loads and health endpoint responds', async ({ page, request }) => {
  const health = await request.get('/api/health');
  expect(health.ok()).toBeTruthy();

  await page.goto('/');
  await expect(page.locator('#auth')).toBeVisible();
  await expect(page).toHaveTitle(/Data Architect Studio Pro/i);
});
