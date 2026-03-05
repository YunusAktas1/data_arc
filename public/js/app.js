import {
  DIAGRAM_DEFS,
  MODULE_ORDER,
  getDiagramDef,
  getDiagramFamily,
  isERDMode as isERDModeDef,
  isDFDMode as isDFDModeDef,
  isUMLMode as isUMLModeDef,
  isFlowMode as isFlowModeDef,
  getNodeClass as getNodeClassDef,
  getNodeTypeOptions as getNodeTypeOptionsDef,
  getEdgeTypeOptions as getEdgeTypeOptionsDef
} from './diagrams/registry.js';
import { createDiagramAdapterRegistry } from './diagrams/adapters.js';
import { createEditorStore, createSelectors } from './core/state-manager.js';
import { PersistenceManager } from './core/persistence-manager.js';
import { HistoryManager } from './core/history-manager.js';
import { SelectionManager } from './core/selection-manager.js';
import { ViewportController } from './core/viewport-controller.js';
import { normalizeDiagramDocument } from './core/model.js';

const CONFIG = {
      storagePrefix: 'data_architect_studio_v2_',
      canvasWidth: 6000,
      canvasHeight: 6000,
      defaultNodeX: 180,
      defaultNodeY: 150
    };
    const AUTH_STORAGE_KEY = 'data_architect_user_email_v1';

    const DIAGRAM_DEFS_LOCAL = DIAGRAM_DEFS;

function getCurrentDef() {
  return getDiagramDef(store.current);
}
function getFamily(mode = store.current) {
  return getDiagramFamily(mode);
}
function isERDMode(mode = store.current) {
  return isERDModeDef(mode);
}
function isDFDMode(mode = store.current) {
  return isDFDModeDef(mode);
}
function isUMLMode(mode = store.current) {
  return isUMLModeDef(mode);
}
function isFlowMode(mode = store.current) {
  return isFlowModeDef(mode);
}
function supportsManualRelation(mode = store.current) {
  return mode !== 'data-dictionary';
}

const DOM = {
      auth: document.getElementById('auth'),
      hub: document.getElementById('hub'),
      hubGrid: document.getElementById('hub-grid'),
      editor: document.getElementById('editor'),
      authEmail: document.getElementById('auth-email'),
      authStatus: document.getElementById('auth-status'),
      btnAuthRegister: document.getElementById('btn-auth-register'),
      btnAuthLogin: document.getElementById('btn-auth-login'),
      userBadgeHub: document.getElementById('auth-user-badge'),
      userBadgeEditor: document.getElementById('editor-user-badge'),
      btnLogoutHub: document.getElementById('btn-logout-hub'),
      btnLogout: document.getElementById('btn-logout'),
      btnHome: document.getElementById('btn-home'),
      title: document.getElementById('editor-title'),
      titleIcon: document.getElementById('editor-icon'),
      sidebarTitle: document.getElementById('sidebar-title'),
      sidebarCount: document.getElementById('sidebar-count'),
      sidebarBody: document.getElementById('sidebar-body'),
      viewport: document.getElementById('viewport'),
      grid: document.getElementById('grid'),
      canvas: document.getElementById('canvas'),
      svg: document.getElementById('svg'),
      relSource: document.getElementById('rel-source'),
      relSourceField: document.getElementById('rel-source-field'),
      relTarget: document.getElementById('rel-target'),
      relTargetField: document.getElementById('rel-target-field'),
      relLabel: document.getElementById('rel-label'),
      relSourceCard: document.getElementById('rel-source-card'),
      relTargetCard: document.getElementById('rel-target-card'),
      relAutoFk: document.getElementById('rel-auto-fk'),
      relUmlType: document.getElementById('rel-uml-type'),
      erdRelBox: document.getElementById('erd-rel-box'),
      umlRelBox: document.getElementById('uml-rel-box'),
      btnAddRel: document.getElementById('btn-add-rel'),
      btnAddNode: document.getElementById('btn-add-node'),
      btnUndo: document.getElementById('btn-undo'),
      btnRedo: document.getElementById('btn-redo'),
      btnZoomIn: document.getElementById('btn-zoom-in'),
      btnZoomOut: document.getElementById('btn-zoom-out'),
      btnZoomReset: document.getElementById('btn-zoom-reset'),
      btnCenter: document.getElementById('btn-center'),
      btnFit: document.getElementById('btn-fit'),
      btnImport: document.getElementById('btn-import'),
      btnExport: document.getElementById('btn-export'),
      aiInput: document.getElementById('ai-input'),
      btnAI: document.getElementById('btn-ai'),
      aiChips: document.getElementById('ai-chips'),
      aiStatus: document.getElementById('ai-status'),
      aiStatusText: document.getElementById('ai-status-text'),
      zoomText: document.getElementById('zoom-text'),
      nodeCount: document.getElementById('node-count'),
      edgeCount: document.getElementById('edge-count'),
      nodeModal: document.getElementById('node-modal'),
      nodeModalTitle: document.getElementById('node-modal-title'),
      nodeEditId: document.getElementById('node-edit-id'),
      nodeTypeWrap: document.getElementById('node-type-wrap'),
      nodeType: document.getElementById('node-type'),
      nodeName: document.getElementById('node-name'),
      nodeSchemaWrap: document.getElementById('node-schema-wrap'),
      nodeSchema: document.getElementById('node-schema'),
      nodeDetailsWrap: document.getElementById('node-details-wrap'),
      nodeDetails: document.getElementById('node-details'),
      nodeRoadmapWrap: document.getElementById('node-roadmap-wrap'),
      nodeTimebox: document.getElementById('node-timebox'),
      nodeRelease: document.getElementById('node-release'),
      nodeStoryWrap: document.getElementById('node-story-wrap'),
      nodeSlice: document.getElementById('node-slice'),
      nodeScheduleWrap: document.getElementById('node-schedule-wrap'),
      nodeStartDate: document.getElementById('node-start-date'),
      nodeEndDate: document.getElementById('node-end-date'),
      nodeDuration: document.getElementById('node-duration'),
      nodeMilestone: document.getElementById('node-milestone'),
      btnSaveNode: document.getElementById('btn-save-node'),
      fieldModal: document.getElementById('field-modal'),
      fieldModalTitle: document.getElementById('field-modal-title'),
      fieldNodeId: document.getElementById('field-node-id'),
      fieldEditId: document.getElementById('field-edit-id'),
      fieldName: document.getElementById('field-name'),
      fieldType: document.getElementById('field-type'),
      fieldPk: document.getElementById('field-pk'),
      fieldFk: document.getElementById('field-fk'),
      fieldNn: document.getElementById('field-nn'),
      fieldUq: document.getElementById('field-uq'),
      fieldDefault: document.getElementById('field-default'),
      btnSaveField: document.getElementById('btn-save-field'),
      edgeModal: document.getElementById('edge-modal'),
      edgeModalTitle: document.getElementById('edge-modal-title'),
      edgeEditId: document.getElementById('edge-edit-id'),
      edgeLabel: document.getElementById('edge-label'),
      edgeCardsWrap: document.getElementById('edge-cards-wrap'),
      edgeStartCard: document.getElementById('edge-start-card'),
      edgeEndCard: document.getElementById('edge-end-card'),
      edgeTypeWrap: document.getElementById('edge-type-wrap'),
      edgeType: document.getElementById('edge-type'),
      edgeSeqWrap: document.getElementById('edge-seq-wrap'),
      edgeSeqOrder: document.getElementById('edge-seq-order'),
      edgeGuardWrap: document.getElementById('edge-guard-wrap'),
      edgeGuard: document.getElementById('edge-guard'),
      btnDeleteEdge: document.getElementById('btn-delete-edge'),
      btnSaveEdge: document.getElementById('btn-save-edge'),
      ioModal: document.getElementById('io-modal'),
      ioTitle: document.getElementById('io-title'),
      ioDesc: document.getElementById('io-desc'),
      ioText: document.getElementById('io-text'),
      ioActions: document.getElementById('io-actions'),
      junctionModal: document.getElementById('junction-modal'),
      junctionName: document.getElementById('junction-name'),
      btnJunctionLogical: document.getElementById('btn-junction-logical'),
      btnJunctionCreate: document.getElementById('btn-junction-create'),
      edgeMenu: document.getElementById('edge-menu'),
      nodeMenu: document.getElementById('node-menu'),
      ctxEdgeEdit: document.getElementById('ctx-edge-edit'),
      ctxEdgeReset: document.getElementById('ctx-edge-reset'),
      ctxEdgeDelete: document.getElementById('ctx-edge-delete'),
      ctxNodeEdit: document.getElementById('ctx-node-edit'),
      ctxNodeDelete: document.getElementById('ctx-node-delete'),
      selectionInspector: document.getElementById('selection-inspector'),
      quickRelationSection: document.getElementById('quick-relation-section'),
      manualRelationSection: document.getElementById('manual-relation-section'),
      styleNodeFill: document.getElementById('style-node-fill'),
      styleNodeHeader: document.getElementById('style-node-header'),
      styleNodeStroke: document.getElementById('style-node-stroke'),
      styleNodeText: document.getElementById('style-node-text'),
      styleNodeBorder: document.getElementById('style-node-border'),
      styleNodeRadius: document.getElementById('style-node-radius'),
      styleEdgeStroke: document.getElementById('style-edge-stroke'),
      styleEdgeWidth: document.getElementById('style-edge-width'),
      styleEdgeDash: document.getElementById('style-edge-dash'),
      styleLabelBg: document.getElementById('style-label-bg'),
      styleLabelText: document.getElementById('style-label-text'),
      styleMarkerColor: document.getElementById('style-marker-color'),
      styleSetDefault: document.getElementById('style-set-default'),
      styleTypeTarget: document.getElementById('style-type-target'),
      btnStyleApplySelected: document.getElementById('btn-style-apply-selected'),
      btnStyleResetSelected: document.getElementById('btn-style-reset-selected'),
      btnStyleApplyType: document.getElementById('btn-style-apply-type'),
      btnStyleResetType: document.getElementById('btn-style-reset-type'),
      btnStyleResetModule: document.getElementById('btn-style-reset-module'),
      btnStyleCopy: document.getElementById('btn-style-copy'),
      btnStylePaste: document.getElementById('btn-style-paste'),
      quickRelPop: document.getElementById('quick-rel-pop'),
      quickRelSource: document.getElementById('quick-rel-source'),
      quickRelSourceField: document.getElementById('quick-rel-source-field'),
      quickRelTarget: document.getElementById('quick-rel-target'),
      quickRelTargetField: document.getElementById('quick-rel-target-field'),
      quickRelKind: document.getElementById('quick-rel-kind'),
      quickRelStartCard: document.getElementById('quick-rel-start-card'),
      quickRelEndCard: document.getElementById('quick-rel-end-card'),
      quickRelAutoFk: document.getElementById('quick-rel-auto-fk'),
      quickRelLabel: document.getElementById('quick-rel-label'),
      quickRelCreate: document.getElementById('quick-rel-create'),
      quickRelCancel: document.getElementById('quick-rel-cancel'),
      moduleConfig: document.getElementById('module-config'),
      validationPanel: document.getElementById('validation-panel'),
      nodeDfdWrap: document.getElementById('node-dfd-wrap'),
      nodeDfdLevel: document.getElementById('node-dfd-level'),
      nodeDfdParent: document.getElementById('node-dfd-parent'),
      fieldIdx: document.getElementById('field-idx'),
      edgeLinkWrap: document.getElementById('edge-link-wrap'),
      edgeSourceNode: document.getElementById('edge-source-node'),
      edgeSourceField: document.getElementById('edge-source-field'),
      edgeTargetNode: document.getElementById('edge-target-node'),
      edgeTargetField: document.getElementById('edge-target-field')
    };

    const Utils = {
      id(prefix = 'id') {
        return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
      },
      deepClone(value) {
        return JSON.parse(JSON.stringify(value));
      },
      toast(message, type = 'success') {
        const root = document.getElementById('toasts');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.textContent = message;
        root.appendChild(el);
        requestAnimationFrame(() => el.classList.add('show'));
        setTimeout(() => {
          el.classList.remove('show');
          setTimeout(() => el.remove(), 220);
        }, 3200);
      },
      clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
      },
      escape(value) {
        return String(value ?? '')
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');
      },
      normalizeName(value) {
        return String(value || '').trim();
      },
      toSnakeUpper(value) {
        return String(value || '')
          .trim()
          .replace(/[^\w]+/g, '_')
          .replace(/^_+|_+$/g, '')
          .toUpperCase();
      },
      parseCSVLine(line) {
        const cells = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i += 1) {
          const ch = line[i];
          if (ch === '"' && line[i + 1] === '"') {
            current += '"';
            i += 1;
          } else if (ch === '"') {
            inQuotes = !inQuotes;
          } else if (ch === ',' && !inQuotes) {
            cells.push(current.trim());
            current = '';
          } else {
            current += ch;
          }
        }
        cells.push(current.trim());
        return cells.map((item) => item.replace(/^"(.*)"$/, '$1'));
      },
      inferType(value) {
        if (value == null || value === '') return 'varchar(255)';
        const text = String(value).trim();
        if (/^-?\d+$/.test(text)) return 'bigint';
        if (/^-?\d+\.\d+$/.test(text)) return 'decimal(18,2)';
        if (/^(true|false)$/i.test(text)) return 'boolean';
        if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return 'date';
        if (/^\d{4}-\d{2}-\d{2}[ tT]\d{2}:\d{2}/.test(text)) return 'timestamp';
        return 'varchar(255)';
      }
    };

const store = createEditorStore(DIAGRAM_DEFS_LOCAL, 'erd');
const selectors = createSelectors(store);
const adapterRegistry = createDiagramAdapterRegistry(DIAGRAM_DEFS_LOCAL);

const viewportController = new ViewportController({ minZoom: 0.25, maxZoom: 2.2 });
const selectionManager = new SelectionManager({ uiState: store.ui });
const persistenceManager = new PersistenceManager({ storagePrefix: CONFIG.storagePrefix });

function getActiveAdapter(mode = store.current) {
  return adapterRegistry.get(mode);
}

