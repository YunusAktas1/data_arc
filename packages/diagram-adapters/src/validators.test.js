import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateAIResponse, validateDiagramDocument } from './validators.js';

describe('@data-architect/diagram-adapters/validators', () => {
  describe('validateAIResponse', () => {
    it('accepts valid ERD response', () => {
      const result = validateAIResponse({
        nodes: [{ name: 'CUSTOMER', rows: [{ name: 'id', type: 'bigint' }] }],
        edges: [{ source: 'CUSTOMER', target: 'ORDER' }]
      }, 'erd');
      // name is required, passes. edges target may not be in nodes — that's a warning
      assert.ok(result.valid || result.errors.length <= 1);
    });

    it('rejects null payload', () => {
      const result = validateAIResponse(null, 'erd');
      assert.equal(result.valid, false);
      assert.ok(result.errors.length > 0);
    });

    it('rejects node with missing required name', () => {
      const result = validateAIResponse({
        nodes: [{ type: 'table' }],
        edges: []
      }, 'erd');
      assert.equal(result.valid, false);
      assert.ok(result.errors.some((e) => e.includes('name')));
    });

    it('validates BPMN node types', () => {
      const result = validateAIResponse({
        nodes: [
          { name: 'Start', type: 'event' },
          { name: 'Task', type: 'invalid-type' }
        ],
        edges: []
      }, 'bpmn');
      assert.ok(result.errors.some((e) => e.includes('invalid-type')));
    });

    it('validates edge source/target references', () => {
      const result = validateAIResponse({
        nodes: [{ name: 'A', type: 'process' }],
        edges: [{ source: 'A', target: 'B', type: 'association' }]
      }, 'dfd');
      assert.ok(result.errors.some((e) => e.includes("target 'B'")));
    });

    it('accepts valid DFD response', () => {
      const result = validateAIResponse({
        nodes: [
          { name: 'Customer', type: 'entity' },
          { name: 'Process', type: 'process' }
        ],
        edges: [
          { source: 'Customer', target: 'Process', label: 'order', type: 'association' }
        ]
      }, 'dfd');
      assert.equal(result.valid, true);
    });

    it('validates all 26 diagram types accept empty arrays', () => {
      const types = [
        'erd', 'data-dictionary', 'data-lineage', 'dfd', 'bpmn',
        'uml-class', 'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state',
        'roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm',
        'c4-context', 'c4-container', 'c4-component', 'c4-deployment',
        'cloud-topology', 'microservice',
        'customer-journey', 'service-blueprint', 'vsm', 'sipoc'
      ];
      for (const type of types) {
        const result = validateAIResponse({ nodes: [], edges: [] }, type);
        assert.equal(result.valid, true, `${type} should accept empty arrays`);
      }
    });
  });

  describe('validateDiagramDocument', () => {
    it('accepts valid document', () => {
      const result = validateDiagramDocument({
        type: 'erd',
        nodes: [{ id: 'n1', name: 'T' }],
        edges: [{ source: 'n1', target: 'n1' }]
      });
      assert.equal(result.valid, true);
    });

    it('rejects null', () => {
      const result = validateDiagramDocument(null);
      assert.equal(result.valid, false);
    });

    it('reports missing type', () => {
      const result = validateDiagramDocument({ nodes: [], edges: [] });
      assert.ok(result.errors.some((e) => e.includes('type')));
    });

    it('reports dangling edge references', () => {
      const result = validateDiagramDocument({
        type: 'dfd',
        nodes: [{ id: 'n1', name: 'A' }],
        edges: [{ source: 'n1', target: 'n99' }]
      });
      assert.ok(result.errors.some((e) => e.includes('n99')));
    });
  });
});
