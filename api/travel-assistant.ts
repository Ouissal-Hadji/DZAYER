import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  processTravelAssistant,
  resolveGroqModel,
  type TravelAssistantPayload,
} from './_travelAssistant.js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

function readBody(req: VercelRequest): Promise<string> {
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

export default async function handler(req: VercelRequest, res: ServerResponse) {
  const apiKey = process.env.GROQ_API_KEY;
  const model = resolveGroqModel(process.env.GROQ_MODEL);

  if (req.method === 'GET') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(
      JSON.stringify({
        configured: Boolean(apiKey && apiKey.trim() && apiKey.trim() !== 'your_groq_api_key_here'),
        model,
      })
    );
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, source: 'fallback', reason: 'METHOD_NOT_ALLOWED' }));
    return;
  }

  try {
    let payload: TravelAssistantPayload;
    if (req.body !== undefined && req.body !== null) {
      payload = (
        typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body
      ) as TravelAssistantPayload;
    } else {
      const raw = await readBody(req);
      payload = JSON.parse(raw || '{}') as TravelAssistantPayload;
    }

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
        reason: err instanceof Error ? err.message : 'INVALID_REQUEST',
      })
    );
  }
}
