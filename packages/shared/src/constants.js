/**
 * @module @data-architect/shared/constants
 * Shared constants used across packages.
 */

/** All 26 supported diagram module IDs in canonical order. */
export const MODULE_ORDER = [
  'erd', 'data-dictionary', 'data-lineage',
  'dfd', 'bpmn',
  'uml-class', 'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state',
  'c4-context', 'c4-container', 'c4-component', 'c4-deployment',
  'cloud-topology', 'microservice',
  'roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm',
  'customer-journey', 'service-blueprint', 'vsm', 'sipoc'
];

/** Diagram family categories. */
export const DIAGRAM_FAMILIES = {
  'data-modeling': ['erd', 'data-dictionary', 'data-lineage'],
  'process-business': ['dfd', 'bpmn'],
  uml: ['uml-class', 'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state'],
  architecture: ['c4-context', 'c4-container', 'c4-component', 'c4-deployment', 'cloud-topology', 'microservice'],
  planning: ['roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm'],
  'customer-experience': ['customer-journey', 'service-blueprint', 'vsm', 'sipoc']
};

/** Edge cardinality options (for ERD). */
export const CARDINALITY_OPTIONS = [
  { value: '1-req', label: '1 (required)' },
  { value: '1-opt', label: '0..1 (optional)' },
  { value: 'N-req', label: '1..N (one or more)' },
  { value: 'N-opt', label: '0..N (zero or more)' }
];

/** Default canvas/viewport configuration. */
export const CANVAS_DEFAULTS = {
  width: 6000,
  height: 4000,
  minZoom: 0.25,
  maxZoom: 2.2,
  defaultZoom: 1,
  historyLimit: 80,
  storagePrefix: 'dasp_'
};
