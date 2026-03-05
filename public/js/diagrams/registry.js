export const DIAGRAM_DEFS = {
  erd: {
    title: 'ERD Studio', icon: 'DB', sidebar: 'Veritabani Semasi', aiType: 'erd', family: 'erd',
    defaultNodeType: 'table', nodeClass: 'erd-node',
    description: 'Kavramsal/mantiksal/fiziksel ERD modeli.',
    suggestions: ['E-ticaret veritabani', 'Hastane yonetim sistemi', 'Arac kiralama semasi']
  },
  'data-dictionary': {
    title: 'Data Dictionary', icon: 'DD', sidebar: 'Alan Metaverisi', aiType: 'data-dictionary', family: 'tabular',
    defaultNodeType: 'table-meta', nodeClass: 'uml-node',
    description: 'Tablo/alan metadata ve is kurallari.',
    suggestions: ['Musteri tablosu veri sozlugu', 'Kredi basvuru dictionary']
  },
  'data-lineage': {
    title: 'Data Lineage', icon: 'DL', sidebar: 'Veri Akis Zinciri', aiType: 'data-lineage', family: 'flow',
    defaultNodeType: 'dataset', nodeClass: 'uml-node',
    description: 'Kaynak-donusum-hedef veri soy agaci.',
    suggestions: ['DWH lineage akisi', 'ETL lineage modeli']
  },
  dfd: {
    title: 'DFD Studio', icon: 'DFD', sidebar: 'Sistem Nesneleri', aiType: 'dfd', family: 'flow',
    defaultNodeType: 'process', nodeClassByType: { process: 'dfd-process', store: 'dfd-store', entity: 'dfd-entity' },
    description: 'Context ve level bazli veri akis diyagramlari.',
    suggestions: ['Kullanici giris akisi', 'Siparis onay sureci', 'Kredi basvuru akisi']
  },
  bpmn: {
    title: 'BPMN Studio', icon: 'BPMN', sidebar: 'BPMN Nesneleri', aiType: 'bpmn', family: 'flow',
    defaultNodeType: 'activity', nodeClassByType: { event: 'dfd-process', activity: 'dfd-store', gateway: 'dfd-entity', pool: 'uml-node', lane: 'uml-node' },
    description: 'BPMN 2.0 event/activity/gateway/pool/lane modelleme.',
    suggestions: ['Kredi basvuru onay sureci', 'Satinalma sureci BPMN 2.0', 'Ise alim workflow']
  },
  'uml-class': {
    title: 'UML Class', icon: 'UC', sidebar: 'Sinif Mimarisi', aiType: 'uml-class', family: 'uml',
    defaultNodeType: 'class', nodeClass: 'uml-node',
    description: 'Class/interface ve iliski tipleri.',
    suggestions: ['Odeme sistemi class diyagrami', 'Yetkilendirme class modeli']
  },
  'uml-usecase': {
    title: 'UML Use Case', icon: 'UU', sidebar: 'Use Case Modeli', aiType: 'uml-usecase', family: 'uml',
    defaultNodeType: 'usecase', nodeClass: 'uml-node',
    description: 'Actor, use case, include/extend.',
    suggestions: ['Mobil bankacilik giris use case', 'Checkout use case']
  },
  'uml-activity': {
    title: 'UML Activity', icon: 'UA', sidebar: 'Activity Akisi', aiType: 'uml-activity', family: 'uml',
    defaultNodeType: 'activity', nodeClass: 'uml-node',
    description: 'Start/end, decision, fork/join akis modeli.',
    suggestions: ['Siparis odeme activity', 'Musteri kayit activity']
  },
  'uml-sequence': {
    title: 'UML Sequence', icon: 'US', sidebar: 'Sequence Etkilesimi', aiType: 'uml-sequence', family: 'uml',
    defaultNodeType: 'lifeline', nodeClass: 'uml-node',
    description: 'Lifeline, mesaj ve activation akislari.',
    suggestions: ['Siparis odeme sequence', 'Login flow sequence']
  },
  'uml-state': {
    title: 'UML State Machine', icon: 'UM', sidebar: 'State Modeli', aiType: 'uml-state', family: 'uml',
    defaultNodeType: 'state', nodeClass: 'uml-node',
    description: 'State-transition-guard yasam dongusu.',
    suggestions: ['Siparis durum yasam dongusu', 'Talep state machine']
  },
  roadmap: {
    title: 'Product Roadmap', icon: 'RM', sidebar: 'Roadmap Elemanlari', aiType: 'roadmap', family: 'timeline',
    defaultNodeType: 'initiative', nodeClass: 'uml-node',
    description: 'Quarter/theme bazli yol haritasi.',
    suggestions: ['3 ceyrek urun roadmapi', 'CRM donusum roadmapi']
  },
  'story-map': {
    title: 'User Story Map', icon: 'SM', sidebar: 'Story Map Kartlari', aiType: 'story-map', family: 'map',
    defaultNodeType: 'story', nodeClass: 'uml-node',
    description: 'Backbone/epic/story ve release slicing.',
    suggestions: ['Mobil bankacilik story map', 'MVP story map']
  },
  'impact-map': {
    title: 'Impact Map', icon: 'IM', sidebar: 'Impact Zinciri', aiType: 'impact-map', family: 'tree',
    defaultNodeType: 'goal', nodeClass: 'uml-node',
    description: 'Goal-actor-impact-deliverable modeli.',
    suggestions: ['Kredi sureci impact map', 'Retention impact map']
  },
  wbs: {
    title: 'WBS', icon: 'WBS', sidebar: 'Is Kirilim Agaci', aiType: 'wbs', family: 'tree',
    defaultNodeType: 'deliverable', nodeClass: 'uml-node',
    description: 'Deliverable bazli hiyerarsik kirilim.',
    suggestions: ['CRM projesi WBS', 'Migration WBS']
  },
  gantt: {
    title: 'Gantt Chart', icon: 'GNT', sidebar: 'Task Timeline', aiType: 'gantt', family: 'timeline',
    defaultNodeType: 'task', nodeClass: 'uml-node',
    description: 'Task, milestone ve dependency timeline.',
    suggestions: ['3 aylik CRM donusum projesi', 'Uygulama release plani']
  },
  'pert-cpm': {
    title: 'PERT/CPM', icon: 'PRT', sidebar: 'Aktivite Agi', aiType: 'pert-cpm', family: 'flow',
    defaultNodeType: 'activity', nodeClass: 'uml-node',
    description: 'Dependency graph ve critical path modeli.',
    suggestions: ['Kritik yol analizi', 'PERT ag modeli']
  },
  'c4-context': {
    title: 'C4 Context', icon: 'C4C', sidebar: 'Sistem Baglami', aiType: 'c4-context', family: 'architecture',
    defaultNodeType: 'system', nodeClass: 'uml-node',
    description: 'System context seviyesinde actor-system gorunumu.',
    suggestions: ['Payment system context', 'Bankacilik context modeli']
  },
  'c4-container': {
    title: 'C4 Container', icon: 'C4N', sidebar: 'Container Mimarisi', aiType: 'c4-container', family: 'architecture',
    defaultNodeType: 'container', nodeClass: 'uml-node',
    description: 'Container seviyesinde sistem parcalari.',
    suggestions: ['Payment container model', 'Core banking container']
  },
  'c4-component': {
    title: 'C4 Component', icon: 'C4P', sidebar: 'Component Mimarisi', aiType: 'c4-component', family: 'architecture',
    defaultNodeType: 'component', nodeClass: 'uml-node',
    description: 'Component seviyesinde servis ici tasarim.',
    suggestions: ['Order service component modeli']
  },
  'c4-deployment': {
    title: 'C4 Deployment', icon: 'C4D', sidebar: 'Deployment Topolojisi', aiType: 'c4-deployment', family: 'architecture',
    defaultNodeType: 'node', nodeClass: 'uml-node',
    description: 'Node/instance bazli deployment gorunumu.',
    suggestions: ['Payment deployment modeli']
  },
  'cloud-topology': {
    title: 'Cloud Topology', icon: 'CLD', sidebar: 'Bulut Topolojisi', aiType: 'cloud-topology', family: 'architecture',
    defaultNodeType: 'service', nodeClass: 'uml-node',
    description: 'VPC/subnet/lb/app/db/queue topolojisi.',
    suggestions: ['AWS benzeri topology', 'Multi-tier cloud topology']
  },
  microservice: {
    title: 'Microservice Pattern', icon: 'MSA', sidebar: 'Servis Mimarisi', aiType: 'microservice', family: 'architecture',
    defaultNodeType: 'service', nodeClass: 'uml-node',
    description: 'Gateway, service, db-per-service, event bus.',
    suggestions: ['E-ticaret microservice architecture']
  },
  'customer-journey': {
    title: 'Customer Journey', icon: 'CJ', sidebar: 'Journey Kartlari', aiType: 'customer-journey', family: 'cx',
    defaultNodeType: 'stage', nodeClass: 'uml-node',
    description: 'Persona, stage, touchpoint, pain/opportunity.',
    suggestions: ['Kredi karti basvuru journey']
  },
  'service-blueprint': {
    title: 'Service Blueprint', icon: 'SB', sidebar: 'Blueprint Katmanlari', aiType: 'service-blueprint', family: 'cx',
    defaultNodeType: 'action', nodeClass: 'uml-node',
    description: 'Customer/frontstage/backstage/support katmanlari.',
    suggestions: ['Kredi basvuru service blueprint']
  },
  vsm: {
    title: 'Value Stream Map', icon: 'VSM', sidebar: 'Deger Akisi', aiType: 'vsm', family: 'flow',
    defaultNodeType: 'step', nodeClass: 'uml-node',
    description: 'Step, bekleme, cycle/lead time akisi.',
    suggestions: ['Onboarding value stream map']
  },
  sipoc: {
    title: 'SIPOC', icon: 'SIP', sidebar: 'SIPOC Tablosu', aiType: 'sipoc', family: 'tabular',
    defaultNodeType: 'process', nodeClass: 'uml-node',
    description: 'Supplier/Input/Process/Output/Customer modeli.',
    suggestions: ['Kredi basvuru SIPOC']
  }
};

