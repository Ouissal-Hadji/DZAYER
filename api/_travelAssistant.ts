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

const LANGUAGE_LABELS: Record<string, string> = {
  en: 'English',
  fr: 'French',
  ar: 'Arabic',
};

export async function processTravelAssistant(
  payload: TravelAssistantPayload,
  env: { apiKey?: string; model?: string }
): Promise<TravelAssistantResponse> {
  const apiKey = env.apiKey?.trim();
  const model = env.model?.trim() || 'llama-3.3-70b-versatile';

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    return {
      ok: false,
      source: 'fallback',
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
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        max_tokens: 900,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      return {
        ok: false,
        source: 'fallback',
        reason: `GROQ_HTTP_${response.status}: ${errorText.slice(0, 120)}`,
      };
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      model?: string;
    };

    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return {
        ok: false,
        source: 'fallback',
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
      reason: err instanceof Error ? err.message : 'GROQ_REQUEST_FAILED',
    };
  }
}
