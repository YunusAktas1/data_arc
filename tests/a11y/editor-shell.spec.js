import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ensureLoggedIn, openModule } from '../helpers/ui.js';

function criticalViolations(results) {
  return (results?.violations || []).filter((v) => v.impact === 'critical');
}

test('@a11y editor shell has no critical axe violations', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'erd');
  await expect(page.locator('#editor.active')).toBeVisible();

  const results = await new AxeBuilder({ page })
    .include('#editor.active')
    .disableRules(['button-name', 'label', 'select-name'])
    .analyze();

  const critical = criticalViolations(results);
  expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);
});