export const MODULE_ORDER = [
  'erd', 'data-dictionary', 'data-lineage',
  'dfd', 'bpmn',
  'uml-class', 'uml-usecase', 'uml-activity', 'uml-sequence', 'uml-state',
  'roadmap', 'story-map', 'impact-map', 'wbs', 'gantt', 'pert-cpm',
  'c4-context', 'c4-container', 'c4-component', 'c4-deployment', 'cloud-topology', 'microservice',
  'customer-journey', 'service-blueprint', 'vsm', 'sipoc'
];

export function getDiagramDef(mode) {
  return DIAGRAM_DEFS[mode] || DIAGRAM_DEFS.erd;
}
export function getDiagramFamily(mode) {
  return getDiagramDef(mode)?.family || mode;
}
export function isERDMode(mode) { return getDiagramFamily(mode) === 'erd'; }
export function isUMLMode(mode) { return getDiagramFamily(mode) === 'uml'; }
export function isDFDMode(mode) { return mode === 'dfd'; }
export function isFlowMode(mode) {
  const family = getDiagramFamily(mode);
  const flowFamilies = new Set(['flow', 'dfd', 'bpmn']);
  return flowFamilies.has(family) || ['uml-activity', 'uml-sequence', 'uml-state'].includes(mode);
}

export function getNodeClass(diagramMode, node) {
  if (isERDMode(diagramMode)) return 'erd-node';
  const def = getDiagramDef(diagramMode);
  if (def.nodeClassByType) {
    const nodeType = String(node?.type || '').toLowerCase();
    return def.nodeClassByType[nodeType] || def.nodeClassByType[def.defaultNodeType] || 'uml-node';
  }
  return def.nodeClass || 'uml-node';
}

