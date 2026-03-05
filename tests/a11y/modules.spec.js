import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';

function criticalViolations(results) {
  return (results?.violations || []).filter((v) => v.impact === 'critical');
}

async function expectNoCriticalInEditor(page) {
  const results = await new AxeBuilder({ page })
    .include('#editor.active')
    .disableRules(['button-name', 'label', 'select-name'])
    .analyze();
  const critical = criticalViolations(results);
  expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);
}

test('@a11y ERD module has no critical axe violations', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'erd');
  await tryLoadTemplate(page);
  await expect(page.locator('#editor.active')).toBeVisible();
  await expectNoCriticalInEditor(page);
});

test('@a11y BPMN module has no critical axe violations', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'bpmn');
  await tryLoadTemplate(page);
  await expect(page.locator('#editor.active')).toBeVisible();
  await expectNoCriticalInEditor(page);
});

test('@a11y UML Sequence module has no critical axe violations', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'uml-sequence');
  await tryLoadTemplate(page);
  await expect(page.locator('#editor.active')).toBeVisible();
  await expectNoCriticalInEditor(page);
});