function getModeDefaultNodeType() {
      return getCurrentDef().defaultNodeType || 'table';
    }

    function getNodeClass(node) {
      if (store.current === 'bpmn') {
        const type = String(node?.type || 'activity').toLowerCase();
        if (type === 'pool') return 'uml-node bpmn-pool';
        if (type === 'lane') return 'uml-node bpmn-lane';
        if (type === 'event' || type === 'start') return 'uml-node bpmn-event-start';
        if (type === 'intermediate') return 'uml-node bpmn-event-intermediate';
        if (type === 'end') return 'uml-node bpmn-event-end';
        if (type === 'gateway') return 'uml-node bpmn-gateway';
        return 'uml-node';
      }
      if (store.current === 'uml-sequence') return 'uml-node seq-lifeline';
      if (store.current === 'uml-state') {
        const type = String(node?.type || 'state').toLowerCase();
        if (type === 'initial') return 'uml-node state-initial';
        if (type === 'final') return 'uml-node state-final';
        if (type === 'composite') return 'uml-node state-composite';
      }
      if (store.current === 'data-lineage') {
        const type = String(node?.type || 'transform').toLowerCase();
        return `uml-node lineage-node lineage-${type}`;
      }
      if (store.current === 'roadmap') {
        const type = String(node?.type || 'initiative').toLowerCase();
        return `uml-node roadmap-node roadmap-${type}`;
      }
      if (store.current === 'story-map') {
        const type = String(node?.type || 'story').toLowerCase();
        return `uml-node storymap-node story-${type}`;
      }
      if (store.current === 'impact-map') {
        const type = String(node?.type || 'goal').toLowerCase();
        return `uml-node impact-node impact-${type}`;
      }

      if (store.current === 'wbs') {
        const type = String(node?.type || 'task').toLowerCase();
        return `uml-node wbs-node wbs-${type}`;
      }
      if (store.current === 'gantt') {
        const type = String(node?.type || 'task').toLowerCase();
        return `uml-node gantt-node gantt-${type}`;
      }
      if (store.current === 'pert-cpm') {
        const type = String(node?.type || 'activity').toLowerCase();
        return `uml-node pert-node pert-${type}`;
      }
      return getNodeClassDef(store.current, node);
    }

    const STYLE_PRESETS = {
      default: {
        node: { fill: '#ffffff', stroke: '#cbd5e1', headerFill: '#2563eb', textColor: '#0f172a', borderWidth: 1, radius: 10 },
        edge: { stroke: '#94a3b8', strokeWidth: 1.8, dash: '', labelBg: '#ffffff', labelTextColor: '#0f172a', markerColor: '#94a3b8' }
      },
      erd: {
        node: { fill: '#ffffff', stroke: '#cbd5e1', headerFill: '#2563eb', textColor: '#0f172a', borderWidth: 1, radius: 10 },
        edge: { stroke: '#94a3b8', strokeWidth: 1.9, dash: '', labelBg: '#ffffff', labelTextColor: '#0f172a', markerColor: '#94a3b8' }
      },
      dfd: {
        node: { fill: '#f8fafc', stroke: '#94a3b8', headerFill: '#0ea5e9', textColor: '#0f172a', borderWidth: 1, radius: 12 },
        edge: { stroke: '#64748b', strokeWidth: 1.8, dash: '', labelBg: '#f8fafc', labelTextColor: '#0f172a', markerColor: '#64748b' }
      },
      bpmn: {
        node: { fill: '#f8fafc', stroke: '#94a3b8', headerFill: '#475569', textColor: '#0f172a', borderWidth: 1, radius: 12 },
        edge: { stroke: '#64748b', strokeWidth: 1.8, dash: '', labelBg: '#f8fafc', labelTextColor: '#0f172a', markerColor: '#64748b' }
      },
      uml: {
        node: { fill: '#ffffff', stroke: '#94a3b8', headerFill: '#334155', textColor: '#0f172a', borderWidth: 1, radius: 10 },
        edge: { stroke: '#64748b', strokeWidth: 1.8, dash: '', labelBg: '#ffffff', labelTextColor: '#0f172a', markerColor: '#64748b' }
      },
      architecture: {
        node: { fill: '#f8fafc', stroke: '#94a3b8', headerFill: '#0f766e', textColor: '#0f172a', borderWidth: 1, radius: 10 },
        edge: { stroke: '#0f766e', strokeWidth: 1.8, dash: '', labelBg: '#f0fdfa', labelTextColor: '#115e59', markerColor: '#0f766e' }
      },
      timeline: {
        node: { fill: '#fffbeb', stroke: '#f59e0b', headerFill: '#f59e0b', textColor: '#0f172a', borderWidth: 1, radius: 10 },
        edge: { stroke: '#f59e0b', strokeWidth: 1.8, dash: '5 4', labelBg: '#fffbeb', labelTextColor: '#78350f', markerColor: '#f59e0b' }
      },
      tree: {
        node: { fill: '#eef2ff', stroke: '#818cf8', headerFill: '#6366f1', textColor: '#1f2937', borderWidth: 1, radius: 10 },
        edge: { stroke: '#6366f1', strokeWidth: 1.8, dash: '', labelBg: '#eef2ff', labelTextColor: '#3730a3', markerColor: '#6366f1' }
      }
    };
    let copiedStylePayload = null;

    function cloneStyle(style = {}) {
      return JSON.parse(JSON.stringify(style || {}));
    }

    function moduleStylePreset(mode = store.current) {
      if (mode === 'erd') return STYLE_PRESETS.erd;
      if (mode === 'dfd') return STYLE_PRESETS.dfd;
      if (mode === 'bpmn') return STYLE_PRESETS.bpmn;
      if (mode.startsWith('uml-')) return STYLE_PRESETS.uml;
      if (mode.startsWith('c4-') || mode === 'cloud-topology' || mode === 'microservice') return STYLE_PRESETS.architecture;
      if (mode === 'roadmap' || mode === 'gantt') return STYLE_PRESETS.timeline;
      if (mode === 'wbs' || mode === 'impact-map') return STYLE_PRESETS.tree;
      return STYLE_PRESETS.default;
    }

    function ensureStyleMetadata() {
      const state = selectors.moduleState();
      if (!state.metadata || typeof state.metadata !== 'object') state.metadata = {};
      if (!state.metadata.styles || typeof state.metadata.styles !== 'object') {
        const preset = moduleStylePreset();
        state.metadata.styles = {
          moduleNode: cloneStyle(preset.node),
          moduleEdge: cloneStyle(preset.edge),
          typeNode: {},
          typeEdge: {}
        };
      }
      const styles = state.metadata.styles;
      styles.moduleNode = { ...cloneStyle(moduleStylePreset().node), ...(styles.moduleNode || {}) };
      styles.moduleEdge = { ...cloneStyle(moduleStylePreset().edge), ...(styles.moduleEdge || {}) };
      if (!styles.typeNode || typeof styles.typeNode !== 'object') styles.typeNode = {};
      if (!styles.typeEdge || typeof styles.typeEdge !== 'object') styles.typeEdge = {};
      return styles;
    }

    function getTypeNodeDefault(type) {
      const styles = ensureStyleMetadata();
      return styles.typeNode[String(type || '').toLowerCase()] || {};
    }

    function getTypeEdgeDefault(type) {
      const styles = ensureStyleMetadata();
      return styles.typeEdge[String(type || '').toLowerCase()] || {};
    }

    function getNodeDefaultStyle(type) {
      const styles = ensureStyleMetadata();
      return { ...styles.moduleNode, ...getTypeNodeDefault(type) };
    }

    function getEdgeDefaultStyle(type) {
      const styles = ensureStyleMetadata();
      return { ...styles.moduleEdge, ...getTypeEdgeDefault(type) };
    }

    function ensureNodeStyle(node) {
      node.style = { ...getNodeDefaultStyle(node.type), ...(node.style || {}) };
      return node.style;
    }

    function ensureEdgeStyle(edge) {
      edge.style = { ...getEdgeDefaultStyle(edge.type), ...(edge.style || {}) };
      return edge.style;
    }

    function getSelectedNode() {
      const nodeId = [...store.ui.selection.nodeIds][0];
      return nodeId ? selectors.findNode(nodeId) : null;
    }

    function getSelectedEdge() {
      const edgeId = [...store.ui.selection.edgeIds][0];
      return edgeId ? selectors.findEdge(edgeId) : null;
    }

    function styleFromInputs() {
      return {
        node: {
          fill: DOM.styleNodeFill.value,
          headerFill: DOM.styleNodeHeader.value,
          stroke: DOM.styleNodeStroke.value,
          textColor: DOM.styleNodeText.value,
          borderWidth: Number(DOM.styleNodeBorder.value || 1),
          radius: Number(DOM.styleNodeRadius.value || 10)
        },
        edge: {
          stroke: DOM.styleEdgeStroke.value,
          strokeWidth: Number(DOM.styleEdgeWidth.value || 1.8),
          dash: DOM.styleEdgeDash.value || '',
          labelBg: DOM.styleLabelBg.value,
          labelTextColor: DOM.styleLabelText.value,
          markerColor: DOM.styleMarkerColor.value
        }
      };
    }

    function setStyleInputs(node, edge) {
      const fallbackNode = getNodeDefaultStyle(node?.type || DOM.styleTypeTarget.value);
      const fallbackEdge = getEdgeDefaultStyle(edge?.type || 'association');
      const nodeStyle = { ...fallbackNode, ...(node?.style || {}) };
      const edgeStyle = { ...fallbackEdge, ...(edge?.style || {}) };
      DOM.styleNodeFill.value = nodeStyle.fill || '#ffffff';
      DOM.styleNodeHeader.value = nodeStyle.headerFill || '#2563eb';
      DOM.styleNodeStroke.value = nodeStyle.stroke || '#cbd5e1';
      DOM.styleNodeText.value = nodeStyle.textColor || '#0f172a';
      DOM.styleNodeBorder.value = String(Number(nodeStyle.borderWidth || 1));
      DOM.styleNodeRadius.value = String(Number(nodeStyle.radius || 10));
      DOM.styleEdgeStroke.value = edgeStyle.stroke || '#94a3b8';
      DOM.styleEdgeWidth.value = String(Number(edgeStyle.strokeWidth || 1.8));
      DOM.styleEdgeDash.value = edgeStyle.dash || '';
      DOM.styleLabelBg.value = edgeStyle.labelBg || '#ffffff';
      DOM.styleLabelText.value = edgeStyle.labelTextColor || '#0f172a';
      DOM.styleMarkerColor.value = edgeStyle.markerColor || edgeStyle.stroke || '#94a3b8';
    }

    function renderSelectionInspector() {
      if (!DOM.selectionInspector) return;
      const node = getSelectedNode();
      const edge = getSelectedEdge();
      if (node) {
        DOM.selectionInspector.innerHTML = `<p class="side-help"><strong>Node:</strong> ${Utils.escape(node.name)} (${Utils.escape(node.type || 'node')})</p>`;
      } else if (edge) {
        DOM.selectionInspector.innerHTML = `<p class="side-help"><strong>Edge:</strong> ${Utils.escape(edge.label || edge.type || edge.id)}</p>`;
      } else {
        DOM.selectionInspector.innerHTML = '<p class="side-help">Nothing selected.</p>';
      }
      setStyleInputs(node, edge);
    }

    function refreshStyleTypeOptions() {
      if (!DOM.styleTypeTarget) return;
      const selected = DOM.styleTypeTarget.value;
      const options = getNodeTypeOptions().map((item) =>
        `<option value="${Utils.escape(item.value)}">${Utils.escape(item.label)}</option>`
      ).join('');
      DOM.styleTypeTarget.innerHTML = options || '<option value="node">Node</option>';
      if (selected && [...DOM.styleTypeTarget.options].some((opt) => opt.value === selected)) DOM.styleTypeTarget.value = selected;
    }

    function applyStyleToSelection() {
      const node = getSelectedNode();
      const edge = getSelectedEdge();
      if (!node && !edge) {
        Utils.toast('Once node veya edge secmelisin.', 'warning');
        return;
      }
      const incoming = styleFromInputs();
      if (node) {
        node.style = { ...ensureNodeStyle(node), ...incoming.node };
        if (DOM.styleSetDefault.checked) {
          const styles = ensureStyleMetadata();
          styles.moduleNode = { ...styles.moduleNode, ...incoming.node };
        }
      }
      if (edge) {
        edge.style = { ...ensureEdgeStyle(edge), ...incoming.edge };
        if (DOM.styleSetDefault.checked) {
          const styles = ensureStyleMetadata();
          styles.moduleEdge = { ...styles.moduleEdge, ...incoming.edge };
        }
      }
      historyStore.push();
      render.all();
    }

    function applyStyleToTypeDefaults() {
      const type = String(DOM.styleTypeTarget.value || '').trim().toLowerCase();
      if (!type) {
        Utils.toast('Tip secilmedi.', 'warning');
        return;
      }
      const styles = ensureStyleMetadata();
      const incoming = styleFromInputs().node;
      styles.typeNode[type] = { ...(styles.typeNode[type] || {}), ...incoming };
      selectors.nodes()
        .filter((node) => String(node.type || '').toLowerCase() === type)
        .forEach((node) => {
          node.style = { ...getNodeDefaultStyle(type), ...(node.style || {}), ...incoming };
        });
      historyStore.push();
      render.all();
    }

    function resetSelectionStyle() {
      const node = getSelectedNode();
      const edge = getSelectedEdge();
      if (!node && !edge) {
        Utils.toast('Reset icin secim yok.', 'warning');
        return;
      }
      if (node) node.style = {};
      if (edge) edge.style = {};
      historyStore.push();
      render.all();
    }

    function resetTypeDefaultStyle() {
      const type = String(DOM.styleTypeTarget.value || '').trim().toLowerCase();
      if (!type) return;
      const styles = ensureStyleMetadata();
      delete styles.typeNode[type];
      selectors.nodes()
        .filter((node) => String(node.type || '').toLowerCase() === type)
        .forEach((node) => {
          node.style = { ...getNodeDefaultStyle(type), ...(node.style || {}) };
        });
      historyStore.push();
      render.all();
    }

    function resetModuleDefaultStyle() {
      const state = selectors.moduleState();
      if (state?.metadata?.styles) delete state.metadata.styles;
      ensureStyleMetadata();
      selectors.nodes().forEach((node) => { node.style = { ...getNodeDefaultStyle(node.type), ...(node.style || {}) }; });
      selectors.edges().forEach((edge) => { edge.style = { ...getEdgeDefaultStyle(edge.type), ...(edge.style || {}) }; });
      historyStore.push();
      render.all();
    }

    function copySelectedStyle() {
      const node = getSelectedNode();
      const edge = getSelectedEdge();
      if (!node && !edge) {
        Utils.toast('Kopyalama icin secim yok.', 'warning');
        return;
      }
      copiedStylePayload = node
        ? { kind: 'node', style: cloneStyle(ensureNodeStyle(node)) }
        : { kind: 'edge', style: cloneStyle(ensureEdgeStyle(edge)) };
      Utils.toast('Style kopyalandi.');
    }

    function pasteSelectedStyle() {
      if (!copiedStylePayload) {
        Utils.toast('Kopyalanmis style yok.', 'warning');
        return;
      }
      const node = getSelectedNode();
      const edge = getSelectedEdge();
      if (copiedStylePayload.kind === 'node' && node) {
        node.style = { ...ensureNodeStyle(node), ...copiedStylePayload.style };
      } else if (copiedStylePayload.kind === 'edge' && edge) {
        edge.style = { ...ensureEdgeStyle(edge), ...copiedStylePayload.style };
      } else {
        Utils.toast('Style tipi secili nesneyle uyusmuyor.', 'warning');
        return;
      }
      historyStore.push();
      render.all();
    }

    const STARTER_TEMPLATES = {
      erd: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'CUSTOMER', type: 'table', schema: 'public', x: 120, y: 120, rows: [
            { id: Utils.id('row'), name: 'customer_id', type: 'bigint', isPk: true, isFk: false, isNn: true, isUq: true, isIdx: true, defaultVal: '' },
            { id: Utils.id('row'), name: 'full_name', type: 'varchar(200)', isPk: false, isFk: false, isNn: true, isUq: false, isIdx: false, defaultVal: '' },
            { id: Utils.id('row'), name: 'email', type: 'varchar(200)', isPk: false, isFk: false, isNn: false, isUq: true, isIdx: true, defaultVal: '' }
          ]},
          { id: Utils.id('node'), name: 'ORDER', type: 'table', schema: 'public', x: 520, y: 180, rows: [
            { id: Utils.id('row'), name: 'order_id', type: 'bigint', isPk: true, isFk: false, isNn: true, isUq: true, isIdx: true, defaultVal: '' },
            { id: Utils.id('row'), name: 'customer_id', type: 'bigint', isPk: false, isFk: true, isNn: true, isUq: false, isIdx: true, defaultVal: '' },
            { id: Utils.id('row'), name: 'order_date', type: 'timestamp', isPk: false, isFk: false, isNn: true, isUq: false, isIdx: false, defaultVal: 'CURRENT_TIMESTAMP' }
          ]}
        ],
        edges: []
      }),
      'data-dictionary': () => ({
        nodes: [],
        edges: [],
        metadata: {
          dictionary: {
            columns: ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'],
            rows: [
              { table: 'customer', field: 'customer_id', type: 'bigint', description: 'Primary key', pk: 'Y', fk: '', uq: 'Y', nn: 'Y', idx: 'Y', defaultVal: '' },
              { table: 'customer', field: 'email', type: 'varchar(200)', description: 'Customer email', pk: '', fk: '', uq: 'Y', nn: '', idx: 'Y', defaultVal: '' }
            ]
          }
        }
      }),
      'data-lineage': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'CRM', type: 'source-system', x: 120, y: 160, details: 'OLTP source', rows: [] },
          { id: Utils.id('node'), name: 'ETL Job', type: 'transform', x: 420, y: 160, details: 'Daily transform', rows: [] },
          { id: Utils.id('node'), name: 'DWH', type: 'datastore', x: 730, y: 160, details: 'Warehouse', rows: [] },
          { id: Utils.id('node'), name: 'BI Report', type: 'consumer', x: 1020, y: 160, details: 'Dashboard', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'read', label: 'extract' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'write', label: 'load curated' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'consume', label: 'consume' }
        ]
      }),
      dfd: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Customer', type: 'entity', details: 'External actor', dfdLevel: 0, x: 140, y: 200, rows: [] },
          { id: Utils.id('node'), name: 'Order Processing', type: 'process', details: 'Level 0 process', dfdLevel: 0, x: 470, y: 180, rows: [] },
          { id: Utils.id('node'), name: 'Order DB', type: 'store', details: 'Order storage', dfdLevel: 1, parentProcessId: '', x: 830, y: 220, rows: [] }
        ],
        edges: []
      }),
      bpmn: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Customer Pool', type: 'pool', x: 90, y: 100, details: 'External actor', rows: [] },
          { id: Utils.id('node'), name: 'Ops Lane', type: 'lane', x: 520, y: 100, details: 'Operations lane', rows: [] },
          { id: Utils.id('node'), name: 'Start', type: 'start', x: 170, y: 220, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Validate Request', type: 'activity', x: 380, y: 205, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Approved?', type: 'gateway', x: 620, y: 200, details: '', rows: [] },
          { id: Utils.id('node'), name: 'End', type: 'end', x: 860, y: 220, details: '', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, label: 'request', type: 'sequence', bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 4, label: 'check', type: 'sequence', bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 5, label: 'approved', type: 'sequence', bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 0, label: 'notify customer', type: 'message', bendX: null, bendY: null }
        ]
      }),
      'uml-usecase': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Customer', type: 'actor', x: 160, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Place Order', type: 'usecase', x: 470, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'ECommerce System', type: 'boundary', x: 400, y: 120, details: '', rows: [] }
        ],
        edges: []
      }),
      'uml-activity': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Start', type: 'start', x: 170, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Validate Cart', type: 'activity', x: 420, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'End', type: 'end', x: 700, y: 180, details: '', rows: [] }
        ],
        edges: []
      }),
      'uml-sequence': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Customer', type: 'lifeline', x: 130, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: 'API', type: 'lifeline', x: 420, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Payment Service', type: 'lifeline', x: 710, y: 120, details: '', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, label: 'Create payment', type: 'create', sequenceOrder: 1, bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, label: 'Auth', type: 'sync', sequenceOrder: 2, bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 1, label: 'OK', type: 'reply', sequenceOrder: 3, bendX: null, bendY: null }
        ]
      }),
      'uml-state': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Initial', type: 'initial', x: 170, y: 170, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Pending', type: 'state', x: 430, y: 170, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Paid', type: 'composite', x: 700, y: 170, details: 'nested states', rows: [] },
          { id: Utils.id('node'), name: 'Final', type: 'final', x: 940, y: 170, details: '', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, label: 'submit', guard: '', type: 'transition', bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, label: 'approve', guard: 'amount > 0', type: 'transition', bendX: null, bendY: null },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, label: 'close', guard: '', type: 'transition', bendX: null, bendY: null }
        ]
      }),
      roadmap: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Acquisition Growth', type: 'objective', x: 120, y: 120, details: 'North-star objective', timebox: 'Q2 2026', release: 'R1', rows: [] },
          { id: Utils.id('node'), name: 'Onboarding Theme', type: 'theme', x: 420, y: 120, details: 'Activation funnel', timebox: 'Q2 2026', release: 'R1', rows: [] },
          { id: Utils.id('node'), name: 'Referral Program', type: 'initiative', x: 740, y: 120, details: 'Invite + reward', timebox: 'Q3 2026', release: 'R2', rows: [] },
          { id: Utils.id('node'), name: 'Launch Beta', type: 'milestone', x: 1060, y: 120, details: 'Beta release', timebox: 'Q3 2026', release: 'R2', rows: [] },
          { id: Utils.id('node'), name: 'Release R2', type: 'release', x: 1060, y: 300, details: 'General availability', timebox: 'Q3 2026', release: 'R2', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: 'drives' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'association', label: 'contains' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'association', label: 'targets' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 4, type: 'association', label: 'grouped in' }
        ],
        metadata: { roadmap: { granularity: 'quarter', start: '2026-04-01' } }
      }),
      'story-map': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Search Products', type: 'backbone', x: 140, y: 110, details: '', slice: 'MVP', rows: [] },
          { id: Utils.id('node'), name: 'Add To Cart', type: 'backbone', x: 430, y: 110, details: '', slice: 'MVP', rows: [] },
          { id: Utils.id('node'), name: 'Checkout', type: 'backbone', x: 720, y: 110, details: '', slice: 'MVP', rows: [] },
          { id: Utils.id('node'), name: 'Catalog Epic', type: 'epic', x: 140, y: 260, details: '', slice: 'MVP', rows: [] },
          { id: Utils.id('node'), name: 'Cart Epic', type: 'epic', x: 430, y: 260, details: '', slice: 'R1', rows: [] },
          { id: Utils.id('node'), name: 'Payment Epic', type: 'epic', x: 720, y: 260, details: '', slice: 'R1', rows: [] },
          { id: Utils.id('node'), name: 'Filter by category', type: 'story', x: 140, y: 410, details: '', slice: 'MVP', rows: [] },
          { id: Utils.id('node'), name: 'Apply discount coupon', type: 'story', x: 430, y: 410, details: '', slice: 'R1', rows: [] },
          { id: Utils.id('node'), name: '3D secure payment', type: 'story', x: 720, y: 410, details: '', slice: 'R2', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 3, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 6, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 4, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 7, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 5, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 5, targetIndex: 8, type: 'association', label: '' }
        ],
        metadata: { storyMap: { slices: ['MVP', 'R1', 'R2'] } }
      }),
      'impact-map': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Increase Conversion', type: 'goal', x: 540, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'New Customer', type: 'actor', x: 260, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Product Manager', type: 'actor', x: 260, y: 300, details: '', rows: [] },
          { id: Utils.id('node'), name: 'More completed checkouts', type: 'impact', x: 800, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Reduced checkout drop-off', type: 'impact', x: 800, y: 300, details: '', rows: [] },
          { id: Utils.id('node'), name: 'One-page checkout', type: 'deliverable', x: 1100, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Guest checkout', type: 'deliverable', x: 1100, y: 300, details: '', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 4, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 5, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 6, type: 'association', label: '' }
        ]
      }),
      wbs: () => ({
        nodes: [
          { id: Utils.id('node'), name: '1 CRM Transformation', type: 'deliverable', x: 200, y: 120, details: '', rows: [] },
          { id: Utils.id('node'), name: '1.1 Platform Setup', type: 'work-package', x: 520, y: 220, details: '', rows: [] },
          { id: Utils.id('node'), name: '1.2 Migration', type: 'work-package', x: 520, y: 340, details: '', rows: [] },
          { id: Utils.id('node'), name: '1.1.1 Provision Infra', type: 'task', x: 860, y: 200, details: '', rows: [] },
          { id: Utils.id('node'), name: '1.2.1 Data Backfill', type: 'task', x: 860, y: 360, details: '', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 4, type: 'association', label: '' }
        ],
        metadata: { wbs: { collapsed: [] } }
      }),
      gantt: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Discovery', type: 'phase', x: 100, y: 120, details: '', startDate: '2026-03-01', endDate: '2026-03-12', duration: 12, milestone: false, rows: [] },
          { id: Utils.id('node'), name: 'Build MVP', type: 'task', x: 100, y: 210, details: '', startDate: '2026-03-13', endDate: '2026-04-08', duration: 27, milestone: false, rows: [] },
          { id: Utils.id('node'), name: 'Go-Live', type: 'milestone', x: 100, y: 300, details: '', startDate: '2026-04-10', endDate: '2026-04-10', duration: 1, milestone: true, rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'dependency', label: 'FS' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'dependency', label: 'FS' }
        ],
        metadata: { gantt: { start: '2026-03-01', end: '2026-04-30' } }
      }),
      'pert-cpm': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'A', type: 'activity', x: 180, y: 180, details: 'Kickoff', duration: 3, rows: [] },
          { id: Utils.id('node'), name: 'B', type: 'activity', x: 450, y: 120, details: 'Design', duration: 5, rows: [] },
          { id: Utils.id('node'), name: 'C', type: 'activity', x: 450, y: 280, details: 'Infrastructure', duration: 4, rows: [] },
          { id: Utils.id('node'), name: 'D', type: 'activity', x: 760, y: 200, details: 'Implementation', duration: 6, rows: [] },
          { id: Utils.id('node'), name: 'E', type: 'milestone', x: 1040, y: 200, details: 'Release', duration: 1, rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'dependency', label: '' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'dependency', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'dependency', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'dependency', label: '' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 4, type: 'critical', label: '' }
        ]
      }),
      'c4-context': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Customer', type: 'person', x: 120, y: 200, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Payment System', type: 'system', x: 480, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Bank API', type: 'external-system', x: 850, y: 200, details: '', rows: [] }
        ],
        edges: [{ id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'relation', label: 'uses' }, { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'dependency', label: 'calls' }]
      }),
      'c4-container': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Web App', type: 'container', x: 140, y: 180, details: 'React', rows: [] },
          { id: Utils.id('node'), name: 'API', type: 'container', x: 460, y: 180, details: 'Node.js', rows: [] },
          { id: Utils.id('node'), name: 'Payment DB', type: 'database', x: 780, y: 180, details: 'PostgreSQL', rows: [] }
        ],
        edges: [{ id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'relation', label: 'HTTPS' }, { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'dependency', label: 'SQL' }]
      }),
      'c4-component': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Order Controller', type: 'component', x: 160, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Payment Service', type: 'component', x: 490, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Gateway Client', type: 'interface', x: 840, y: 180, details: '', rows: [] }
        ],
        edges: [{ id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'relation', label: 'invoke' }, { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'dependency', label: 'adapter' }]
      }),
      'c4-deployment': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'K8s Cluster', type: 'deployment-node', x: 120, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Payment API Pod', type: 'container-instance', x: 500, y: 180, details: '', rows: [] },
          { id: Utils.id('node'), name: 'Managed DB', type: 'infrastructure', x: 860, y: 180, details: '', rows: [] }
        ],
        edges: [{ id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'relation', label: 'hosts' }, { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'dependency', label: 'connects' }]
      }),
      'uml-class': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'OrderService', type: 'class', x: 120, y: 140, details: '+ createOrder()\n+ cancelOrder()\n- validateCart()', rows: [] },
          { id: Utils.id('node'), name: 'PaymentGateway', type: 'interface', x: 480, y: 140, details: '+ authorize(amount)\n+ capture(txnId)\n+ refund(txnId)', rows: [] },
          { id: Utils.id('node'), name: 'Order', type: 'class', x: 120, y: 360, details: '- orderId: string\n- items: Item[]\n- total: decimal\n+ getTotal(): decimal', rows: [] },
          { id: Utils.id('node'), name: 'PaymentResult', type: 'class', x: 480, y: 360, details: '- success: boolean\n- transactionId: string\n- errorMessage: string', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: 'uses' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'composition', label: 'creates' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'association', label: 'returns' }
        ]
      }),
      'customer-journey': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Yeni Musteri', type: 'persona', x: 100, y: 80, details: 'Hedef kitle segmenti', rows: [] },
          { id: Utils.id('node'), name: 'Kesfet', type: 'stage', x: 100, y: 230, details: 'Reklam / arama motoru', rows: [] },
          { id: Utils.id('node'), name: 'Degerlendirme', type: 'stage', x: 380, y: 230, details: 'Fiyat karsilastirma', rows: [] },
          { id: Utils.id('node'), name: 'Satin Alma', type: 'stage', x: 660, y: 230, details: 'Checkout sureci', rows: [] },
          { id: Utils.id('node'), name: 'Destek', type: 'stage', x: 940, y: 230, details: 'Satis sonrasi destek', rows: [] },
          { id: Utils.id('node'), name: 'Web Sitesi', type: 'touchpoint', x: 100, y: 400, details: 'Ana etkilesim kanali', rows: [] },
          { id: Utils.id('node'), name: 'Uzun bekleme suresi', type: 'pain', x: 660, y: 400, details: 'Checkout 3+ adim', rows: [] },
          { id: Utils.id('node'), name: 'Tek tikla odeme', type: 'opportunity', x: 940, y: 400, details: 'Conversion artisi', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 4, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 5, type: 'association', label: 'kanal' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 6, type: 'association', label: 'sorun' },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 7, type: 'association', label: 'firsat' }
        ]
      }),
      'service-blueprint': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Urun Sec', type: 'customer-action', x: 120, y: 100, details: 'Musteri web sitesinde urun secer', rows: [] },
          { id: Utils.id('node'), name: 'Odeme Yap', type: 'customer-action', x: 440, y: 100, details: 'Kredi karti ile odeme', rows: [] },
          { id: Utils.id('node'), name: 'Sepet Gorunumu', type: 'frontstage', x: 120, y: 260, details: 'Sepet sayfasi UI', rows: [] },
          { id: Utils.id('node'), name: 'Odeme Formu', type: 'frontstage', x: 440, y: 260, details: 'PCI uyumlu form', rows: [] },
          { id: Utils.id('node'), name: 'Stok Kontrol', type: 'backstage', x: 120, y: 420, details: 'Envanter servisi', rows: [] },
          { id: Utils.id('node'), name: 'Odeme Isleme', type: 'backstage', x: 440, y: 420, details: 'Payment gateway entegrasyonu', rows: [] },
          { id: Utils.id('node'), name: 'ERP Sistemi', type: 'support', x: 280, y: 560, details: 'Siparis ve stok yonetimi', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'association', label: 'goeruer' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'association', label: 'kullanir' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 4, type: 'association', label: 'tetikler' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 5, type: 'association', label: 'baslatir' },
          { id: Utils.id('edge'), sourceIndex: 4, targetIndex: 6, type: 'association', label: 'sorgular' },
          { id: Utils.id('edge'), sourceIndex: 5, targetIndex: 6, type: 'association', label: 'gunceller' }
        ]
      }),
      vsm: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Siparis Alma', type: 'step', x: 100, y: 160, details: 'CT: 5 dk / LT: 30 dk', rows: [] },
          { id: Utils.id('node'), name: 'Stok Kontrol', type: 'step', x: 380, y: 160, details: 'CT: 2 dk / LT: 60 dk', rows: [] },
          { id: Utils.id('node'), name: 'Paketleme', type: 'step', x: 660, y: 160, details: 'CT: 10 dk / LT: 15 dk', rows: [] },
          { id: Utils.id('node'), name: 'Kargo', type: 'step', x: 940, y: 160, details: 'CT: 3 dk / LT: 1440 dk', rows: [] },
          { id: Utils.id('node'), name: 'Bekleme Kuyrugu', type: 'queue', x: 240, y: 340, details: '25 dk bekleme', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'association', label: '' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 4, type: 'association', label: 'kuyruk' }
        ]
      }),
      sipoc: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'Tedarikci A', type: 'supplier', x: 100, y: 160, details: 'Hammadde tedarikci', rows: [] },
          { id: Utils.id('node'), name: 'Hammadde', type: 'input', x: 340, y: 160, details: 'Uretim girdisi', rows: [] },
          { id: Utils.id('node'), name: 'Uretim Sureci', type: 'process', x: 580, y: 160, details: 'Ana donusum', rows: [] },
          { id: Utils.id('node'), name: 'Bitmiş Urun', type: 'output', x: 820, y: 160, details: 'Nihai cikti', rows: [] },
          { id: Utils.id('node'), name: 'Son Kullanici', type: 'customer', x: 1060, y: 160, details: 'Hedef musteri', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'association', label: 'saglar' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'association', label: 'beslenir' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'association', label: 'uretir' },
          { id: Utils.id('edge'), sourceIndex: 3, targetIndex: 4, type: 'association', label: 'teslim' }
        ]
      }),
      'cloud-topology': () => ({
        nodes: [
          { id: Utils.id('node'), name: 'VPC', type: 'network', x: 100, y: 100, details: '10.0.0.0/16', rows: [] },
          { id: Utils.id('node'), name: 'ALB', type: 'gateway', x: 100, y: 280, details: 'Application Load Balancer', rows: [] },
          { id: Utils.id('node'), name: 'App Server', type: 'service', x: 400, y: 280, details: 'ECS / K8s pod', rows: [] },
          { id: Utils.id('node'), name: 'PostgreSQL', type: 'database', x: 700, y: 280, details: 'RDS primary', rows: [] },
          { id: Utils.id('node'), name: 'Redis', type: 'queue', x: 700, y: 440, details: 'Cache / session store', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'network-flow', label: 'ingress' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 2, type: 'network-flow', label: 'route' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 3, type: 'dependency', label: 'reads/writes' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 4, type: 'dependency', label: 'cache' }
        ]
      }),
      microservice: () => ({
        nodes: [
          { id: Utils.id('node'), name: 'API Gateway', type: 'gateway', x: 100, y: 220, details: 'Rate limiting, auth', rows: [] },
          { id: Utils.id('node'), name: 'Order Service', type: 'service', x: 400, y: 120, details: 'Siparis yonetimi', rows: [] },
          { id: Utils.id('node'), name: 'Payment Service', type: 'service', x: 400, y: 340, details: 'Odeme isleme', rows: [] },
          { id: Utils.id('node'), name: 'Order DB', type: 'database', x: 700, y: 120, details: 'PostgreSQL', rows: [] },
          { id: Utils.id('node'), name: 'Payment DB', type: 'database', x: 700, y: 340, details: 'PostgreSQL', rows: [] },
          { id: Utils.id('node'), name: 'Event Bus', type: 'event-bus', x: 400, y: 500, details: 'Kafka / RabbitMQ', rows: [] }
        ],
        edges: [
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 1, type: 'sync', label: 'REST' },
          { id: Utils.id('edge'), sourceIndex: 0, targetIndex: 2, type: 'sync', label: 'REST' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 3, type: 'data-flow', label: 'CRUD' },
          { id: Utils.id('edge'), sourceIndex: 2, targetIndex: 4, type: 'data-flow', label: 'CRUD' },
          { id: Utils.id('edge'), sourceIndex: 1, targetIndex: 5, type: 'async', label: 'OrderCreated' },
          { id: Utils.id('edge'), sourceIndex: 5, targetIndex: 2, type: 'async', label: 'ProcessPayment' }
        ]
      })
    };

    function ensureModuleMetadata() {
      const state = selectors.moduleState();
      if (!state.metadata || typeof state.metadata !== 'object') state.metadata = {};
      if (isERDMode()) {
        if (!state.metadata.erdView) state.metadata.erdView = 'physical';
      }
      if (isDFDMode()) {
        if (!state.metadata.dfd || typeof state.metadata.dfd !== 'object') state.metadata.dfd = {};
        if (!state.metadata.dfd.viewMode) state.metadata.dfd.viewMode = 'logical';
        if (!state.metadata.dfd.levelMode) state.metadata.dfd.levelMode = 'context';
        if (!('focusProcessId' in state.metadata.dfd)) state.metadata.dfd.focusProcessId = '';
      }
      if (store.current === 'data-dictionary') {
        if (!state.metadata.dictionary || typeof state.metadata.dictionary !== 'object') {
          state.metadata.dictionary = {
            columns: ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'],
            rows: []
          };
        }
      }
      if (store.current === 'data-lineage') {
        const styles = ensureStyleMetadata();
        styles.typeEdge = {
          ...styles.typeEdge,
          read: { stroke: '#2563eb', markerColor: '#2563eb', dash: '' },
          write: { stroke: '#0f766e', markerColor: '#0f766e', dash: '' },
          transform: { stroke: '#7c3aed', markerColor: '#7c3aed', dash: '4 4' },
          consume: { stroke: '#ea580c', markerColor: '#ea580c', dash: '' }
        };
      }
      if (store.current === 'roadmap') {
        if (!state.metadata.roadmap || typeof state.metadata.roadmap !== 'object') {
          state.metadata.roadmap = { granularity: 'quarter', start: '2026-01-01' };
        }
      }
      if (store.current === 'story-map') {
        if (!state.metadata.storyMap || typeof state.metadata.storyMap !== 'object') {
          state.metadata.storyMap = { slices: ['MVP', 'R1', 'R2'] };
        }
      }
      if (store.current === 'wbs') {
        if (!state.metadata.wbs || typeof state.metadata.wbs !== 'object') {
          state.metadata.wbs = { collapsed: [] };
        }
      }
      if (store.current === 'gantt') {
        if (!state.metadata.gantt || typeof state.metadata.gantt !== 'object') {
          state.metadata.gantt = { start: '2026-01-01', end: '2026-12-31' };
        }
      }
    }

    function getERDViewMode() {
      ensureModuleMetadata();
      return selectors.moduleState().metadata.erdView || 'physical';
    }

    function getDFDConfig() {
      ensureModuleMetadata();
      return selectors.moduleState().metadata.dfd;
    }

    function getVisibleGraph() {
      const nodes = selectors.nodes();
      let visibleNodes = nodes;
      if (isDFDMode()) {
        const cfg = getDFDConfig();
        const level = cfg.levelMode;
        if (level === 'context') {
          visibleNodes = nodes.filter((n) => Number(n.dfdLevel || 0) === 0);
        } else if (level === 'level1') {
          visibleNodes = cfg.focusProcessId
            ? nodes.filter((n) => Number(n.dfdLevel || 0) === 1 && String(n.parentProcessId || '') === String(cfg.focusProcessId))
            : nodes.filter((n) => Number(n.dfdLevel || 0) <= 1);
        } else if (level === 'level2') {
          visibleNodes = cfg.focusProcessId
            ? nodes.filter((n) => Number(n.dfdLevel || 0) === 2 && String(n.parentProcessId || '') === String(cfg.focusProcessId))
            : nodes.filter((n) => Number(n.dfdLevel || 0) <= 2);
        }
      }
      if (store.current === 'wbs') {
        const collapsed = new Set(selectors.moduleState().metadata?.wbs?.collapsed || []);
        if (collapsed.size) {
          const hidden = new Set();
          const children = new Map(nodes.map((n) => [n.id, []]));
          selectors.edges().forEach((e) => {
            if (children.has(e.source)) children.get(e.source).push(e.target);
          });
          const walk = (id) => {
            (children.get(id) || []).forEach((childId) => {
              if (!hidden.has(childId)) {
                hidden.add(childId);
                walk(childId);
              }
            });
          };
          collapsed.forEach((id) => walk(id));
          visibleNodes = visibleNodes.filter((n) => !hidden.has(n.id));
        }
      }
      const nodeSet = new Set(visibleNodes.map((n) => n.id));
      const visibleEdges = selectors.edges().filter((e) => nodeSet.has(e.source) && nodeSet.has(e.target));
      return { nodes: visibleNodes, edges: visibleEdges };
    }

    function buildDataDictionaryRows(nodesSource = selectors.nodes()) {
      const safeNodes = Array.isArray(nodesSource) ? nodesSource : [];
      return safeNodes.flatMap((node) =>
        (node.rows || []).map((row) => ({
          table: node.name,
          schema: node.schema || 'public',
          field: row.name,
          type: row.type || '',
          pk: row.isPk ? 'Y' : '',
          fk: row.isFk ? 'Y' : '',
          uq: row.isUq ? 'Y' : '',
          nn: row.isNn ? 'Y' : '',
          idx: row.isIdx ? 'Y' : '',
          defaultVal: row.defaultVal || ''
        }))
      );
    }

    function generateDataDictionaryFromERD() {
      const dictionaryState = store.modules['data-dictionary'];
      const erdState = store.modules.erd;
      if (!dictionaryState) return;
      const rows = buildDataDictionaryRows(erdState?.nodes || []);
      dictionaryState.nodes = rows.map((item, index) => ({
        id: Utils.id('node'),
        name: `${item.table}.${item.field}`,
        type: 'column-meta',
        schema: item.schema,
        details: `type=${item.type}; PK=${item.pk}; FK=${item.fk}; UQ=${item.uq}; NN=${item.nn}; IDX=${item.idx}; DEFAULT=${item.defaultVal}`,
        x: 120 + (index % 4) * 310,
        y: 120 + Math.floor(index / 4) * 120,
        rows: []
      }));
      dictionaryState.edges = [];
      dictionaryState.groups = [];
      dictionaryState.annotations = [];
      dictionaryState.metadata = {
        ...dictionaryState.metadata,
        generatedFrom: 'erd',
        generatedAt: new Date().toISOString(),
        dictionary: {
          columns: ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'],
          rows: rows.map((r) => ({ ...r, description: '' }))
        }
      };
    }

    function ensureDictionaryState() {
      const state = selectors.moduleState();
      if (store.current !== 'data-dictionary') return null;
      if (!state.metadata || typeof state.metadata !== 'object') state.metadata = {};
      if (!state.metadata.dictionary || typeof state.metadata.dictionary !== 'object') {
        state.metadata.dictionary = {
          columns: ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'],
          rows: []
        };
      }
      if (!Array.isArray(state.metadata.dictionary.columns) || !state.metadata.dictionary.columns.length) {
        state.metadata.dictionary.columns = ['table', 'field', 'type', 'description', 'pk', 'fk', 'uq', 'nn', 'idx', 'defaultVal'];
      }
      if (!Array.isArray(state.metadata.dictionary.rows)) state.metadata.dictionary.rows = [];
      return state.metadata.dictionary;
    }

    function exportDictionaryCsv() {
      const dict = ensureDictionaryState();
      if (!dict) return;
      const cols = dict.columns;
      const esc = (val) => {
        const text = String(val ?? '');
        if (text.includes(',') || text.includes('"') || text.includes('\n')) return `"${text.replaceAll('"', '""')}"`;
        return text;
      };
      const header = cols.map(esc).join(',');
      const rows = dict.rows.map((row) => cols.map((col) => esc(row[col] ?? '')).join(','));
      const csvText = [header, ...rows].join('\n');
      downloadBlob(`\uFEFF${csvText}`, 'data-dictionary.csv', 'text/csv;charset=utf-8');
    }

    function importDictionaryCsv(csvText) {
      const dict = ensureDictionaryState();
      if (!dict) return;
      const lines = String(csvText || '').split(/\r?\n/).filter((line) => line.trim());
      if (lines.length < 1) throw new Error('CSV bos.');
      const header = Utils.parseCSVLine(lines[0]).map((h) => String(h || '').replace(/^\uFEFF/, '').trim()).filter(Boolean);
      if (!header.length) throw new Error('CSV header bulunamadi.');
      dict.columns = header;
      dict.rows = lines.slice(1).map((line) => {
        const cells = Utils.parseCSVLine(line);
        const row = {};
        header.forEach((col, idx) => { row[col] = String(cells[idx] ?? ''); });
        return row;
      });
    }

    function applyDictionaryToERD() {
      const dictionaryState = store.modules['data-dictionary'];
      const erdState = store.modules.erd;
      const dict = dictionaryState?.metadata?.dictionary;
      if (!dict || !Array.isArray(dict.rows)) {
        Utils.toast('Dictionary verisi bulunamadı.', 'warning');
        return;
      }
      const tableMap = new Map((erdState.nodes || []).map((n) => [String(n.name || '').toLowerCase(), n]));
      let applied = 0;
      dict.rows.forEach((row) => {
        const table = String(row.table || '').trim().toLowerCase();
        const field = String(row.field || '').trim().toLowerCase();
        if (!table || !field) return;
        const node = tableMap.get(table);
        if (!node) return;
        const targetRow = (node.rows || []).find((r) => String(r.name || '').trim().toLowerCase() === field);
        if (!targetRow) return;
        if (row.type) targetRow.type = String(row.type);
        targetRow.isPk = String(row.pk || '').toUpperCase() === 'Y';
        targetRow.isFk = String(row.fk || '').toUpperCase() === 'Y';
        targetRow.isUq = String(row.uq || '').toUpperCase() === 'Y';
        targetRow.isNn = String(row.nn || '').toUpperCase() === 'Y';
        targetRow.isIdx = String(row.idx || '').toUpperCase() === 'Y';
        targetRow.defaultVal = String(row.defaultVal || targetRow.defaultVal || '');
        targetRow.description = String(row.description || targetRow.description || '');
        applied += 1;
      });
      if (!applied) {
        Utils.toast('Dictionary -> ERD apply için eşleşen tablo/alan bulunamadı.', 'warning');
      }
    }

    function toDateValue(raw) {
      if (!raw) return null;
      const dt = new Date(raw);
      if (Number.isNaN(dt.getTime())) return null;
      return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
    }

    function fmtDate(value) {
      const dt = toDateValue(value);
      if (!dt) return '';
      return dt.toISOString().slice(0, 10);
    }

    function daysBetween(start, end) {
      const s = toDateValue(start);
      const e = toDateValue(end);
      if (!s || !e) return 0;
      return Math.round((e.getTime() - s.getTime()) / 86400000) + 1;
    }

    function normalizeGanttNode(node) {
      if (store.current !== 'gantt') return;
      const start = fmtDate(node.startDate) || fmtDate(selectors.moduleState().metadata?.gantt?.start) || '2026-01-01';
      const end = fmtDate(node.endDate) || start;
      node.startDate = start;
      node.endDate = end >= start ? end : start;
      const computed = daysBetween(node.startDate, node.endDate);
      node.duration = Number(node.duration || 0) > 0 ? Number(node.duration) : Math.max(1, computed);
      node.milestone = node.type === 'milestone' || Boolean(node.milestone);
      if (node.milestone) {
        node.duration = 1;
        node.endDate = node.startDate;
      }
    }

    function exportGanttCsv() {
      if (store.current !== 'gantt') return;
      const cols = ['name', 'type', 'startDate', 'endDate', 'duration', 'milestone', 'details'];
      const esc = (val) => {
        const text = String(val ?? '');
        if (text.includes(',') || text.includes('"') || text.includes('\n')) return `"${text.replaceAll('"', '""')}"`;
        return text;
      };
      const lines = selectors.nodes().map((node) => {
        normalizeGanttNode(node);
        return cols.map((col) => esc(node[col] ?? '')).join(',');
      });
      downloadBlob([cols.join(','), ...lines].join('\n'), 'gantt-tasks.csv', 'text/csv;charset=utf-8');
    }

    function importGanttCsv(text) {
      if (store.current !== 'gantt') return;
      const lines = String(text || '').split(/\r?\n/).filter((line) => line.trim());
      if (!lines.length) throw new Error('CSV bos.');
      const header = Utils.parseCSVLine(lines[0]).map((h) => String(h || '').trim());
      const required = ['name', 'type', 'startDate', 'endDate'];
      if (!required.every((key) => header.includes(key))) throw new Error('Gantt CSV icin name,type,startDate,endDate gerekli.');
      const nodes = lines.slice(1).map((line, idx) => {
        const cells = Utils.parseCSVLine(line);
        const rec = {};
        header.forEach((key, colIdx) => { rec[key] = String(cells[colIdx] ?? ''); });
        const node = {
          id: Utils.id('node'),
          name: rec.name || `Task ${idx + 1}`,
          type: rec.type || 'task',
          details: rec.details || '',
          x: 100,
          y: 110 + idx * 84,
          startDate: rec.startDate || '',
          endDate: rec.endDate || '',
          duration: Number(rec.duration || 0) || 0,
          milestone: ['y', 'yes', 'true', '1'].includes(String(rec.milestone || '').toLowerCase()),
          rows: []
        };
        normalizeGanttNode(node);
        return node;
      });
      selectors.moduleState().nodes = nodes;
      selectors.moduleState().edges = [];
      historyStore.push();
      render.all();
    }

    function analyzePert() {
      if (store.current !== 'pert-cpm') return { hasCycle: false, nodeStats: new Map(), criticalNodes: new Set(), criticalEdges: new Set() };
      const nodes = selectors.nodes();
      const edges = selectors.edges();
      const nodeById = new Map(nodes.map((n) => [n.id, n]));
      const out = new Map(nodes.map((n) => [n.id, []]));
      const inc = new Map(nodes.map((n) => [n.id, []]));
      edges.forEach((e) => {
        if (!nodeById.has(e.source) || !nodeById.has(e.target)) return;
        out.get(e.source).push(e.target);
        inc.get(e.target).push(e.source);
      });

      const indeg = new Map(nodes.map((n) => [n.id, inc.get(n.id).length]));
      const queue = [];
      indeg.forEach((v, k) => { if (!v) queue.push(k); });
      const topo = [];
      while (queue.length) {
        const id = queue.shift();
        topo.push(id);
        out.get(id).forEach((to) => {
          indeg.set(to, indeg.get(to) - 1);
          if (indeg.get(to) === 0) queue.push(to);
        });
      }
      const hasCycle = topo.length !== nodes.length;

      const stats = new Map(nodes.map((n) => [n.id, { es: 0, ef: 0, ls: 0, lf: 0, slack: 0, duration: Math.max(1, Number(n.duration || 1)) }]));
      if (hasCycle) return { hasCycle: true, nodeStats: stats, criticalNodes: new Set(), criticalEdges: new Set() };

      topo.forEach((id) => {
        const pred = inc.get(id);
        const es = pred.length ? Math.max(...pred.map((p) => stats.get(p).ef)) : 0;
        const st = stats.get(id);
        st.es = es;
        st.ef = es + st.duration;
      });
      const projectEnd = Math.max(0, ...topo.map((id) => stats.get(id).ef));
      [...topo].reverse().forEach((id) => {
        const succ = out.get(id);
        const st = stats.get(id);
        const lf = succ.length ? Math.min(...succ.map((s) => stats.get(s).ls)) : projectEnd;
        st.lf = lf;
        st.ls = lf - st.duration;
        st.slack = st.ls - st.es;
      });

      const criticalNodes = new Set([...stats.entries()].filter(([, s]) => Math.abs(s.slack) < 0.0001).map(([id]) => id));
      const criticalEdges = new Set();
      edges.forEach((e) => {
        if (criticalNodes.has(e.source) && criticalNodes.has(e.target)) {
          const s = stats.get(e.source);
          const t = stats.get(e.target);
          if (Math.abs(s.ef - t.es) < 0.0001) criticalEdges.add(e.id);
        }
      });
      return { hasCycle: false, nodeStats: stats, criticalNodes, criticalEdges, projectEnd };
    }

