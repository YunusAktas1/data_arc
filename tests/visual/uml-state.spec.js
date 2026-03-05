import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';

test('@visual uml-state template loaded', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'uml-state');
  await tryLoadTemplate(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('uml-state-template.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});
