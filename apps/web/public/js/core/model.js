export function createDiagramDocument({ id = '', type = '', name = '' } = {}) {
  return {
    id,
    type,
    name,
    metadata: {},
    nodes: [],
    edges: [],
    groups: [],
    annotations: []
  };
}

export function normalizeDiagramDocument(input = {}) {
  const doc = createDiagramDocument({
    id: String(input.id || ''),
    type: String(input.type || ''),
    name: String(input.name || '')
  });
  doc.metadata = input.metadata && typeof input.metadata === 'object' ? input.metadata : {};
  doc.nodes = Array.isArray(input.nodes)
    ? input.nodes.map((node) => ({
      ...node,
      style: node?.style && typeof node.style === 'object'
        ? node.style
        : { fill: '#ffffff', stroke: '#cbd5e1', headerFill: '#2563eb', textColor: '#0f172a', borderWidth: 1, radius: 10 }
    }))
    : [];
  doc.edges = Array.isArray(input.edges)
    ? input.edges.map((edge) => ({
      ...edge,
      style: edge?.style && typeof edge.style === 'object'
        ? edge.style
        : { stroke: '#94a3b8', strokeWidth: 1.8, dash: '', labelBg: '#ffffff', labelTextColor: '#0f172a', markerColor: '#94a3b8' }
    }))
    : [];
  doc.groups = Array.isArray(input.groups) ? input.groups : [];
  doc.annotations = Array.isArray(input.annotations) ? input.annotations : [];
  return doc;
}
