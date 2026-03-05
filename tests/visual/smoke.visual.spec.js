import { test, expect } from '@playwright/test';

test('@visual auth screen visual baseline', async ({ page }) => {
  await page.goto('/');
  await page.setViewportSize({ width: 1366, height: 768 });
  await expect(page).toHaveScreenshot('auth-screen.png', {
    animations: 'disabled',
    caret: 'hide',
    fullPage: true,
    maxDiffPixelRatio: 0.01
  });
});
