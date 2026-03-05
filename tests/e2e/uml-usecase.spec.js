import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  importJson,
  validationText
} from '../helpers/ui.js';

test.describe('UML Use Case module', () => {
  test('@e2e usecase happy: actor/usecase/boundary/include/extend', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-usecase');
    await tryLoadTemplate(page);

    await page.click('#btn-add-node');
    await page.selectOption('#node-type', 'usecase');
    await page.fill('#node-name', 'Pay');
    await page.click('#btn-save-node');

    await page.click('#btn-add-node');
    await page.selectOption('#node-type', 'usecase');
    await page.fill('#node-name', 'Validate Card');
    await page.click('#btn-save-node');

    await page.selectOption('#rel-source', { label: 'Pay' });
    await page.selectOption('#rel-target', { label: 'Validate Card' });
    await page.selectOption('#rel-uml-type', 'include');
    await page.fill('#rel-label', 'include');
    await page.click('#btn-add-rel');

    await page.selectOption('#rel-source', { label: 'Validate Card' });
    await page.selectOption('#rel-target', { label: 'Pay' });
    await page.selectOption('#rel-uml-type', 'extend');
    await page.fill('#rel-label', 'extend');
    await page.click('#btn-add-rel');

    const issues = await validationText(page);
    expect(issues).not.toContain('include sadece usecase -> usecase olabilir.');
    expect(issues).not.toContain('extend sadece usecase -> usecase olabilir.');
  });

  test('@e2e usecase negative: include/extend rule violation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-usecase');

    await importJson(page, {
      id: 'uc_invalid',
      type: 'uml-usecase',
      name: 'UseCase invalid',
      metadata: {},
      nodes: [
        { id: 'a1', name: 'Actor', type: 'actor', x: 120, y: 120, rows: [] },
        { id: 'u1', name: 'UC1', type: 'usecase', x: 420, y: 120, rows: [] }
      ],
      edges: [{ id: 'e1', source: 'a1', target: 'u1', type: 'include', label: 'bad' }],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).toContain('include sadece usecase -> usecase olabilir.');
  });
});
