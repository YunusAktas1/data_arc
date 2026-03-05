/**
 * @module @data-architect/diagram-adapters/validators
 * Validate AI responses and diagram documents against schemas.
 */

import { getSchema } from './schemas/index.js';

/**
 * Validate an AI response payload against the diagram type schema.
 * @param {object} payload - AI response with nodes/edges
 * @param {string} diagramType - e.g. 'erd', 'bpmn'
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateAIResponse(payload, diagramType) {
  const errors = [];
  const schema = getSchema(diagramType);

  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: ['Response must be a JSON object.'] };
  }

  const nodes = Array.isArray(payload.nodes) ? payload.nodes : [];
  const edges = Array.isArray(payload.edges) ? payload.edges : [];

  // Validate nodes
  nodes.forEach((node, i) => {
    if (!node || typeof node !== 'object') {
      errors.push(`nodes[${i}]: must be an object.`);
      return;
    }
    for (const field of schema.node.required) {
      if (!node[field] && node[field] !== 0 && node[field] !== false) {
        errors.push(`nodes[${i}]: missing required field '${field}'.`);
      }
    }
    if (schema.node.types.length > 0 && node.type && !schema.node.types.includes(node.type)) {
      errors.push(`nodes[${i}]: invalid type '${node.type}'. Allowed: ${schema.node.types.join(', ')}.`);
    }
  });

  // Validate edges
  const nodeNames = new Set(nodes.map((n) => n?.name).filter(Boolean));
  edges.forEach((edge, i) => {
    if (!edge || typeof edge !== 'object') {
      errors.push(`edges[${i}]: must be an object.`);
      return;
    }
    for (const field of schema.edge.required) {
      if (!edge[field] && edge[field] !== 0) {
        errors.push(`edges[${i}]: missing required field '${field}'.`);
      }
    }
    if (edge.source && nodeNames.size > 0 && !nodeNames.has(edge.source)) {
      errors.push(`edges[${i}]: source '${edge.source}' not found in nodes.`);
    }
    if (edge.target && nodeNames.size > 0 && !nodeNames.has(edge.target)) {
      errors.push(`edges[${i}]: target '${edge.target}' not found in nodes.`);
    }
    if (schema.edge.types.length > 0 && edge.type && !schema.edge.types.includes(edge.type)) {
      errors.push(`edges[${i}]: invalid type '${edge.type}'. Allowed: ${schema.edge.types.join(', ')}.`);
    }
  });

  return { valid: errors.length === 0, errors };
}

/**
 * Validate a full diagram document structure.
 * @param {object} doc - { type, nodes, edges, metadata, ... }
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateDiagramDocument(doc) {
  const errors = [];
  if (!doc || typeof doc !== 'object') {
    return { valid: false, errors: ['Document must be an object.'] };
  }
  if (!doc.type || typeof doc.type !== 'string') {
    errors.push('Document missing "type" field.');
  }
  if (!Array.isArray(doc.nodes)) {
    errors.push('Document "nodes" must be an array.');
  }
  if (!Array.isArray(doc.edges)) {
    errors.push('Document "edges" must be an array.');
  }

  // Validate edge references
  if (Array.isArray(doc.nodes) && Array.isArray(doc.edges)) {
    const nodeIds = new Set(doc.nodes.map((n) => n?.id).filter(Boolean));
    doc.edges.forEach((edge, i) => {
      if (!edge?.source || !edge?.target) {
        errors.push(`Edge[${i}]: source/target required.`);
        return;
      }
      if (nodeIds.size > 0 && !nodeIds.has(edge.source)) {
        errors.push(`Edge[${i}]: source node '${edge.source}' not found.`);
      }
      if (nodeIds.size > 0 && !nodeIds.has(edge.target)) {
        errors.push(`Edge[${i}]: target node '${edge.target}' not found.`);
      }
    });
  }

  return { valid: errors.length === 0, errors };
}
