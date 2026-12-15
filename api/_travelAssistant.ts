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

export async function processTravelAssistant(
  payload: TravelAssistantPayload,
  env: { apiKey?: string; model?: string }
): Promise<TravelAssistantResponse> {
  const apiKey = env.apiKey?.trim();
  const model = resolveGroqModel(env.model);

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    return {
      ok: false,
      source: 'fallback',
      model,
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

  const requestBody: Record<string, unknown> = {
    model,
    messages,
    temperature: 0.4,
    max_tokens: 900,
  };

  // Disable thinking output tokens on Qwen 3 models on Groq so replies stay fast and clean
  if (model.toLowerCase().includes('qwen3')) {
    requestBody.reasoning_effort = 'none';
  }

  try {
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
      return {
        ok: false,
        source: 'fallback',
        model,
        reason: `GROQ_HTTP_${response.status}: ${errorText.slice(0, 160)}`,
      };
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      model?: string;
    };

    const rawReply = data.choices?.[0]?.message?.content || '';
    const reply = rawReply.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

    if (!reply) {
      return {
        ok: false,
        source: 'fallback',
        model,
        reason: 'EMPTY_GROQ_RESPONSE',
      };
    }

    return {
      ok: true,
      source: 'groq',
      model: data.model || model,
      reply,
    };
  } catch (err) {
    return {
      ok: false,
      source: 'fallback',
      model,
      reason: err instanceof Error ? err.message : 'GROQ_REQUEST_FAILED',
    };
  }
}
