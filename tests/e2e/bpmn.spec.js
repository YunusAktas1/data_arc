import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  tryLoadTemplate,
  importJson,
  validationText
} from '../helpers/ui.js';

test.describe('BPMN module', () => {
  test('@e2e bpmn happy: pool/lane + start->task->gateway->end', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'bpmn');
    await tryLoadTemplate(page);

    await expect(page.locator('.node', { hasText: 'Start' })).toBeVisible();
    await expect(page.locator('.node', { hasText: 'Validate Request' })).toBeVisible();
    await expect(page.locator('.node', { hasText: 'Approved?' })).toBeVisible();
    await expect(page.locator('.node', { hasText: 'End' })).toBeVisible();
  });

  test('@e2e bpmn alternative: message flow across pools', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'bpmn');
    await importJson(page, {
      id: 'bpmn_two_pools',
      type: 'bpmn',
      name: 'BPMN Message Across Pools',
      metadata: {},
      nodes: [
        { id: 'p1', name: 'Pool A', type: 'pool', x: 80, y: 80, rows: [] },
        { id: 'p2', name: 'Pool B', type: 'pool', x: 580, y: 80, rows: [] },
        { id: 'a1', name: 'Task A', type: 'activity', x: 130, y: 130, rows: [] },
        { id: 'a2', name: 'Task B', type: 'activity', x: 640, y: 130, rows: [] },
        { id: 's', name: 'Start', type: 'start', x: 120, y: 240, rows: [] },
        { id: 'e', name: 'End', type: 'end', x: 740, y: 240, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's', target: 'a1', type: 'sequence', label: 'begin' },
        { id: 'e2', source: 'a1', target: 'a2', type: 'message', label: 'notify' },
        { id: 'e3', source: 'a2', target: 'e', type: 'sequence', label: 'done' }
      ],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).not.toContain('BPMN message flow ayni pool icinde olamaz.');
  });

  test('@e2e bpmn negative: message flow in same pool validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'bpmn');
    await importJson(page, {
      id: 'bpmn_same_pool',
      type: 'bpmn',
      name: 'BPMN Message Same Pool',
      metadata: {},
      nodes: [
        { id: 'p1', name: 'Pool A', type: 'pool', x: 80, y: 80, rows: [] },
        { id: 'a1', name: 'Task A', type: 'activity', x: 130, y: 130, rows: [] },
        { id: 'a2', name: 'Task B', type: 'activity', x: 230, y: 130, rows: [] },
        { id: 's', name: 'Start', type: 'start', x: 120, y: 240, rows: [] },
        { id: 'e', name: 'End', type: 'end', x: 340, y: 240, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's', target: 'a1', type: 'sequence', label: 'begin' },
        { id: 'e2', source: 'a1', target: 'a2', type: 'message', label: 'notify' },
        { id: 'e3', source: 'a2', target: 'e', type: 'sequence', label: 'done' }
      ],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('BPMN message flow ayni pool icinde olamaz.');
  });
});
