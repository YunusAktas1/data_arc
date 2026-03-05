import { test, expect } from '@playwright/test';
import {
  ensureLoggedIn,
  openModule,
  importJson,
  validationText
} from '../helpers/ui.js';

test.describe('UML Activity module', () => {
  test('@e2e activity happy: start->activity->decision->merge->end', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-activity');

    await importJson(page, {
      id: 'ua_happy',
      type: 'uml-activity',
      name: 'Activity happy',
      metadata: {},
      nodes: [
        { id: 's', name: 'Start', type: 'start', x: 120, y: 120, rows: [] },
        { id: 'a', name: 'Act', type: 'activity', x: 320, y: 120, rows: [] },
        { id: 'd', name: 'Decision', type: 'decision', x: 520, y: 120, rows: [] },
        { id: 'b1', name: 'Branch1', type: 'activity', x: 720, y: 80, rows: [] },
        { id: 'b2', name: 'Branch2', type: 'activity', x: 720, y: 170, rows: [] },
        { id: 'm', name: 'Merge', type: 'merge', x: 920, y: 120, rows: [] },
        { id: 'e', name: 'End', type: 'end', x: 1120, y: 120, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's', target: 'a', type: 'control-flow', label: '' },
        { id: 'e2', source: 'a', target: 'd', type: 'control-flow', label: '' },
        { id: 'e3', source: 'd', target: 'b1', type: 'control-flow', label: '' },
        { id: 'e4', source: 'd', target: 'b2', type: 'control-flow', label: '' },
        { id: 'e5', source: 'b1', target: 'm', type: 'control-flow', label: '' },
        { id: 'e6', source: 'b2', target: 'm', type: 'control-flow', label: '' },
        { id: 'e7', source: 'm', target: 'e', type: 'control-flow', label: '' }
      ],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).not.toContain('Activity diagram en az bir start node icermeli.');
    expect(issues).not.toContain('Activity diagram en az bir end node icermeli.');
  });

  test('@e2e activity alt: fork/join', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-activity');

    await importJson(page, {
      id: 'ua_fork_join',
      type: 'uml-activity',
      name: 'Activity fork join',
      metadata: {},
      nodes: [
        { id: 's', name: 'Start', type: 'start', x: 120, y: 120, rows: [] },
        { id: 'f', name: 'Fork', type: 'fork', x: 320, y: 120, rows: [] },
        { id: 'a1', name: 'A1', type: 'activity', x: 520, y: 70, rows: [] },
        { id: 'a2', name: 'A2', type: 'activity', x: 520, y: 170, rows: [] },
        { id: 'j', name: 'Join', type: 'join', x: 720, y: 120, rows: [] },
        { id: 'e', name: 'End', type: 'end', x: 920, y: 120, rows: [] }
      ],
      edges: [
        { id: 'e1', source: 's', target: 'f', type: 'control-flow', label: '' },
        { id: 'e2', source: 'f', target: 'a1', type: 'control-flow', label: '' },
        { id: 'e3', source: 'f', target: 'a2', type: 'control-flow', label: '' },
        { id: 'e4', source: 'a1', target: 'j', type: 'control-flow', label: '' },
        { id: 'e5', source: 'a2', target: 'j', type: 'control-flow', label: '' },
        { id: 'e6', source: 'j', target: 'e', type: 'control-flow', label: '' }
      ],
      groups: [],
      annotations: []
    });
    const issues = await validationText(page);
    expect(issues).not.toContain('Fork node en az 2 cikis vermeli.');
    expect(issues).not.toContain('Join node en az 2 giris almali.');
  });

  test('@e2e activity negative: missing start/end validation', async ({ page, request }) => {
    await ensureLoggedIn(page, request);
    await openModule(page, 'uml-activity');

    await importJson(page, {
      id: 'ua_invalid',
      type: 'uml-activity',
      name: 'Activity invalid',
      metadata: {},
      nodes: [{ id: 'a', name: 'Only Activity', type: 'activity', x: 240, y: 120, rows: [] }],
      edges: [],
      groups: [],
      annotations: []
    });

    const issues = await validationText(page);
    expect(issues).toContain('Activity diagram en az bir start node icermeli.');
    expect(issues).toContain('Activity diagram en az bir end node icermeli.');
  });
});
