import { test, expect } from '@playwright/test';

async function ensureLoggedIn(page, request) {
  const email = 'e2e_test_user@example.com';
  const register = await request.post('/api/auth/register', { data: { email } });
  expect([200, 409]).toContain(register.status());

  await page.goto('/');
  await page.fill('#auth-email', email);
  await page.click('#btn-auth-login');
  await expect(page.locator('#hub.active')).toBeVisible();
}

async function openModuleFromHub(page, moduleId) {
  await page.evaluate((id) => {
    const el = document.querySelector(`[data-open-module="${id}"]`);
    if (!el) throw new Error(`Module button not found: ${id}`);
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }, moduleId);
}

test.describe('Core Visual Baseline', () => {
  test('@visual hub baseline', async ({ page, request }, testInfo) => {
    await ensureLoggedIn(page, request);
    await page.setViewportSize({ width: 1440, height: 900 });

    await expect(page.locator('#hub.active')).toHaveScreenshot('hub-baseline.png', {
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.01
    });

    await page.screenshot({ path: testInfo.outputPath('hub-final.png'), fullPage: true });
  });

  test('@visual erd default template baseline', async ({ page, request }, testInfo) => {
    await ensureLoggedIn(page, request);
    await page.setViewportSize({ width: 1440, height: 900 });

    await openModuleFromHub(page, 'erd');
    await expect(page.locator('#editor.active')).toBeVisible();
    const loadBtn = page.locator('#btn-load-template');
    if (await loadBtn.count()) await loadBtn.click();
    await page.waitForTimeout(200);

    await expect(page.locator('#editor.active')).toHaveScreenshot('erd-template-baseline.png', {
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.01
    });

    await page.screenshot({ path: testInfo.outputPath('erd-final.png'), fullPage: true });
  });
});
