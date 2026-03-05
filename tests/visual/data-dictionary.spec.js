import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';

test('@visual dictionary default template baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'data-dictionary');
  await tryLoadTemplate(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('data-dictionary-template.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});

test('@visual dictionary filled grid baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'data-dictionary');
  await page.click('#btn-dd-import-csv');
  await page.fill('#io-text', 'table,field,type,description\ncustomer,customer_id,bigint,PK\ncustomer,email,varchar(200),mail');
  await page.click('#run-import');
  await expect(page.locator('#io-modal.active')).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('data-dictionary-filled-grid.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});

test('@visual dictionary ERD sync baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'erd');
  await tryLoadTemplate(page);
  await openModule(page, 'data-dictionary');
  await page.click('#btn-dd-sync-erd');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('data-dictionary-erd-sync.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});
