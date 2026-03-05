import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';

const levels = ['c4-context', 'c4-container', 'c4-component', 'c4-deployment'];

for (const level of levels) {
  test(`@visual ${level} template baseline`, async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, level);
    await tryLoadTemplate(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('#editor.active')).toHaveScreenshot(`${level}-template.png`, {
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.01
    });
  });
}
