import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  importJson,
  validationText
} from '../helpers/ui.js';

test.describe('DFD module', () => {
  test('@e2e dfd happy: context->level1->level2 + focus process', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'dfd');
    await tryLoadTemplate(page);

    await page.selectOption('#cfg-dfd-level', 'context');
    await expect(page.locator('#cfg-dfd-level')).toHaveValue('context');

    await page.selectOption('#cfg-dfd-level', 'level1');
    await expect(page.locator('#cfg-dfd-level')).toHaveValue('level1');

    const focus = page.locator('#cfg-dfd-focus option');
    if (await focus.count() > 1) {
      await page.selectOption('#cfg-dfd-focus', { index: 1 });
    }

    await page.selectOption('#cfg-dfd-level', 'level2');
    await expect(page.locator('#cfg-dfd-level')).toHaveValue('level2');
  });

  test('@e2e dfd negative: empty flow label validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'dfd');
    await importJson(page, {
      id: 'dfd_invalid_label',
      type: 'dfd',
      name: 'DFD invalid label',
      metadata: {},
      nodes: [
        { id: 'n1', name: 'External', type: 'entity', x: 120, y: 120, rows: [] },
        { id: 'n2', name: 'Process', type: 'process', x: 420, y: 120, rows: [] }
      ],
      edges: [{ id: 'e1', source: 'n1', target: 'n2', type: 'association', label: '' }],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('DFD data flow etiketleri bos olamaz.');
  });

  test('@e2e dfd negative: invalid entity->store rule validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'dfd');
    await importJson(page, {
      id: 'dfd_invalid_rule',
      type: 'dfd',
      name: 'DFD invalid rule',
      metadata: {},
      nodes: [
        { id: 'n1', name: 'External', type: 'entity', x: 120, y: 120, rows: [] },
        { id: 'n2', name: 'Store', type: 'store', x: 420, y: 120, rows: [] }
      ],
      edges: [{ id: 'e1', source: 'n1', target: 'n2', type: 'association', label: 'bad flow' }],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('Gecersiz DFD baglantisi: entity->store');
  });
});
