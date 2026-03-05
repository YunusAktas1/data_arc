import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { healthRouter } from './routes/health.js';
import { aiRouter } from './routes/ai.js';
import { diagramsRouter } from './routes/diagrams.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
const port = Number(process.env.API_PORT || 3001);

app.use(express.json({ limit: '2mb' }));

// v1 API routes
app.use('/v1/health', healthRouter);
app.use('/v1/ai', aiRouter);
app.use('/v1/diagrams', diagramsRouter);

app.listen(port, () => {
  console.log(`[API] v1 server listening on port ${port}`);
});

export { app };
