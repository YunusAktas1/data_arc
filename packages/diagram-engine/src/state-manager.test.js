import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createModuleState, createEditorStore, createSelectors } from './state-manager.js';

describe('@data-architect/diagram-engine/state-manager', () => {
  it('createModuleState returns fresh state', () => {
    const state = createModuleState();
    assert.deepEqual(state.nodes, []);
    assert.deepEqual(state.edges, []);
    assert.equal(state.zoom, 1);
    assert.equal(state.panX, 0);
    assert.equal(state.historyIndex, -1);
  });

  it('createEditorStore creates modules for all diagram types', () => {
    const defs = { erd: {}, dfd: {}, bpmn: {} };
    const store = createEditorStore(defs, 'erd');
    assert.equal(store.current, 'erd');
    assert.ok(store.modules.erd);
    assert.ok(store.modules.dfd);
    assert.ok(store.modules.bpmn);
    assert.deepEqual(store.modules.erd.nodes, []);
  });

  it('createSelectors queries correct module', () => {
    const defs = { erd: {}, dfd: {} };
    const store = createEditorStore(defs, 'erd');
    store.modules.erd.nodes.push({ id: 'n1', name: 'TEST' });
    const selectors = createSelectors(store);

    assert.equal(selectors.nodes().length, 1);
    assert.equal(selectors.findNode('n1').name, 'TEST');
    assert.equal(selectors.nodes('dfd').length, 0);
  });
});
