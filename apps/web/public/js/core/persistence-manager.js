export class PersistenceManager {
  constructor({ storagePrefix }) {
    this.storagePrefix = storagePrefix;
  }

  key(moduleId) {
    return `${this.storagePrefix}${moduleId}`;
  }

  saveModule(moduleId, moduleState) {
    const payload = {
      nodes: moduleState.nodes,
      edges: moduleState.edges,
      groups: moduleState.groups,
      annotations: moduleState.annotations,
      metadata: moduleState.metadata,
      zoom: moduleState.zoom,
      panX: moduleState.panX,
      panY: moduleState.panY
    };
    localStorage.setItem(this.key(moduleId), JSON.stringify(payload));
  }

  loadModule(moduleId) {
    const raw = localStorage.getItem(this.key(moduleId));
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return {
        nodes: Array.isArray(parsed.nodes) ? parsed.nodes : [],
        edges: Array.isArray(parsed.edges) ? parsed.edges : [],
        groups: Array.isArray(parsed.groups) ? parsed.groups : [],
        annotations: Array.isArray(parsed.annotations) ? parsed.annotations : [],
        metadata: parsed.metadata && typeof parsed.metadata === 'object' ? parsed.metadata : {},
        zoom: Number.isFinite(parsed.zoom) ? parsed.zoom : 1,
        panX: Number.isFinite(parsed.panX) ? parsed.panX : 0,
        panY: Number.isFinite(parsed.panY) ? parsed.panY : 0
      };
    } catch (_error) {
      return null;
    }
  }
}