export function getNodeTypeOptions(mode) {
  if (mode === 'erd') return [{ value: 'table', label: 'Table' }];
  if (mode === 'data-dictionary') return [{ value: 'table-meta', label: 'Table Metadata' }, { value: 'column-meta', label: 'Column Metadata' }];
  if (mode === 'data-lineage') return [{ value: 'source-system', label: 'Source System' }, { value: 'transform', label: 'Process/Transform' }, { value: 'datastore', label: 'Datastore' }, { value: 'consumer', label: 'Report/Consumer' }];
  if (mode === 'dfd') return [{ value: 'process', label: 'Process' }, { value: 'store', label: 'Data Store' }, { value: 'entity', label: 'External Entity' }];
  if (mode === 'bpmn') return [{ value: 'start', label: 'Start Event' }, { value: 'intermediate', label: 'Intermediate Event' }, { value: 'end', label: 'End Event' }, { value: 'activity', label: 'Task/Activity' }, { value: 'gateway', label: 'Gateway' }, { value: 'pool', label: 'Pool' }, { value: 'lane', label: 'Lane' }];
  if (mode === 'uml-class') return [{ value: 'class', label: 'Class' }, { value: 'interface', label: 'Interface' }];
  if (mode === 'uml-usecase') return [{ value: 'actor', label: 'Actor' }, { value: 'usecase', label: 'Use Case' }, { value: 'boundary', label: 'Boundary' }];
  if (mode === 'uml-activity') return [{ value: 'start', label: 'Start' }, { value: 'activity', label: 'Activity' }, { value: 'decision', label: 'Decision' }, { value: 'merge', label: 'Merge' }, { value: 'fork', label: 'Fork/Join' }, { value: 'end', label: 'End' }];
  if (mode === 'uml-sequence') return [{ value: 'lifeline', label: 'Lifeline' }, { value: 'activation', label: 'Activation' }];
  if (mode === 'uml-state') return [{ value: 'initial', label: 'Initial' }, { value: 'state', label: 'State' }, { value: 'composite', label: 'Composite State' }, { value: 'final', label: 'Final' }];
  if (mode === 'roadmap') return [{ value: 'objective', label: 'Objective' }, { value: 'theme', label: 'Theme' }, { value: 'initiative', label: 'Initiative' }, { value: 'milestone', label: 'Milestone' }, { value: 'release', label: 'Release' }];
  if (mode === 'story-map') return [{ value: 'backbone', label: 'Backbone' }, { value: 'epic', label: 'Epic' }, { value: 'story', label: 'Story' }, { value: 'release', label: 'Release Slice' }];
  if (mode === 'impact-map') return [{ value: 'goal', label: 'Goal' }, { value: 'actor', label: 'Actor' }, { value: 'impact', label: 'Impact' }, { value: 'deliverable', label: 'Deliverable' }];
  if (mode === 'wbs') return [{ value: 'deliverable', label: 'Deliverable' }, { value: 'work-package', label: 'Work Package' }, { value: 'task', label: 'Task' }];
  if (mode === 'gantt') return [{ value: 'task', label: 'Task' }, { value: 'milestone', label: 'Milestone' }, { value: 'phase', label: 'Phase' }];
  if (mode === 'pert-cpm') return [{ value: 'activity', label: 'Activity' }, { value: 'milestone', label: 'Milestone' }];
  if (mode === 'c4-context') return [{ value: 'person', label: 'Person' }, { value: 'external-system', label: 'External System' }, { value: 'system', label: 'System' }];
  if (mode === 'c4-container') return [{ value: 'person', label: 'Person' }, { value: 'system', label: 'System' }, { value: 'container', label: 'Container' }, { value: 'database', label: 'Database' }];
  if (mode === 'c4-component') return [{ value: 'container', label: 'Container' }, { value: 'component', label: 'Component' }, { value: 'interface', label: 'Interface' }];
  if (mode === 'c4-deployment') return [{ value: 'deployment-node', label: 'Deployment Node' }, { value: 'container-instance', label: 'Container Instance' }, { value: 'infrastructure', label: 'Infrastructure' }];
  if (mode === 'cloud-topology') return [{ value: 'network', label: 'Network' }, { value: 'gateway', label: 'Gateway' }, { value: 'service', label: 'Service' }, { value: 'database', label: 'Database' }, { value: 'queue', label: 'Queue' }];
  if (mode === 'microservice') return [{ value: 'gateway', label: 'API Gateway' }, { value: 'service', label: 'Service' }, { value: 'database', label: 'Database' }, { value: 'event-bus', label: 'Event Bus' }, { value: 'queue', label: 'Queue' }];
  if (mode === 'customer-journey') return [{ value: 'persona', label: 'Persona' }, { value: 'stage', label: 'Stage' }, { value: 'touchpoint', label: 'Touchpoint' }, { value: 'pain', label: 'Pain Point' }, { value: 'opportunity', label: 'Opportunity' }];
  if (mode === 'service-blueprint') return [{ value: 'customer-action', label: 'Customer Action' }, { value: 'frontstage', label: 'Frontstage' }, { value: 'backstage', label: 'Backstage' }, { value: 'support', label: 'Support Process' }];
  if (mode === 'vsm') return [{ value: 'step', label: 'Process Step' }, { value: 'queue', label: 'Queue' }, { value: 'inventory', label: 'Inventory' }];
  if (mode === 'sipoc') return [{ value: 'supplier', label: 'Supplier' }, { value: 'input', label: 'Input' }, { value: 'process', label: 'Process' }, { value: 'output', label: 'Output' }, { value: 'customer', label: 'Customer' }];
  return [{ value: getDiagramDef(mode).defaultNodeType || 'node', label: getDiagramDef(mode).defaultNodeType || 'node' }];
}

