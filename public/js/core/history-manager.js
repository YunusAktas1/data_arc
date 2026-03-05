export class HistoryManager {
  constructor({ store, selectors, persistence, deepClone, ensurePositions, onAfterApply }) {
    this.store = store;
    this.selectors = selectors;
    this.persistence = persistence;
    this.deepClone = deepClone;
    this.ensurePositions = ensurePositions;
    this.onAfterApply = onAfterApply;
  }

  snapshot(moduleId = this.store.current) {
    const state = this.store.modules[moduleId];
    return this.deepClone({
      nodes: state.nodes,
      edges: state.edges,
      groups: state.groups,
      annotations: state.annotations,
      metadata: state.metadata,
      zoom: state.zoom,
      panX: state.panX,
      panY: state.panY
    });
  }

  push(moduleId = this.store.current) {
    const state = this.store.modules[moduleId];
    const snap = this.snapshot(moduleId);
    if (state.historyIndex >= 0) {
      const prev = state.history[state.historyIndex];
      if (JSON.stringify(prev) === JSON.stringify(snap)) return;
    }
    if (state.historyIndex < state.history.length - 1) {
      state.history = state.history.slice(0, state.historyIndex + 1);
    }
    state.history.push(snap);
    if (state.history.length > 80) state.history.shift();
    state.historyIndex = state.history.length - 1;
    state.dirty = true;
    this.persistence.saveModule(moduleId, state);
  }

  apply(snapshot, moduleId = this.store.current) {
    const state = this.store.modules[moduleId];
    state.nodes = this.deepClone(snapshot.nodes || []);
    state.edges = this.deepClone(snapshot.edges || []);
    state.groups = this.deepClone(snapshot.groups || []);
    state.annotations = this.deepClone(snapshot.annotations || []);
    state.metadata = this.deepClone(snapshot.metadata || {});
    this.ensurePositions(state.nodes);
    state.zoom = Number.isFinite(snapshot.zoom) ? snapshot.zoom : 1;
    state.panX = Number.isFinite(snapshot.panX) ? snapshot.panX : 0;
    state.panY = Number.isFinite(snapshot.panY) ? snapshot.panY : 0;
  }

  undo() {
    const state = this.selectors.moduleState();
    if (state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    this.apply(state.history[state.historyIndex]);
    state.dirty = true;
    this.persistence.saveModule(this.store.current, state);
    this.onAfterApply();
  }

  redo() {
    const state = this.selectors.moduleState();
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    this.apply(state.history[state.historyIndex]);
    state.dirty = true;
    this.persistence.saveModule(this.store.current, state);
    this.onAfterApply();
  }
}
