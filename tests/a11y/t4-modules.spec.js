import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate } from '../helpers/ui.js';
import { runA11yWithSummary } from '../helpers/a11y.js';

const A11Y_MODULES = [
  'data-dictionary',
  'data-lineage',
  'c4-context',
  'c4-container',
  'c4-component',
  'c4-deployment'
];

for (const moduleId of A11Y_MODULES) {
  test(`@a11y ${moduleId} has no critical violations and reports serious/moderate`, async ({ page, request }, testInfo) => {
    await ensureLoggedIn(page, request);
    await openModule(page, moduleId);
    await tryLoadTemplate(page);
    await expect(page.locator('#editor.active')).toBeVisible();

    const summary = await runA11yWithSummary(page, testInfo, '#editor.active');
    await testInfo.attach(`${moduleId}-a11y-summary.txt`, {
      body: Buffer.from(
        `critical=${summary.critical}\nserious=${summary.serious}\nmoderate=${summary.moderate}\nminor=${summary.minor}\n`,
        'utf8'
      ),
      contentType: 'text/plain'
    });
  });
}