function getNodeTypeOptions(mode = store.current) {
  return getNodeTypeOptionsDef(mode);
}

function getEdgeTypeOptions(mode = store.current) {
  return getEdgeTypeOptionsDef(mode);
}

    function refreshEdgeTypeControls() {
      const options = getEdgeTypeOptions();
      const html = options.map((item) => `<option value="${Utils.escape(item.value)}">${Utils.escape(item.label)}</option>`).join('');
      DOM.relUmlType.innerHTML = html;
      DOM.edgeType.innerHTML = html;
    }

    function ensurePositions(nodes) {
      let idx = 0;
      nodes.forEach((node) => {
        if (!node.id) node.id = Utils.id('node');
        if (!Number.isFinite(node.x)) node.x = CONFIG.defaultNodeX + (idx % 3) * 340;
        if (!Number.isFinite(node.y)) node.y = CONFIG.defaultNodeY + Math.floor(idx / 3) * 240;
        if (!Array.isArray(node.rows)) node.rows = [];
        node.rows.forEach((row) => {
          if (!row.id) row.id = Utils.id('row');
          row.name = String(row.name || '').trim() || 'column';
          row.type = String(row.type || 'varchar(255)');
          row.isPk = Boolean(row.isPk);
          row.isFk = Boolean(row.isFk);
          row.isNn = Boolean(row.isNn);
          row.isUq = Boolean(row.isUq);
          row.isIdx = Boolean(row.isIdx);
          row.defaultVal = String(row.defaultVal || '');
        });
        idx += 1;
      });
    }

    const validator = {
      clean() {
        const nodeIdSet = new Set(selectors.nodes().map((node) => node.id));
        selectors.moduleState().edges = selectors.edges().filter((edge) => {
          if (!nodeIdSet.has(edge.source) || !nodeIdSet.has(edge.target)) return false;
          if (!isERDMode()) return true;
          const sourceNode = selectors.findNode(edge.source);
          const targetNode = selectors.findNode(edge.target);
          if (!sourceNode || !targetNode) return false;
          if (edge.sourceCol && !sourceNode.rows.some((row) => row.id === edge.sourceCol)) return false;
          if (edge.targetCol && !targetNode.rows.some((row) => row.id === edge.targetCol)) return false;
          return true;
        });
      }
    };

    const persistence = {
  key(module) {
    return persistenceManager.key(module);
  },
  save(module = store.current) {
    persistenceManager.saveModule(module, store.modules[module]);
  },
  load(module = store.current) {
    const loaded = persistenceManager.loadModule(module);
    if (!loaded) return false;
    const state = store.modules[module];
    state.nodes = loaded.nodes;
    state.edges = loaded.edges;
    state.groups = loaded.groups;
    state.annotations = loaded.annotations;
    state.metadata = loaded.metadata;
    ensurePositions(state.nodes);
    state.zoom = loaded.zoom;
    state.panX = loaded.panX;
    state.panY = loaded.panY;
    state.history = [];
    state.historyIndex = -1;
    state.dirty = false;
    historyStore.push(module);
    state.dirty = false;
    return true;
  }
};

const historyImpl = new HistoryManager({
  store,
  selectors,
  persistence: persistenceManager,
  deepClone: Utils.deepClone,
  ensurePositions,
  onAfterApply: () => render.all()
});

