function defaultToolbarConfig(mode, family) {
  const base = ['undo', 'redo', 'zoom', 'fit', 'import', 'export', 'add-node'];
  if (family === 'erd') return [...base, 'relation-cards', 'junction'];
  if (family === 'flow') return [...base, 'edge-type'];
  if (family === 'uml') return [...base, 'edge-type'];
  return base;
}

function defaultPropertiesConfig(mode, family) {
  if (family === 'erd') {
    return {
      node: ['name', 'schema'],
      row: ['name', 'type', 'pk', 'fk', 'nn', 'uq', 'default'],
      edge: ['label', 'startCard', 'endCard']
    };
  }
  return {
    node: ['name', 'type', 'details'],
    edge: ['label', 'type']
  };
}

function validateDiagramDocument(doc = {}, family = 'generic') {
  const errors = [];
  const nodes = Array.isArray(doc.nodes) ? doc.nodes : [];
  const edges = Array.isArray(doc.edges) ? doc.edges : [];
  const nodeIds = new Set(nodes.map((n) => n?.id).filter(Boolean));

  edges.forEach((edge, idx) => {
    if (!edge?.source || !edge?.target) {
      errors.push(`Edge[${idx}] source/target zorunlu`);
      return;
    }
    if (nodeIds.size && (!nodeIds.has(edge.source) || !nodeIds.has(edge.target))) {
      errors.push(`Edge[${idx}] baglantili node bulunamadi`);
    }
  });

  if (family === 'erd') {
    nodes.forEach((node, idx) => {
      if (!Array.isArray(node.rows)) {
        errors.push(`ERD Node[${idx}] rows zorunlu`);
      }
    });
  }

  return errors;
}

function normalizeAIResponse(payload = {}) {
  return {
    nodes: Array.isArray(payload.nodes) ? payload.nodes : [],
    edges: Array.isArray(payload.edges) ? payload.edges : [],
    operations: payload.operations && typeof payload.operations === 'object' ? payload.operations : undefined,
    metadata: payload.metadata && typeof payload.metadata === 'object' ? payload.metadata : undefined
  };
}

