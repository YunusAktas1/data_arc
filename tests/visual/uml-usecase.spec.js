import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';

test('@visual uml-usecase template loaded', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'uml-usecase');
  await tryLoadTemplate(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('uml-usecase-template.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});
