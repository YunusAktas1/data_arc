import { generateId } from '@data-architect/shared';

export function createDiagramDocument(options = {}) {
  return {
    id: options.id || generateId('doc'),
    type: options.type || 'erd',
    name: options.name || '',
    metadata: options.metadata || {},
    nodes: Array.isArray(options.nodes) ? options.nodes : [],
    edges: Array.isArray(options.edges) ? options.edges : [],
    groups: Array.isArray(options.groups) ? options.groups : [],
    annotations: Array.isArray(options.annotations) ? options.annotations : []
  };
}

export function normalizeDiagramDocument(input) {
  if (!input || typeof input !== 'object') return createDiagramDocument();
  return {
    id: input.id || generateId('doc'),
    type: typeof input.type === 'string' ? input.type : 'erd',
    name: typeof input.name === 'string' ? input.name : '',
    metadata: (input.metadata && typeof input.metadata === 'object') ? input.metadata : {},
    nodes: Array.isArray(input.nodes) ? input.nodes : [],
    edges: Array.isArray(input.edges) ? input.edges : [],
    groups: Array.isArray(input.groups) ? input.groups : [],
    annotations: Array.isArray(input.annotations) ? input.annotations : []
  };
}
