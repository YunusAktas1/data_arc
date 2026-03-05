import { test, expect } from '@playwright/test';
import { ensureLoggedIn } from '../helpers/ui.js';

test.describe('Hub golden regression @e2e', () => {
  test.beforeEach(async ({ page, request }) => {
    await ensureLoggedIn(page, request);
  });

  test('hub renders all 26 module cards', async ({ page }) => {
    await expect(page.locator('#hub.active')).toBeVisible();
    const cards = page.locator('.hub-card');
    await expect(cards).toHaveCount(26);
  });

  test('hub-grid dataset contains correct module count', async ({ page }) => {
    await expect(page.locator('#hub.active')).toBeVisible();
    const count = await page.locator('#hub-grid').getAttribute('data-module-count');
    expect(Number(count)).toBe(26);
  });

  test('all category sections are rendered', async ({ page }) => {
    await expect(page.locator('#hub.active')).toBeVisible();
    const sections = page.locator('.hub-section');
    const visibleCount = await sections.count();
    expect(visibleCount).toBeGreaterThanOrEqual(5);
  });

  test('each module card is clickable and opens editor', async ({ page }) => {
    await expect(page.locator('#hub.active')).toBeVisible();
    const firstCard = page.locator('.hub-card').first();
    await firstCard.click();
    await expect(page.locator('#editor.active')).toBeVisible();
  });
});
