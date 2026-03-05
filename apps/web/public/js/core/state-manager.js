export function createModuleState() {
  return {
    nodes: [],
    edges: [],
    groups: [],
    annotations: [],
    metadata: {},
    history: [],
    historyIndex: -1,
    zoom: 1,
    panX: 0,
    panY: 0,
    dirty: false
  };
}

export function createEditorStore(diagramDefs, initialMode = 'erd') {
  return {
    current: initialMode,
    modules: Object.fromEntries(Object.keys(diagramDefs).map((key) => [key, createModuleState()])),
    ui: {
      draggingNode: null,
      draggingEdge: null,
      panning: false,
      panStartX: 0,
      panStartY: 0,
      context: { type: null, id: null },
      pendingJunction: null,
      quickRelation: null,
      authUser: null,
      selection: { nodeIds: new Set(), edgeIds: new Set() }
    }
  };
}

export function createSelectors(store) {
  return {
    moduleState() {
      return store.modules[store.current];
    },
    nodes() {
      return this.moduleState().nodes;
    },
    edges() {
      return this.moduleState().edges;
    },
    groups() {
      return this.moduleState().groups;
    },
    annotations() {
      return this.moduleState().annotations;
    },
    findNode(nodeId) {
      return this.nodes().find((node) => node.id === nodeId);
    },
    findEdge(edgeId) {
      return this.edges().find((edge) => edge.id === edgeId);
    }
  };
}
