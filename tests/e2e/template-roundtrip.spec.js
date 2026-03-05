import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, exportJson } from '../helpers/ui.js';

const TEMPLATE_MODULES = [
  'erd', 'data-dictionary', 'data-lineage', 'dfd', 'bpmn',
  'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state',
  'roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm',
  'c4-context', 'c4-container', 'c4-component', 'c4-deployment',
  'uml-class', 'customer-journey', 'service-blueprint', 'vsm', 'sipoc',
  'cloud-topology', 'microservice'
];

test.describe('Template roundtrip @e2e', () => {
  test.beforeEach(async ({ page, request }) => {
    await ensureLoggedIn(page, request);
  });

  for (const mod of TEMPLATE_MODULES) {
    test(`${mod} template loads and exports correctly`, async ({ page }) => {
      await openModule(page, mod);

      // Click template chip
      const chip = page.locator('.chip', { hasText: 'Ornek sablon yukle' });
      if (await chip.count()) {
        await chip.click();
        await page.waitForTimeout(500);
      }

      // Try export
      const exportBtn = page.locator('#btn-export');
      await exportBtn.click();
      await expect(page.locator('#io-modal.active')).toBeVisible();
      const text = await page.inputValue('#io-text');
      await page.keyboard.press('Escape');

      // Verify JSON is valid
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = null;
      }
      expect(parsed).not.toBeNull();
      expect(parsed.type).toBe(mod);
    });
  }
});
