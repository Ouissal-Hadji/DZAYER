import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processTravelAssistant, type TravelAssistantPayload } from './api/_travelAssistant';

function dzayarApiMiddleware(apiKey?: string, model?: string): Plugin {
  return {
    name: 'dzayar-travel-assistant-api',
    configureServer(server) {
      server.middlewares.use('/api/travel-assistant', (req, res, next) => {
        if (req.method !== 'POST') {
          if (req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                configured: Boolean(apiKey && apiKey !== 'your_groq_api_key_here'),
                model: model || 'llama-3.3-70b-versatile',
              })
            );
            return;
          }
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
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const groqApiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY;
  const groqModel = env.GROQ_MODEL || process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

  return {
    plugins: [react(), tailwindcss(), dzayarApiMiddleware(groqApiKey, groqModel)],
  };
});
