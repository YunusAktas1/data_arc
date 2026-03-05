import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  importJson,
  exportJson,
  validationText
} from '../helpers/ui.js';

test.describe('UML Sequence module', () => {
  test('@e2e sequence happy: lifeline + sync/async/reply/create/self', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-sequence');

    await importJson(page, {
      id: 'us_happy',
      type: 'uml-sequence',
      name: 'Sequence happy',
      metadata: {},
      nodes: [
        { id: 'l1', name: 'Client', type: 'lifeline', x: 120, y: 100, rows: [] },
        { id: 'l2', name: 'API', type: 'lifeline', x: 420, y: 100, rows: [] },
        { id: 'l3', name: 'DB', type: 'lifeline', x: 720, y: 100, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 'l1', target: 'l2', type: 'create', label: 'create', sequenceOrder: 1 },
        { id: 'e2', source: 'l2', target: 'l3', type: 'sync', label: 'sync', sequenceOrder: 2 },
        { id: 'e3', source: 'l3', target: 'l2', type: 'reply', label: 'reply', sequenceOrder: 3 },
        { id: 'e4', source: 'l2', target: 'l1', type: 'async', label: 'async', sequenceOrder: 4 },
        { id: 'e5', source: 'l2', target: 'l2', type: 'self', label: 'self', sequenceOrder: 5 }
      ],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).not.toContain('Sequence message tipi gecersiz');
  });

  test('@e2e sequence alt: order change + normalize', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-sequence');

    await importJson(page, {
      id: 'us_order',
      type: 'uml-sequence',
      name: 'Sequence order',
      metadata: {},
      nodes: [
        { id: 'l1', name: 'A', type: 'lifeline', x: 120, y: 100, rows: [] },
        { id: 'l2', name: 'B', type: 'lifeline', x: 420, y: 100, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 'l1', target: 'l2', type: 'sync', label: 'm1', sequenceOrder: 8 },
        { id: 'e2', source: 'l2', target: 'l1', type: 'reply', label: 'm2', sequenceOrder: 20 },
        { id: 'e3', source: 'l1', target: 'l1', type: 'self', label: 'm3', sequenceOrder: 13 }
      ],
      groups: [],
      annotations: []
    });

    await page.click('#btn-seq-normalize');
    const exported = await exportJson(page);
    const orders = (exported.edges || []).map((e) => Number(e.sequenceOrder || 0)).sort((a, b) => a - b);
    expect(orders).toEqual([1, 2, 3]);
  });

  test('@e2e sequence negative: duplicate order validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-sequence');

    await importJson(page, {
      id: 'us_dup',
      type: 'uml-sequence',
      name: 'Sequence dup',
      metadata: {},
      nodes: [
        { id: 'l1', name: 'A', type: 'lifeline', x: 120, y: 100, rows: [] },
        { id: 'l2', name: 'B', type: 'lifeline', x: 420, y: 100, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 'l1', target: 'l2', type: 'sync', label: 'm1', sequenceOrder: 1 },
        { id: 'e2', source: 'l2', target: 'l1', type: 'reply', label: 'm2', sequenceOrder: 1 }
      ],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).toContain('Sequence message order degerleri benzersiz olmalidir.');
  });
});
