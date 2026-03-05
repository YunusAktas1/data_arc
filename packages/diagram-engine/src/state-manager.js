import { deepClone } from '@data-architect/shared';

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
    panY: 0
  };
}

export function createEditorStore(diagramDefs, initialMode = 'erd') {
  const modules = {};
  for (const mode of Object.keys(diagramDefs)) {
    modules[mode] = createModuleState();
  }
  return {
    modules,
    current: initialMode,
    ui: { selection: { nodeIds: new Set(), edgeIds: new Set() }, dragState: null, contextMenu: null }
  };
}

export function createSelectors(store) {
  return {
    moduleState(mode) {
      return store.modules[mode || store.current];
    },
    nodes(mode) {
      return (store.modules[mode || store.current]?.nodes) || [];
    },
    edges(mode) {
      return (store.modules[mode || store.current]?.edges) || [];
    },
    findNode(id, mode) {
      return this.nodes(mode).find((n) => n.id === id);
    },
    findEdge(id, mode) {
      return this.edges(mode).find((e) => e.id === id);
    }
  };
}
