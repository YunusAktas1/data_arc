import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  importJson,
  exportJson,
  validationText
} from '../helpers/ui.js';

test.describe('Data Lineage module', () => {
  test('@e2e lineage happy: source->transform->datastore->consumer and edge types', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await tryLoadTemplate(page);

    await importJson(page, {
      id: 'lineage_happy',
      type: 'data-lineage',
      name: 'Lineage happy',
      metadata: {},
      nodes: [
        { id: 's1', name: 'CRM', type: 'source-system', x: 120, y: 120, rows: [] },
        { id: 't1', name: 'ETL', type: 'transform', x: 420, y: 120, rows: [] },
        { id: 'd1', name: 'DWH', type: 'datastore', x: 720, y: 120, rows: [] },
        { id: 'c1', name: 'BI', type: 'consumer', x: 1020, y: 120, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's1', target: 't1', type: 'read', label: 'extract' },
        { id: 'e2', source: 't1', target: 'd1', type: 'write', label: 'load' },
        { id: 'e3', source: 'd1', target: 'c1', type: 'consume', label: 'consume' },
        { id: 'e4', source: 't1', target: 'd1', type: 'transform', label: 'transform' }
      ],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).not.toContain('Lineage edge tipi');
  });

  test('@e2e lineage alt: multiple sources to one transform + TR names', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await importJson(page, {
      id: 'lineage_multi',
      type: 'data-lineage',
      name: 'Lineage multi',
      metadata: {},
      nodes: [
        { id: 's1', name: 'Kaynak_\u00C7\u011E\u0130\u00D6\u015E\u00DC_1', type: 'source-system', x: 120, y: 120, rows: [] },
        { id: 's2', name: 'Kaynak_\u00C7\u011E\u0130\u00D6\u015E\u00DC_2', type: 'source-system', x: 120, y: 260, rows: [] },
        { id: 't1', name: 'D\u00F6n\u00FC\u015F\u00FCm', type: 'transform', x: 460, y: 180, rows: [] },
        { id: 'd1', name: 'VeriAmbar\u0131', type: 'datastore', x: 780, y: 180, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's1', target: 't1', type: 'read', label: 'r1' },
        { id: 'e2', source: 's2', target: 't1', type: 'read', label: 'r2' },
        { id: 'e3', source: 't1', target: 'd1', type: 'write', label: 'w1' }
      ],
      groups: [],
      annotations: []
    });
    const exported = await exportJson(page);
    const text = JSON.stringify(exported);
    expect(text).toContain('Kaynak_ÇĞİÖŞÜ_1');
    expect(text).toContain('Dönüşüm');
  });

  test('@e2e lineage negative: orphan node validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await importJson(page, {
      id: 'lineage_orphan',
      type: 'data-lineage',
      name: 'Lineage orphan',
      metadata: {},
      nodes: [{ id: 's1', name: 'CRM', type: 'source-system', x: 120, y: 120, rows: [] }],
      edges: [],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('Orphan node: CRM');
  });

  test('@e2e lineage negative: flow rule violation source/transform/target', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await importJson(page, {
      id: 'lineage_rule',
      type: 'data-lineage',
      name: 'Lineage rule fail',
      metadata: {},
      nodes: [
        { id: 's1', name: 'S1', type: 'source-system', x: 120, y: 120, rows: [] },
        { id: 'd1', name: 'D1', type: 'datastore', x: 520, y: 120, rows: [] }
      ],
      edges: [{ id: 'e1', source: 's1', target: 'd1', type: 'read', label: 'bad path' }],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('Lineage en az bir transform icermeli.');
  });

  test('@e2e lineage negative: invalid edge type and wrong direction', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await importJson(page, {
      id: 'lineage_edge_invalid',
      type: 'data-lineage',
      name: 'Lineage edge fail',
      metadata: {},
      nodes: [
        { id: 't1', name: 'Transform', type: 'transform', x: 420, y: 120, rows: [] },
        { id: 's1', name: 'Source', type: 'source-system', x: 120, y: 120, rows: [] },
        { id: 'd1', name: 'Store', type: 'datastore', x: 740, y: 120, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 't1', target: 's1', type: 'bad-type', label: 'x' },
        { id: 'e2', source: 'd1', target: 't1', type: 'write', label: 'reverse' }
      ],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('Lineage edge tipi');
    expect(issues).toContain('Lineage yönü geçersiz');
  });

  test('@e2e lineage ai: prompt produces typed flow edges', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'data-lineage');
    await page.fill('#ai-input', 'CRM -> ETL -> DWH -> BI reporting lineage kur. JSON üret.');
    await page.click('#btn-ai');
    await expect.poll(async () => await page.locator('.node').count()).toBeGreaterThanOrEqual(4);
    const exported = await exportJson(page);
    expect((exported.edges || []).length).toBeGreaterThan(0);
    const edgeTypes = new Set((exported.edges || []).map((e) => String(e.type || '')));
    expect(edgeTypes.has('read') || edgeTypes.has('transform') || edgeTypes.has('write') || edgeTypes.has('consume')).toBeTruthy();
  });
});