const historyStore = {
  snapshot(module = store.current) { return historyImpl.snapshot(module); },
  push(module = store.current) { historyImpl.push(module); },
  apply(snapshot, module = store.current) { historyImpl.apply(snapshot, module); },
  undo() { historyImpl.undo(); },
  redo() { historyImpl.redo(); }
};

    function normalizeRef(value) {
      return String(value || '')
        .trim()
        .replace(/^["'`]+|["'`]+$/g, '')
        .replace(/\s+/g, '_')
        .replace(/[^\w.]+/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_+|_+$/g, '');
    }

    function candidateRefs(value) {
      const raw = normalizeRef(value);
      if (!raw) return [];
      const set = new Set([raw, raw.toLowerCase(), raw.toUpperCase()]);
      if (raw.includes('.')) {
        const tail = raw.split('.').pop();
        set.add(tail);
        set.add(tail.toLowerCase());
        set.add(tail.toUpperCase());
      }
      return [...set];
    }

    function resolveNodeRef(ref) {
      if (!ref) return null;
      const candidates = candidateRefs(ref);
      if (!candidates.length) return null;
      return selectors.nodes().find((node) => {
        const id = normalizeRef(node.id);
        const name = normalizeRef(node.name);
        const nameUpper = name.toUpperCase();
        return candidates.some((c) => c === id || c === name || c === nameUpper);
      }) || null;
    }

    function resolveRowRef(node, ref) {
      if (!node || !ref) return null;
      const candidates = candidateRefs(ref);
      if (!candidates.length) return null;
      return node.rows.find((row) => {
        const id = normalizeRef(row.id);
        const name = normalizeRef(row.name);
        const nameLower = name.toLowerCase();
        return candidates.some((c) => c === id || c === name || c.toLowerCase() === nameLower);
      }) || null;
    }

    function inferEdgesFromForeignKeys(nodes) {
      const inferred = [];
      const norm = (v) => normalizeRef(v).toLowerCase();
      const findPk = (node, fkName) => {
        const fkNorm = norm(fkName);
        const pks = (node.rows || []).filter((row) => row.isPk);
        for (const pk of pks) {
          const pkNorm = norm(pk.name);
          const tableNorm = norm(node.name);
          if (fkNorm === pkNorm) return pk;
          if (fkNorm === `${tableNorm}_${pkNorm}`) return pk;
          if (pkNorm === 'id' && fkNorm === `${tableNorm}_id`) return pk;
        }
        return null;
      };

      nodes.forEach((source) => {
        (source.rows || []).filter((row) => row.isFk).forEach((fkRow) => {
          let bestTarget = null;
          let bestPk = null;
          for (const target of nodes) {
            if (target.id === source.id) continue;
            const pk = findPk(target, fkRow.name);
            if (!pk) continue;
            bestTarget = target;
            bestPk = pk;
            break;
          }
          if (!bestTarget || !bestPk) return;
          inferred.push({
            source: source.id,
            target: bestTarget.id,
            sourceCol: fkRow.id,
            targetCol: bestPk.id,
            startCard: 'N-req',
            endCard: '1-req',
            label: '',
            type: 'association'
          });
        });
      });

      return inferred;
    }

    function inferLineageEdges(nodes) {
      const source = nodes.filter((node) => String(node.type || '') === 'source-system');
      const transforms = nodes.filter((node) => String(node.type || '') === 'transform');
      const targets = nodes.filter((node) => ['datastore', 'consumer'].includes(String(node.type || '')));
      if (!source.length || !transforms.length || !targets.length) return [];

      const inferred = [];
      source.forEach((src) => {
        const transform = transforms[0];
        inferred.push({
          source: src.id,
          target: transform.id,
          type: 'read',
          label: `read ${src.name || ''}`.trim(),
          bendX: null,
          bendY: null
        });
      });
      transforms.forEach((tr) => {
        targets.forEach((target, idx) => {
          inferred.push({
            source: tr.id,
            target: target.id,
            type: target.type === 'consumer' ? 'consume' : 'write',
            label: target.type === 'consumer' ? 'consume' : (idx === 0 ? 'write' : 'publish'),
            bendX: null,
            bendY: null
          });
        });
      });
      return inferred;
    }
    function hasAIOperations(ops) {
      if (!ops || typeof ops !== 'object') return false;
      return Boolean(
        ops.clearAll ||
        (Array.isArray(ops.deleteNodes) && ops.deleteNodes.length) ||
        (Array.isArray(ops.deleteRows) && ops.deleteRows.length) ||
        (Array.isArray(ops.deleteEdges) && ops.deleteEdges.length)
      );
    }

    function applyAIOperations(ops) {
      if (!hasAIOperations(ops)) return false;
      const state = selectors.moduleState();
      let changed = false;

      if (ops.clearAll) {
        state.nodes = [];
        state.edges = [];
        state.groups = [];
        state.annotations = [];
        state.metadata = {};
        return true;
      }

      const removeNodeByRef = (ref) => {
        const node = resolveNodeRef(ref);
        if (!node) return;
        const beforeNodes = state.nodes.length;
        const beforeEdges = state.edges.length;
        state.nodes = state.nodes.filter((item) => item.id !== node.id);
        state.edges = state.edges.filter((edge) => edge.source !== node.id && edge.target !== node.id);
        changed = changed || state.nodes.length !== beforeNodes || state.edges.length !== beforeEdges;
      };

      const removeRowByRef = (tableRef, rowRef) => {
        const node = resolveNodeRef(tableRef);
        if (!node) return;
        const row = resolveRowRef(node, rowRef);
        if (!row) return;
        const beforeRows = node.rows.length;
        const beforeEdges = state.edges.length;
        node.rows = node.rows.filter((item) => item.id !== row.id);
        state.edges = state.edges.filter((edge) =>
          !(edge.source === node.id && edge.sourceCol === row.id) &&
          !(edge.target === node.id && edge.targetCol === row.id)
        );
        changed = changed || node.rows.length !== beforeRows || state.edges.length !== beforeEdges;
      };

      const removeEdgeBySpec = (spec = {}) => {
        const sourceNode = spec.source ? resolveNodeRef(spec.source) : null;
        const targetNode = spec.target ? resolveNodeRef(spec.target) : null;
        const sourceRow = sourceNode && spec.sourceCol ? resolveRowRef(sourceNode, spec.sourceCol) : null;
        const targetRow = targetNode && spec.targetCol ? resolveRowRef(targetNode, spec.targetCol) : null;
        const sourceColId = sourceRow?.id || '';
        const targetColId = targetRow?.id || '';

        const before = state.edges.length;
        state.edges = state.edges.filter((edge) => {
          if (sourceNode && edge.source !== sourceNode.id) return true;
          if (targetNode && edge.target !== targetNode.id) return true;
          if (sourceColId && String(edge.sourceCol || '') !== sourceColId) return true;
          if (targetColId && String(edge.targetCol || '') !== targetColId) return true;
          if (spec.label && String(edge.label || '').toLowerCase() !== String(spec.label).toLowerCase()) return true;
          if (spec.type && String(edge.type || 'association').toLowerCase() !== String(spec.type).toLowerCase()) return true;
          return false;
        });
        changed = changed || state.edges.length !== before;
      };

      (Array.isArray(ops.deleteNodes) ? ops.deleteNodes : []).forEach(removeNodeByRef);
      (Array.isArray(ops.deleteRows) ? ops.deleteRows : []).forEach((item) => {
        if (!item || typeof item !== 'object') return;
        removeRowByRef(item.table, item.row);
      });
      (Array.isArray(ops.deleteEdges) ? ops.deleteEdges : []).forEach((item) => removeEdgeBySpec(item || {}));

      return changed;
    }

    function estimateNodeHeight(node) {
      if (isERDMode()) {
        const rowCount = Array.isArray(node?.rows) ? node.rows.length : 0;
        return 96 + (rowCount * 36) + 42;
      }
      return isUMLMode() ? 170 : 180;
    }

    function autoLayoutForAIMerge() {
      const nodes = selectors.nodes();
      if (!nodes.length) return;

      const allEdges = selectors.edges();
      const degree = new Map(nodes.map((node) => [node.id, 0]));
      allEdges.forEach((edge) => {
        degree.set(edge.source, (degree.get(edge.source) || 0) + 1);
        degree.set(edge.target, (degree.get(edge.target) || 0) + 1);
      });

      const ordered = nodes.slice().sort((a, b) => {
        const d = (degree.get(b.id) || 0) - (degree.get(a.id) || 0);
        if (d !== 0) return d;
        return String(a.name || '').localeCompare(String(b.name || ''));
      });

      if (isDFDMode()) {
        const byLevel = new Map([[0, []], [1, []], [2, []]]);
        ordered.forEach((node) => {
          const level = Math.max(0, Math.min(2, Number(node.dfdLevel || 0)));
          byLevel.get(level).push(node);
        });
        [0, 1, 2].forEach((level) => {
          const colX = 120 + level * 430;
          byLevel.get(level).forEach((node, idx) => {
            node.x = colX;
            node.y = 120 + idx * 210;
          });
        });
        allEdges.forEach((edge) => {
          edge.bendX = null;
          edge.bendY = null;
        });
        return;
      }

      if (store.current === 'uml-sequence') {
        ordered.forEach((node, idx) => {
          node.x = 120 + idx * 280;
          node.y = 90;
        });
        allEdges.forEach((edge, idx) => {
          edge.sequenceOrder = Number(edge.sequenceOrder || 0) || (idx + 1);
          edge.bendX = null;
          edge.bendY = null;
        });
        return;
      }

      if (store.current === 'roadmap') {
        const slotOrder = new Map();
        const parseSlot = (node) => {
          const raw = String(node.timebox || '').trim();
          if (!raw) return 0;
          const q = raw.match(/^Q([1-4])\s*(\d{4})$/i);
          if (q) return (Number(q[2]) * 10) + Number(q[1]);
          const d = toDateValue(raw);
          if (d) return (d.getFullYear() * 12) + d.getMonth();
          return 0;
        };
        ordered.forEach((n) => {
          const slot = parseSlot(n);
          if (!slotOrder.has(slot)) slotOrder.set(slot, slotOrder.size);
        });
        const rowByType = { objective: 0, theme: 1, initiative: 2, milestone: 3, release: 4 };
        ordered.forEach((node, idx) => {
          const slot = parseSlot(node);
          const col = slotOrder.get(slot) ?? (idx % 4);
          const row = rowByType[String(node.type || 'initiative')] ?? 2;
          node.x = 120 + col * 300;
          node.y = 110 + row * 120;
        });
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      if (store.current === 'story-map') {
        const backbone = ordered.filter((n) => n.type === 'backbone');
        const epics = ordered.filter((n) => n.type === 'epic');
        const stories = ordered.filter((n) => n.type === 'story');
        const releases = ordered.filter((n) => n.type === 'release');
        const slices = selectors.moduleState().metadata?.storyMap?.slices || ['MVP', 'R1', 'R2'];
        const sliceIndex = (slice) => {
          const idx = slices.findIndex((s) => String(s).toLowerCase() === String(slice || '').toLowerCase());
          return idx >= 0 ? idx : 0;
        };
        const placeRow = (list, y, gap = 280) => list.forEach((n, idx) => { n.x = 120 + idx * gap; n.y = y; });
        placeRow(backbone, 90);
        placeRow(epics, 250);
        stories.forEach((n, idx) => {
          n.x = 120 + idx * 280;
          n.y = 410 + sliceIndex(n.slice) * 100;
        });
        placeRow(releases, 560, 220);
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      if (store.current === 'impact-map') {
        const goals = ordered.filter((n) => n.type === 'goal');
        const actors = ordered.filter((n) => n.type === 'actor');
        const impacts = ordered.filter((n) => n.type === 'impact');
        const deliverables = ordered.filter((n) => n.type === 'deliverable');
        goals.forEach((n, idx) => { n.x = 520; n.y = 120 + idx * 170; });
        actors.forEach((n, idx) => { n.x = 180; n.y = 120 + idx * 150; });
        impacts.forEach((n, idx) => { n.x = 860; n.y = 120 + idx * 150; });
        deliverables.forEach((n, idx) => { n.x = 1180; n.y = 120 + idx * 150; });
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      if (store.current === 'wbs') {
        const children = new Map(ordered.map((n) => [n.id, []]));
        const incoming = new Map(ordered.map((n) => [n.id, 0]));
        allEdges.forEach((e) => {
          if (!children.has(e.source) || !children.has(e.target)) return;
          children.get(e.source).push(e.target);
          incoming.set(e.target, (incoming.get(e.target) || 0) + 1);
        });
        const roots = ordered.filter((n) => (incoming.get(n.id) || 0) === 0);
        const queue = roots.map((n) => ({ id: n.id, level: 0, prefix: String(roots.indexOf(n) + 1) }));
        const levelOffset = new Map();
        while (queue.length) {
          const cur = queue.shift();
          const node = selectors.findNode(cur.id);
          if (!node) continue;
          const level = cur.level;
          const idx = levelOffset.get(level) || 0;
          node.x = 130 + level * 320;
          node.y = 110 + idx * 120;
          levelOffset.set(level, idx + 1);
          if (!/^\d+(\.\d+)*/.test(String(node.name || ''))) node.name = `${cur.prefix} ${node.name}`;
          const next = children.get(cur.id) || [];
          next.forEach((id, childIdx) => queue.push({ id, level: level + 1, prefix: `${cur.prefix}.${childIdx + 1}` }));
        }
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      if (store.current === 'gantt') {
        ordered.forEach((node, idx) => {
          normalizeGanttNode(node);
          node.x = 100;
          node.y = 110 + idx * 84;
        });
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      if (store.current === 'pert-cpm') {
        const nodeById = new Map(ordered.map((n) => [n.id, n]));
        const indeg = new Map(ordered.map((n) => [n.id, 0]));
        const out = new Map(ordered.map((n) => [n.id, []]));
        allEdges.forEach((e) => {
          if (!nodeById.has(e.source) || !nodeById.has(e.target)) return;
          indeg.set(e.target, (indeg.get(e.target) || 0) + 1);
          out.get(e.source).push(e.target);
        });
        const queue = [];
        indeg.forEach((deg, id) => { if (!deg) queue.push(id); });
        const layers = new Map();
        while (queue.length) {
          const id = queue.shift();
          const layer = layers.get(id) || 0;
          out.get(id).forEach((to) => {
            layers.set(to, Math.max(layers.get(to) || 0, layer + 1));
            indeg.set(to, indeg.get(to) - 1);
            if (indeg.get(to) === 0) queue.push(to);
          });
        }
        const buckets = new Map();
        ordered.forEach((n) => {
          const layer = layers.get(n.id) || 0;
          if (!buckets.has(layer)) buckets.set(layer, []);
          buckets.get(layer).push(n);
        });
        [...buckets.entries()].forEach(([layer, items]) => {
          items.forEach((node, idx) => {
            node.x = 140 + layer * 300;
            node.y = 120 + idx * 140;
          });
        });
        allEdges.forEach((edge) => { edge.bendX = null; edge.bendY = null; });
        return;
      }

      const startX = isFlowMode() ? 120 : 90;
      const startY = isFlowMode() ? 110 : 90;
      const nodeWidth = isERDMode() ? 290 : (isFlowMode() ? 250 : 260);
      const colGap = isFlowMode() ? 170 : 80;
      const rowGap = isFlowMode() ? 150 : 70;
      const usableWidth = CONFIG.canvasWidth - startX - 380;
      const maxCols = isFlowMode() ? 6 : 8;
      const cols = Math.max(2, Math.min(maxCols, Math.floor(usableWidth / (nodeWidth + colGap)) || 2));
      const columnY = Array(cols).fill(startY);

      ordered.forEach((node) => {
        const nodeHeight = estimateNodeHeight(node);
        let colIdx = 0;
        for (let i = 1; i < cols; i += 1) {
          if (columnY[i] < columnY[colIdx]) colIdx = i;
        }

        node.x = Utils.clamp(startX + colIdx * (nodeWidth + colGap), 20, CONFIG.canvasWidth - 340);
        node.y = Utils.clamp(columnY[colIdx], 20, CONFIG.canvasHeight - nodeHeight - 30);
        columnY[colIdx] = node.y + nodeHeight + rowGap;
      });

      allEdges.forEach((edge) => {
        edge.bendX = null;
        edge.bendY = null;
      });
    }

    function mergeAIData(payload) {
      const incomingNodes = Array.isArray(payload?.nodes) ? payload.nodes : [];
      const incomingEdges = Array.isArray(payload?.edges) ? payload.edges : [];
      const incomingMetadata = (payload?.metadata && typeof payload.metadata === 'object') ? payload.metadata : {};
      const operations = (payload?.operations && typeof payload.operations === 'object') ? payload.operations : null;
      const changedByOps = applyAIOperations(operations);
      if (store.current === 'data-dictionary') {
        const dict = ensureDictionaryState();
        const incomingDict = incomingMetadata.dictionary && typeof incomingMetadata.dictionary === 'object'
          ? incomingMetadata.dictionary
          : null;
        if (incomingDict && Array.isArray(incomingDict.columns) && Array.isArray(incomingDict.rows)) {
          const columns = incomingDict.columns
            .map((col) => String(col || '').trim())
            .filter(Boolean);
          if (columns.length) dict.columns = columns;
          dict.rows = incomingDict.rows.map((row) => {
            const out = {};
            dict.columns.forEach((col) => { out[col] = String(row?.[col] ?? ''); });
            return out;
          });
          historyStore.push();
          render.all();
          return;
        }
        let changed = false;
        incomingNodes.forEach((node) => {
          const table = String(node?.name || '').trim().toLowerCase();
          if (!table) return;
          if (Array.isArray(node.rows) && node.rows.length) {
            node.rows.forEach((row) => {
              if (!row?.name) return;
              dict.rows.push({
                table,
                field: String(row.name || ''),
                type: String(row.type || 'varchar(255)'),
                description: '',
                pk: row.isPk ? 'Y' : '',
                fk: row.isFk ? 'Y' : '',
                uq: row.isUq ? 'Y' : '',
                nn: row.isNn ? 'Y' : '',
                idx: row.isIdx ? 'Y' : '',
                defaultVal: String(row.defaultVal || '')
              });
              changed = true;
            });
          } else {
            dict.rows.push({
              table,
              field: 'field_name',
              type: 'varchar(255)',
              description: String(node.details || ''),
              pk: '', fk: '', uq: '', nn: '', idx: '', defaultVal: ''
            });
            changed = true;
          }
        });
        if (!changed && incomingEdges.length) {
          incomingEdges.forEach((edge, idx) => {
            dict.rows.push({
              table: `ai_table_${idx + 1}`,
              field: String(edge.label || `field_${idx + 1}`),
              type: 'varchar(255)',
              description: `${edge.source || ''} -> ${edge.target || ''}`.trim(),
              pk: '', fk: '', uq: '', nn: '', idx: '', defaultVal: ''
            });
          });
          changed = true;
        }
        if (!changed && !changedByOps) {
          Utils.toast('AI did not produce dictionary updates.', 'warning');
          return;
        }
        historyStore.push();
        render.all();
        return;
      }
      if (!incomingNodes.length && !incomingEdges.length && !changedByOps) {
        Utils.toast('AI did not return a valid update.', 'warning');
        return;
      }

      const nodeMapByName = new Map(selectors.nodes().map((node) => [String(node.name || '').toUpperCase(), node]));
      incomingNodes.forEach((incoming, index) => {
        if (!incoming?.name) return;
        const nodeName = isERDMode() ? Utils.toSnakeUpper(incoming.name) : String(incoming.name).trim();
        let target = nodeMapByName.get(nodeName.toUpperCase());
        if (!target) {
          target = {
            id: Utils.id('node'),
            name: nodeName,
            type: isERDMode() ? 'table' : String(incoming.type || getModeDefaultNodeType()),
            schema: isERDMode() ? String(incoming.schema || 'public') : 'public',
            details: String(incoming.details || ''),
            x: CONFIG.defaultNodeX + (index % 3) * 340,
            y: CONFIG.defaultNodeY + Math.floor(index / 3) * 260,
            rows: []
          };
          selectors.nodes().push(target);
          nodeMapByName.set(nodeName.toUpperCase(), target);
        } else {
          target.schema = isERDMode() ? String(incoming.schema || target.schema || 'public') : target.schema;
          target.type = isERDMode() ? 'table' : String(incoming.type || target.type || getModeDefaultNodeType());
          if (!isERDMode()) target.details = String(incoming.details || target.details || '');
        }

        if (isERDMode() && Array.isArray(incoming.rows)) {
          const rowByName = new Map(target.rows.map((row) => [String(row.name || '').toLowerCase(), row]));
          incoming.rows.forEach((row) => {
            if (!row?.name) return;
            const normalized = String(row.name).trim();
            let local = rowByName.get(normalized.toLowerCase());
            if (!local) {
              local = { id: Utils.id('row') };
              target.rows.push(local);
              rowByName.set(normalized.toLowerCase(), local);
            }
            local.name = normalized;
            local.type = String(row.type || local.type || 'varchar(255)');
            local.isPk = Boolean(row.isPk);
            local.isFk = Boolean(row.isFk || local.isFk);
            local.isNn = Boolean(row.isNn);
            local.isUq = Boolean(row.isUq);
            local.isIdx = Boolean(row.isIdx || local.isIdx);
            local.defaultVal = String(row.defaultVal || '');
          });
        }
      });

      let mergedEdgeCount = 0;
      incomingEdges.forEach((edge) => {
        const sourceNode = resolveNodeRef(edge?.source);
        const targetNode = resolveNodeRef(edge?.target);
        if (!sourceNode || !targetNode) return;

        let sourceColId = '';
        let targetColId = '';
        if (isERDMode()) {
          const sourceRow = resolveRowRef(sourceNode, edge.sourceCol);
          const targetRow = resolveRowRef(targetNode, edge.targetCol);
          if (!sourceRow || !targetRow) return;
          sourceColId = sourceRow.id;
          targetColId = targetRow.id;
        }

        const alreadyExists = selectors.edges().some((existing) =>
          existing.source === sourceNode.id &&
          existing.target === targetNode.id &&
          String(existing.sourceCol || '') === String(sourceColId) &&
          String(existing.targetCol || '') === String(targetColId) &&
          String(existing.type || 'association') === String(edge.type || 'association')
        );
        if (alreadyExists) return;

        selectors.edges().push({
          id: Utils.id('edge'),
          source: sourceNode.id,
          target: targetNode.id,
          sourceCol: sourceColId,
          targetCol: targetColId,
          startCard: String(edge.startCard || '1-req'),
          endCard: String(edge.endCard || 'N-opt'),
          label: String(edge.label || ''),
          type: String(edge.type || 'association'),
          bendX: null,
          bendY: null
        });
        mergedEdgeCount += 1;
      });

      if (isERDMode() && mergedEdgeCount === 0) {
        inferEdgesFromForeignKeys(selectors.nodes()).forEach((edge) => {
          const alreadyExists = selectors.edges().some((existing) =>
            existing.source === edge.source &&
            existing.target === edge.target &&
            existing.sourceCol === edge.sourceCol &&
            existing.targetCol === edge.targetCol
          );
          if (!alreadyExists) {
            selectors.edges().push({ id: Utils.id('edge'), ...edge, bendX: null, bendY: null });
          }
        });
      }

      if (store.current === 'data-lineage' && mergedEdgeCount === 0) {
        inferLineageEdges(selectors.nodes()).forEach((edge) => {
          const sourceNode = resolveNodeRef(edge.source);
          const targetNode = resolveNodeRef(edge.target);
          if (!sourceNode || !targetNode) return;
          const alreadyExists = selectors.edges().some((existing) =>
            existing.source === sourceNode.id &&
            existing.target === targetNode.id &&
            String(existing.type || '') === String(edge.type || '')
          );
          if (alreadyExists) return;
          selectors.edges().push({
            id: Utils.id('edge'),
            source: sourceNode.id,
            target: targetNode.id,
            sourceCol: '',
            targetCol: '',
            startCard: '1-req',
            endCard: 'N-opt',
            label: String(edge.label || ''),
            type: String(edge.type || 'transform'),
            bendX: null,
            bendY: null
          });
          mergedEdgeCount += 1;
        });
      }

      if ((incomingNodes.length || changedByOps) && selectors.nodes().length > 1) {
        autoLayoutForAIMerge();
      }

      ensurePositions(selectors.nodes());
      validator.clean();
      historyStore.push();
      render.all();
    }

    function getValidationIssues() {
      const issues = [];
      const nodeById = new Map(selectors.nodes().map((n) => [n.id, n]));
      const edges = selectors.edges();

      if (isERDMode()) {
        const conceptual = getERDViewMode() === 'conceptual';
        selectors.nodes().forEach((node) => {
          if (!String(node.name || '').trim()) {
            issues.push('Table name cannot be empty.');
          }
          const seenNames = new Set();
          (node.rows || []).forEach((row) => {
            const rowName = String(row.name || '').trim();
            if (!rowName) {
              issues.push(`Field name cannot be empty in table '${node.name || node.id}'.`);
              return;
            }
            const lowered = rowName.toLowerCase();
            if (seenNames.has(lowered)) {
              issues.push(`Duplicate field '${rowName}' in table '${node.name || node.id}'.`);
            }
            seenNames.add(lowered);
          });
        });
        edges.forEach((edge) => {
          const sourceNode = nodeById.get(edge.source);
          const targetNode = nodeById.get(edge.target);
          if (!sourceNode) issues.push(`Invalid relation source node: ${edge.source}`);
          if (!targetNode) issues.push(`Invalid relation target node: ${edge.target}`);
          if (edge.source === edge.target) issues.push('ERD relation source and target cannot be the same table.');
          if (conceptual) return;
          if (!String(edge.sourceCol || '').trim()) {
            issues.push(`Invalid relation source for '${sourceNode?.name || edge.source}': source field must be selected.`);
          } else if (!sourceNode?.rows?.some((row) => row.id === edge.sourceCol)) {
            issues.push(`Relation source field no longer exists: ${(sourceNode?.name || edge.source)}.${edge.sourceCol}`);
          }
          if (!String(edge.targetCol || '').trim()) {
            issues.push(`Invalid relation target for '${targetNode?.name || edge.target}': target field must be selected.`);
          } else if (!targetNode?.rows?.some((row) => row.id === edge.targetCol)) {
            issues.push(`Relation target field no longer exists: ${(targetNode?.name || edge.target)}.${edge.targetCol}`);
          }
        });
      }

      if (isDFDMode()) {
        const processCount = selectors.nodes().filter((n) => n.type === 'process').length;
        if (!processCount) issues.push('DFD en az bir process icermeli.');
        edges.forEach((edge) => {
          const source = nodeById.get(edge.source);
          const target = nodeById.get(edge.target);
          if (!String(edge.label || '').trim()) issues.push('DFD data flow etiketleri bos olamaz.');
          const pair = `${source?.type || ''}->${target?.type || ''}`;
          const allowed = new Set(['entity->process', 'process->entity', 'process->process', 'process->store', 'store->process']);
          if (!allowed.has(pair)) issues.push(`Gecersiz DFD baglantisi: ${pair}`);
        });
      }

      if (store.current === 'data-lineage') {
        const sourceNodes = selectors.nodes().filter((n) => n.type === 'source-system');
        const transformNodes = selectors.nodes().filter((n) => n.type === 'transform');
        const targetNodes = selectors.nodes().filter((n) => n.type === 'datastore' || n.type === 'consumer');
        if (!sourceNodes.length) issues.push('Lineage en az bir source-system icermeli.');
        if (!transformNodes.length) issues.push('Lineage en az bir transform icermeli.');
        if (!targetNodes.length) issues.push('Lineage en az bir datastore/consumer icermeli.');
        const incoming = new Map(selectors.nodes().map((n) => [n.id, 0]));
        const outgoing = new Map(selectors.nodes().map((n) => [n.id, 0]));
        const lineageRules = new Set([
          'source-system->transform',
          'transform->transform',
          'transform->datastore',
          'transform->consumer',
          'datastore->consumer'
        ]);
        edges.forEach((edge) => {
          incoming.set(edge.target, (incoming.get(edge.target) || 0) + 1);
          outgoing.set(edge.source, (outgoing.get(edge.source) || 0) + 1);
          if (!['read', 'write', 'transform', 'consume'].includes(String(edge.type || ''))) {
            issues.push(`Lineage edge tipi geçersiz: ${edge.type || '(boş)'}. Beklenen: read/write/transform/consume.`);
          }
          const source = nodeById.get(edge.source);
          const target = nodeById.get(edge.target);
          if (!source || !target) {
            issues.push('Lineage edge source/target bulunamadi.');
            return;
          }
          const pair = `${source.type}->${target.type}`;
          if (!lineageRules.has(pair)) {
            issues.push(`Lineage yönü geçersiz: ${source.name} (${source.type}) -> ${target.name} (${target.type}).`);
          }
        });
        const transformIds = new Set(transformNodes.map((n) => n.id));
        const hasSourceToTransform = edges.some((e) => sourceNodes.some((s) => s.id === e.source) && transformIds.has(e.target));
        const hasTransformToTarget = edges.some((e) => transformIds.has(e.source) && targetNodes.some((t) => t.id === e.target));
        if (sourceNodes.length && transformNodes.length && !hasSourceToTransform) issues.push('Lineage akisinda source -> transform baglantisi eksik.');
        if (transformNodes.length && targetNodes.length && !hasTransformToTarget) issues.push('Lineage akisinda transform -> target baglantisi eksik.');
        selectors.nodes().forEach((node) => {
          const inCount = incoming.get(node.id) || 0;
          const outCount = outgoing.get(node.id) || 0;
          if (!inCount && !outCount) issues.push(`Orphan node: ${node.name}`);
        });
      }

      if (store.current.startsWith('c4-')) {
        const allowedByLevel = {
          'c4-context': new Set(['person', 'external-system', 'system']),
          'c4-container': new Set(['person', 'system', 'container', 'database']),
          'c4-component': new Set(['container', 'component', 'interface']),
          'c4-deployment': new Set(['deployment-node', 'container-instance', 'infrastructure'])
        };
        const allowed = allowedByLevel[store.current] || new Set();
        selectors.nodes().forEach((node) => {
          if (!allowed.has(String(node.type || ''))) {
            issues.push(`C4 level hatasi: ${node.name} (${node.type}) bu levelde kullanilamaz.`);
          }
        });
      }

      if (store.current === 'bpmn') {
        const types = new Set(selectors.nodes().map((n) => String(n.type || '')));
        if (!types.has('start') && !types.has('event')) issues.push('BPMN start event eksik.');
        if (!types.has('end')) issues.push('BPMN end event eksik.');
        const pools = selectors.nodes().filter((n) => String(n.type || '') === 'pool');
        const poolOf = (node) => {
          if (!node) return '';
          const match = pools.find((pool) => node.id !== pool.id && node.x >= pool.x && node.x <= pool.x + 420 && node.y >= pool.y && node.y <= pool.y + 260);
          return match?.id || '';
        };
        edges.forEach((edge) => {
          if (!['sequence', 'message', 'association'].includes(String(edge.type || 'sequence'))) {
            issues.push('BPMN flow tipi gecersiz.');
          }
          if (String(edge.type || '') !== 'association' && !String(edge.label || '').trim()) {
            issues.push('BPMN sequence/message flow etiketleri bos olmamali.');
          }
          if (String(edge.type || '') === 'message') {
            const source = nodeById.get(edge.source);
            const target = nodeById.get(edge.target);
            const sourcePool = poolOf(source);
            const targetPool = poolOf(target);
            if (sourcePool && targetPool && sourcePool === targetPool) {
              issues.push('BPMN message flow ayni pool icinde olamaz.');
            }
          }
        });
      }

      if (store.current === 'uml-usecase') {
        edges.forEach((edge) => {
          const source = nodeById.get(edge.source);
          const target = nodeById.get(edge.target);
          const type = String(edge.type || 'association');
          if (type === 'association' && !((source?.type === 'actor' && target?.type === 'usecase') || (source?.type === 'usecase' && target?.type === 'actor'))) {
            issues.push('Use Case association sadece actor <-> usecase olabilir.');
          }
          if ((type === 'include' || type === 'extend') && !(source?.type === 'usecase' && target?.type === 'usecase')) {
            issues.push(`${type} sadece usecase -> usecase olabilir.`);
          }
        });
      }

      if (store.current === 'uml-activity') {
        const hasStart = selectors.nodes().some((n) => n.type === 'start');
        const hasEnd = selectors.nodes().some((n) => n.type === 'end');
        if (!hasStart) issues.push('Activity diagram en az bir start node icermeli.');
        if (!hasEnd) issues.push('Activity diagram en az bir end node icermeli.');
        const inOut = new Map(selectors.nodes().map((n) => [n.id, { in: 0, out: 0, type: n.type }]));
        edges.forEach((e) => {
          if (inOut.has(e.source)) inOut.get(e.source).out += 1;
          if (inOut.has(e.target)) inOut.get(e.target).in += 1;
        });
        inOut.forEach((v) => {
          if (v.type === 'start' && v.in > 0) issues.push('Activity start node giris baglantisi alamaz.');
          if (v.type === 'end' && v.out > 0) issues.push('Activity end node cikis baglantisi veremez.');
          if (v.type === 'decision' && v.out < 2) issues.push('Decision node en az 2 cikis vermeli.');
          if (v.type === 'merge' && v.in < 2) issues.push('Merge node en az 2 giris almali.');
          if (v.type === 'fork' && v.out < 2) issues.push('Fork node en az 2 cikis vermeli.');
          if (v.type === 'join' && v.in < 2) issues.push('Join node en az 2 giris almali.');
        });
      }

      if (store.current === 'uml-sequence') {
        const lifelines = new Set(selectors.nodes().filter((n) => n.type === 'lifeline').map((n) => n.id));
        if (lifelines.size < 2) issues.push('Sequence en az iki lifeline icermeli.');
        const orderSet = new Set();
        edges.forEach((e) => {
          const type = String(e.type || 'sync');
          const allowed = new Set(['sync', 'async', 'reply', 'create', 'self']);
          if (!allowed.has(type)) issues.push(`Sequence message tipi gecersiz: ${type}`);
          if (type !== 'self' && (!lifelines.has(e.source) || !lifelines.has(e.target))) {
            issues.push('Sequence mesajlari lifeline node lar arasinda olmali.');
          }
          const order = Number(e.sequenceOrder || 0);
          if (!order || order < 1) issues.push('Sequence message order 1+ olmalidir.');
          if (orderSet.has(order)) issues.push('Sequence message order degerleri benzersiz olmalidir.');
          orderSet.add(order);
        });
      }

      if (store.current === 'uml-state') {
        const states = selectors.nodes();
        if (!states.some((n) => n.type === 'initial')) issues.push('State machine initial state icermeli.');
        if (!states.some((n) => n.type === 'final')) issues.push('State machine final state icermeli.');
        edges.forEach((e) => {
          const source = nodeById.get(e.source);
          const target = nodeById.get(e.target);
          if (!source || !target) return;
          const allowed = new Set(['initial', 'state', 'final', 'composite']);
          if (!allowed.has(source.type) || !allowed.has(target.type)) {
            issues.push('State transition sadece state tipleri arasinda olabilir.');
          }
          if (source.type === 'final') issues.push('Final state cikis transition veremez.');
        });
      }

      if (store.current === 'impact-map') {
        const nodes = selectors.nodes();
        const edgesByTarget = new Map();
        selectors.edges().forEach((e) => {
          if (!edgesByTarget.has(e.target)) edgesByTarget.set(e.target, []);
          edgesByTarget.get(e.target).push(e);
        });
        const hasGoal = nodes.some((n) => n.type === 'goal');
        if (!hasGoal) issues.push('Impact Map en az bir goal icermeli.');
        nodes.forEach((node) => {
          if (node.type === 'impact') {
            const incoming = (edgesByTarget.get(node.id) || []).map((e) => nodeById.get(e.source)?.type || '');
            if (!incoming.some((t) => t === 'actor')) issues.push(`Impact '${node.name}' actor baglantisi olmadan kullanilamaz.`);
          }
          if (node.type === 'deliverable') {
            const incoming = (edgesByTarget.get(node.id) || []).map((e) => nodeById.get(e.source)?.type || '');
            if (!incoming.some((t) => t === 'impact')) issues.push(`Deliverable '${node.name}' impact baglantisi olmadan kullanilamaz.`);
          }
        });
      }

      if (store.current === 'wbs') {
        const nodes = selectors.nodes();
        if (!nodes.length) issues.push('WBS bos olamaz.');
        const incomingCount = new Map(nodes.map((n) => [n.id, 0]));
        selectors.edges().forEach((e) => incomingCount.set(e.target, (incomingCount.get(e.target) || 0) + 1));
        const roots = nodes.filter((n) => (incomingCount.get(n.id) || 0) === 0);
        if (!roots.length) issues.push('WBS en az bir root deliverable icermeli.');
        if (roots.length > 1) issues.push('WBS birden fazla root iceriyor. Tek ust deliverable onerilir.');
      }

      if (store.current === 'gantt') {
        const nodes = selectors.nodes();
        const byId = new Map(nodes.map((n) => [n.id, n]));
        nodes.forEach((node) => {
          normalizeGanttNode(node);
          const s = toDateValue(node.startDate);
          const e = toDateValue(node.endDate);
          if (!s || !e) issues.push(`Gantt task '${node.name}' icin tarih formati gecersiz.`);
          if (s && e && e < s) issues.push(`Gantt task '${node.name}' icin end >= start olmali.`);
          if (!node.duration || Number(node.duration) <= 0) issues.push(`Gantt task '${node.name}' icin duration hesaplanamadi.`);
        });
        selectors.edges().forEach((edge) => {
          const source = byId.get(edge.source);
          const target = byId.get(edge.target);
          if (!source || !target) {
            issues.push('Gantt dependency kirik (source/target yok).');
            return;
          }
          const sEnd = toDateValue(source.endDate);
          const tStart = toDateValue(target.startDate);
          if (sEnd && tStart && tStart < sEnd) {
            issues.push(`Dependency uyarisi: '${target.name}' '${source.name}' bitmeden basliyor.`);
          }
        });
      }

      if (store.current === 'pert-cpm') {
        const nodes = selectors.nodes();
        const byId = new Map(nodes.map((n) => [n.id, n]));
        selectors.edges().forEach((edge) => {
          if (!byId.has(edge.source) || !byId.has(edge.target)) issues.push('PERT dependency kirik.');
        });
        const analysis = analyzePert();
        if (analysis.hasCycle) issues.push('PERT/CPM graph cycle iceriyor.');
        if (!selectors.edges().length) issues.push('PERT/CPM en az bir dependency icermeli.');
        if (!analysis.hasCycle && !analysis.criticalNodes.size) issues.push('Critical path hesaplanamadi.');
      }

      if (store.current === 'roadmap') {
        const nodes = selectors.nodes();
        if (!nodes.some((n) => n.type === 'objective')) issues.push('Roadmap en az bir objective icermeli.');
        if (!nodes.some((n) => n.type === 'milestone')) issues.push('Roadmap en az bir milestone icermeli.');
      }

      if (store.current === 'story-map') {
        const nodes = selectors.nodes();
        if (!nodes.some((n) => n.type === 'backbone')) issues.push('Story Map en az bir backbone adimi icermeli.');
        if (!nodes.some((n) => n.type === 'story')) issues.push('Story Map en az bir user story icermeli.');
      }

      return [...new Set(issues)];
    }

    function renderValidationPanel() {
      if (!DOM.validationPanel) return;
      const issues = getValidationIssues();
      if (!issues.length) {
        DOM.validationPanel.innerHTML = '<div class="pill"><span>Status</span><span>Valid</span></div>';
        return;
      }
      DOM.validationPanel.innerHTML = issues.map((issue) => `<p class="side-help" style="color:#b91c1c;">- ${Utils.escape(issue)}</p>`).join('');
    }

    function applyStarterTemplate() {
      const builder = STARTER_TEMPLATES[store.current];
      if (!builder) {
        Utils.toast('Bu modul icin hazir template yok.', 'warning');
        return;
      }
      const state = selectors.moduleState();
      const template = builder();
      if (Array.isArray(template.edges) && Array.isArray(template.nodes) && template.nodes.length > 1) {
        template.edges.forEach((edge, idx) => {
          if (Number.isInteger(edge.sourceIndex) && template.nodes[edge.sourceIndex]) edge.source = template.nodes[edge.sourceIndex].id;
          if (Number.isInteger(edge.targetIndex) && template.nodes[edge.targetIndex]) edge.target = template.nodes[edge.targetIndex].id;
          if (!edge.source) edge.source = template.nodes[Math.min(idx, template.nodes.length - 2)].id;
          if (!edge.target) edge.target = template.nodes[Math.min(idx + 1, template.nodes.length - 1)].id;
        });
      }
      state.nodes = template.nodes || [];
      state.edges = template.edges || [];
      state.groups = [];
      state.annotations = [];
      if (template.metadata && typeof template.metadata === 'object') {
        state.metadata = { ...state.metadata, ...template.metadata };
      }
      ensureModuleMetadata();
      historyStore.push();
      render.all();
      Utils.toast('Ornek template yuklendi.');
    }

    function renderModuleConfig() {
      if (!DOM.moduleConfig) return;
      ensureModuleMetadata();
      if (isERDMode()) {
        const erdView = getERDViewMode();
        DOM.moduleConfig.innerHTML = `
          <label class="side-label" style="margin:0;">ERD view mode</label>
          <select id="cfg-erd-view" class="form-control">
            <option value="conceptual" ${erdView === 'conceptual' ? 'selected' : ''}>Conceptual</option>
            <option value="logical" ${erdView === 'logical' ? 'selected' : ''}>Logical</option>
            <option value="physical" ${erdView === 'physical' ? 'selected' : ''}>Physical</option>
          </select>
          <p class="side-help">Conceptual: entity-level only. Logical: attributes + PK/FK semantics. Physical: types/default/UQ/NN/IDX details.</p>
          <p class="side-help">Quick relation: connect existing fields by default. Enable auto-create only when target FK is missing.</p>
          <button id="btn-dd-generate" class="btn btn-outline" type="button">Generate Data Dictionary</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('cfg-erd-view')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.erdView = event.target.value;
          render.all();
        });
        document.getElementById('btn-dd-generate')?.addEventListener('click', () => {
          generateDataDictionaryFromERD();
          Utils.toast('Data Dictionary ERD üzerinden üretildi.');
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'data-dictionary') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Grid tabanlı veri sözlüğü. Satır=alan, kolon=metadata.</p>
          <div class="form-row">
            <button id="btn-dd-add-row" class="btn btn-outline" type="button">Add Row</button>
            <button id="btn-dd-add-col" class="btn btn-outline" type="button">Add Column</button>
          </div>
          <div class="form-row">
            <button id="btn-dd-sync-erd" class="btn btn-outline" type="button">Refresh From ERD</button>
            <button id="btn-dd-apply-erd" class="btn btn-outline" type="button">Apply To ERD</button>
          </div>
          <div class="form-row">
            <button id="btn-dd-export-csv" class="btn btn-outline" type="button">CSV Export</button>
            <button id="btn-dd-import-csv" class="btn btn-outline" type="button">CSV Import</button>
          </div>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-dd-add-row')?.addEventListener('click', () => {
          const dict = ensureDictionaryState();
          const row = {};
          (dict.columns || []).forEach((col) => { row[col] = ''; });
          dict.rows.push(row);
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-dd-add-col')?.addEventListener('click', () => {
          const name = prompt('Yeni kolon adı');
          if (!name) return;
          const dict = ensureDictionaryState();
          const col = String(name).trim();
          if (!col) {
            Utils.toast('Kolon adı boş olamaz.', 'error');
            return;
          }
          if (dict.columns.includes(col)) {
            Utils.toast(`Bu kolon zaten var: ${col}`, 'warning');
            return;
          }
          dict.columns.push(col);
          dict.rows.forEach((row) => { row[col] = ''; });
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-dd-sync-erd')?.addEventListener('click', () => {
          generateDataDictionaryFromERD();
          historyStore.push('data-dictionary');
          render.all();
        });
        document.getElementById('btn-dd-apply-erd')?.addEventListener('click', () => {
          applyDictionaryToERD();
          historyStore.push('erd');
          Utils.toast('Dictionary -> ERD apply tamamlandı.');
        });
        document.getElementById('btn-dd-export-csv')?.addEventListener('click', exportDictionaryCsv);
        document.getElementById('btn-dd-import-csv')?.addEventListener('click', () => {
          openImportModal();
          DOM.ioDesc.textContent = 'Data Dictionary CSV metnini yapistir ve ICe al.';
          const original = document.getElementById('run-import');
          if (original) {
            original.onclick = () => {
              try {
                importDictionaryCsv(DOM.ioText.value);
                historyStore.push();
                modals.close('io-modal');
                render.all();
                Utils.toast('Dictionary CSV içe aktarıldı.');
              } catch (error) {
                Utils.toast(error.message || 'CSV import hatası', 'error');
              }
            };
          }
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'data-lineage') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Lineage tipleri: source-system, transform, datastore, consumer.</p>
          <p class="side-help">Beklenen akış: source -> transform -> datastore/consumer. Kenarlarda read/write/transform/consume tiplerini kullanın.</p>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current.startsWith('c4-')) {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">C4 level: ${Utils.escape(store.current.replace('c4-', '').toUpperCase())}</p>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'roadmap') {
        const cfg = selectors.moduleState().metadata.roadmap || { granularity: 'quarter', start: '2026-01-01' };
        DOM.moduleConfig.innerHTML = `
          <label class="side-label" style="margin:0;">Timeline granularity</label>
          <select id="cfg-roadmap-granularity" class="form-control">
            <option value="month" ${cfg.granularity === 'month' ? 'selected' : ''}>Month</option>
            <option value="quarter" ${cfg.granularity === 'quarter' ? 'selected' : ''}>Quarter</option>
          </select>
          <label class="side-label" style="margin:0;">Roadmap start date</label>
          <input id="cfg-roadmap-start" class="form-control" type="date" value="${Utils.escape(cfg.start || '2026-01-01')}" />
          <button id="btn-roadmap-layout" class="btn btn-outline" type="button">Auto Arrange Timeline</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('cfg-roadmap-granularity')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.roadmap.granularity = event.target.value;
          render.all();
        });
        document.getElementById('cfg-roadmap-start')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.roadmap.start = event.target.value || '2026-01-01';
          render.all();
        });
        document.getElementById('btn-roadmap-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'story-map') {
        const cfg = selectors.moduleState().metadata.storyMap || { slices: ['MVP', 'R1', 'R2'] };
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Backbone ust satir, epics orta satir, stories alt satirda konumlanir.</p>
          <label class="side-label" style="margin:0;">Release slices (comma separated)</label>
          <input id="cfg-story-slices" class="form-control" type="text" value="${Utils.escape((cfg.slices || []).join(', '))}" />
          <button id="btn-story-layout" class="btn btn-outline" type="button">Align Story Map</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('cfg-story-slices')?.addEventListener('change', (event) => {
          const slices = String(event.target.value || '').split(',').map((s) => s.trim()).filter(Boolean);
          selectors.moduleState().metadata.storyMap.slices = slices.length ? slices : ['MVP'];
          render.all();
        });
        document.getElementById('btn-story-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'impact-map') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Goal merkezli actor -> impact -> deliverable zinciri.</p>
          <button id="btn-impact-layout" class="btn btn-outline" type="button">Center Goal Layout</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-impact-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'wbs') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Deliverable tabanli hiyerarsik agac. Expand/collapse metadata ile yonetilir.</p>
          <button id="btn-wbs-number" class="btn btn-outline" type="button">Re-number WBS</button>
          <button id="btn-wbs-layout" class="btn btn-outline" type="button">Auto Arrange Tree</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-wbs-number')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-wbs-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'gantt') {
        const cfg = selectors.moduleState().metadata.gantt || { start: '2026-01-01', end: '2026-12-31' };
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Solda task listesi, sagda timeline barlari. Node details alaninda aciklama tutabilirsiniz.</p>
          <label class="side-label" style="margin:0;">Timeline start</label>
          <input id="cfg-gantt-start" class="form-control" type="date" value="${Utils.escape(cfg.start || '2026-01-01')}" />
          <label class="side-label" style="margin:0;">Timeline end</label>
          <input id="cfg-gantt-end" class="form-control" type="date" value="${Utils.escape(cfg.end || '2026-12-31')}" />
          <div class="form-row">
            <button id="btn-gantt-export-csv" class="btn btn-outline" type="button">CSV Export</button>
            <button id="btn-gantt-import-csv" class="btn btn-outline" type="button">CSV Import</button>
          </div>
          <button id="btn-gantt-layout" class="btn btn-outline" type="button">Auto Arrange Gantt</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('cfg-gantt-start')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.gantt.start = event.target.value || '2026-01-01';
          render.all();
        });
        document.getElementById('cfg-gantt-end')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.gantt.end = event.target.value || '2026-12-31';
          render.all();
        });
        document.getElementById('btn-gantt-export-csv')?.addEventListener('click', exportGanttCsv);
        document.getElementById('btn-gantt-import-csv')?.addEventListener('click', () => {
          openImportModal();
          DOM.ioDesc.textContent = 'Gantt CSV metnini yapistir. Kolonlar: name,type,startDate,endDate,duration,milestone,details';
          const runBtn = document.getElementById('run-import');
          if (runBtn) {
            runBtn.onclick = () => {
              try {
                importGanttCsv(DOM.ioText.value);
                modals.close('io-modal');
                Utils.toast('Gantt CSV ice aktarildi.');
              } catch (error) {
                Utils.toast(error.message || 'CSV import hatasi', 'error');
              }
            };
          }
        });
        document.getElementById('btn-gantt-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'pert-cpm') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Aktivite agi ve kritik yol analizi. Duration alanini node details yerine node metadata ile tutuyor.</p>
          <button id="btn-pert-analyze" class="btn btn-outline" type="button">Recompute Critical Path</button>
          <button id="btn-pert-layout" class="btn btn-outline" type="button">Auto Arrange Network</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-pert-analyze')?.addEventListener('click', () => {
          const result = analyzePert();
          if (result.hasCycle) Utils.toast('Cycle nedeniyle critical path hesaplanamadi.', 'warning');
          else Utils.toast(`Critical path hesaplandi. Proje suresi: ${result.projectEnd || 0} gun`);
          render.all();
        });
        document.getElementById('btn-pert-layout')?.addEventListener('click', () => {
          autoLayoutForAIMerge();
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (isDFDMode()) {
        const cfg = getDFDConfig();
        const processOptions = ['<option value="">(All)</option>'].concat(
          selectors.nodes()
            .filter((n) => n.type === 'process')
            .map((n) => `<option value="${n.id}" ${cfg.focusProcessId === n.id ? 'selected' : ''}>${Utils.escape(n.name)}</option>`)
        );
        DOM.moduleConfig.innerHTML = `
          <label class="side-label" style="margin:0;">DFD view</label>
          <select id="cfg-dfd-view" class="form-control">
            <option value="logical" ${cfg.viewMode === 'logical' ? 'selected' : ''}>Logical</option>
            <option value="physical" ${cfg.viewMode === 'physical' ? 'selected' : ''}>Physical</option>
          </select>
          <label class="side-label" style="margin:0;">DFD level</label>
          <select id="cfg-dfd-level" class="form-control">
            <option value="context" ${cfg.levelMode === 'context' ? 'selected' : ''}>Context / Level 0</option>
            <option value="level1" ${cfg.levelMode === 'level1' ? 'selected' : ''}>Level 1</option>
            <option value="level2" ${cfg.levelMode === 'level2' ? 'selected' : ''}>Level 2</option>
          </select>
          <label class="side-label" style="margin:0;">Focus process</label>
          <select id="cfg-dfd-focus" class="form-control">${processOptions.join('')}</select>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('cfg-dfd-view')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.dfd.viewMode = event.target.value;
          render.all();
        });
        document.getElementById('cfg-dfd-level')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.dfd.levelMode = event.target.value;
          render.all();
        });
        document.getElementById('cfg-dfd-focus')?.addEventListener('change', (event) => {
          selectors.moduleState().metadata.dfd.focusProcessId = event.target.value;
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'bpmn') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">BPMN toolbar: event, activity, gateway, pool/lane ve sequence/message flow.</p>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'uml-sequence') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">Sequence mesajlari ustten alta akar. Edge editten message type ve order girin.</p>
          <button id="btn-seq-normalize" class="btn btn-outline" type="button">Normalize Message Order</button>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-seq-normalize')?.addEventListener('click', () => {
          selectors.edges()
            .sort((a, b) => (Number(a.sequenceOrder || 0) || 0) - (Number(b.sequenceOrder || 0) || 0))
            .forEach((edge, idx) => { edge.sequenceOrder = idx + 1; });
          historyStore.push();
          render.all();
        });
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (store.current === 'uml-state') {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">State transitionlarda guard kullanabilirsiniz. Edge edit ekraninda guard alanini doldurun.</p>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      if (['uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state'].includes(store.current)) {
        DOM.moduleConfig.innerHTML = `
          <p class="side-help">UML module specific semantic validation is active.</p>
          <button id="btn-load-template" class="btn btn-outline" type="button">Load Starter Template</button>
        `;
        document.getElementById('btn-load-template')?.addEventListener('click', applyStarterTemplate);
        return;
      }
      DOM.moduleConfig.innerHTML = '<p class="side-help">No extra module settings.</p>';
    }

    const render = {
      modeUI() {
        ensureModuleMetadata();
        const meta = getCurrentDef();
        DOM.title.textContent = meta.title;
        DOM.titleIcon.textContent = meta.icon;
        DOM.sidebarTitle.textContent = meta.sidebar;
        DOM.erdRelBox.classList.toggle('hidden', !isERDMode());
        DOM.umlRelBox.classList.toggle('hidden', isERDMode());
        DOM.relSourceField.classList.toggle('hidden', !isERDMode());
        DOM.relTargetField.classList.toggle('hidden', !isERDMode());
        if (DOM.relAutoFk) DOM.relAutoFk.checked = false;
        DOM.manualRelationSection?.classList.toggle('hidden', !supportsManualRelation());
        if (store.current === 'bpmn') DOM.btnAddNode.textContent = '+ Add BPMN Node';
        else if (store.current.startsWith('uml-')) DOM.btnAddNode.textContent = '+ Add UML Node';
        else if (isDFDMode()) DOM.btnAddNode.textContent = '+ Add DFD Node';
        else if (store.current === 'roadmap') DOM.btnAddNode.textContent = '+ Add Roadmap Card';
        else if (store.current === 'story-map') DOM.btnAddNode.textContent = '+ Add Story Card';
        else if (store.current === 'impact-map') DOM.btnAddNode.textContent = '+ Add Impact Node';
        else if (store.current === 'wbs') DOM.btnAddNode.textContent = '+ Add WBS Item';
        else if (store.current === 'gantt') DOM.btnAddNode.textContent = '+ Add Task';
        else if (store.current === 'pert-cpm') DOM.btnAddNode.textContent = '+ Add Activity';
        else DOM.btnAddNode.textContent = '+ Yeni Nesne';
        if (store.current === 'bpmn') DOM.btnAddRel.textContent = 'Create Flow';
        else if (store.current === 'uml-sequence') DOM.btnAddRel.textContent = 'Add Message';
        else if (store.current === 'uml-state') DOM.btnAddRel.textContent = 'Add Transition';
        else if (store.current === 'gantt') DOM.btnAddRel.textContent = 'Add Dependency';
        else if (store.current === 'pert-cpm') DOM.btnAddRel.textContent = 'Add Network Link';
        else if (isERDMode()) DOM.btnAddRel.textContent = 'Connect existing fields';
        else DOM.btnAddRel.textContent = 'Bağla';
        renderModuleConfig();
        refreshStyleTypeOptions();
        renderSelectionInspector();
        refreshEdgeTypeControls();
      },
      stats() {
        if (store.current === 'data-dictionary') {
          const dict = ensureDictionaryState();
          DOM.nodeCount.textContent = String(dict.rows.length);
          DOM.edgeCount.textContent = String(dict.columns.length);
          return;
        }
        DOM.nodeCount.textContent = String(selectors.nodes().length);
        DOM.edgeCount.textContent = String(selectors.edges().length);
      },
      sidebar() {
        const graph = getVisibleGraph();
        const erdView = getERDViewMode();
        if (store.current === 'data-dictionary') {
          const dict = ensureDictionaryState();
          const cols = dict.columns || [];
          const header = cols.map((col, idx) => `
            <th style="position:sticky;top:0;background:#f8fafc;">
              ${Utils.escape(col)}
              <button class="icon-btn danger" data-action="dict-del-col" data-col-index="${idx}" title="Delete column">x</button>
            </th>
          `).join('');
          const rows = (dict.rows || []).map((row, rIdx) => `
            <tr>
              ${cols.map((col) => `<td contenteditable="true" data-action="dict-cell" data-row-index="${rIdx}" data-col-name="${Utils.escape(col)}">${Utils.escape(row[col] ?? '')}</td>`).join('')}
              <td><button class="icon-btn danger" data-action="dict-del-row" data-row-index="${rIdx}">x</button></td>
            </tr>
          `).join('');
          DOM.sidebarBody.innerHTML = `
            <div class="side-section">
              <div style="overflow:auto;border:1px solid #e2e8f0;border-radius:10px;max-height:520px;">
                <table style="width:100%;border-collapse:collapse;font-size:12px;">
                  <thead><tr>${header}<th style="position:sticky;top:0;background:#f8fafc;">#</th></tr></thead>
                  <tbody>${rows || '<tr><td colspan="99" style="padding:10px;color:#64748b;">No rows</td></tr>'}</tbody>
                </table>
              </div>
            </div>
          `;
          return;
        }
        if (!graph.nodes.length) {
          DOM.sidebarBody.innerHTML = '<div class="side-section"><p class="side-help">Henüz nesne yok. Sol üstten yeni nesne ekleyin.</p></div>';
          return;
        }
        DOM.sidebarBody.innerHTML = graph.nodes.map((node) => {
          if (!isERDMode()) {
            if (isDFDMode()) {
              return `
                <details class="schema" open>
                  <summary>
                    <span class="summary-meta">
                      <span>${Utils.escape(node.name)}</span>
                      <small>${Utils.escape(node.type || 'process')} | L${Number(node.dfdLevel || 0)}</small>
                    </span>
                    <span class="summary-actions">
                      <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                      <button class="icon-btn" data-action="focus-dfd" data-node-id="${node.id}">◎</button>
                      <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                    </span>
                  </summary>
                </details>
              `;
            }
            return `
              <details class="schema" open>
                <summary>
                  <span class="summary-meta"><span>${Utils.escape(node.name)}</span><small>${Utils.escape(node.type || getModeDefaultNodeType())}</small></span>
                  <span class="summary-actions">
                    <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                    ${store.current === 'wbs' ? `<button class="icon-btn" data-action="toggle-wbs" data-node-id="${node.id}" title="Expand/collapse">?</button>` : ''}
                    <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                  </span>
                </summary>
              </details>
            `;
          }
          return `
            <details class="schema" open>
              <summary>
                <span class="summary-meta"><span>${Utils.escape(node.name)}</span><small>${Utils.escape(node.schema || 'public')}</small></span>
                <span class="summary-actions">
                    <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                    ${store.current === 'wbs' ? `<button class="icon-btn" data-action="toggle-wbs" data-node-id="${node.id}" title="Expand/collapse">?</button>` : ''}
                    <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                </span>
              </summary>
              <div class="schema-rows">
                ${(erdView === 'conceptual' ? [] : (node.rows || [])).map((row) => `
                  <div class="schema-row">
                    <span class="row-title">
                      <span>${Utils.escape(row.name)}</span>
                      ${row.isPk ? '<span class="tag pk">PK</span>' : ''}
                      ${row.isFk ? '<span class="tag fk">FK</span>' : ''}
                      ${row.isNn ? '<span class="tag nn">NN</span>' : ''}
                      ${erdView === 'physical' && row.isUq ? '<span class="tag nn">UQ</span>' : ''}
                      ${erdView === 'physical' && row.isIdx ? '<span class="tag fk">IDX</span>' : ''}
                    </span>
                    <span class="row-actions">
                      <span class="row-type">${erdView === 'physical' ? Utils.escape(row.type || '') : ''}</span>
                      <button class="icon-btn" data-action="edit-row" data-node-id="${node.id}" data-row-id="${row.id}">✎</button>
                      <button class="icon-btn danger" data-action="delete-row" data-node-id="${node.id}" data-row-id="${row.id}">🗑</button>
                    </span>
                  </div>
                `).join('')}
                ${erdView === 'conceptual' ? '<p class="side-help">Conceptual view: fields hidden.</p>' : ''}
                <button class="add-inline" data-action="new-row" data-node-id="${node.id}">+ Kolon ekle</button>
              </div>
            </details>
          `;
        }).join('');
      },
      nodes() {
        DOM.canvas.querySelectorAll('.node').forEach((el) => el.remove());
        const fragment = document.createDocumentFragment();
        const graph = getVisibleGraph();
        const erdView = getERDViewMode();
        if (store.current === 'gantt') {
          const cfg = selectors.moduleState().metadata?.gantt || {};
          const rangeStart = toDateValue(cfg.start) || toDateValue('2026-01-01');
          const rangeEnd = toDateValue(cfg.end) || toDateValue('2026-12-31');
          const totalDays = Math.max(1, Math.round((rangeEnd.getTime() - rangeStart.getTime()) / 86400000) + 1);
          graph.nodes.forEach((node) => {
            normalizeGanttNode(node);
            const start = toDateValue(node.startDate) || rangeStart;
            const end = toDateValue(node.endDate) || start;
            const left = Math.max(0, Math.round((start.getTime() - rangeStart.getTime()) / 86400000));
            const width = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000) + 1);
            node._ganttLeft = Utils.clamp((left / totalDays) * 100, 0, 100);
            node._ganttWidth = Utils.clamp((width / totalDays) * 100, node.milestone ? 1.2 : 3, 100);
          });
        }
        graph.nodes.forEach((node) => {
          const nodeStyle = ensureNodeStyle(node);
          const el = document.createElement('div');
          el.className = `node ${getNodeClass(node)}`;
          el.id = `node-${node.id}`;
          el.dataset.nodeId = node.id;
          el.style.left = `${node.x}px`;
          el.style.top = `${node.y}px`;
          el.style.background = nodeStyle.fill || '#ffffff';
          el.style.borderColor = nodeStyle.stroke || '#cbd5e1';
          el.style.borderWidth = `${Number(nodeStyle.borderWidth || 1)}px`;
          el.style.borderRadius = `${Number(nodeStyle.radius || 10)}px`;
          el.style.color = nodeStyle.textColor || '#0f172a';
          if (selectionManager.isNodeSelected(node.id)) el.classList.add('selected-node');

          if (isERDMode()) {
            el.innerHTML = `
              <div class="node-head node-drag-handle" style="background:${Utils.escape(nodeStyle.headerFill || '#2563eb')};color:${Utils.escape(nodeStyle.textColor || '#ffffff')}">
                <div><small>${Utils.escape(node.schema || 'public')}</small><strong>${Utils.escape(node.name)}</strong></div>
                <div class="summary-actions">
                  <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                  <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                </div>
              </div>
              <div class="node-body">
                ${(erdView === 'conceptual' ? [] : (node.rows || [])).map((row) => `
                  <div class="node-row" id="row-${node.id}-${row.id}">
                    <div class="node-row-name">
                      <span>${Utils.escape(row.name)}</span>
                      ${row.isPk ? '<span class="tag pk">PK</span>' : ''}
                      ${row.isFk ? '<span class="tag fk">FK</span>' : ''}
                      ${row.isNn ? '<span class="tag nn">NN</span>' : ''}
                    </div>
                    <div class="row-actions">
                      <span class="node-row-type">${erdView === 'physical' ? Utils.escape(row.type || '') : ''}${erdView === 'physical' && row.defaultVal ? ` | default=${Utils.escape(row.defaultVal)}` : ''}</span>
                      <button class="icon-btn" data-action="edit-row" data-node-id="${node.id}" data-row-id="${row.id}">✎</button>
                    </div>
                    <button class="row-connect-btn" data-connect-row="1" data-node-id="${node.id}" data-row-id="${row.id}" title="Bu alandan ilişki başlat">→</button>
                  </div>
                `).join('')}
                ${erdView === 'conceptual' ? '<div class="generic-body">Conceptual entity view</div>' : ''}
                <div class="node-add-row" data-action="new-row" data-node-id="${node.id}">+ Kolon ekle</div>
              </div>
            `;
          } else {
            const details = String(node.details || '');
            if (store.current === 'uml-sequence') {
              el.style.width = '160px';
              el.style.height = '430px';
              el.innerHTML = `
                <div class="node-head node-drag-handle" style="background:${Utils.escape(nodeStyle.headerFill || '#2563eb')};color:${Utils.escape(nodeStyle.textColor || '#ffffff')}">
                  <div><strong>${Utils.escape(node.name)}</strong></div>
                  <div class="summary-actions">
                    <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                    <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                  </div>
                </div>
                <div class="seq-lifeline-line"></div>
              `;
              fragment.appendChild(el);
              return;
            }
            const dfdCfg = isDFDMode() ? getDFDConfig() : null;
            const modeHint = isDFDMode() ? `<div class="generic-body" style="font-size:11px;color:#64748b;">${Utils.escape((node.type || 'process').toUpperCase())} | ${Utils.escape((dfdCfg?.viewMode || 'logical').toUpperCase())}</div>` : '';
            const seqHint = store.current === 'uml-sequence' ? '<div class="generic-body" style="font-size:11px;color:#64748b;">time axis</div>' : '';
            if (store.current === 'uml-state' && (node.type === 'initial' || node.type === 'final')) {
              el.innerHTML = `
                <div class="node-head node-drag-handle" style="background:${Utils.escape(nodeStyle.headerFill || '#2563eb')};color:${Utils.escape(nodeStyle.textColor || '#ffffff')}"><div><strong>${Utils.escape(node.name)}</strong></div></div>
              `;
              fragment.appendChild(el);
              return;
            }
            const roadmapHint = store.current === 'roadmap'
              ? `<div class="generic-body roadmap-meta">timebox: ${Utils.escape(node.timebox || '-')} | release: ${Utils.escape(node.release || '-')}</div>`
              : '';
            const storyHint = store.current === 'story-map'
              ? `<div class="generic-body story-meta">slice: ${Utils.escape(node.slice || 'MVP')}</div>`
              : '';
            const wbsHint = store.current === 'wbs'
              ? `<div class="generic-body wbs-meta">${Utils.escape(node.type || 'task').toUpperCase()}</div>`
              : '';
            const ganttHint = store.current === 'gantt'
              ? `<div class="gantt-body"><div class="gantt-labels">${Utils.escape(node.startDate || '-')} - ${Utils.escape(node.endDate || '-')} (${Utils.escape(String(node.duration || ''))}d)</div><div class="gantt-track"><span class="gantt-bar ${node.type === 'milestone' || node.milestone ? 'milestone' : ''}" style="--gantt-left:${Utils.escape(String(node._ganttLeft || 0))}%;--gantt-width:${Utils.escape(String(node._ganttWidth || 8))}%"></span></div></div>`
              : '';
            const pertStats = store.current === 'pert-cpm' ? analyzePert().nodeStats.get(node.id) : null;
            const pertHint = store.current === 'pert-cpm'
              ? `<div class="generic-body pert-meta">d=${Utils.escape(String(node.duration || 1))} | ES:${Utils.escape(String(Math.round(pertStats?.es || 0)))} EF:${Utils.escape(String(Math.round(pertStats?.ef || 0)))} | LS:${Utils.escape(String(Math.round(pertStats?.ls || 0)))} LF:${Utils.escape(String(Math.round(pertStats?.lf || 0)))} | slack:${Utils.escape(String(Math.round(pertStats?.slack || 0)))}</div>`
              : '';
            const body = isUMLMode()
              ? `<div class="uml-section">${Utils.escape(details || '+ attributes\n+ methods')}</div>`
              : `<div class="generic-body">${Utils.escape(details || 'Detay yok')}</div>`;
            const dfdInfo = isDFDMode()
              ? `
                <div class="dfd-info-wrap">
                  <span class="dfd-info-icon" aria-label="Açıklama">!</span>
                  <div class="dfd-info-tip">${Utils.escape(details || 'Bu nesne için açıklama yok.')}</div>
                </div>
              `
              : '';
            const content = isDFDMode()
              ? ''
              : (store.current === 'roadmap' ? roadmapHint
                : store.current === 'story-map' ? storyHint
                  : store.current === 'wbs' ? wbsHint
                    : store.current === 'gantt' ? ganttHint
                      : store.current === 'pert-cpm' ? pertHint
                        : body);
            el.innerHTML = `
              <div class="node-head node-drag-handle" style="background:${Utils.escape(nodeStyle.headerFill || '#2563eb')};color:${Utils.escape(nodeStyle.textColor || '#ffffff')}">
                <div><strong>${Utils.escape(node.name)}</strong></div>
                <div class="summary-actions">
                  <button class="icon-btn" data-action="edit-node" data-node-id="${node.id}">✎</button>
                  <button class="icon-btn danger" data-action="delete-node" data-node-id="${node.id}">🗑</button>
                </div>
              </div>
              ${content}
              ${dfdInfo}
              ${modeHint}
              ${seqHint}
            `;
          }
          fragment.appendChild(el);
        });
        DOM.canvas.appendChild(fragment);
      },
      relationOptions() {
        const nodes = getVisibleGraph().nodes;
        const prevSource = DOM.relSource.value;
        const prevTarget = DOM.relTarget.value;
        const options = ['<option value="">Seç...</option>'].concat(nodes.map((node) => `<option value="${node.id}">${Utils.escape(node.name)}</option>`));
        DOM.relSource.innerHTML = options.join('');
        DOM.relTarget.innerHTML = options.join('');
        DOM.relSource.value = nodes.some((n) => n.id === prevSource) ? prevSource : (nodes[0]?.id || '');
        DOM.relTarget.value = nodes.some((n) => n.id === prevTarget) ? prevTarget : (nodes[1]?.id || nodes[0]?.id || '');

        if (isERDMode()) {
          const erdView = getERDViewMode();
          const sourceNode = selectors.findNode(DOM.relSource.value);
          const targetNode = selectors.findNode(DOM.relTarget.value);
          const sourceRows = sourceNode?.rows || [];
          const targetRows = targetNode?.rows || [];
          const prevSourceField = DOM.relSourceField.value;
          const prevTargetField = DOM.relTargetField.value;

          DOM.relSourceField.innerHTML = sourceRows.map((row) => `<option value="${row.id}">${Utils.escape(row.name)} (${Utils.escape(row.type || '')})</option>`).join('');
          DOM.relTargetField.innerHTML = targetRows.map((row) => `<option value="${row.id}">${Utils.escape(row.name)} (${Utils.escape(row.type || '')})</option>`).join('');

          const preferredSource = sourceRows.find((row) => row.id === prevSourceField) || sourceRows.find((row) => row.isPk) || sourceRows[0];
          const preferredTarget = targetRows.find((row) => row.id === prevTargetField) || targetRows.find((row) => row.isFk) || targetRows.find((row) => row.isPk) || targetRows[0];
          DOM.relSourceField.value = preferredSource?.id || '';
          DOM.relTargetField.value = preferredTarget?.id || '';
          const conceptual = erdView === 'conceptual';
          DOM.relSourceField.disabled = conceptual;
          DOM.relTargetField.disabled = conceptual;
          DOM.btnAddRel.disabled = conceptual
            ? !(sourceNode && targetNode && sourceNode.id !== targetNode.id)
            : !(sourceNode && targetNode && sourceNode.id !== targetNode.id && DOM.relSourceField.value && DOM.relTargetField.value);
        } else {
          const allowSelf = store.current === 'uml-state' || store.current === 'uml-sequence';
          DOM.btnAddRel.disabled = !(DOM.relSource.value && DOM.relTarget.value && (allowSelf || DOM.relSource.value !== DOM.relTarget.value));
        }
      },
      viewTransform() {
        const state = selectors.moduleState();
        DOM.canvas.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
        DOM.zoomText.textContent = `${Math.round(state.zoom * 100)}%`;
        const gridSize = 24 * state.zoom;
        DOM.grid.style.backgroundSize = `${gridSize}px ${gridSize}px`;
        DOM.grid.style.backgroundPosition = `${state.panX}px ${state.panY}px`;
      },
      edges() {
        DOM.svg.innerHTML = document.getElementById('svg-defs').outerHTML;
        DOM.canvas.querySelectorAll('.edge-label').forEach((el) => el.remove());
        const fragment = document.createDocumentFragment();
        const graph = getVisibleGraph();

        const nodeRects = new Map();
        graph.nodes.forEach((node) => {
          const el = document.getElementById(`node-${node.id}`);
          if (!el) return;
          nodeRects.set(node.id, {
            left: node.x,
            top: node.y,
            width: el.offsetWidth || 220,
            height: el.offsetHeight || 120,
            right: node.x + (el.offsetWidth || 220),
            bottom: node.y + (el.offsetHeight || 120)
          });
        });

        if (store.current === 'uml-sequence') {
          DOM.canvas.querySelectorAll('.seq-activation').forEach((el) => el.remove());
          const seqEdges = graph.edges.slice().sort((a, b) => (Number(a.sequenceOrder || 0) || 0) - (Number(b.sequenceOrder || 0) || 0));
          const baseY = 150;
          const stepY = 38;
          const activationMap = new Map();
          seqEdges.forEach((edge, idx) => {
            const sourceRect = nodeRects.get(edge.source);
            const targetRect = nodeRects.get(edge.target);
            if (!sourceRect || !targetRect) return;
            const y = baseY + idx * stepY;
            const sx = sourceRect.left + sourceRect.width / 2;
            const tx = targetRect.left + targetRect.width / 2;
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            if (edge.source === edge.target || edge.type === 'self') {
              path.setAttribute('d', `M ${sx} ${y} C ${sx + 55} ${y}, ${sx + 55} ${y + 24}, ${sx} ${y + 24}`);
            } else {
              path.setAttribute('d', `M ${sx} ${y} L ${tx} ${y}`);
            }
            path.setAttribute('class', 'edge-path');
            path.dataset.edgeId = edge.id;
            if (edge.type === 'reply') {
              path.style.strokeDasharray = '6 5';
              path.setAttribute('marker-end', 'url(#arrow-solid)');
            } else if (edge.type === 'async') {
              path.style.strokeDasharray = '2 4';
              path.setAttribute('marker-end', 'url(#bpmn-msg)');
            } else {
              path.setAttribute('marker-end', 'url(#arrow-solid)');
            }
            DOM.svg.appendChild(path);

            const label = document.createElement('div');
            label.className = 'edge-label';
            const order = Number(edge.sequenceOrder || 0) || (idx + 1);
            label.textContent = `${order}. ${edge.label || edge.type || 'msg'}`;
            label.style.left = `${(sx + tx) / 2}px`;
            label.style.top = `${y - 14}px`;
            label.dataset.edgeId = edge.id;
            fragment.appendChild(label);

            const targetKey = edge.target;
            if (!activationMap.has(targetKey)) activationMap.set(targetKey, []);
            activationMap.get(targetKey).push({ y, h: 26 });
          });

          activationMap.forEach((bars, nodeId) => {
            const rect = nodeRects.get(nodeId);
            if (!rect) return;
            bars.forEach((bar) => {
              const el = document.createElement('div');
              el.className = 'seq-activation';
              el.style.left = `${rect.left + rect.width / 2 - 6}px`;
              el.style.top = `${bar.y - 2}px`;
              el.style.height = `${bar.h}px`;
              DOM.canvas.appendChild(el);
            });
          });
          DOM.canvas.appendChild(fragment);
          return;
        }

        const rowCenter = (nodeId, rowId) => {
          const rowEl = document.getElementById(`row-${nodeId}-${rowId}`);
          if (!rowEl) return null;
          return rowEl.offsetTop + (rowEl.offsetHeight / 2);
        };

        const checkCollision = (x1, y1, x2, y2, skipA, skipB) => {
          const pad = 18;
          const minX = Math.min(x1, x2) - pad;
          const maxX = Math.max(x1, x2) + pad;
          const minY = Math.min(y1, y2) - pad;
          const maxY = Math.max(y1, y2) + pad;
          for (const [nodeId, rect] of nodeRects.entries()) {
            if (nodeId === skipA || nodeId === skipB) continue;
            if (minX < rect.right && maxX > rect.left && minY < rect.bottom && maxY > rect.top) {
              if (Math.abs(y1 - y2) < 0.1 && y1 > rect.top - pad && y1 < rect.bottom + pad) return true;
              if (Math.abs(x1 - x2) < 0.1 && x1 > rect.left - pad && x1 < rect.right + pad) return true;
            }
          }
          return false;
        };

        const provisional = [];
        const portRegistry = new Map();
        const pairRegistry = new Map();
        const flowRegistry = new Map();

        graph.edges.forEach((edge, index) => {
          const sourceRect = nodeRects.get(edge.source);
          const targetRect = nodeRects.get(edge.target);
          if (!sourceRect || !targetRect) return;

          let y1 = sourceRect.top + sourceRect.height / 2;
          let y2 = targetRect.top + targetRect.height / 2;

          if (isERDMode()) {
            const sourceRowCenter = edge.sourceCol ? rowCenter(edge.source, edge.sourceCol) : null;
            const targetRowCenter = edge.targetCol ? rowCenter(edge.target, edge.targetCol) : null;
            if (sourceRowCenter != null) y1 = sourceRect.top + sourceRowCenter;
            if (targetRowCenter != null) y2 = targetRect.top + targetRowCenter;
          }

          const sourceCenterX = sourceRect.left + sourceRect.width / 2;
          const targetCenterX = targetRect.left + targetRect.width / 2;
          let startX, endX, startDir, endDir;
          if (sourceRect.right + 48 < targetRect.left) {
            startX = sourceRect.right;
            endX = targetRect.left;
            startDir = 'right';
            endDir = 'left';
          } else if (sourceRect.left - 48 > targetRect.right) {
            startX = sourceRect.left;
            endX = targetRect.right;
            startDir = 'left';
            endDir = 'right';
          } else if (sourceCenterX <= targetCenterX) {
            startX = sourceRect.left;
            endX = targetRect.left;
            startDir = 'left';
            endDir = 'left';
          } else {
            startX = sourceRect.right;
            endX = targetRect.right;
            startDir = 'right';
            endDir = 'right';
          }


          const sourcePortKey = `${edge.source}|${edge.sourceCol || 'node'}|${startDir}`;
          const targetPortKey = `${edge.target}|${edge.targetCol || 'node'}|${endDir}`;
          const pairKey = [edge.source, edge.target].sort().join('|');
          const flowKey = `${edge.source}|${edge.target}|${startDir}|${endDir}`;
          if (!portRegistry.has(sourcePortKey)) portRegistry.set(sourcePortKey, []);
          if (!portRegistry.has(targetPortKey)) portRegistry.set(targetPortKey, []);
          if (!pairRegistry.has(pairKey)) pairRegistry.set(pairKey, []);
          if (!flowRegistry.has(flowKey)) flowRegistry.set(flowKey, []);
          portRegistry.get(sourcePortKey).push(edge.id);
          portRegistry.get(targetPortKey).push(edge.id);
          pairRegistry.get(pairKey).push(edge.id);
          flowRegistry.get(flowKey).push(edge.id);

          provisional.push({ edge, index, sourceRect, targetRect, y1, y2, startX, endX, startDir, endDir, sourcePortKey, targetPortKey, pairKey, flowKey });
        });

        const portOffsets = new Map();
        const edgeOrder = new Map(graph.edges.map((edge, idx) => [edge.id, idx]));
        portRegistry.forEach((edgeIds, key) => {
          edgeIds.sort((a, b) => (edgeOrder.get(a) || 0) - (edgeOrder.get(b) || 0));
          if (edgeIds.length === 1) {
            portOffsets.set(`${key}|${edgeIds[0]}`, 0);
            return;
          }
          const spacing = 14;
          const start = -((edgeIds.length - 1) * spacing) / 2;
          edgeIds.forEach((edgeId, idx) => {
            portOffsets.set(`${key}|${edgeId}`, start + idx * spacing);
          });
        });
        const pairOffsets = new Map();
        pairRegistry.forEach((edgeIds, key) => {
          if (edgeIds.length === 1) {
            pairOffsets.set(`${key}|${edgeIds[0]}`, 0);
            return;
          }
          const spacing = 18;
          const start = -((edgeIds.length - 1) * spacing) / 2;
          edgeIds.forEach((edgeId, idx) => {
            pairOffsets.set(`${key}|${edgeId}`, start + idx * spacing);
          });
        });
        const flowOffsets = new Map();
        flowRegistry.forEach((edgeIds, key) => {
          if (edgeIds.length === 1) {
            flowOffsets.set(`${key}|${edgeIds[0]}`, 0);
            return;
          }
          const spacing = isFlowMode() ? 30 : 16;
          const start = -((edgeIds.length - 1) * spacing) / 2;
          edgeIds.forEach((edgeId, idx) => {
            flowOffsets.set(`${key}|${edgeId}`, start + idx * spacing);
          });
        });
        const labelStack = new Map();

        const buildPath = (points) => {
          const radius = Number(getComputedStyle(document.documentElement).getPropertyValue('--line-radius')) || 0;
          if (!radius || points.length < 4) {
            return `M ${points.map((pt) => `${pt.x} ${pt.y}`).join(' L ')}`;
          }
          let d = `M ${points[0].x} ${points[0].y}`;
          for (let i = 1; i < points.length - 1; i += 1) {
            const prev = points[i - 1];
            const curr = points[i];
            const next = points[i + 1];
            const prevHorizontal = prev.y === curr.y;
            const nextHorizontal = curr.y === next.y;
            if (prevHorizontal === nextHorizontal) {
              d += ` L ${curr.x} ${curr.y}`;
              continue;
            }
            const r = Math.min(radius, Math.abs(curr.x - prev.x), Math.abs(next.y - curr.y), Math.abs(curr.y - prev.y), Math.abs(next.x - curr.x));
            if (prevHorizontal) {
              const dirX = curr.x > prev.x ? 1 : -1;
              const dirY = next.y > curr.y ? 1 : -1;
              d += ` L ${curr.x - dirX * r} ${curr.y}`;
              d += ` Q ${curr.x} ${curr.y} ${curr.x} ${curr.y + dirY * r}`;
            } else {
              const dirY = curr.y > prev.y ? 1 : -1;
              const dirX = next.x > curr.x ? 1 : -1;
              d += ` L ${curr.x} ${curr.y - dirY * r}`;
              d += ` Q ${curr.x} ${curr.y} ${curr.x + dirX * r} ${curr.y}`;
            }
          }
          const last = points[points.length - 1];
          d += ` L ${last.x} ${last.y}`;
          return d;
        };

        provisional.forEach(({ edge, index, y1: baseY1, y2: baseY2, startX, endX, startDir, endDir, sourcePortKey, targetPortKey, pairKey, flowKey }) => {
          const edgeStyle = ensureEdgeStyle(edge);
          let y1 = baseY1 + (portOffsets.get(`${sourcePortKey}|${edge.id}`) || 0);
          let y2 = baseY2 + (portOffsets.get(`${targetPortKey}|${edge.id}`) || 0);
          const pairShift = pairOffsets.get(`${pairKey}|${edge.id}`) || 0;
          const flowShift = flowOffsets.get(`${flowKey}|${edge.id}`) || 0;
          const routeShiftY = Number(edge.routeShiftY || 0);
          const routeShiftX = Number(edge.routeShiftX || 0);
          y1 += routeShiftY;
          y2 += routeShiftY;
          y1 += pairShift * 0.35;
          y2 += pairShift * 0.35;
          y1 += flowShift * 0.45;
          y2 += flowShift * 0.45;

          if (Math.abs(y1 - y2) < 8) {
            const midY = (y1 + y2) / 2;
            y1 = midY;
            y2 = midY;
          }

          let bendX = edge.bendX;
          if (bendX == null) {
            const offset = (isFlowMode() ? 54 : 42) + (index % 4) * 16;
            if ((startDir === 'right' && endDir === 'left') || (startDir === 'left' && endDir === 'right')) bendX = (startX + endX) / 2;
            else if (startDir === 'left' && endDir === 'left') bendX = Math.min(startX, endX) - offset;
            else bendX = Math.max(startX, endX) + offset;
          }
          bendX += routeShiftX + pairShift * 0.6 + flowShift * 0.35;

          let points = [
            { x: startX, y: y1 },
            { x: bendX, y: y1 },
            { x: bendX, y: y2 },
            { x: endX, y: y2 }
          ];

          let needsSafeY = typeof edge.bendY === 'number';
          if (!needsSafeY) {
            needsSafeY = checkCollision(startX, y1, bendX, y1, edge.source, edge.target) ||
              checkCollision(bendX, y1, bendX, y2, edge.source, edge.target) ||
              checkCollision(bendX, y2, endX, y2, edge.source, edge.target);
          }

          if (needsSafeY) {
            const relevantRects = [...nodeRects.entries()]
              .filter(([nodeId]) => nodeId !== edge.source && nodeId !== edge.target)
              .map(([, rect]) => rect)
              .filter((rect) => rect.right > Math.min(startX, endX) && rect.left < Math.max(startX, endX));

            const safeTop = relevantRects.length ? Math.min(...relevantRects.map((rect) => rect.top)) - 40 : Math.min(y1, y2) - 40;
            const safeBottom = relevantRects.length ? Math.max(...relevantRects.map((rect) => rect.bottom)) + 40 : Math.max(y1, y2) + 40;
            let bendY = typeof edge.bendY === 'number'
              ? edge.bendY + routeShiftY
              : (Math.abs(y1 - safeTop) + Math.abs(y2 - safeTop) <= Math.abs(y1 - safeBottom) + Math.abs(y2 - safeBottom) ? safeTop : safeBottom);
            bendY += pairShift;

            const a = startDir === 'right' ? startX + 24 : startX - 24;
            const b = endDir === 'right' ? endX + 24 : endX - 24;
            points = [
              { x: startX, y: y1 },
              { x: a, y: y1 },
              { x: a, y: bendY },
              { x: b, y: bendY },
              { x: b, y: y2 },
              { x: endX, y: y2 }
            ];
          }

          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', buildPath(points));
          path.setAttribute('class', 'edge-path');
          path.dataset.edgeId = edge.id;
          path.style.stroke = edgeStyle.stroke || '#94a3b8';
          path.style.strokeWidth = String(Number(edgeStyle.strokeWidth || 1.8));
          if (edgeStyle.dash) path.style.strokeDasharray = edgeStyle.dash;
          if (selectionManager.isEdgeSelected(edge.id)) path.classList.add('selected-edge');

          if (isERDMode()) {
            path.setAttribute('marker-start', `url(#mark-${edge.startCard || '1-req'}-${startDir})`);
            path.setAttribute('marker-end', `url(#mark-${edge.endCard || 'N-opt'}-${endDir})`);
          } else {
            let marker = 'arrow-solid';
            if (edge.type === 'inheritance') marker = 'uml-inherit';
            if (edge.type === 'composition') marker = 'uml-comp';
            if (store.current === 'bpmn' && edge.type === 'message') {
              marker = 'bpmn-msg';
              path.style.strokeDasharray = '6 6';
            }
            if (store.current === 'bpmn' && edge.type === 'association') {
              path.style.strokeDasharray = '2 4';
            }
            if (store.current === 'gantt') {
              path.style.strokeDasharray = '5 4';
            }
            if (store.current === 'pert-cpm') {
              const analysis = analyzePert();
              const critical = edge.type === 'critical' || analysis.criticalEdges?.has(edge.id);
              if (critical) {
                path.style.stroke = '#dc2626';
                path.style.strokeWidth = '2.6';
              }
            }
            path.setAttribute('marker-end', `url(#${marker})`);
          }
          DOM.svg.appendChild(path);

          if (points.length === 4) {
            const vertical = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            vertical.setAttribute('x1', points[1].x);
            vertical.setAttribute('y1', points[1].y);
            vertical.setAttribute('x2', points[2].x);
            vertical.setAttribute('y2', points[2].y);
            vertical.setAttribute('class', 'edge-handle v');
            vertical.dataset.edgeId = edge.id;
            vertical.dataset.mode = 'bendX';
            vertical.dataset.value = String(points[1].x);
            DOM.svg.appendChild(vertical);

            const top = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            top.setAttribute('x1', points[0].x);
            top.setAttribute('y1', points[0].y);
            top.setAttribute('x2', points[1].x);
            top.setAttribute('y2', points[1].y);
            top.setAttribute('class', 'edge-handle h');
            top.dataset.edgeId = edge.id;
            top.dataset.mode = 'bendY';
            top.dataset.value = String(points[1].y);
            DOM.svg.appendChild(top);
          } else if (points.length === 6) {
            const middle = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            middle.setAttribute('x1', points[2].x);
            middle.setAttribute('y1', points[2].y);
            middle.setAttribute('x2', points[3].x);
            middle.setAttribute('y2', points[3].y);
            middle.setAttribute('class', 'edge-handle h');
            middle.dataset.edgeId = edge.id;
            middle.dataset.mode = 'bendY';
            middle.dataset.value = String(points[2].y);
            DOM.svg.appendChild(middle);
          }

          const routeHandle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          const routePoint = points.length === 4
            ? { x: points[1].x, y: (points[1].y + points[2].y) / 2 }
            : { x: (points[2].x + points[3].x) / 2, y: points[2].y };
          routeHandle.setAttribute('cx', routePoint.x);
          routeHandle.setAttribute('cy', routePoint.y);
          routeHandle.setAttribute('r', '6');
          routeHandle.setAttribute('class', 'edge-handle route');
          routeHandle.dataset.edgeId = edge.id;
          routeHandle.dataset.mode = 'route';
          routeHandle.dataset.baseX = String(routeShiftX);
          routeHandle.dataset.baseY = String(routeShiftY);
          DOM.svg.appendChild(routeHandle);

          const stateLabel = store.current === 'uml-state'
            ? `${edge.label || ''}${edge.guard ? ` [${edge.guard}]` : ''}`.trim()
            : '';
          const effectiveLabel = stateLabel || edge.label;
          if (effectiveLabel) {
            const labelPoint = points.length === 4
              ? { x: points[1].x, y: (points[1].y + points[2].y) / 2 }
              : { x: (points[2].x + points[3].x) / 2, y: points[2].y };

            const label = document.createElement('div');
            label.className = 'edge-label';
            label.textContent = effectiveLabel;
            label.style.background = edgeStyle.labelBg || '#ffffff';
            label.style.color = edgeStyle.labelTextColor || '#0f172a';
            label.style.borderColor = edgeStyle.stroke || '#94a3b8';
            const key = `${Math.round(labelPoint.x / 28)}|${Math.round(labelPoint.y / 20)}`;
            const slot = labelStack.get(key) || 0;
            labelStack.set(key, slot + 1);
            const sign = slot % 2 === 0 ? -1 : 1;
            const magnitude = 12 + Math.floor(slot / 2) * 10;
            label.style.left = `${labelPoint.x}px`;
            label.style.top = `${labelPoint.y + sign * magnitude}px`;
            label.dataset.edgeId = edge.id;
            if (selectionManager.isEdgeSelected(edge.id)) label.classList.add('selected-edge-label');
            fragment.appendChild(label);
          }
        });

        DOM.canvas.appendChild(fragment);
        renderSelectionInspector();
      },
      all() {
        validator.clean();
        render.modeUI();
        render.stats();
        render.sidebar();
        renderValidationPanel();
        render.nodes();
        render.relationOptions();
        render.viewTransform();
        requestAnimationFrame(render.edges);
      }
    };

    const modals = {
      open(id) {
        document.getElementById(id).classList.add('active');
      },
      close(id) {
        document.getElementById(id).classList.remove('active');
      },
      closeAll() {
        document.querySelectorAll('.overlay.active').forEach((el) => el.classList.remove('active'));
      }
    };

    const nodeActions = {
      open(nodeId = '') {
        const editing = nodeId ? selectors.findNode(nodeId) : null;
        DOM.nodeEditId.value = editing?.id || '';
        DOM.nodeModalTitle.textContent = editing ? 'Nesneyi düzenle' : 'Yeni nesne';
        DOM.nodeTypeWrap.classList.toggle('hidden', isERDMode());
        DOM.nodeSchemaWrap.classList.toggle('hidden', !isERDMode());
        DOM.nodeDetailsWrap.classList.toggle('hidden', isERDMode());
        DOM.nodeDfdWrap.classList.toggle('hidden', !isDFDMode());
        DOM.nodeRoadmapWrap.classList.toggle('hidden', store.current !== 'roadmap');
        DOM.nodeStoryWrap.classList.toggle('hidden', store.current !== 'story-map');
        DOM.nodeScheduleWrap.classList.toggle('hidden', !(store.current === 'gantt' || store.current === 'pert-cpm'));

        DOM.nodeType.innerHTML = getNodeTypeOptions().map((item) =>
          `<option value="${Utils.escape(item.value)}">${Utils.escape(item.label)}</option>`
        ).join('');

        DOM.nodeName.value = editing?.name || '';
        DOM.nodeSchema.value = editing?.schema || 'public';
        DOM.nodeDetails.value = editing?.details || '';
        DOM.nodeType.value = editing?.type || getModeDefaultNodeType();
        DOM.nodeTimebox.value = editing?.timebox || 'Q2 2026';
        DOM.nodeRelease.value = editing?.release || 'R1';
        DOM.nodeSlice.value = editing?.slice || (selectors.moduleState().metadata?.storyMap?.slices?.[0] || 'MVP');
        DOM.nodeStartDate.value = fmtDate(editing?.startDate) || '2026-01-01';
        DOM.nodeEndDate.value = fmtDate(editing?.endDate) || DOM.nodeStartDate.value;
        DOM.nodeDuration.value = String(editing?.duration || 1);
        DOM.nodeMilestone.checked = Boolean(editing?.milestone || editing?.type === 'milestone');
        if (isDFDMode()) {
          const processOptions = ['<option value="">None</option>'].concat(
            selectors.nodes()
              .filter((node) => node.type === 'process' && node.id !== editing?.id)
              .map((node) => `<option value="${node.id}">${Utils.escape(node.name)}</option>`)
          );
          DOM.nodeDfdParent.innerHTML = processOptions.join('');
          DOM.nodeDfdLevel.value = String(editing?.dfdLevel ?? 0);
          DOM.nodeDfdParent.value = editing?.parentProcessId || '';
        }
        modals.open('node-modal');
      },
      save() {
        const nameRaw = DOM.nodeName.value.trim();
        if (!nameRaw) {
          Utils.toast('Nesne adı zorunlu.', 'error');
          return;
        }
        const state = selectors.moduleState();
        const editingId = DOM.nodeEditId.value;
        const name = isERDMode() ? Utils.toSnakeUpper(nameRaw) : nameRaw;

        if (editingId) {
          const node = selectors.findNode(editingId);
          if (!node) return;
          ensureNodeStyle(node);
          node.name = name;
          node.type = DOM.nodeType.value || node.type;
          node.schema = DOM.nodeSchema.value.trim() || 'public';
          node.details = DOM.nodeDetails.value.trim();
          if (isDFDMode()) {
            node.dfdLevel = Number(DOM.nodeDfdLevel.value || 0);
            node.parentProcessId = DOM.nodeDfdParent.value || '';
          }
          if (store.current === 'roadmap') {
            node.timebox = String(DOM.nodeTimebox.value || node.timebox || 'Q2 2026').trim();
            node.release = String(DOM.nodeRelease.value || node.release || 'R1').trim();
          }
          if (store.current === 'story-map') {
            node.slice = String(DOM.nodeSlice.value || node.slice || 'MVP').trim();
          }
          if (store.current === 'gantt' || store.current === 'pert-cpm') {
            node.startDate = fmtDate(DOM.nodeStartDate.value) || node.startDate || '2026-01-01';
            node.endDate = fmtDate(DOM.nodeEndDate.value) || node.endDate || node.startDate;
            node.duration = Number(DOM.nodeDuration.value || node.duration || 1) || 1;
            node.milestone = Boolean(DOM.nodeMilestone.checked || node.type === 'milestone');
          }
          if (store.current === 'gantt') normalizeGanttNode(node);
          if (store.current === 'roadmap') {
            if (!node.timebox) node.timebox = 'Q2 2026';
            if (!node.release) node.release = 'R1';
          }
          if (store.current === 'story-map' && !node.slice) {
            node.slice = selectors.moduleState().metadata?.storyMap?.slices?.[0] || 'MVP';
          }
          if (store.current === 'pert-cpm' && (!node.duration || Number(node.duration) < 1)) {
            node.duration = 1;
          }
        } else {
          const panAwareX = (-state.panX + 260) / state.zoom;
          const panAwareY = (-state.panY + 180) / state.zoom;
          const node = {
            id: Utils.id('node'),
            name,
            type: isERDMode() ? 'table' : (DOM.nodeType.value || getModeDefaultNodeType()),
            schema: DOM.nodeSchema.value.trim() || 'public',
            details: DOM.nodeDetails.value.trim(),
            x: Utils.clamp(panAwareX, 20, CONFIG.canvasWidth - 360),
            y: Utils.clamp(panAwareY, 20, CONFIG.canvasHeight - 240),
            rows: []
          };
          node.style = getNodeDefaultStyle(node.type);
          if (isDFDMode()) {
            node.dfdLevel = Number(DOM.nodeDfdLevel.value || 0);
            node.parentProcessId = DOM.nodeDfdParent.value || '';
          }
          if (store.current === 'roadmap') {
            node.timebox = String(DOM.nodeTimebox.value || 'Q2 2026').trim();
            node.release = String(DOM.nodeRelease.value || 'R1').trim();
          }
          if (store.current === 'story-map') {
            node.slice = String(DOM.nodeSlice.value || 'MVP').trim();
          }
          if (store.current === 'gantt' || store.current === 'pert-cpm') {
            node.startDate = fmtDate(DOM.nodeStartDate.value) || selectors.moduleState().metadata?.gantt?.start || '2026-01-01';
            node.endDate = fmtDate(DOM.nodeEndDate.value) || node.startDate;
            node.duration = Number(DOM.nodeDuration.value || 1) || 1;
            node.milestone = Boolean(DOM.nodeMilestone.checked || node.type === 'milestone');
          }
          if (isERDMode()) {
            node.rows.push({
              id: Utils.id('row'),
              name: 'id',
              type: 'bigint',
              isPk: true,
              isFk: false,
              isNn: true,
              isUq: false, isIdx: false, defaultVal: ''
            });
          }
          if (store.current === 'roadmap') {
            node.timebox = 'Q2 2026';
            node.release = 'R1';
          }
          if (store.current === 'story-map') {
            node.slice = selectors.moduleState().metadata?.storyMap?.slices?.[0] || 'MVP';
          }
          if (store.current === 'gantt') {
            node.startDate = selectors.moduleState().metadata?.gantt?.start || '2026-01-01';
            node.endDate = node.startDate;
            node.duration = 1;
            node.milestone = node.type === 'milestone';
            normalizeGanttNode(node);
          }
          if (store.current === 'pert-cpm') {
            node.duration = 1;
          }
          selectors.nodes().push(node);
        }

        historyStore.push();
        modals.close('node-modal');
        render.all();
      },
      remove(nodeId) {
        const state = selectors.moduleState();
        state.nodes = state.nodes.filter((node) => node.id !== nodeId);
        state.edges = state.edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId);
        historyStore.push();
        render.all();
        Utils.toast('Nesne silindi.');
      }
    };

    const fieldActions = {
      open(nodeId, rowId = '') {
        const node = selectors.findNode(nodeId);
        if (!node) return;
        const row = rowId ? node.rows.find((item) => item.id === rowId) : null;
        DOM.fieldNodeId.value = nodeId;
        DOM.fieldEditId.value = row?.id || '';
        DOM.fieldModalTitle.textContent = row ? 'Kolonu düzenle' : 'Yeni kolon';
        DOM.fieldName.value = row?.name || '';
        DOM.fieldType.value = row?.type || 'bigint';
        DOM.fieldPk.checked = Boolean(row?.isPk);
        DOM.fieldFk.checked = Boolean(row?.isFk);
        DOM.fieldNn.checked = Boolean(row?.isNn);
        DOM.fieldUq.checked = Boolean(row?.isUq);
        DOM.fieldIdx.checked = Boolean(row?.isIdx);
        DOM.fieldDefault.value = row?.defaultVal || '';
        modals.open('field-modal');
      },
      save() {
        const node = selectors.findNode(DOM.fieldNodeId.value);
        if (!node) return;
        const name = Utils.normalizeName(DOM.fieldName.value);
        if (!name) {
          Utils.toast('Kolon adı zorunlu.', 'error');
          return;
        }
        const payload = {
          name,
          type: DOM.fieldType.value.trim() || 'varchar(255)',
          isPk: DOM.fieldPk.checked,
          isFk: DOM.fieldFk.checked,
          isNn: DOM.fieldNn.checked,
          isUq: DOM.fieldUq.checked,
          isIdx: DOM.fieldIdx.checked,
          defaultVal: DOM.fieldDefault.value.trim()
        };

        const editingId = DOM.fieldEditId.value;
        if (editingId) {
          const row = node.rows.find((item) => item.id === editingId);
          if (row) Object.assign(row, payload);
        } else {
          node.rows.push({ id: Utils.id('row'), ...payload });
        }

        historyStore.push();
        modals.close('field-modal');
        render.all();
      },
      remove(nodeId, rowId) {
        const node = selectors.findNode(nodeId);
        if (!node) return;
        const rowName = String((node.rows || []).find((r) => r.id === rowId)?.name || rowId);
        node.rows = node.rows.filter((row) => row.id !== rowId);
        const linkedEdges = selectors.edges().filter((edge) =>
          (edge.source === nodeId && edge.sourceCol === rowId) ||
          (edge.target === nodeId && edge.targetCol === rowId)
        );
        selectors.moduleState().edges = selectors.edges().filter((edge) =>
          !(edge.source === nodeId && edge.sourceCol === rowId) &&
          !(edge.target === nodeId && edge.targetCol === rowId)
        );
        historyStore.push();
        render.all();
        if (linkedEdges.length) {
          Utils.toast(`Relation cleanup: ${node.name}.${rowName} alanina bagli ${linkedEdges.length} iliski kaldirildi.`, 'warning');
        } else {
          Utils.toast('Kolon silindi.');
        }
      }
    };

    function defaultOneToManyCards() {
      DOM.relSourceCard.value = '1-req';
      DOM.relTargetCard.value = 'N-opt';
      DOM.edgeStartCard.value = '1-req';
      DOM.edgeEndCard.value = 'N-opt';
    }

    function determineFkPlacement(sourceNode, targetNode, sourceCard, targetCard) {
      const sourceMany = String(sourceCard).startsWith('N');
      const targetMany = String(targetCard).startsWith('N');

      if (sourceMany && targetMany) {
        return { type: 'junction' };
      }

      const sourcePk = sourceNode.rows.find((row) => row.isPk) || sourceNode.rows[0];
      const targetPk = targetNode.rows.find((row) => row.isPk) || targetNode.rows[0];
      if (!sourcePk || !targetPk) {
        throw new Error('İlişki kurmak için iki tabloda da en az bir kolon olmalı.');
      }

      if (!sourceMany && targetMany) {
        return {
          fkOwner: targetNode,
          referenceNode: sourceNode,
          referencePk: sourcePk,
          sourceCol: sourcePk.id,
          targetColName: `${sourceNode.name.toLowerCase()}_${sourcePk.name.toLowerCase()}`
        };
      }

      if (sourceMany && !targetMany) {
        return {
          fkOwner: sourceNode,
          referenceNode: targetNode,
          referencePk: targetPk,
          sourceCol: null,
          targetColName: `${targetNode.name.toLowerCase()}_${targetPk.name.toLowerCase()}`
        };
      }

      return {
        fkOwner: targetNode,
        referenceNode: sourceNode,
        referencePk: sourcePk,
        sourceCol: sourcePk.id,
        targetColName: `${sourceNode.name.toLowerCase()}_${sourcePk.name.toLowerCase()}`
      };
    }

    function addOrReuseFk(ownerNode, targetName, refPk) {
      const existing = ownerNode.rows.find((row) => row.name === targetName);
      if (existing) {
        existing.isFk = true;
        existing.type = refPk.type || existing.type;
        existing.isIdx = true;
        return existing.id;
      }
      const row = {
        id: Utils.id('row'),
        name: targetName,
        type: refPk.type || 'bigint',
        isPk: false,
        isFk: true,
        isNn: false,
        isUq: false, isIdx: true, defaultVal: ''
      };
      ownerNode.rows.push(row);
      return row.id;
    }

    function sanitizeFieldToken(value) {
      return String(value || '')
        .trim()
        .toLowerCase()
        .replace(/[^\w]+/g, '_')
        .replace(/^_+|_+$/g, '');
    }

    function resolveERDRelationColumns({
      sourceNode,
      targetNode,
      sourceFieldId,
      targetFieldId,
      autoCreateFk = false,
      relationContext = 'manual relation'
    }) {
      const conceptual = getERDViewMode() === 'conceptual';
      if (conceptual) return { sourceCol: '', targetCol: '' };

      const sourceRow = sourceNode?.rows?.find((row) => row.id === sourceFieldId);
      if (!sourceRow) {
        throw new Error(`Source field must be selected for ${relationContext}.`);
      }

      if (autoCreateFk) {
        const deterministicFkName = sanitizeFieldToken(`${sourceNode.name}_${sourceRow.name}`) || 'fk_id';
        const targetCol = addOrReuseFk(targetNode, deterministicFkName, sourceRow);
        return { sourceCol: sourceRow.id, targetCol };
      }

      const selectedTargetRow = targetNode?.rows?.find((row) => row.id === targetFieldId);
      if (selectedTargetRow) {
        return { sourceCol: sourceRow.id, targetCol: selectedTargetRow.id };
      }
      throw new Error('Target field must be selected when auto-create FK is off.');
    }

    function refreshEdgeEditFieldOptions(nodeSelectEl, fieldSelectEl, preferredFieldId = '') {
      const node = selectors.findNode(nodeSelectEl.value);
      const rows = node?.rows || [];
      fieldSelectEl.innerHTML = rows.map((row) =>
        `<option value="${row.id}">${Utils.escape(row.name)} (${Utils.escape(row.type || '')})</option>`
      ).join('');
      if (preferredFieldId && rows.some((row) => row.id === preferredFieldId)) fieldSelectEl.value = preferredFieldId;
      else fieldSelectEl.value = rows[0]?.id || '';
    }

    function populateEdgeEditSelectors(edge) {
      if (!DOM.edgeSourceNode || !DOM.edgeTargetNode) return;
      const options = selectors.nodes().map((node) => `<option value="${node.id}">${Utils.escape(node.name)}</option>`).join('');
      DOM.edgeSourceNode.innerHTML = options;
      DOM.edgeTargetNode.innerHTML = options;
      DOM.edgeSourceNode.value = edge?.source || selectors.nodes()[0]?.id || '';
      DOM.edgeTargetNode.value = edge?.target || selectors.nodes()[1]?.id || selectors.nodes()[0]?.id || '';
      refreshEdgeEditFieldOptions(DOM.edgeSourceNode, DOM.edgeSourceField, edge?.sourceCol || '');
      refreshEdgeEditFieldOptions(DOM.edgeTargetNode, DOM.edgeTargetField, edge?.targetCol || '');
    }

    const edgeActions = {
      open(edgeId = '') {
        const edge = edgeId ? selectors.findEdge(edgeId) : null;
        DOM.edgeEditId.value = edge?.id || '';
        DOM.edgeModalTitle.textContent = edge ? 'İlişkiyi düzenle' : 'Yeni ilişki';
        DOM.btnDeleteEdge?.classList.toggle('hidden', !edge);
        DOM.edgeLabel.value = edge?.label || '';
        DOM.edgeCardsWrap.classList.toggle('hidden', !isERDMode());
        DOM.edgeTypeWrap.classList.toggle('hidden', isERDMode());
        DOM.edgeLinkWrap.classList.toggle('hidden', !isERDMode());
        DOM.edgeSeqWrap.classList.toggle('hidden', store.current !== 'uml-sequence');
        DOM.edgeGuardWrap.classList.toggle('hidden', store.current !== 'uml-state');
        refreshEdgeTypeControls();
        populateEdgeEditSelectors(edge);
        DOM.edgeStartCard.value = edge?.startCard || '1-req';
        DOM.edgeEndCard.value = edge?.endCard || 'N-opt';
        DOM.edgeType.value = edge?.type || 'association';
        DOM.edgeSeqOrder.value = String(edge?.sequenceOrder || '');
        DOM.edgeGuard.value = String(edge?.guard || '');
        modals.open('edge-modal');
      },
      save() {
        const edgeId = DOM.edgeEditId.value;
        const edge = selectors.findEdge(edgeId);
        if (!edge) return;
        edge.label = DOM.edgeLabel.value.trim();
        if (isERDMode()) {
          if (!DOM.edgeSourceNode.value || !DOM.edgeTargetNode.value) {
            Utils.toast('Source and target table must be selected.', 'error');
            return;
          }
          if (DOM.edgeSourceNode.value === DOM.edgeTargetNode.value) {
            Utils.toast('Relation source and target cannot be the same table.', 'error');
            return;
          }
          if (getERDViewMode() !== 'conceptual' && (!DOM.edgeSourceField.value || !DOM.edgeTargetField.value)) {
            Utils.toast('Source field and target field are required for ERD relation update.', 'error');
            return;
          }
          edge.source = DOM.edgeSourceNode.value;
          edge.target = DOM.edgeTargetNode.value;
          edge.sourceCol = DOM.edgeSourceField.value;
          edge.targetCol = DOM.edgeTargetField.value;
          edge.startCard = DOM.edgeStartCard.value;
          edge.endCard = DOM.edgeEndCard.value;
        } else {
          edge.type = DOM.edgeType.value;
          if (store.current === 'uml-sequence') {
            edge.sequenceOrder = Number(DOM.edgeSeqOrder.value || 0) || 0;
          }
          if (store.current === 'uml-state') {
            edge.guard = DOM.edgeGuard.value.trim();
          }
        }
        historyStore.push();
        modals.close('edge-modal');
        render.all();
      },
      remove(edgeId) {
        selectors.moduleState().edges = selectors.edges().filter((edge) => edge.id !== edgeId);
        historyStore.push();
        render.all();
        Utils.toast('İlişki silindi.');
      },
      resetRoute(edgeId) {
        const edge = selectors.findEdge(edgeId);
        if (!edge) return;
        edge.bendX = null;
        edge.bendY = null;
        edge.routeShiftX = 0;
        edge.routeShiftY = 0;
        historyStore.push();
        render.all();
        Utils.toast('İlişki rotası sıfırlandı.');
      }
    };

    function addEdgeRecord(payload) {
      const edgeType = payload.type || 'association';
      selectors.edges().push({
        id: Utils.id('edge'),
        source: payload.source,
        target: payload.target,
        sourceCol: payload.sourceCol || '',
        targetCol: payload.targetCol || '',
        startCard: payload.startCard || '1-req',
        endCard: payload.endCard || 'N-opt',
        label: payload.label || '',
        type: edgeType,
        sequenceOrder: Number(payload.sequenceOrder || 0) || 0,
        guard: payload.guard || '',
        bendX: null,
        bendY: null,
        routeShiftX: 0,
        routeShiftY: 0,
        style: getEdgeDefaultStyle(edgeType)
      });
    }

    function closeQuickRelationPopup() {
      DOM.quickRelPop.classList.remove('active');
      store.ui.quickRelation = null;
    }

    function refreshQuickRelationTargetFields() {
      const targetNode = selectors.findNode(DOM.quickRelTarget.value);
      const rows = targetNode?.rows || [];
      DOM.quickRelTargetField.innerHTML = rows.map((row) =>
        `<option value="${row.id}">${Utils.escape(row.name)} (${Utils.escape(row.type || '')})</option>`
      ).join('');
      DOM.quickRelTargetField.disabled = !isERDMode();
    }

    function openQuickRelationPopup(sourceNodeId, sourceRowId, clientX, clientY) {
      const sourceNode = selectors.findNode(sourceNodeId);
      if (!sourceNode) return;
      store.ui.quickRelation = { sourceNodeId, sourceRowId };

      DOM.quickRelSource.value = sourceNode.name;
      DOM.quickRelSourceField.innerHTML = (sourceNode.rows || []).map((row) =>
        `<option value="${row.id}">${Utils.escape(row.name)} (${Utils.escape(row.type || '')})</option>`
      ).join('');
      if (sourceRowId) DOM.quickRelSourceField.value = sourceRowId;
      DOM.quickRelSourceField.disabled = !isERDMode();

      const targets = selectors.nodes().filter((node) => node.id !== sourceNodeId);
      DOM.quickRelTarget.innerHTML = targets.map((node) => `<option value="${node.id}">${Utils.escape(node.name)}</option>`).join('');
      if (!targets.length) {
        Utils.toast('Önce hedef nesne oluştur.', 'warning');
        closeQuickRelationPopup();
        return;
      }
      DOM.quickRelTarget.value = targets[0].id;
      refreshQuickRelationTargetFields();

      DOM.quickRelPop.classList.remove('hidden');
      DOM.quickRelKind.classList.toggle('hidden', isERDMode());
      DOM.quickRelStartCard.classList.toggle('hidden', !isERDMode());
      DOM.quickRelEndCard.classList.toggle('hidden', !isERDMode());
      DOM.quickRelAutoFk?.parentElement?.classList.toggle('hidden', !isERDMode());
      DOM.quickRelStartCard.value = '1-req';
      DOM.quickRelEndCard.value = 'N-opt';
      DOM.quickRelAutoFk.checked = false;
      DOM.quickRelKind.value = 'association';
      DOM.quickRelLabel.value = '';

      const viewportRect = DOM.viewport.getBoundingClientRect();
      const popRect = { w: 320, h: 330 };
      const left = Utils.clamp(clientX - viewportRect.left + 14, 8, viewportRect.width - popRect.w - 8);
      const top = Utils.clamp(clientY - viewportRect.top + 14, 8, viewportRect.height - popRect.h - 8);
      DOM.quickRelPop.style.left = `${left}px`;
      DOM.quickRelPop.style.top = `${top}px`;
      DOM.quickRelPop.classList.add('active');
    }

    function createQuickRelation() {
      const config = store.ui.quickRelation;
      if (!config) return;
      const sourceNode = selectors.findNode(config.sourceNodeId);
      const targetNode = selectors.findNode(DOM.quickRelTarget.value);
      if (!sourceNode || !targetNode || sourceNode.id === targetNode.id) {
        Utils.toast('Geçerli kaynak/hedef seçilmedi.', 'error');
        return;
      }

      let sourceCol = isERDMode() ? DOM.quickRelSourceField.value : '';
      let targetCol = isERDMode() ? DOM.quickRelTargetField.value : '';
      if (isERDMode()) {
        try {
          const cols = resolveERDRelationColumns({
            sourceNode,
            targetNode,
            sourceFieldId: sourceCol,
            targetFieldId: targetCol,
            autoCreateFk: Boolean(DOM.quickRelAutoFk.checked),
            relationContext: 'quick relation'
          });
          sourceCol = cols.sourceCol;
          targetCol = cols.targetCol;
        } catch (error) {
          Utils.toast(error.message || 'Target field must be selected when auto-create FK is off.', 'error');
          return;
        }
      }

      const exists = selectors.edges().some((edge) =>
        edge.source === sourceNode.id &&
        edge.target === targetNode.id &&
        String(edge.sourceCol || '') === String(sourceCol || '') &&
        String(edge.targetCol || '') === String(targetCol || '')
      );
      if (exists) {
        Utils.toast('Bu ilişki zaten var.', 'warning');
        return;
      }

      addEdgeRecord({
        source: sourceNode.id,
        target: targetNode.id,
        sourceCol,
        targetCol,
        startCard: DOM.quickRelStartCard.value,
        endCard: DOM.quickRelEndCard.value,
        label: DOM.quickRelLabel.value.trim(),
        type: DOM.quickRelKind.value || 'association'
      });

      closeQuickRelationPopup();
      historyStore.push();
      render.all();
      if (isERDMode() && DOM.quickRelAutoFk.checked) Utils.toast('Relation added. Missing FK was auto-created if needed.');
      else Utils.toast('Connect existing fields completed.');
    }

    function addManualRelation() {
      const sourceId = DOM.relSource.value;
      const targetId = DOM.relTarget.value;
      const allowSelf = store.current === 'uml-state' || store.current === 'uml-sequence';
      if (!sourceId || !targetId || (!allowSelf && sourceId === targetId)) {
        Utils.toast('Gecerli kaynak ve hedef sec.', 'error');
        return;
      }

      const sourceNode = selectors.findNode(sourceId);
      const targetNode = selectors.findNode(targetId);
      if (!sourceNode || !targetNode) return;

      if (isERDMode()) {
        const sourceFieldId = DOM.relSourceField.value;
        const targetFieldId = DOM.relTargetField.value;
        let sourceCol = '';
        let targetCol = '';
        try {
          const cols = resolveERDRelationColumns({
            sourceNode,
            targetNode,
            sourceFieldId,
            targetFieldId,
            autoCreateFk: Boolean(DOM.relAutoFk?.checked),
            relationContext: 'manual relation'
          });
          sourceCol = cols.sourceCol;
          targetCol = cols.targetCol;
        } catch (error) {
          Utils.toast(error.message || 'Target field must be selected when auto-create FK is off.', 'error');
          return;
        }
        const exists = selectors.edges().find((edge) =>
          edge.source === sourceNode.id &&
          edge.target === targetNode.id &&
          edge.sourceCol === sourceCol &&
          edge.targetCol === targetCol
        );
        if (exists) {
          Utils.toast('Bu iliski zaten var.', 'warning');
          return;
        }

        addEdgeRecord({
          source: sourceNode.id,
          target: targetNode.id,
          sourceCol,
          targetCol,
          startCard: DOM.relSourceCard.value,
          endCard: DOM.relTargetCard.value,
          label: DOM.relLabel.value.trim(),
          type: 'association'
        });
      } else {
        const relationType = DOM.relUmlType.value || 'association';
        const seqOrder = store.current === 'uml-sequence'
          ? (Math.max(0, ...selectors.edges().map((edge) => Number(edge.sequenceOrder || 0) || 0)) + 1)
          : 0;

        addEdgeRecord({
          source: sourceNode.id,
          target: targetNode.id,
          label: DOM.relLabel.value.trim(),
          type: relationType,
          sequenceOrder: seqOrder
        });
      }

      DOM.relLabel.value = '';
      historyStore.push();
      render.all();
      if (isERDMode() && DOM.relAutoFk?.checked) Utils.toast('Relation added. Missing FK was auto-created if needed.');
      else Utils.toast('Connect existing fields completed.');
    }

    function createJunctionTable(logicalOnly = false) {
      const pending = store.ui.pendingJunction;
      if (!pending) return;
      const { sourceNode, targetNode, label } = pending;

      if (logicalOnly) {
        selectors.edges().push({
          id: Utils.id('edge'),
          source: sourceNode.id,
          target: targetNode.id,
          label: label || 'N:N',
          startCard: 'N-opt',
          endCard: 'N-opt',
          type: 'association',
          bendX: null,
          bendY: null
        });
      } else {
        const sourcePk = sourceNode.rows.find((row) => row.isPk) || sourceNode.rows[0];
        const targetPk = targetNode.rows.find((row) => row.isPk) || targetNode.rows[0];
        const nameBase = Utils.toSnakeUpper(DOM.junctionName.value || `${sourceNode.name}_${targetNode.name}`);
        let junctionName = nameBase;
        let counter = 1;
        while (selectors.nodes().some((node) => node.name === junctionName)) {
          junctionName = `${nameBase}_${counter++}`;
        }

        const junction = {
          id: Utils.id('node'),
          name: junctionName,
          type: 'table',
          schema: 'public',
          details: '',
          x: (sourceNode.x + targetNode.x) / 2,
          y: (sourceNode.y + targetNode.y) / 2 + 120,
          rows: [
            { id: Utils.id('row'), name: `${sourceNode.name.toLowerCase()}_${sourcePk.name.toLowerCase()}`, type: sourcePk.type, isPk: true, isFk: true, isNn: true, isUq: false, isIdx: false, defaultVal: '' },
            { id: Utils.id('row'), name: `${targetNode.name.toLowerCase()}_${targetPk.name.toLowerCase()}`, type: targetPk.type, isPk: true, isFk: true, isNn: true, isUq: false, isIdx: false, defaultVal: '' }
          ]
        };

        selectors.nodes().push(junction);
        selectors.edges().push({
          id: Utils.id('edge'),
          source: sourceNode.id,
          target: junction.id,
          sourceCol: sourcePk.id,
          targetCol: junction.rows[0].id,
          startCard: '1-req',
          endCard: 'N-req',
          label: '',
          type: 'association',
          bendX: null,
          bendY: null
        });
        selectors.edges().push({
          id: Utils.id('edge'),
          source: targetNode.id,
          target: junction.id,
          sourceCol: targetPk.id,
          targetCol: junction.rows[1].id,
          startCard: '1-req',
          endCard: 'N-req',
          label: label || '',
          type: 'association',
          bendX: null,
          bendY: null
        });
      }

      store.ui.pendingJunction = null;
      modals.close('junction-modal');
      historyStore.push();
      render.all();
      Utils.toast(logicalOnly ? 'Mantıksal N:N ilişki çizildi.' : 'Junction table oluşturuldu.');
    }

    function openExportModal() {
      const moduleState = selectors.moduleState();
      const doc = normalizeDiagramDocument({
        id: `${store.current}_${Date.now()}`,
        type: store.current,
        name: getCurrentDef().title,
        metadata: moduleState.metadata,
        nodes: moduleState.nodes,
        edges: moduleState.edges,
        groups: moduleState.groups,
        annotations: moduleState.annotations
      });
      DOM.ioTitle.textContent = 'D??a aktar';
      DOM.ioDesc.textContent = 'JSON, SVG veya PNG olarak d??a aktar. JSON tekrar i?e al?nabilir.';
      DOM.ioText.value = JSON.stringify(doc, null, 2);
      DOM.ioText.readOnly = true;
      DOM.ioActions.innerHTML = `
        <button class="btn btn-outline" id="export-json">JSON indir</button>
        <button class="btn btn-outline" id="export-svg">SVG indir</button>
        <button class="btn btn-primary" id="export-png">PNG indir</button>
        ${store.current === 'gantt' ? '<button class="btn btn-outline" id="export-gantt-csv">CSV indir</button>' : ''}
      `;
      modals.open('io-modal');

      document.getElementById('export-json').onclick = () => {
        downloadBlob(DOM.ioText.value, `${store.current}-architecture.json`, 'application/json');
      };
      document.getElementById('export-svg').onclick = () => {
        const svg = buildExportSVG();
        downloadBlob(svg, `${store.current}-architecture.svg`, 'image/svg+xml');
      };
      document.getElementById('export-png').onclick = async () => {
        const svg = buildExportSVG();
        const blob = await svgToPngBlob(svg);
        if (blob) downloadBlob(blob, `${store.current}-architecture.png`, 'image/png');
      };
      document.getElementById('export-gantt-csv')?.addEventListener('click', exportGanttCsv);
    }

    function openImportModal() {
      DOM.ioTitle.textContent = 'İçe aktar';
      DOM.ioDesc.textContent = 'JSON, SQL DDL veya CSV metni yapıştır. SQL için CREATE TABLE / PRIMARY KEY / FOREIGN KEY / CONSTRAINT desteği vardır.';
      DOM.ioText.value = '';
      DOM.ioText.readOnly = false;
      DOM.ioActions.innerHTML = `
        <button class="btn btn-outline" data-close-modal="io-modal">İptal</button>
        <button class="btn btn-primary" id="run-import">İçe al</button>
      `;
      modals.open('io-modal');
      document.getElementById('run-import').onclick = runImport;
    }

    function splitSqlDefinitions(body) {
      const items = [];
      let current = '';
      let depth = 0;
      let quote = '';
      for (let i = 0; i < body.length; i += 1) {
        const ch = body[i];
        if ((ch === '"' || ch === "'" || ch === '`') && body[i - 1] !== '\\') {
          if (quote === ch) quote = '';
          else if (!quote) quote = ch;
        } else if (!quote) {
          if (ch === '(') depth += 1;
          if (ch === ')') depth -= 1;
          if (ch === ',' && depth === 0) {
            items.push(current.trim());
            current = '';
            continue;
          }
        }
        current += ch;
      }
      if (current.trim()) items.push(current.trim());
      return items;
    }

    function parseCreateTableStatements(sql) {
      const statements = [];
      let index = 0;
      const upper = sql.toUpperCase();
      while (index < sql.length) {
        const createIndex = upper.indexOf('CREATE TABLE', index);
        if (createIndex === -1) break;
        let startParen = sql.indexOf('(', createIndex);
        if (startParen === -1) break;
        let depth = 0;
        let endParen = startParen;
        for (; endParen < sql.length; endParen += 1) {
          if (sql[endParen] === '(') depth += 1;
          if (sql[endParen] === ')') {
            depth -= 1;
            if (depth === 0) break;
          }
        }
        const statement = sql.slice(createIndex, sql.indexOf(';', endParen) > -1 ? sql.indexOf(';', endParen) + 1 : endParen + 1);
        statements.push(statement);
        index = endParen + 1;
      }
      return statements;
    }

    function parseSqlImport(sql) {
      const nodes = [];
      const foreignKeys = [];
      const statements = parseCreateTableStatements(sql);

      statements.forEach((statement, stmtIndex) => {
        const headerMatch = statement.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:(["`]?)([\w]+)\1\.)?(["`]?)([\w]+)\3\s*\(/i);
        if (!headerMatch) return;
        const schema = headerMatch[2] || 'public';
        const tableName = Utils.toSnakeUpper(headerMatch[4]);
        const bodyStart = statement.indexOf('(');
        const bodyEnd = statement.lastIndexOf(')');
        const body = statement.slice(bodyStart + 1, bodyEnd);
        const defs = splitSqlDefinitions(body);

        const node = {
          id: Utils.id('node'),
          name: tableName,
          type: 'table',
          schema,
          x: CONFIG.defaultNodeX + (stmtIndex % 3) * 340,
          y: CONFIG.defaultNodeY + Math.floor(stmtIndex / 3) * 260,
          rows: []
        };

        const pendingTablePKs = [];
        const pendingUniques = new Set();

        defs.forEach((def) => {
          const clean = def.trim();
          const upper = clean.toUpperCase();

          if (/^(CONSTRAINT\s+\w+\s+)?PRIMARY\s+KEY/i.test(upper)) {
            const cols = clean.match(/\((.+)\)/);
            if (cols) {
              cols[1].split(',').map((part) => part.replace(/["`']/g, '').trim()).forEach((name) => pendingTablePKs.push(name));
            }
            return;
          }

          if (/^(CONSTRAINT\s+\w+\s+)?UNIQUE/i.test(upper)) {
            const cols = clean.match(/\((.+)\)/);
            if (cols) {
              cols[1].split(',').map((part) => part.replace(/["`']/g, '').trim()).forEach((name) => pendingUniques.add(name));
            }
            return;
          }

          if (/^(CONSTRAINT\s+\w+\s+)?FOREIGN\s+KEY/i.test(upper)) {
            const fkMatch = clean.match(/FOREIGN\s+KEY\s*\(([^)]+)\)\s*REFERENCES\s+(?:(["`]?)([\w]+)\2\.)?(["`]?)([\w]+)\4\s*\(([^)]+)\)/i);
            if (fkMatch) {
              foreignKeys.push({
                sourceTable: tableName,
                sourceCols: fkMatch[1].split(',').map((part) => part.replace(/["`']/g, '').trim()),
                targetTable: Utils.toSnakeUpper(fkMatch[5]),
                targetCols: fkMatch[6].split(',').map((part) => part.replace(/["`']/g, '').trim())
              });
            }
            return;
          }

          const columnMatch = clean.match(/^(["`]?)([\w]+)\1\s+(.+)$/);
          if (!columnMatch) return;

          const columnName = columnMatch[2];
          const rest = columnMatch[3];
          const tokens = rest.split(/\s+/);
          let type = tokens[0] || 'varchar(255)';
          if (tokens[1] && type.endsWith(')') === false && tokens[1].startsWith('(')) {
            type += tokens[1];
          }

          const row = {
            id: Utils.id('row'),
            name: columnName,
            type,
            isPk: /PRIMARY\s+KEY/i.test(rest),
            isFk: false,
            isNn: /NOT\s+NULL/i.test(rest),
            isUq: /UNIQUE/i.test(rest),
            isIdx: /PRIMARY\s+KEY|UNIQUE/i.test(rest),
            defaultVal: ''
          };

          const defMatch = rest.match(/DEFAULT\s+(.+)$/i);
          if (defMatch) {
            row.defaultVal = defMatch[1].replace(/\s+NOT\s+NULL/i, '').replace(/\s+UNIQUE/i, '').trim();
          }

          const inlineFk = rest.match(/REFERENCES\s+(?:(["`]?)([\w]+)\1\.)?(["`]?)([\w]+)\3\s*\(([^)]+)\)/i);
          if (inlineFk) {
            row.isFk = true;
            foreignKeys.push({
              sourceTable: tableName,
              sourceCols: [columnName],
              targetTable: Utils.toSnakeUpper(inlineFk[4]),
              targetCols: inlineFk[5].split(',').map((part) => part.replace(/["`']/g, '').trim())
            });
          }

          node.rows.push(row);
        });

        pendingTablePKs.forEach((pkName) => {
          const row = node.rows.find((item) => item.name === pkName);
          if (row) { row.isPk = true; row.isIdx = true; }
        });

        pendingUniques.forEach((uqName) => {
          const row = node.rows.find((item) => item.name === uqName);
          if (row) { row.isUq = true; row.isIdx = true; }
        });

        if (node.rows.length === 0) {
          node.rows.push({ id: Utils.id('row'), name: 'id', type: 'bigint', isPk: true, isFk: false, isNn: true, isUq: false, isIdx: false, defaultVal: '' });
        }

        nodes.push(node);
      });

      const edges = [];
      foreignKeys.forEach((fk) => {
        const sourceNode = nodes.find((node) => node.name === fk.sourceTable);
        const targetNode = nodes.find((node) => node.name === fk.targetTable);
        if (!sourceNode || !targetNode) return;
        const sourceRow = sourceNode.rows.find((row) => row.name === fk.sourceCols[0]);
        const targetRow = targetNode.rows.find((row) => row.name === fk.targetCols[0]);
        if (!sourceRow || !targetRow) return;
        sourceRow.isFk = true;
        edges.push({
          id: Utils.id('edge'),
          source: targetNode.id,
          target: sourceNode.id,
          sourceCol: targetRow.id,
          targetCol: sourceRow.id,
          startCard: '1-req',
          endCard: 'N-opt',
          label: '',
          type: 'association',
          bendX: null,
          bendY: null
        });
      });

      return { nodes, edges };
    }

    function runImport() {
      const text = DOM.ioText.value.trim();
      if (!text) {
        Utils.toast('İçe alınacak veri boş.', 'error');
        return;
      }

      try {
        if (text.startsWith('{') && text.includes('"nodes"')) {
          const parsed = JSON.parse(text);
          if (!Array.isArray(parsed.nodes)) throw new Error('JSON içinde nodes alanı yok.');
          const doc = normalizeDiagramDocument(parsed);
          const state = selectors.moduleState();
          state.nodes = doc.nodes;
          state.edges = doc.edges;
          state.groups = doc.groups;
          state.annotations = doc.annotations;
          state.metadata = doc.metadata;
          ensurePositions(state.nodes);
          historyStore.push();
          modals.close('io-modal');
          render.all();
          Utils.toast('JSON içe aktarıldı.');
          return;
        }

        if (/CREATE\s+TABLE/i.test(text)) {
          const result = parseSqlImport(text);
          store.current = 'erd';
          selectors.moduleState().nodes = result.nodes;
          selectors.moduleState().edges = result.edges;
          selectors.moduleState().groups = [];
          selectors.moduleState().annotations = [];
          selectors.moduleState().metadata = {};
          selectors.moduleState().zoom = 1;
          selectors.moduleState().panX = 0;
          selectors.moduleState().panY = 0;
          historyStore.push();
          modals.close('io-modal');
          render.all();
          Utils.toast(`${result.nodes.length} tablo SQL'den içe alındı.`);
          return;
        }

        if (text.includes(',')) {
          if (store.current === 'gantt') {
            importGanttCsv(text);
            modals.close('io-modal');
            Utils.toast('Gantt CSV ice aktarildi.');
            return;
          }
          const lines = text.split(/\r?\n/).filter(Boolean);
          if (lines.length < 1) throw new Error('CSV içeriği boş.');
          const headers = Utils.parseCSVLine(lines[0]).filter(Boolean);
          if (headers.length === 0) throw new Error('CSV başlıkları bulunamadı.');
          const samples = lines.slice(1, 6).map(Utils.parseCSVLine);
          const node = {
            id: Utils.id('node'),
            name: 'CSV_IMPORT',
            type: 'table',
            schema: 'public',
            x: CONFIG.defaultNodeX,
            y: CONFIG.defaultNodeY,
            rows: headers.map((header, idx) => {
              const sample = samples.map((row) => row[idx]).find((item) => item !== undefined && item !== '');
              return {
                id: Utils.id('row'),
                name: header,
                type: Utils.inferType(sample),
                isPk: idx === 0,
                isFk: false,
                isNn: false,
                isUq: false, isIdx: false, defaultVal: ''
              };
            })
          };
          store.current = 'erd';
          selectors.moduleState().nodes = [node];
          selectors.moduleState().edges = [];
          selectors.moduleState().groups = [];
          selectors.moduleState().annotations = [];
          selectors.moduleState().metadata = {};
          selectors.moduleState().zoom = 1;
          selectors.moduleState().panX = 0;
          selectors.moduleState().panY = 0;
          historyStore.push();
          modals.close('io-modal');
          render.all();
          Utils.toast('CSV tablo olarak içe alındı.');
          return;
        }

        DOM.aiInput.value = text;
        modals.close('io-modal');
        generateAI();
      } catch (error) {
        Utils.toast(error.message || 'İçe aktarma başarısız oldu.', 'error');
      }
    }

    function buildExportSVG() {
      const width = CONFIG.canvasWidth;
      const height = CONFIG.canvasHeight;
      let nodesSvg = '';
      let edgesSvg = '';

      const svgClone = DOM.svg.cloneNode(true);
      Array.from(svgClone.querySelectorAll('.edge-handle')).forEach((el) => el.remove());

      selectors.edges().forEach((edge) => {
        const path = svgClone.querySelector(`.edge-path[data-edge-id="${edge.id}"]`);
        if (path) edgesSvg += path.outerHTML;
      });

      selectors.nodes().forEach((node) => {
        const el = document.getElementById(`node-${node.id}`);
        const widthPx = el?.offsetWidth || (isERDMode() ? 290 : 220);
        const heightPx = el?.offsetHeight || 120;
        const titleFill = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#2563eb';
        if (isERDMode()) {
          nodesSvg += `
            <g>
              <rect x="${node.x}" y="${node.y}" width="${widthPx}" height="${heightPx}" rx="14" ry="14" fill="#ffffff" stroke="#e2e8f0"/>
              <rect x="${node.x}" y="${node.y}" width="${widthPx}" height="46" rx="14" ry="14" fill="${titleFill}"/>
              <text x="${node.x + 12}" y="${node.y + 16}" font-size="10" fill="white" opacity="0.85">${Utils.escape(node.schema || 'public')}</text>
              <text x="${node.x + 12}" y="${node.y + 32}" font-size="13" font-weight="700" fill="white">${Utils.escape(node.name)}</text>
              ${(node.rows || []).map((row, idx) => `
                <text x="${node.x + 12}" y="${node.y + 62 + idx * 18}" font-size="11" fill="#0f172a">${Utils.escape(row.name)} : ${Utils.escape(row.type)}</text>
              `).join('')}
            </g>
          `;
        } else {
          nodesSvg += `
            <g>
              <rect x="${node.x}" y="${node.y}" width="${widthPx}" height="${heightPx}" rx="14" ry="14" fill="#ffffff" stroke="#e2e8f0"/>
              <rect x="${node.x}" y="${node.y}" width="${widthPx}" height="46" rx="14" ry="14" fill="${titleFill}"/>
              <text x="${node.x + 12}" y="${node.y + 28}" font-size="13" font-weight="700" fill="white">${Utils.escape(node.name)}</text>
              <text x="${node.x + 12}" y="${node.y + 68}" font-size="11" fill="#475569">${Utils.escape((node.details || '').slice(0, 120))}</text>
            </g>
          `;
        }
      });

      const labels = selectors.edges().map((edge) => {
        const labelEl = DOM.canvas.querySelector(`.edge-label[data-edge-id="${edge.id}"]`);
        if (!labelEl) return '';
        const x = parseFloat(labelEl.style.left || '0');
        const y = parseFloat(labelEl.style.top || '0');
        return `
          <g>
            <rect x="${x - 38}" y="${y - 11}" width="76" height="22" rx="11" ry="11" fill="white" stroke="#e2e8f0"/>
            <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">${Utils.escape(edge.label || '')}</text>
          </g>
        `;
      }).join('');

      return `
        <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          <defs>${document.getElementById('svg-defs').innerHTML}</defs>
          <rect width="${width}" height="${height}" fill="#f8fafc" />
          ${edgesSvg}
          ${labels}
          ${nodesSvg}
        </svg>
      `.trim();
    }

    function downloadBlob(data, filename, mimeType) {
      const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    async function svgToPngBlob(svgText) {
      return new Promise((resolve) => {
        const blob = new Blob([svgText], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = CONFIG.canvasWidth;
          canvas.height = CONFIG.canvasHeight;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(image, 0, 0);
          canvas.toBlob((pngBlob) => {
            URL.revokeObjectURL(url);
            resolve(pngBlob);
          }, 'image/png');
        };
        image.onerror = () => {
          URL.revokeObjectURL(url);
          Utils.toast('PNG üretilemedi.', 'error');
          resolve(null);
        };
        image.src = url;
      });
    }

    async function generateAI() {
      const prompt = DOM.aiInput.value.trim();
      if (!prompt) {
        Utils.toast('AI isteği boş olamaz.', 'error');
        return;
      }
      const adapter = getActiveAdapter();
      const aiRequest = adapter.buildAIPrompt(prompt, {
        nodes: selectors.nodes(),
        edges: selectors.edges()
      });
      const moduleContractMap = {
        erd: 'JSON schema: {nodes:[{name,schema,rows:[{name,type,isPk,isFk,isNn,isUq,isIdx,defaultVal}]}],edges:[{source,target,sourceCol,targetCol,startCard,endCard,label,type}],operations,metadata}.',
        'data-dictionary': 'JSON schema: {metadata:{dictionary:{columns:[...],rows:[...] }},nodes,edges,operations}.',
        'data-lineage': 'JSON schema: {nodes:[{name,type,details}],edges:[{source,target,type,label}],operations,metadata}.',
        dfd: 'JSON schema: {nodes:[{name,type(process|store|entity),details}],edges:[{source,target,label,type}],operations}.',
        bpmn: 'JSON schema: {nodes:[{name,type(event|activity|gateway|pool|lane),details}],edges:[{source,target,label,type(sequence|message|association)}],operations}.',
        'uml-class': 'JSON schema: {nodes:[{name,type(class|interface),details}],edges:[{source,target,label,type(association|inheritance|composition)}],operations}.',
        'uml-usecase': 'JSON schema: {nodes:[{name,type(actor|usecase|boundary),details}],edges:[{source,target,label,type(association|include|extend)}],operations}.',
        'uml-activity': 'JSON schema: {nodes:[{name,type(start|activity|decision|merge|fork|end),details}],edges:[{source,target,label,type(control-flow)}],operations}.',
        'uml-sequence': 'JSON schema: {nodes:[{name,type(lifeline|activation),details}],edges:[{source,target,label,type(sync|async|reply|self),sequenceOrder}],operations}.',
        'uml-state': 'JSON schema: {nodes:[{name,type(initial|state|composite|final),details}],edges:[{source,target,label,type(transition),guard}],operations}.',
        roadmap: 'JSON schema: {nodes:[{name,type(objective|theme|initiative|milestone|release),details,timebox,release}],edges:[{source,target,label,type}],operations}.',
        'story-map': 'JSON schema: {nodes:[{name,type(backbone|epic|story|release),details,slice}],edges:[{source,target,label,type}],operations}.',
        'impact-map': 'JSON schema: {nodes:[{name,type(goal|actor|impact|deliverable),details}],edges:[{source,target,label,type}],operations}.',
        wbs: 'JSON schema: {nodes:[{name,type(deliverable|work-package|task),details}],edges:[{source,target,label,type}],operations}.',
        gantt: 'JSON schema: {nodes:[{name,type(task|milestone|phase),details,startDate,endDate,duration}],edges:[{source,target,label,type(dependency)}],operations}.',
        'pert-cpm': 'JSON schema: {nodes:[{name,type(activity|milestone),details}],edges:[{source,target,label,type(dependency|critical)}],operations}.',
        'c4-context': 'JSON schema: {nodes:[{name,type(person|system|external-system),details}],edges:[{source,target,label,type(relation)}],operations}.',
        'c4-container': 'JSON schema: {nodes:[{name,type(person|system|container|database),details}],edges:[{source,target,label,type(relation|dependency)}],operations}.',
        'c4-component': 'JSON schema: {nodes:[{name,type(container|component|interface),details}],edges:[{source,target,label,type(relation|dependency)}],operations}.',
        'c4-deployment': 'JSON schema: {nodes:[{name,type(deployment-node|container-instance|infrastructure),details}],edges:[{source,target,label,type(relation|dependency)}],operations}.',
        'cloud-topology': 'JSON schema: {nodes:[{name,type(network|gateway|service|database|queue),details}],edges:[{source,target,label,type(network-flow|dependency)}],operations}.',
        microservice: 'JSON schema: {nodes:[{name,type(gateway|service|database|event-bus|queue),details}],edges:[{source,target,label,type(sync|async|data-flow)}],operations}.',
        'customer-journey': 'JSON schema: {nodes:[{name,type(persona|stage|touchpoint|pain|opportunity),details}],edges:[{source,target,label,type}],operations}.',
        'service-blueprint': 'JSON schema: {nodes:[{name,type(customer-action|frontstage|backstage|support),details}],edges:[{source,target,label,type}],operations}.',
        vsm: 'JSON schema: {nodes:[{name,type(step|queue|inventory),details}],edges:[{source,target,label,type}],operations}.',
        sipoc: 'JSON schema: {nodes:[{name,type(supplier|input|process|output|customer),details}],edges:[{source,target,label,type}],operations}.'
      };
      const jsonContract = [
        'json output zorunlu.',
        'yalnızca geçerli bir json object döndür.',
        'markdown veya açıklama metni ekleme.',
        'üst seviye alanlar: nodes, edges, operations, metadata.',
        moduleContractMap[store.current] || ''
      ].join(' ');
      const guardedPrompt = `${jsonContract}\nDiagramType: ${store.current}\nUserPrompt: ${aiRequest.prompt}`;
      const setAIStatus = (active, text = 'AI çalışıyor...') => {
        DOM.aiStatus.classList.toggle('active', Boolean(active));
        DOM.aiStatusText.textContent = text;
        DOM.btnAI.disabled = Boolean(active);
      };
      setAIStatus(true, `${getCurrentDef().title} için AI içerik üretiyor...`);
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: guardedPrompt,
            sysType: aiRequest.aiType || aiRequest.sysType || getCurrentDef().aiType || store.current,
            diagramType: aiRequest.diagramType,
            responseFormat: 'json',
            currentState: {
              nodes: selectors.nodes(),
              edges: selectors.edges()
            }
          })
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || 'AI isteği başarısız.');
        const normalized = adapter.normalizeAIResponse(payload);
        const hasChanges = (normalized?.nodes?.length || 0) + (normalized?.edges?.length || 0) > 0 || Boolean(normalized?.operations);
        if (!hasChanges && STARTER_TEMPLATES[store.current]) {
          applyStarterTemplate();
          Utils.toast('AI boş/eksik yanıt verdiği için modül template fallback uygulandı.', 'warning');
          DOM.aiInput.value = '';
          return;
        }
        mergeAIData(normalized);
        DOM.aiInput.value = '';
      } catch (error) {
        if (STARTER_TEMPLATES[store.current]) {
          applyStarterTemplate();
          Utils.toast(error.message || 'AI isteği başarısız. Template fallback uygulandı.', 'warning');
        } else {
          Utils.toast(error.message || 'AI isteği başarısız.', 'error');
        }
      } finally {
        setAIStatus(false, '');
      }
    }

    function renderHubCards() {
      if (!DOM.hubGrid) return;
      const CATEGORY_ORDER = [
        { key: 'data-modeling', title: 'Data Modeling' },
        { key: 'process-business', title: 'Process & Business' },
        { key: 'uml', title: 'UML' },
        { key: 'architecture', title: 'Architecture' },
        { key: 'planning', title: 'Planning' },
        { key: 'other', title: 'Other' }
      ];
      const categoryByModule = {
        erd: 'data-modeling',
        'data-dictionary': 'data-modeling',
        'data-lineage': 'data-modeling',
        dfd: 'process-business',
        bpmn: 'process-business',
        'uml-class': 'uml',
        'uml-usecase': 'uml',
        'uml-activity': 'uml',
        'uml-sequence': 'uml',
        'uml-state': 'uml',
        'c4-context': 'architecture',
        'c4-container': 'architecture',
        'c4-component': 'architecture',
        'c4-deployment': 'architecture',
        'cloud-topology': 'architecture',
        microservice: 'architecture',
        roadmap: 'planning',
        'story-map': 'planning',
        'impact-map': 'planning',
        wbs: 'planning',
        gantt: 'planning',
        'pert-cpm': 'planning',
        'customer-journey': 'process-business',
        'service-blueprint': 'process-business',
        vsm: 'process-business',
        sipoc: 'process-business'
      };

      const groups = new Map(CATEGORY_ORDER.map((item) => [item.key, []]));
      const modules = MODULE_ORDER.filter((id) => DIAGRAM_DEFS[id]);
      modules.forEach((id) => {
        const bucket = categoryByModule[id] || 'other';
        if (!groups.has(bucket)) groups.set(bucket, []);
        groups.get(bucket).push(id);
      });

      const sections = CATEGORY_ORDER
        .filter((item) => (groups.get(item.key) || []).length > 0)
        .map((item) => {
          const cards = (groups.get(item.key) || []).map((id) => {
            const def = DIAGRAM_DEFS[id];
            return [
              '<article class="hub-card" data-open-module="' + id + '" tabindex="0" role="button" aria-label="' + Utils.escape((def.title || id) + ' modulu ac') + '">',
              '  <div class="icon">' + Utils.escape(def.icon || 'MDL') + '</div>',
              '  <div class="hub-meta">',
              '    <h3>' + Utils.escape(def.title || id) + '</h3>',
              '    <p>' + Utils.escape(def.description || '') + '</p>',
              '  </div>',
              '  <button class="btn btn-primary open" data-open-module="' + id + '" type="button">Studyoyu Ac</button>',
              '</article>'
            ].join('');
          }).join('');
          return [
            '<section class="hub-section" data-hub-category="' + item.key + '">',
            '  <header class="hub-section-head">',
            '    <h2>' + Utils.escape(item.title) + '</h2>',
            '    <span class="hub-section-count">' + String((groups.get(item.key) || []).length) + '</span>',
            '  </header>',
            '  <div class="hub-list">' + cards + '</div>',
            '</section>'
          ].join('');
        }).join('');

      DOM.hubGrid.innerHTML = sections;
      DOM.hubGrid.dataset.moduleCount = String(modules.length);
      console.info(`[hub] rendered modules: ${modules.length}`);
    }

    function normalizeEmail(value) {
      return String(value || '').trim().toLowerCase();
    }

    function setAuthStatus(message = '', isError = false) {
      DOM.authStatus.textContent = message;
      DOM.authStatus.style.color = isError ? '#b91c1c' : '#64748b';
    }

    function setActiveView(view) {
      DOM.auth.classList.toggle('active', view === 'auth');
      DOM.hub.classList.toggle('active', view === 'hub');
      DOM.editor.classList.toggle('active', view === 'editor');
    }

    function renderAuthUser() {
      const email = store.ui.authUser?.email || '';
      const hasUser = Boolean(email);
      DOM.userBadgeHub.classList.toggle('hidden', !hasUser);
      DOM.userBadgeEditor.classList.toggle('hidden', !hasUser);
      DOM.userBadgeHub.textContent = hasUser ? email : '';
      DOM.userBadgeEditor.textContent = hasUser ? email : '';
      DOM.btnLogoutHub.classList.toggle('hidden', !hasUser);
      DOM.btnLogout.classList.toggle('hidden', !hasUser);
    }

    function setAuthenticatedUser(user) {
      store.ui.authUser = user ? { id: String(user.id || ''), email: normalizeEmail(user.email || '') } : null;
      if (store.ui.authUser?.email) {
        localStorage.setItem(AUTH_STORAGE_KEY, store.ui.authUser.email);
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
      renderAuthUser();
    }

    async function authRequest(endpoint, email) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Kimlik dogrulama basarisiz oldu.');
      return payload?.user || null;
    }

    async function handleAuth(action) {
      const email = normalizeEmail(DOM.authEmail.value);
      if (!email) {
        setAuthStatus('E-posta zorunlu.', true);
        return;
      }

      DOM.btnAuthRegister.disabled = true;
      DOM.btnAuthLogin.disabled = true;
      setAuthStatus(action === 'register' ? 'Kayit yapiliyor...' : 'Giris yapiliyor...');

      try {
        const endpoint = action === 'register' ? '/api/auth/register' : '/api/auth/login';
        const user = await authRequest(endpoint, email);
        setAuthenticatedUser(user);
        setAuthStatus('');
        setActiveView('hub');
        Utils.toast(action === 'register' ? 'Kayit basarili.' : 'Giris basarili.');
      } catch (error) {
        setAuthStatus(error.message || 'Islem basarisiz oldu.', true);
      } finally {
        DOM.btnAuthRegister.disabled = false;
        DOM.btnAuthLogin.disabled = false;
      }
    }

    async function restoreAuthSession() {
      const savedEmail = normalizeEmail(localStorage.getItem(AUTH_STORAGE_KEY) || '');
      if (!savedEmail) {
        setAuthenticatedUser(null);
        setActiveView('auth');
        return;
      }
      try {
        const user = await authRequest('/api/auth/login', savedEmail);
        setAuthenticatedUser(user);
        setActiveView('hub');
      } catch (_error) {
        setAuthenticatedUser(null);
        setActiveView('auth');
      }
    }

    function logout() {
      setAuthenticatedUser(null);
      setAuthStatus('');
      setActiveView('auth');
      DOM.authEmail.value = '';
      hideMenus();
      modals.closeAll();
    }

    function openModule(module) {
      if (!store.ui.authUser?.email) {
        setActiveView('auth');
        Utils.toast('Devam etmek icin once giris yapin.', 'warning');
        return;
      }
      if (!store.modules[module]) {
        Utils.toast('Bu diyagram modu su an aktif degil.', 'warning');
        return;
      }
      store.current = module;
      setActiveView('editor');
      render.modeUI();

      const loaded = persistence.load(module);
      if (!loaded) {
        const state = selectors.moduleState();
        state.nodes = [];
        state.edges = [];
        state.groups = [];
        state.annotations = [];
        state.metadata = {};
        state.zoom = 1;
        state.panX = 0;
        state.panY = 0;
        state.history = [];
        state.historyIndex = -1;
        state.dirty = false;
        historyStore.push();
        state.dirty = false;
      }

      DOM.aiChips.innerHTML = '';
      const templateChip = document.createElement('button');
      templateChip.className = 'chip';
      templateChip.textContent = 'Ornek sablon yukle';
      templateChip.type = 'button';
      templateChip.addEventListener('click', applyStarterTemplate);
      DOM.aiChips.appendChild(templateChip);
      (getCurrentDef().suggestions || []).forEach((text) => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = text;
        chip.type = 'button';
        chip.addEventListener('click', () => {
          DOM.aiInput.value = text;
        });
        DOM.aiChips.appendChild(chip);
      });

      defaultOneToManyCards();
      render.all();
    }

    function goHome() {
      if (!store.ui.authUser?.email) {
        setActiveView('auth');
      } else {
        setActiveView('hub');
      }
      hideMenus();
      modals.closeAll();
    }

    function hideMenus() {
      DOM.edgeMenu.classList.remove('active');
      DOM.nodeMenu.classList.remove('active');
      store.ui.context = { type: null, id: null };
      selectionManager.clear();
    }

    function fitToViewport() {
      const nodes = selectors.nodes();
      if (!nodes.length) {
        selectors.moduleState().zoom = 1;
        selectors.moduleState().panX = 0;
        selectors.moduleState().panY = 0;
        render.viewTransform();
        return;
      }
      const bounds = nodes.reduce((acc, node) => {
        const el = document.getElementById(`node-${node.id}`);
        const width = el?.offsetWidth || 260;
        const height = el?.offsetHeight || 140;
        acc.minX = Math.min(acc.minX, node.x);
        acc.minY = Math.min(acc.minY, node.y);
        acc.maxX = Math.max(acc.maxX, node.x + width);
        acc.maxY = Math.max(acc.maxY, node.y + height);
        return acc;
      }, { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity });

      const viewWidth = DOM.viewport.clientWidth - 80;
      const viewHeight = DOM.viewport.clientHeight - 80;
      const contentWidth = bounds.maxX - bounds.minX || 200;
      const contentHeight = bounds.maxY - bounds.minY || 200;
      const zoom = Utils.clamp(Math.min(viewWidth / contentWidth, viewHeight / contentHeight), 0.25, 1.4);
      const state = selectors.moduleState();
      state.zoom = zoom;
      state.panX = (DOM.viewport.clientWidth - contentWidth * zoom) / 2 - bounds.minX * zoom;
      state.panY = (DOM.viewport.clientHeight - contentHeight * zoom) / 2 - bounds.minY * zoom;
      historyStore.push();
      render.viewTransform();
      render.edges();
    }

    function centerViewport() {
      const state = selectors.moduleState();
      state.panX = 0;
      state.panY = 0;
      historyStore.push();
      render.viewTransform();
      render.edges();
    }

    function applyZoom(nextZoom) {
      const state = selectors.moduleState();
      state.zoom = viewportController.clampZoom(nextZoom);
      render.viewTransform();
      render.edges();
    }

    function beginNodeDrag(event, nodeId) {
      const node = selectors.findNode(nodeId);
      if (!node) return;
      const state = selectors.moduleState();
      const nodeEl = document.getElementById(`node-${nodeId}`);
      nodeEl?.classList.add('dragging');
      store.ui.draggingNode = {
        nodeId,
        startX: event.clientX,
        startY: event.clientY,
        originX: node.x,
        originY: node.y,
        zoom: state.zoom
      };
    }

    function beginPan(event) {
      const state = selectors.moduleState();
      store.ui.panning = true;
      DOM.viewport.classList.add('panning');
      const panState = viewportController.beginPan(event.clientX, event.clientY, state.panX, state.panY);
      store.ui.panStartX = panState.panStartX;
      store.ui.panStartY = panState.panStartY;
    }

    function beginEdgeHandleDrag(event, handleEl) {
      const edgeId = handleEl?.dataset?.edgeId;
      const mode = handleEl?.dataset?.mode;
      const edge = selectors.findEdge(edgeId);
      if (!edge) return;
      store.ui.draggingEdge = {
        edgeId,
        mode,
        baseValue: Number(handleEl?.dataset?.value || 0),
        baseX: Number(handleEl?.dataset?.baseX || 0),
        baseY: Number(handleEl?.dataset?.baseY || 0),
        startX: event.clientX,
        startY: event.clientY,
        zoom: selectors.moduleState().zoom
      };
    }

    function onPointerMove(event) {
      const state = selectors.moduleState();

      if (store.ui.panning) {
        const pan = viewportController.computePan(event.clientX, event.clientY, store.ui.panStartX, store.ui.panStartY);
        state.panX = pan.panX;
        state.panY = pan.panY;
        render.viewTransform();
        return;
      }

      if (store.ui.draggingNode) {
        const info = store.ui.draggingNode;
        const node = selectors.findNode(info.nodeId);
        if (!node) return;
        const dx = (event.clientX - info.startX) / info.zoom;
        const dy = (event.clientY - info.startY) / info.zoom;
        node.x = Utils.clamp(info.originX + dx, 20, CONFIG.canvasWidth - 340);
        node.y = Utils.clamp(info.originY + dy, 20, CONFIG.canvasHeight - 240);
        const nodeEl = document.getElementById(`node-${node.id}`);
        if (nodeEl) {
          nodeEl.style.left = `${node.x}px`;
          nodeEl.style.top = `${node.y}px`;
        }
        requestAnimationFrame(render.edges);
        return;
      }

      if (store.ui.draggingEdge) {
        const info = store.ui.draggingEdge;
        const edge = selectors.findEdge(info.edgeId);
        if (!edge) return;
        if (info.mode === 'bendX') {
          edge.bendX = info.baseValue + (event.clientX - info.startX) / info.zoom;
          edge.bendY = null;
        } else if (info.mode === 'bendY') {
          edge.bendY = info.baseValue + (event.clientY - info.startY) / info.zoom;
        } else if (info.mode === 'route') {
          edge.routeShiftX = info.baseX + (event.clientX - info.startX) / info.zoom;
          edge.routeShiftY = info.baseY + (event.clientY - info.startY) / info.zoom;
        }
        requestAnimationFrame(render.edges);
      }
    }

    function endPointer() {
      if (store.ui.draggingNode) {
        const nodeEl = document.getElementById(`node-${store.ui.draggingNode.nodeId}`);
        nodeEl?.classList.remove('dragging');
        store.ui.draggingNode = null;
        historyStore.push();
        render.all();
      }
      if (store.ui.draggingEdge) {
        store.ui.draggingEdge = null;
        historyStore.push();
        render.all();
      }
      if (store.ui.panning) {
        store.ui.panning = false;
        DOM.viewport.classList.remove('panning');
        historyStore.push();
        render.viewTransform();
      }
    }

    function showContext(menuEl, x, y) {
      menuEl.classList.add('active');
      const rect = menuEl.getBoundingClientRect();
      const clampedX = Math.min(window.innerWidth - rect.width - 8, Math.max(8, x));
      const clampedY = Math.min(window.innerHeight - rect.height - 8, Math.max(8, y));
      menuEl.style.left = `${clampedX}px`;
      menuEl.style.top = `${clampedY}px`;
    }

    function wireEvents() {
      document.addEventListener('click', (event) => {
        hideMenus();

        const connectBtn = event.target.closest('[data-connect-row]');
        if (connectBtn) {
          event.preventDefault();
          openQuickRelationPopup(
            connectBtn.dataset.nodeId,
            connectBtn.dataset.rowId,
            event.clientX,
            event.clientY
          );
          return;
        }

        if (DOM.quickRelPop.classList.contains('active') && !event.target.closest('#quick-rel-pop')) {
          closeQuickRelationPopup();
        }

        const openModuleBtn = event.target.closest('[data-open-module]');
        if (openModuleBtn) {
          openModule(openModuleBtn.dataset.openModule);
          return;
        }

        const actionBtn = event.target.closest('[data-action]');

        if (DOM.editor.classList.contains('active') && !actionBtn) {
          const edgeHit = event.target.closest('.edge-path, .edge-label, .edge-handle');
          const nodeHit = event.target.closest('.node');
          if (edgeHit?.dataset?.edgeId) {
            selectionManager.selectEdge(edgeHit.dataset.edgeId);
            renderSelectionInspector();
            render.edges();
            return;
          }
          if (nodeHit?.dataset?.nodeId) {
            selectionManager.selectNode(nodeHit.dataset.nodeId);
            renderSelectionInspector();
            render.nodes();
            render.edges();
            return;
          }
          if (event.target === DOM.viewport || event.target === DOM.grid || event.target === DOM.canvas || event.target === DOM.svg) {
            selectionManager.clear();
            renderSelectionInspector();
            render.nodes();
            render.edges();
          }
        }

        if (actionBtn) {
          const { action, nodeId, rowId, rowIndex, colIndex } = actionBtn.dataset;
          if (action === 'edit-node') nodeActions.open(nodeId);
          if (action === 'delete-node') nodeActions.remove(nodeId);
          if (action === 'toggle-wbs' && store.current === 'wbs') {
            ensureModuleMetadata();
            const collapsed = new Set(selectors.moduleState().metadata.wbs.collapsed || []);
            if (collapsed.has(nodeId)) collapsed.delete(nodeId);
            else collapsed.add(nodeId);
            selectors.moduleState().metadata.wbs.collapsed = [...collapsed];
            historyStore.push();
            render.all();
          }
          if (action === 'focus-dfd' && isDFDMode()) {
            ensureModuleMetadata();
            selectors.moduleState().metadata.dfd.focusProcessId = nodeId;
            selectors.moduleState().metadata.dfd.levelMode = 'level1';
            render.all();
          }
          if (action === 'dict-del-row' && store.current === 'data-dictionary') {
            const dict = ensureDictionaryState();
            const idx = Number(rowIndex || -1);
            if (idx >= 0 && idx < dict.rows.length) {
              dict.rows.splice(idx, 1);
              historyStore.push();
              render.all();
            }
          }
          if (action === 'dict-del-col' && store.current === 'data-dictionary') {
            const dict = ensureDictionaryState();
            const idx = Number(colIndex || -1);
            if (idx >= 0 && idx < dict.columns.length) {
              const col = dict.columns[idx];
              dict.columns.splice(idx, 1);
              dict.rows.forEach((row) => delete row[col]);
              historyStore.push();
              render.all();
            }
          }
          if (action === 'new-row') fieldActions.open(nodeId);
          if (action === 'edit-row') fieldActions.open(nodeId, rowId);
          if (action === 'delete-row') fieldActions.remove(nodeId, rowId);
        }
      });

      document.addEventListener('focusout', (event) => {
        const cell = event.target.closest('[data-action="dict-cell"]');
        if (!cell || store.current !== 'data-dictionary') return;
        const dict = ensureDictionaryState();
        const rowIdx = Number(cell.dataset.rowIndex || -1);
        const colName = String(cell.dataset.colName || '');
        if (rowIdx < 0 || rowIdx >= dict.rows.length || !colName) return;
        dict.rows[rowIdx][colName] = String(cell.textContent || '').trim();
        historyStore.push();
      });

      document.addEventListener('contextmenu', (event) => {
        if (!DOM.editor.classList.contains('active')) return;
        const edgeTarget = event.target.closest('.edge-path, .edge-label, .edge-handle');
        const nodeTarget = event.target.closest('.node');
        hideMenus();

        if (edgeTarget) {
          event.preventDefault();
          store.ui.context = { type: 'edge', id: edgeTarget.dataset.edgeId };
          selectionManager.selectEdge(edgeTarget.dataset.edgeId);
          renderSelectionInspector();
          render.edges();
          showContext(DOM.edgeMenu, event.clientX, event.clientY);
          return;
        }

        if (nodeTarget) {
          event.preventDefault();
          store.ui.context = { type: 'node', id: nodeTarget.dataset.nodeId };
          selectionManager.selectNode(nodeTarget.dataset.nodeId);
          renderSelectionInspector();
          render.nodes();
          render.edges();
          showContext(DOM.nodeMenu, event.clientX, event.clientY);
        }
      });

      document.addEventListener('mousedown', (event) => {
        if (!DOM.editor.classList.contains('active')) return;
        hideMenus();

        const connectBtn = event.target.closest('[data-connect-row]');
        if (connectBtn) {
          event.stopPropagation();
          return;
        }

        const handle = event.target.closest('.edge-handle');
        if (handle) {
          event.preventDefault();
          beginEdgeHandleDrag(event, handle);
          return;
        }

        const dragHandle = event.target.closest('.node-drag-handle');
        if (dragHandle) {
          const node = dragHandle.closest('.node');
          if (!node) return;
          event.preventDefault();
          beginNodeDrag(event, node.dataset.nodeId);
          return;
        }

        if (event.target === DOM.viewport || event.target === DOM.grid || event.target === DOM.canvas || event.target === DOM.svg) {
          if (event.button === 0 || event.button === 1) {
            event.preventDefault();
            beginPan(event);
          }
        }
      });

      document.addEventListener('mousemove', onPointerMove);
      document.addEventListener('mouseup', endPointer);

      document.addEventListener('keydown', (event) => {
        const target = event.target;
        if ((event.key === 'Enter' || event.key === ' ') && target instanceof HTMLElement) {
          const moduleHost = target.closest('[data-open-module]');
          if (moduleHost && DOM.hub.classList.contains('active')) {
            event.preventDefault();
            openModule(moduleHost.dataset.openModule);
            return;
          }
        }
        const isInputLike = target instanceof HTMLElement && (
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable
        );

        if (event.key === 'Escape') {
          modals.closeAll();
          hideMenus();
          closeQuickRelationPopup();
          return;
        }

        if (!DOM.editor.classList.contains('active') || isInputLike) return;

        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
          event.preventDefault();
          historyStore.undo();
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
          event.preventDefault();
          historyStore.redo();
        }
      });

      document.querySelectorAll('[data-close-modal]').forEach((button) => {
        button.addEventListener('click', () => modals.close(button.dataset.closeModal));
      });

      DOM.btnHome.addEventListener('click', goHome);
      DOM.btnAuthRegister.addEventListener('click', () => handleAuth('register'));
      DOM.btnAuthLogin.addEventListener('click', () => handleAuth('login'));
      DOM.btnLogout.addEventListener('click', logout);
      DOM.btnLogoutHub.addEventListener('click', logout);
      DOM.authEmail.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleAuth('login');
        }
      });
      DOM.btnAddNode.addEventListener('click', () => {
        if (store.current === 'data-dictionary') {
          const dict = ensureDictionaryState();
          const row = {};
          (dict.columns || []).forEach((col) => { row[col] = ''; });
          dict.rows.push(row);
          historyStore.push();
          render.all();
          return;
        }
        nodeActions.open();
      });
      DOM.btnUndo.addEventListener('click', historyStore.undo);
      DOM.btnRedo.addEventListener('click', historyStore.redo);
      DOM.btnZoomIn.addEventListener('click', () => applyZoom(selectors.moduleState().zoom + 0.1));
      DOM.btnZoomOut.addEventListener('click', () => applyZoom(selectors.moduleState().zoom - 0.1));
      DOM.btnZoomReset.addEventListener('click', () => applyZoom(1));
      DOM.btnCenter.addEventListener('click', centerViewport);
      DOM.btnFit.addEventListener('click', fitToViewport);
      DOM.btnImport.addEventListener('click', openImportModal);
      DOM.btnExport.addEventListener('click', openExportModal);
      DOM.btnSaveNode.addEventListener('click', nodeActions.save);
      DOM.btnSaveField.addEventListener('click', fieldActions.save);
      DOM.btnSaveEdge.addEventListener('click', edgeActions.save);
      DOM.btnDeleteEdge?.addEventListener('click', () => {
        if (!DOM.edgeEditId.value) return;
        edgeActions.remove(DOM.edgeEditId.value);
        modals.close('edge-modal');
      });
      DOM.btnAddRel.addEventListener('click', addManualRelation);
      DOM.relSource.addEventListener('change', () => render.relationOptions());
      DOM.relTarget.addEventListener('change', () => render.relationOptions());
      DOM.btnJunctionLogical.addEventListener('click', () => createJunctionTable(true));
      DOM.btnJunctionCreate.addEventListener('click', () => createJunctionTable(false));
      DOM.btnAI.addEventListener('click', generateAI);
      DOM.quickRelTarget.addEventListener('change', refreshQuickRelationTargetFields);
      DOM.edgeSourceNode?.addEventListener('change', () => refreshEdgeEditFieldOptions(DOM.edgeSourceNode, DOM.edgeSourceField));
      DOM.edgeTargetNode?.addEventListener('change', () => refreshEdgeEditFieldOptions(DOM.edgeTargetNode, DOM.edgeTargetField));
      DOM.quickRelCreate.addEventListener('click', createQuickRelation);
      DOM.quickRelCancel.addEventListener('click', closeQuickRelationPopup);
      DOM.aiInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          generateAI();
        }
      });

      DOM.ctxEdgeEdit.addEventListener('click', () => {
        if (store.ui.context.type === 'edge') edgeActions.open(store.ui.context.id);
        hideMenus();
      });
      DOM.ctxEdgeReset.addEventListener('click', () => {
        if (store.ui.context.type === 'edge') edgeActions.resetRoute(store.ui.context.id);
        hideMenus();
      });
      DOM.ctxEdgeDelete.addEventListener('click', () => {
        if (store.ui.context.type === 'edge') edgeActions.remove(store.ui.context.id);
        hideMenus();
      });
      DOM.ctxNodeEdit.addEventListener('click', () => {
        if (store.ui.context.type === 'node') nodeActions.open(store.ui.context.id);
        hideMenus();
      });
      DOM.ctxNodeDelete.addEventListener('click', () => {
        if (store.ui.context.type === 'node') nodeActions.remove(store.ui.context.id);
        hideMenus();
      });

      DOM.btnStyleApplySelected?.addEventListener('click', applyStyleToSelection);
      DOM.btnStyleApplyType?.addEventListener('click', applyStyleToTypeDefaults);
      DOM.btnStyleResetSelected?.addEventListener('click', resetSelectionStyle);
      DOM.btnStyleResetType?.addEventListener('click', resetTypeDefaultStyle);
      DOM.btnStyleResetModule?.addEventListener('click', resetModuleDefaultStyle);
      DOM.btnStyleCopy?.addEventListener('click', copySelectedStyle);
      DOM.btnStylePaste?.addEventListener('click', pasteSelectedStyle);
      DOM.styleTypeTarget?.addEventListener('change', () => {
        const node = getSelectedNode();
        if (!node) setStyleInputs(null, getSelectedEdge());
      });

      window.addEventListener('resize', () => {
        if (DOM.editor.classList.contains('active')) render.edges();
      });

      window.addEventListener('beforeunload', (event) => {
        const dirty = Object.values(store.modules).some((state) => state.dirty && state.history.length > 1);
        if (dirty) {
          event.preventDefault();
          event.returnValue = '';
        }
      });
    }

    function seedDemo() {
      const erd = store.modules.erd;
      if (!erd.nodes.length) {
        const customer = {
          id: Utils.id('node'),
          name: 'CUSTOMER',
          type: 'table',
          schema: 'public',
          x: 120,
          y: 120,
          rows: [
            { id: Utils.id('row'), name: 'customer_id', type: 'bigint', isPk: true, isFk: false, isNn: true, isUq: true, isIdx: true, defaultVal: '' },
            { id: Utils.id('row'), name: 'full_name', type: 'varchar(200)', isPk: false, isFk: false, isNn: true, isUq: false, isIdx: false, defaultVal: '' },
            { id: Utils.id('row'), name: 'email', type: 'varchar(200)', isPk: false, isFk: false, isNn: false, isUq: true, isIdx: true, defaultVal: '' }
          ]
        };
        const order = {
          id: Utils.id('node'),
          name: 'ORDER',
          type: 'table',
          schema: 'public',
          x: 520,
          y: 160,
          rows: [
            { id: Utils.id('row'), name: 'order_id', type: 'bigint', isPk: true, isFk: false, isNn: true, isUq: true, isIdx: true, defaultVal: '' },
            { id: Utils.id('row'), name: 'customer_id', type: 'bigint', isPk: false, isFk: true, isNn: true, isUq: false, isIdx: false, defaultVal: '' },
            { id: Utils.id('row'), name: 'order_date', type: 'timestamp', isPk: false, isFk: false, isNn: false, isUq: false, isIdx: false, defaultVal: 'CURRENT_TIMESTAMP' }
          ]
        };
        erd.nodes = [customer, order];
        erd.edges = [{
          id: Utils.id('edge'),
          source: customer.id,
          target: order.id,
          sourceCol: customer.rows[0].id,
          targetCol: order.rows[1].id,
          startCard: '1-req',
          endCard: 'N-req',
          label: 'places',
          type: 'association',
          bendX: null,
          bendY: null
        }];
        historyStore.push('erd');
        erd.dirty = false;
      }
    }

    async function init() {
      wireEvents();
      seedDemo();
      renderHubCards();
      renderAuthUser();
      await restoreAuthSession();
    }

    init();


