import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  exportJson,
  importJson,
  validationText,
  canonicalizeRoundtrip
} from '../helpers/ui.js';

const C4_LEVELS = [
  { moduleId: 'c4-context', allowed: ['person', 'external-system', 'system'], invalidType: 'component' },
  { moduleId: 'c4-container', allowed: ['person', 'system', 'container', 'database'], invalidType: 'interface' },
  { moduleId: 'c4-component', allowed: ['container', 'component', 'interface'], invalidType: 'database' },
  { moduleId: 'c4-deployment', allowed: ['deployment-node', 'container-instance', 'infrastructure'], invalidType: 'component' }
];

test.describe('C4 modules', () => {
  for (const level of C4_LEVELS) {
    test(`@e2e ${level.moduleId} happy allowed node types + template`, async ({ page, request }) => {
      await ensureLoggedIn(page, request);
      await openModule(page, level.moduleId);
      await tryLoadTemplate(page);

      for (const [idx, nodeType] of level.allowed.entries()) {
        await page.click('#btn-add-node');
        await page.selectOption('#node-type', nodeType);
        await page.fill('#node-name', `${nodeType}_TR_ÇĞİÖŞÜ_${idx}`);
        await page.click('#btn-save-node');
      }

      const exported = await exportJson(page);
      expect(JSON.stringify(exported)).toContain('TR_ÇĞİÖŞÜ');
      const issues = await validationText(page);
      expect(issues).not.toContain('C4 level hatasi:');
    });

    test(`@e2e ${level.moduleId} negative wrong level node validation`, async ({ page, request }) => {
      await ensureLoggedIn(page, request);
      await openModule(page, level.moduleId);
      await importJson(page, {
        id: `${level.moduleId}_invalid`,
        type: level.moduleId,
        name: `${level.moduleId} invalid`,
        metadata: {},
        nodes: [
          { id: 'n1', name: 'Valid', type: level.allowed[0], x: 120, y: 120, rows: [] },
          { id: 'n2', name: 'InvalidNode', type: level.invalidType, x: 460, y: 120, rows: [] }
        ],
        edges: [{ id: 'e1', source: 'n1', target: 'n2', type: 'relation', label: 'link' }],
        groups: [],
        annotations: []
      });
      const issues = await validationText(page);
      expect(issues).toContain('C4 level hatasi:');
    });

    test(`@e2e ${level.moduleId} roundtrip export/import`, async ({ page, request }) => {
      await ensureLoggedIn(page, request);
      await openModule(page, level.moduleId);
      await tryLoadTemplate(page);
      const before = await exportJson(page);
      await importJson(page, before);
      const after = await exportJson(page);
      expect(canonicalizeRoundtrip(after)).toEqual(canonicalizeRoundtrip(before));
    });
  }
});
