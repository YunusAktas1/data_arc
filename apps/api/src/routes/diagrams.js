import { Router } from 'express';
import { DIAGRAM_SCHEMAS, getSchema, validateDiagramDocument } from '@data-architect/diagram-adapters';
import { MODULE_ORDER } from '@data-architect/shared';

export const diagramsRouter = Router();

/**
 * GET /v1/diagrams/types
 * List all supported diagram types with their schemas.
 */
diagramsRouter.get('/types', (_req, res) => {
  const types = MODULE_ORDER.map((id) => ({
    id,
    schema: getSchema(id)
  }));
  res.json({ types, count: types.length });
});

/**
 * GET /v1/diagrams/types/:type/schema
 * Get the JSON schema for a specific diagram type.
 */
diagramsRouter.get('/types/:type/schema', (req, res) => {
  const schema = DIAGRAM_SCHEMAS[req.params.type];
  if (!schema) {
    return res.status(404).json({ error: `Unknown diagram type: ${req.params.type}` });
  }
  res.json({ type: req.params.type, schema });
});

/**
 * POST /v1/diagrams/validate
 * Validate a diagram document.
 */
diagramsRouter.post('/validate', (req, res) => {
  const result = validateDiagramDocument(req.body);
  res.json(result);
});
