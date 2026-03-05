import { test, expect } from '@playwright/test';
import { ensureLoggedIn, openModule } from '../helpers/ui.js';

const ALL_MODULES = [
  'erd', 'data-dictionary', 'data-lineage',
  'dfd', 'bpmn',
  'uml-class', 'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state',
  'roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm',
  'c4-context', 'c4-container', 'c4-component', 'c4-deployment',
  'cloud-topology', 'microservice',
  'customer-journey', 'service-blueprint', 'vsm', 'sipoc'
];

test.describe('AI contract smoke tests @e2e', () => {
  test.beforeEach(async ({ page, request }) => {
    await ensureLoggedIn(page, request);
  });

  for (const mod of ALL_MODULES) {
    test(`AI generate returns valid response for ${mod}`, async ({ request }) => {
      const response = await request.post('/api/generate', {
        data: {
          prompt: 'ornek bir model uret',
          sysType: mod,
          diagramType: mod,
          currentState: { nodes: [], edges: [] }
        }
      });
      expect(response.status()).toBe(200);
      const body = await response.json();
      // Must have at least one of: nodes, edges, metadata, operations
      const hasContent = (body.nodes && body.nodes.length > 0) ||
                         (body.edges && body.edges.length > 0) ||
                         (body.metadata && Object.keys(body.metadata).length > 0) ||
                         body.__mock === true;
      expect(hasContent).toBe(true);

      // Nodes should have name field
      if (body.nodes && body.nodes.length > 0) {
        body.nodes.forEach((node) => {
          expect(typeof node.name).toBe('string');
          expect(node.name.length).toBeGreaterThan(0);
        });
      }

      // Edges should have source and target
      if (body.edges && body.edges.length > 0) {
        body.edges.forEach((edge) => {
          expect(typeof edge.source).toBe('string');
          expect(typeof edge.target).toBe('string');
        });
      }
    });
  }
});
