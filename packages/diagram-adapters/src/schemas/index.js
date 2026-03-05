/**
 * @module @data-architect/diagram-adapters/schemas
 * Strict JSON schemas for AI contract enforcement across all 26 diagram types.
 * Each schema defines: required node fields, required edge fields, allowed types.
 */

const baseNodeFields = ['name', 'type', 'details'];
const baseEdgeFields = ['source', 'target', 'label', 'type'];

export const DIAGRAM_SCHEMAS = {
  erd: {
    node: { required: ['name'], optional: ['schema', 'rows'], types: ['table'] },
    edge: { required: ['source', 'target'], optional: ['sourceCol', 'targetCol', 'startCard', 'endCard', 'label', 'type'], types: ['association'] },
    row: { required: ['name', 'type'], optional: ['isPk', 'isFk', 'isNn', 'isUq', 'isIdx', 'defaultVal'] }
  },
  'data-dictionary': {
    node: { required: ['name'], optional: ['type', 'details'], types: ['table'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] },
    metadata: { required: ['dictionary'], dictionary: { required: ['columns', 'rows'] } }
  },
  'data-lineage': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['source-system', 'transform', 'datastore', 'consumer'] },
    edge: { required: ['source', 'target', 'type'], optional: ['label'], types: ['read', 'write', 'transform', 'consume'] }
  },
  dfd: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['process', 'store', 'entity'] },
    edge: { required: ['source', 'target', 'label'], optional: ['type'], types: ['association'] }
  },
  bpmn: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['event', 'start', 'intermediate', 'end', 'activity', 'gateway', 'pool', 'lane'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['sequence', 'message', 'association'] }
  },
  'uml-class': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['class', 'interface', 'abstract', 'enum'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association', 'inheritance', 'composition', 'aggregation', 'dependency', 'realization'] }
  },
  'uml-usecase': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['actor', 'usecase', 'boundary'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association', 'include', 'extend'] }
  },
  'uml-activity': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['start', 'activity', 'decision', 'merge', 'fork', 'join', 'end'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['control-flow'] }
  },
  'uml-sequence': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['lifeline', 'activation'] },
    edge: { required: ['source', 'target', 'type'], optional: ['label', 'sequenceOrder'], types: ['sync', 'async', 'reply', 'create', 'self'] }
  },
  'uml-state': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['initial', 'state', 'composite', 'final'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type', 'guard'], types: ['transition'] }
  },
  roadmap: {
    node: { required: ['name', 'type'], optional: ['details', 'timebox', 'release'], types: ['objective', 'theme', 'initiative', 'milestone', 'release'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['dependency', 'association'] }
  },
  'story-map': {
    node: { required: ['name', 'type'], optional: ['details', 'slice'], types: ['backbone', 'epic', 'story', 'release'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  'impact-map': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['goal', 'actor', 'impact', 'deliverable'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  wbs: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['deliverable', 'work-package', 'task'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  gantt: {
    node: { required: ['name', 'type'], optional: ['details', 'startDate', 'endDate', 'duration', 'milestone'], types: ['task', 'milestone', 'phase'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['dependency'] }
  },
  'pert-cpm': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['activity', 'milestone'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['dependency', 'critical'] }
  },
  'c4-context': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['person', 'system', 'external-system'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['relation'] }
  },
  'c4-container': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['person', 'system', 'container', 'database'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['relation', 'dependency'] }
  },
  'c4-component': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['container', 'component', 'interface'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['relation', 'dependency'] }
  },
  'c4-deployment': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['deployment-node', 'container-instance', 'infrastructure'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['relation', 'dependency'] }
  },
  'cloud-topology': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['network', 'gateway', 'service', 'database', 'queue'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['network-flow', 'dependency'] }
  },
  microservice: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['gateway', 'service', 'database', 'event-bus', 'queue'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['sync', 'async', 'data-flow'] }
  },
  'customer-journey': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['persona', 'stage', 'touchpoint', 'pain', 'opportunity'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  'service-blueprint': {
    node: { required: ['name', 'type'], optional: ['details'], types: ['customer-action', 'frontstage', 'backstage', 'support'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  vsm: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['step', 'queue', 'inventory'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  },
  sipoc: {
    node: { required: ['name', 'type'], optional: ['details'], types: ['supplier', 'input', 'process', 'output', 'customer'] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  }
};

/** Get schema for a given diagram type. Falls back to a generic schema. */
export function getSchema(diagramType) {
  return DIAGRAM_SCHEMAS[diagramType] || {
    node: { required: ['name'], optional: ['type', 'details'], types: [] },
    edge: { required: ['source', 'target'], optional: ['label', 'type'], types: ['association'] }
  };
}
