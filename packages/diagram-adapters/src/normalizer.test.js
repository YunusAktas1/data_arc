import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeAIResult, computeMergePreview } from './normalizer.js';

describe('@data-architect/diagram-adapters/normalizer', () => {
  describe('normalizeAIResult', () => {
    it('normalizes ERD nodes to uppercase', () => {
      const result = normalizeAIResult(
        { nodes: [{ name: 'customer', rows: [{ name: 'id', type: 'int' }] }], edges: [] },
        { family: 'erd' }
      );
      assert.equal(result.nodes[0].name, 'CUSTOMER');
      assert.equal(result.nodes[0].rows[0].name, 'id');
    });

    it('applies ERD cardinality defaults only for ERD family', () => {
      const erdResult = normalizeAIResult(
        { nodes: [], edges: [{ source: 'A', target: 'B' }] },
        { family: 'erd' }
      );
      assert.equal(erdResult.edges[0].startCard, '1-req');
      assert.equal(erdResult.edges[0].endCard, 'N-opt');

      const dfdResult = normalizeAIResult(
        { nodes: [], edges: [{ source: 'A', target: 'B' }] },
        { family: 'flow' }
      );
      assert.equal(dfdResult.edges[0].startCard, '');
      assert.equal(dfdResult.edges[0].endCard, '');
    });

    it('filters out invalid nodes and edges', () => {
      const result = normalizeAIResult({
        nodes: [null, { name: '' }, { name: 'Valid', type: 'p' }],
        edges: [null, { source: '' }, { source: 'A', target: 'B' }]
      }, { family: 'flow' });
      assert.equal(result.nodes.length, 1);
      assert.equal(result.edges.length, 1);
    });

    it('handles null/undefined input gracefully', () => {
      const result = normalizeAIResult(null);
      assert.deepEqual(result.nodes, []);
      assert.deepEqual(result.edges, []);
    });

    it('preserves operations', () => {
      const result = normalizeAIResult({
        nodes: [], edges: [],
        operations: { clearAll: true, deleteNodes: ['A', 'B'] }
      });
      assert.equal(result.operations.clearAll, true);
      assert.deepEqual(result.operations.deleteNodes, ['A', 'B']);
    });
  });

  describe('computeMergePreview', () => {
    it('detects added and modified nodes', () => {
      const preview = computeMergePreview(
        { nodes: [{ name: 'A' }, { name: 'B' }] },
        { nodes: [{ name: 'B' }, { name: 'C' }], edges: [{ s: 1 }], operations: {} }
      );
      assert.deepEqual(preview.added.nodes, ['C']);
      assert.deepEqual(preview.modified, ['B']);
      assert.equal(preview.added.edges, 1);
    });

    it('handles empty states', () => {
      const preview = computeMergePreview(
        { nodes: [] },
        { nodes: [{ name: 'New' }], edges: [], operations: {} }
      );
      assert.deepEqual(preview.added.nodes, ['New']);
      assert.deepEqual(preview.modified, []);
    });
  });
});
