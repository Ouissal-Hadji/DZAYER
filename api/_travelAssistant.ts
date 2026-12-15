export interface TravelAssistantPayload {
  mode: 'chat' | 'itinerary';
  language: 'en' | 'fr' | 'ar';
  destinationId: string;
  message?: string;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  preferences?: Record<string, unknown>;
  contextSummary?: string;
}

export interface TravelAssistantResponse {
  ok: boolean;
  source: 'groq' | 'fallback';
  model?: string;
  reply?: string;
  reason?: string;
}

export const DEFAULT_GROQ_MODEL = 'qwen/qwen3-32b';

const LANGUAGE_LABELS: Record<string, string> = {
  en: 'English',
  fr: 'French',
  ar: 'Arabic',
};

export function resolveGroqModel(rawModel?: string): string {
  const trimmed = rawModel?.trim();
  if (!trimmed) return DEFAULT_GROQ_MODEL;
  const lower = trimmed.toLowerCase();
  if (lower === 'qwen' || lower === 'qwen3' || lower === 'qwen3-32b') {
    return DEFAULT_GROQ_MODEL;
  }
  return trimmed;
}

function isChatCapableModel(id: string): boolean {
  const lower = id.toLowerCase();
  return (
    !lower.includes('whisper') &&
    !lower.includes('tts') &&
    !lower.includes('guard') &&
    !lower.includes('safeguard') &&
    !lower.includes('embed') &&
    !lower.includes('orpheus')
  );
}

async function listAccessibleGroqModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { data?: Array<{ id?: string }> };
    return (data.data || [])
      .map((m) => m.id || '')
      .filter((id) => Boolean(id) && isChatCapableModel(id));
  } catch {
    return [];
  }
}

function pickCandidateModels(preferredModel: string, accessibleModels: string[]): string[] {
  const qwenPreferred = [
    preferredModel,
    'qwen/qwen3-32b',
    'qwen-2.5-32b',
    'qwen-qwq-32b',
  ];

  // Prioritize any Qwen models the account actually has access to
  const accessibleQwen = accessibleModels.filter((id) => id.toLowerCase().includes('qwen'));
  const accessibleGeneral = [
    'llama-3.3-70b-versatile',
    'openai/gpt-oss-120b',
    'llama-3.1-8b-instant',
    ...accessibleModels,
  ].filter((id) => accessibleModels.includes(id));

  const seen = new Set<string>();
  const ordered: string[] = [];

  for (const id of [...accessibleQwen, ...qwenPreferred, ...accessibleGeneral]) {
    if (!id || seen.has(id)) continue;
    // If we know the account's accessible models list, skip models not in it (except preferred on first try)
    if (accessibleModels.length > 0 && !accessibleModels.includes(id)) continue;
    seen.add(id);
    ordered.push(id);
  }

  return ordered.length > 0 ? ordered : [preferredModel];
}

async function callGroqChat(
  apiKey: string,
  model: string,
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  includeReasoningEffort: boolean
): Promise<{ ok: true; model: string; reply: string } | { ok: false; status: number; errorText: string }> {
  const requestBody: Record<string, unknown> = {
    model,
    messages,
    temperature: 0.4,
    max_tokens: 900,
  };

  if (includeReasoningEffort && model.toLowerCase().includes('qwen3')) {
    requestBody.reasoning_effort = 'none';
  }

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    return { ok: false, status: response.status, errorText };
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    model?: string;
  };

  const rawReply = data.choices?.[0]?.message?.content || '';
  const reply = rawReply.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

  if (!reply) {
    return { ok: false, status: 500, errorText: 'EMPTY_GROQ_RESPONSE' };
  }

  return { ok: true, model: data.model || model, reply };
}