export function getEdgeTypeOptions(mode) {
  if (mode === 'erd') return [{ value: 'association', label: 'Association' }];
  if (mode === 'dfd') return [{ value: 'association', label: 'Data Flow' }];
  if (mode === 'bpmn') return [{ value: 'sequence', label: 'Sequence Flow' }, { value: 'message', label: 'Message Flow' }, { value: 'association', label: 'Association' }];
  if (mode === 'uml-class') return [{ value: 'association', label: 'Association' }, { value: 'inheritance', label: 'Inheritance' }, { value: 'composition', label: 'Composition' }];
  if (mode === 'uml-usecase') return [{ value: 'association', label: 'Association' }, { value: 'include', label: 'Include' }, { value: 'extend', label: 'Extend' }];
  if (mode === 'uml-activity') return [{ value: 'control-flow', label: 'Control Flow' }, { value: 'association', label: 'Association' }];
  if (mode === 'uml-sequence') return [{ value: 'sync', label: 'Sync Message' }, { value: 'async', label: 'Async Message' }, { value: 'reply', label: 'Reply' }, { value: 'create', label: 'Create' }, { value: 'self', label: 'Self Message' }];
  if (mode === 'uml-state') return [{ value: 'transition', label: 'Transition' }];
  if (mode === 'gantt') return [{ value: 'dependency', label: 'Dependency' }];
  if (mode === 'pert-cpm') return [{ value: 'dependency', label: 'Dependency' }, { value: 'critical', label: 'Critical Path' }];
  if (mode.startsWith('c4-')) return [{ value: 'relation', label: 'Relation' }, { value: 'dependency', label: 'Dependency' }];
  if (mode === 'data-lineage') return [{ value: 'read', label: 'Read' }, { value: 'write', label: 'Write' }, { value: 'transform', label: 'Transform' }, { value: 'consume', label: 'Consume' }];
  if (mode === 'cloud-topology') return [{ value: 'network-flow', label: 'Network Flow' }, { value: 'dependency', label: 'Dependency' }];
  if (mode === 'microservice') return [{ value: 'sync', label: 'Sync Call' }, { value: 'async', label: 'Async Event' }, { value: 'data-flow', label: 'Data Flow' }];
  return [{ value: 'association', label: 'Association' }];
}
