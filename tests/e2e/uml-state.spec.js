import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  importJson,
  validationText
} from '../helpers/ui.js';

test.describe('UML State module', () => {
  test('@e2e state happy: initial->state->final + guard + self transition', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-state');

    await importJson(page, {
      id: 'usm_happy',
      type: 'uml-state',
      name: 'State happy',
      metadata: {},
      nodes: [
        { id: 'i', name: 'Initial', type: 'initial', x: 120, y: 140, rows: [] },
        { id: 's1', name: 'Pending', type: 'state', x: 360, y: 120, rows: [] },
        { id: 'f', name: 'Final', type: 'final', x: 780, y: 140, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 'i', target: 's1', type: 'transition', label: 'start', guard: '' },
        { id: 'e2', source: 's1', target: 's1', type: 'transition', label: 'retry', guard: 'attempt < 3' },
        { id: 'e3', source: 's1', target: 'f', type: 'transition', label: 'done', guard: 'ok == true' }
      ],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).not.toContain('State machine initial state icermeli.');
    expect(issues).not.toContain('State machine final state icermeli.');
  });

  test('@e2e state negative: missing initial validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-state');

    await importJson(page, {
      id: 'usm_invalid',
      type: 'uml-state',
      name: 'State invalid',
      metadata: {},
      nodes: [
        { id: 's1', name: 'Pending', type: 'state', x: 360, y: 120, rows: [] },
        { id: 'f', name: 'Final', type: 'final', x: 780, y: 140, rows: [] }
      ],
      edges: [{ id: 'e1', source: 's1', target: 'f', type: 'transition', label: 'done', guard: '' }],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).toContain('State machine initial state icermeli.');
  });
});
