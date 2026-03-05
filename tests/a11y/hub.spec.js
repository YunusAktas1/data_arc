import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ensureLoggedIn } from '../helpers/ui.js';

function criticalViolations(results) {
  return (results?.violations || []).filter((v) => v.impact === 'critical');
}

test('@a11y hub page has no critical axe violations', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await expect(page.locator('#hub.active')).toBeVisible();

  const results = await new AxeBuilder({ page })
    .include('#hub.active')
    .analyze();

  const critical = criticalViolations(results);
  expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);
});
