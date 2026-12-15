import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  processTravelAssistant,
  resolveGroqModel,
  type TravelAssistantPayload,
} from './api/_travelAssistant';

function createApiMiddleware(mode: string): Connect.NextHandleFunction {
  return (req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
    const env = loadEnv(mode, process.cwd(), '');
    const apiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY;
    const model = resolveGroqModel(env.GROQ_MODEL || process.env.GROQ_MODEL);

    if (req.method === 'GET') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          configured: Boolean(
            apiKey && apiKey.trim() && apiKey.trim() !== 'your_groq_api_key_here'
          ),
          model,
        })
      );
      return;
    }

    if (req.method !== 'POST') {
      next();
      return;
    }

    let body = '';
    req.on('data', (chunk: Buffer | string) => {
      body += String(chunk);
    });
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}') as TravelAssistantPayload;
        const result = await processTravelAssistant(payload, { apiKey, model });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(result));
      } catch (err) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(
          JSON.stringify({
            ok: false,
            source: 'fallback',
            reason: err instanceof Error ? err.message : 'BAD_REQUEST',
          })
        );
      }
    });
  };
}

function dzayarApiMiddleware(mode: string): Plugin {
  return {
    name: 'dzayar-travel-assistant-api',
    configureServer(server) {
      server.middlewares.use('/api/travel-assistant', createApiMiddleware(mode));
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/travel-assistant', createApiMiddleware(mode));
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), dzayarApiMiddleware(mode)],
}));
