export class SelectionManager {
  constructor({ uiState }) {
    this.uiState = uiState;
  }

  clear() {
    this.uiState.selection.nodeIds.clear();
    this.uiState.selection.edgeIds.clear();
  }

  selectNode(nodeId, { additive = false } = {}) {
    if (!additive) this.clear();
    if (nodeId) this.uiState.selection.nodeIds.add(nodeId);
  }

  selectEdge(edgeId, { additive = false } = {}) {
    if (!additive) this.clear();
    if (edgeId) this.uiState.selection.edgeIds.add(edgeId);
  }

  isNodeSelected(nodeId) {
    return this.uiState.selection.nodeIds.has(nodeId);
  }

  isEdgeSelected(edgeId) {
    return this.uiState.selection.edgeIds.has(edgeId);
  }
}
