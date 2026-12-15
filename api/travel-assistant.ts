import type { IncomingMessage, ServerResponse } from 'node:http';
import { processTravelAssistant, type TravelAssistantPayload } from './_travelAssistant.js';

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk: Buffer | string) => {
      raw += String(chunk);
      if (raw.length > 100_000) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, source: 'fallback', reason: 'METHOD_NOT_ALLOWED' }));
    return;
  }

  try {
    const raw = await readBody(req);
    const payload = JSON.parse(raw || '{}') as TravelAssistantPayload;
    const result = await processTravelAssistant(payload, {
      apiKey: process.env.GROQ_API_KEY,
      model: process.env.GROQ_MODEL,
    });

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
        reason: err instanceof Error ? err.message : 'INVALID_REQUEST',
      })
    );
  }
}
