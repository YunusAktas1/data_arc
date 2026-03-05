import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    ok: true,
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});