function buildModuleAIPrompt(mode, userPrompt, currentState = {}) {
  const safePrompt = String(userPrompt || '').trim();
  const nodeCount = Array.isArray(currentState?.nodes) ? currentState.nodes.length : 0;
  const edgeCount = Array.isArray(currentState?.edges) ? currentState.edges.length : 0;
  const base = `User request: ${safePrompt}\nCurrent graph: ${nodeCount} nodes, ${edgeCount} edges.`;

  if (mode === 'erd') {
    return [
      'Return valid JSON only.',
      'Build a complete ERD with tables, fields, constraints and field-to-field relations.',
      'Include rows with type, isPk, isFk, isNn, isUq, isIdx, defaultVal.',
      'Use edges with source, target, sourceCol, targetCol, startCard, endCard, label.',
      'Prefer linking existing fields; create new FK field only if explicitly required by context.',
      base
    ].join('\n');
  }

  if (mode === 'data-dictionary') {
    return [
      'Return valid JSON only.',
      'Build data dictionary output with meaningful metadata rows.',
      'Include metadata.dictionary = { columns: [...], rows: [...] }.',
      'Columns should include at least: table, field, type, description, pk, fk, uq, nn, idx, defaultVal.',
      'Rows should contain business-friendly descriptions.',
      base
    ].join('\n');
  }

  if (mode === 'data-lineage') {
    return [
      'Return valid JSON only.',
      'Build end-to-end lineage flow, not isolated nodes.',
      'Use node types: source-system, transform, datastore, consumer.',
      'Use edge types: read, write, transform, consume with clear labels.',
      'Ensure at least one source -> transform -> datastore/consumer path.',
      base
    ].join('\n');
  }

  if (mode === 'dfd') {
    return [
      'Return valid JSON only.',
      'Build a DFD with process, store, and entity nodes.',
      'Include edges with source, target, label (data flow name), and type (association).',
      'Every flow must have a descriptive label.',
      base
    ].join('\n');
  }

  if (mode === 'bpmn') {
    return [
      'Return valid JSON only.',
      'Build BPMN 2.0 model with event, activity, gateway nodes.',
      'Include edges with source, target, label, type (sequence/message/association).',
      'Ensure at least one start event and one end event.',
      base
    ].join('\n');
  }

  if (mode.startsWith('uml-') || mode === 'uml') {
    const umlEdgeHint = {
      'uml-class': 'edge type: association/inheritance/composition.',
      'uml-usecase': 'edge type: association/include/extend.',
      'uml-activity': 'edge type: control-flow.',
      'uml-sequence': 'edge type: sync/async/reply/create/self. Include sequenceOrder.',
      'uml-state': 'edge type: transition. Include guard labels where applicable.',
    }[mode] || 'edge type: association.';
    return [
      'Return valid JSON only.',
      `Build a ${mode} diagram with appropriate node types.`,
      `Include edges with source, target, label, type. ${umlEdgeHint}`,
      base
    ].join('\n');
  }

  if (mode.startsWith('c4-')) {
    return [
      'Return valid JSON only.',
      `Build a C4 ${mode.replace('c4-', '')} level diagram.`,
      'Include edges with source, target, label, type (relation/dependency).',
      base
    ].join('\n');
  }

  if (mode === 'cloud-topology' || mode === 'microservice') {
    return [
      'Return valid JSON only.',
      `Build a ${mode} architecture diagram.`,
      'Include edges with source, target, label, type (sync/async/data-flow/network-flow/dependency).',
      base
    ].join('\n');
  }

  if (mode === 'customer-journey') {
    return [
      'Return valid JSON only.',
      'Build a customer journey map with persona, stage, touchpoint, pain, opportunity nodes.',
      'Include edges linking persona->stages->touchpoints and stages->pain/opportunity.',
      base
    ].join('\n');
  }

  if (mode === 'service-blueprint') {
    return [
      'Return valid JSON only.',
      'Build a service blueprint with customer-action, frontstage, backstage, support nodes.',
      'Include edges showing interactions between layers.',
      base
    ].join('\n');
  }

  if (mode === 'vsm') {
    return [
      'Return valid JSON only.',
      'Build a value stream map with step and queue nodes.',
      'Include cycle time (CT) and lead time (LT) in node details.',
      'Include edges connecting steps in order.',
      base
    ].join('\n');
  }

  if (mode === 'sipoc') {
    return [
      'Return valid JSON only.',
      'Build a SIPOC model with supplier, input, process, output, customer nodes.',
      'Include edges connecting S->I->P->O->C in order.',
      base
    ].join('\n');
  }

  if (mode === 'roadmap' || mode === 'gantt' || mode === 'pert-cpm') {
    return [
      'Return valid JSON only.',
      `Build a ${mode} model with appropriate node types.`,
      'Include edges with source, target, label, type (dependency/association).',
      mode === 'gantt' ? 'Include startDate, endDate, duration fields on nodes.' : '',
      base
    ].join('\n');
  }

  if (mode === 'story-map') {
    return [
      'Return valid JSON only.',
      'Build a user story map with backbone, epic, story, release nodes.',
      'Include edges linking backbone->epic->story hierarchy.',
      'Include slice field (MVP/R1/R2) on story nodes.',
      base
    ].join('\n');
  }

  if (mode === 'impact-map') {
    return [
      'Return valid JSON only.',
      'Build an impact map with goal, actor, impact, deliverable nodes.',
      'Include edges: goal->actor, actor->impact, impact->deliverable.',
      base
    ].join('\n');
  }

  if (mode === 'wbs') {
    return [
      'Return valid JSON only.',
      'Build a WBS with deliverable, work-package, task nodes.',
      'Include edges showing parent->child hierarchy.',
      base
    ].join('\n');
  }

  return safePrompt;
}

export function createDiagramAdapterRegistry(diagramDefs) {
  const map = {};
  Object.entries(diagramDefs).forEach(([mode, def]) => {
    const family = def.family || mode;
    map[mode] = {
      id: mode,
      family,
      schema: {
        root: ['id', 'type', 'name', 'metadata', 'nodes', 'edges', 'groups', 'annotations'],
        node: ['id', 'type', 'position', 'size', 'label', 'properties'],
        edge: ['id', 'type', 'source', 'target', 'sourcePort', 'targetPort', 'label', 'properties']
      },
      renderer: {
        nodeClass(node) {
          if (family === 'erd') return 'erd-node';
          if (def.nodeClassByType) {
            const t = String(node?.type || '').toLowerCase();
            return def.nodeClassByType[t] || def.nodeClassByType[def.defaultNodeType] || 'uml-node';
          }
          return def.nodeClass || 'uml-node';
        }
      },
      validator(doc) {
        return validateDiagramDocument(doc, family);
      },
      toolbar: defaultToolbarConfig(mode, family),
      propertiesPanel: defaultPropertiesConfig(mode, family),
      buildAIPrompt(userPrompt, currentState) {
        return {
          prompt: buildModuleAIPrompt(mode, userPrompt, currentState),
          diagramType: mode,
          aiType: def.aiType || mode,
          context: {
            family,
            nodeCount: Array.isArray(currentState?.nodes) ? currentState.nodes.length : 0,
            edgeCount: Array.isArray(currentState?.edges) ? currentState.edges.length : 0
          }
        };
      },
      normalizeAIResponse
    };
  });

  return {
    get(mode) {
      return map[mode] || map.erd;
    },
    all() {
      return { ...map };
    }
  };
}
