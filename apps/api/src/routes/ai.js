import { Router } from 'express';
import { validateAIResponse, normalizeAIResult } from '@data-architect/diagram-adapters';

export const aiRouter = Router();

/**
 * POST /v1/ai/jobs
 * Submit an AI generation job. In v1 this is synchronous (mock mode).
 * Future: returns jobId for async polling.
 */
aiRouter.post('/jobs', async (req, res) => {
  try {
    const { prompt, diagramType, currentState } = req.body;

    if (!prompt || !diagramType) {
      return res.status(400).json({ error: 'prompt and diagramType are required.' });
    }

    // For now, return a stub response indicating the endpoint is available
    // Real AI integration will be migrated from apps/web/server.js
    const isTestMode = process.env.TEST_MODE === '1';

    if (isTestMode) {
      const mockResult = {
        nodes: [
          { name: 'StubNode1', type: 'process', details: `AI job for: ${prompt}` },
          { name: 'StubNode2', type: 'process', details: 'Placeholder' }
        ],
        edges: [
          { source: 'StubNode1', target: 'StubNode2', label: 'flow', type: 'association' }
        ],
        __mock: true
      };

      const validation = validateAIResponse(mockResult, diagramType);
      const normalized = normalizeAIResult(mockResult, { family: 'generic', defaultNodeType: 'process' });

      return res.json({
        jobId: `job_${Date.now().toString(36)}`,
        status: 'completed',
        result: normalized,
        validation,
        __mock: true
      });
    }

    // Non-test mode: stub
    return res.status(501).json({
      error: 'AI generation not yet migrated to v1 API. Use /api/generate on legacy web server.',
      migrationStatus: 'planned'
    });
  } catch (error) {
    console.error('[AI] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /v1/ai/jobs/:jobId
 * Check status of an AI job (stub for async pattern).
 */
aiRouter.get('/jobs/:jobId', (req, res) => {
  res.status(501).json({
    error: 'Async job polling not yet implemented.',
    jobId: req.params.jobId
  });
});
