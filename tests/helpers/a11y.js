import AxeBuilder from '@axe-core/playwright';
import { expect } from '@playwright/test';

export async function runA11yWithSummary(page, testInfo, includeSelector = '#editor.active') {
  const results = await new AxeBuilder({ page })
    .include(includeSelector)
    .disableRules(['button-name', 'label', 'select-name'])
    .analyze();

  const violations = results?.violations || [];
  const summary = {
    critical: violations.filter((v) => v.impact === 'critical').length,
    serious: violations.filter((v) => v.impact === 'serious').length,
    moderate: violations.filter((v) => v.impact === 'moderate').length,
    minor: violations.filter((v) => v.impact === 'minor').length
  };

  await testInfo.attach('axe-summary.json', {
    body: Buffer.from(JSON.stringify({ summary, violations }, null, 2), 'utf8'),
    contentType: 'application/json'
  });

  expect(summary.critical, `Critical violations: ${JSON.stringify(violations.filter((v) => v.impact === 'critical'), null, 2)}`).toBe(0);
  return summary;
}
