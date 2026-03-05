import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule, tryLoadTemplate, importJson } from '../helpers/ui.js';

test('@visual lineage starter template baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'data-lineage');
  await tryLoadTemplate(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('data-lineage-template.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});

test('@visual lineage multi-node multi-edge baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'data-lineage');
  await importJson(page, {
    id: 'lineage_visual_multi',
    type: 'data-lineage',
    name: 'lineage visual',
    metadata: {},
    nodes: [
      { id: 's1', name: 'CRM', type: 'source-system', x: 120, y: 120, rows: [] },
      { id: 's2', name: 'ERP', type: 'source-system', x: 120, y: 280, rows: [] },
      { id: 't1', name: 'Transform', type: 'transform', x: 430, y: 200, rows: [] },
      { id: 'd1', name: 'DWH', type: 'datastore', x: 760, y: 130, rows: [] },
      { id: 'c1', name: 'Report', type: 'consumer', x: 1080, y: 200, rows: [] }
    ],
    edges: [
      { id: 'e1', source: 's1', target: 't1', type: 'read', label: 'extract crm' },
      { id: 'e2', source: 's2', target: 't1', type: 'read', label: 'extract erp' },
      { id: 'e3', source: 't1', target: 'd1', type: 'write', label: 'write curated' },
      { id: 'e4', source: 'd1', target: 'c1', type: 'consume', label: 'consume report' }
    ],
    groups: [],
    annotations: []
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#editor.active')).toHaveScreenshot('data-lineage-multi-edge.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});

test('@visual lineage label-marker readability baseline', async ({ page, request }) => {
  await ensureLoggedIn(page, request);
  await openModule(page, 'data-lineage');
  await tryLoadTemplate(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#canvas')).toHaveScreenshot('data-lineage-label-marker.png', { animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01 });
});
