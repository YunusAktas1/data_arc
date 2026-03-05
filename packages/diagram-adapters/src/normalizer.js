/**
 * @module @data-architect/diagram-adapters/normalizer
 * Normalize AI responses into a consistent diagram document format.
 */

import { getSchema } from './schemas/index.js';

/**
 * Normalize an AI response payload into standard diagram format.
 * Handles missing fields, type coercion, family-specific defaults.
 *
 * @param {object} result - Raw AI response
 * @param {{ family: string, defaultNodeType: string }} options
 * @returns {{ nodes: object[], edges: object[], operations: object, metadata: object }}
 */
export function normalizeAIResult(result, { family = 'generic', defaultNodeType = 'process' } = {}) {
  const nodes = Array.isArray(result?.nodes) ? result.nodes : [];
  const edges = Array.isArray(result?.edges) ? result.edges : [];
  const operations = (result?.operations && typeof result.operations === 'object') ? result.operations : {};

  const cleanNodes = nodes
    .filter((n) => n && typeof n === 'object' && n.name)
    .map((n) => {
      if (family === 'erd') {
        return {
          name: String(n.name).toUpperCase(),
          schema: n.schema ? String(n.schema) : 'public',
          rows: Array.isArray(n.rows)
            ? n.rows.filter((r) => r && r.name).map((r) => ({
                name: String(r.name),
                type: String(r.type || 'varchar(255)'),
                isPk: Boolean(r.isPk),
                isFk: Boolean(r.isFk),
                isNn: Boolean(r.isNn),
                isUq: Boolean(r.isUq),
                defaultVal: r.defaultVal ? String(r.defaultVal) : ''
              }))
            : []
        };
      }
      return {
        name: String(n.name),
        type: String(n.type || defaultNodeType),
        details: String(n.details || '')
      };
    });

  const cleanEdges = edges
    .filter((e) => e && e.source && e.target)
    .map((e) => ({
      source: String(e.source),
      target: String(e.target),
      sourceCol: e.sourceCol ? String(e.sourceCol) : '',
      targetCol: e.targetCol ? String(e.targetCol) : '',
      startCard: family === 'erd' ? String(e.startCard || '1-req') : String(e.startCard || ''),
      endCard: family === 'erd' ? String(e.endCard || 'N-opt') : String(e.endCard || ''),
      label: e.label ? String(e.label) : '',
      type: e.type ? String(e.type) : 'association'
    }));

  const cleanOperations = {
    clearAll: Boolean(operations.clearAll),
    deleteNodes: Array.isArray(operations.deleteNodes)
      ? operations.deleteNodes.map((item) => String(item || '').trim()).filter(Boolean)
      : [],
    deleteRows: Array.isArray(operations.deleteRows)
      ? operations.deleteRows.filter((item) => item && typeof item === 'object')
      : []
  };

  return {
    nodes: cleanNodes,
    edges: cleanEdges,
    operations: cleanOperations,
    metadata: (result?.metadata && typeof result.metadata === 'object') ? result.metadata : {}
  };
}

/**
 * Compute a merge preview: what would change if AI result is applied to current state.
 * @param {object} currentState - { nodes: [], edges: [] }
 * @param {object} aiResult - Normalized AI output
 * @returns {{ added: { nodes: string[], edges: number }, removed: { nodes: string[], edges: number }, modified: string[] }}
 */
export function computeMergePreview(currentState, aiResult) {
  const currentNodeNames = new Set((currentState?.nodes || []).map((n) => n.name));
  const aiNodeNames = new Set((aiResult?.nodes || []).map((n) => n.name));

  const addedNodes = [...aiNodeNames].filter((name) => !currentNodeNames.has(name));
  const removedNodes = (aiResult?.operations?.deleteNodes || []);
  const modifiedNodes = [...aiNodeNames].filter((name) => currentNodeNames.has(name));

  return {
    added: { nodes: addedNodes, edges: (aiResult?.edges || []).length },
    removed: { nodes: removedNodes, edges: 0 },
    modified: modifiedNodes
  };
}