export async function processTravelAssistant(
  payload: TravelAssistantPayload,
  env: { apiKey?: string; model?: string }
): Promise<TravelAssistantResponse> {
  const apiKey = env.apiKey?.trim();
  const preferredModel = resolveGroqModel(env.model);

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    return {
      ok: false,
      source: 'fallback',
      model: preferredModel,
      reason: 'GROQ_API_KEY_NOT_CONFIGURED',
    };
  }

  const targetLanguage = LANGUAGE_LABELS[payload.language] || 'English';

  const systemPrompt = [
    `You are DZAYAR's official Algerian tourism guide assistant.`,
    `Always respond strictly in ${targetLanguage}.`,
    `Active destination focus: ${payload.destinationId}.`,
    `Ground every monument, attraction, dish, artisan experience, guide, and accommodation recommendation strictly in the provided DZAYAR dataset context below.`,
    `Do NOT invent opening hours, exact ticket prices, live accommodation availability, ratings, upcoming event dates, or fixed transport schedules.`,
    `When verified information is not present in the context, state clearly that the exact information is not available and advise contacting the local provider or cultural site directly.`,
    `Clearly distinguish indicative cost estimates in DZD from verified entry prices.`,
    `Never claim a trip fits within the user's budget if the calculated or indicative costs exceed their stated DZD budget; instead suggest concrete budget-saving alternatives from the dataset.`,
    `Avoid hype adjectives and em dashes. Keep recommendations clear, helpful, and culturally respectful.`,
    payload.contextSummary ? `\n--- DZAYAR TOURISM DATASET CONTEXT ---\n${payload.contextSummary}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemPrompt },
  ];

  if (payload.mode === 'itinerary') {
    messages.push({
      role: 'user',
      content: `Based strictly on the DZAYAR dataset context and these traveler preferences: ${JSON.stringify(
        payload.preferences || {}
      )}, write a concise, practical, personalized travel briefing in ${targetLanguage}. Explain why the recommended attractions, dishes, local guide option, transport, and stay fit the traveler's interests and exact DZD budget. Do not invent places outside the dataset.`,
    });
  } else {
    const recentHistory = (payload.history || []).slice(-6);
    for (const turn of recentHistory) {
      messages.push({ role: turn.role, content: turn.content });
    }
    const prefsNote = payload.preferences
      ? `\n[Traveler current preferences: ${JSON.stringify(payload.preferences)}]`
      : '';
    messages.push({
      role: 'user',
      content: `${payload.message || 'Tell me about this destination.'}${prefsNote}`,
    });
  }

  try {
    // 1. Try preferred model first
    const firstAttempt = await callGroqChat(apiKey, preferredModel, messages, true);
    if (firstAttempt.ok) {
      return {
        ok: true,
        source: 'groq',
        model: firstAttempt.model,
        reply: firstAttempt.reply,
      };
    }

    // 2. If reasoning_effort triggered 400, retry preferred model without it
    if (firstAttempt.status === 400 && firstAttempt.errorText.includes('reasoning_effort')) {
      const retryNoEffort = await callGroqChat(apiKey, preferredModel, messages, false);
      if (retryNoEffort.ok) {
        return {
          ok: true,
          source: 'groq',
          model: retryNoEffort.model,
          reply: retryNoEffort.reply,
        };
      }
    }

    // 3. If model_not_found (404) or access issue, discover accessible models from Groq API (preferring Qwen!)
    if (firstAttempt.status === 404 || firstAttempt.errorText.includes('model_not_found')) {
      const accessible = await listAccessibleGroqModels(apiKey);
      const candidates = pickCandidateModels(preferredModel, accessible).filter(
        (m) => m !== preferredModel
      );

      for (const candidate of candidates.slice(0, 4)) {
        const attempt = await callGroqChat(apiKey, candidate, messages, true);
        if (attempt.ok) {
          return {
            ok: true,
            source: 'groq',
            model: attempt.model,
            reply: attempt.reply,
          };
        }
        if (attempt.status === 400 && attempt.errorText.includes('reasoning_effort')) {
          const retry = await callGroqChat(apiKey, candidate, messages, false);
          if (retry.ok) {
            return {
              ok: true,
              source: 'groq',
              model: retry.model,
              reply: retry.reply,
            };
          }
        }
      }
    }

    return {
      ok: false,
      source: 'fallback',
      model: preferredModel,
      reason: `GROQ_HTTP_${firstAttempt.status}: ${firstAttempt.errorText.slice(0, 160)}`,
    };
  } catch (err) {
    return {
      ok: false,
      source: 'fallback',
      model: preferredModel,
      reason: err instanceof Error ? err.message : 'GROQ_REQUEST_FAILED',
    };
  }
}
