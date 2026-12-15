import { ATTRACTIONS, DESTINATIONS, DISHES, SAMPLE_GUIDES } from '../data/dzayarData';
import type { DestinationId, Language, PlannerPreferences } from '../types/tourism';
import { buildDatasetContextSummary, generateDeterministicItinerary } from './plannerEngine';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AssistantApiResult {
  reply: string;
  source: 'groq' | 'fallback';
  model?: string;
  reason?: string;
}

function generateLocalFallbackReply(
  query: string,
  language: Language,
  destinationId: DestinationId,
  preferences?: Partial<PlannerPreferences>
): string {
  const q = query.toLowerCase();
  const dest = DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
  const attrs = ATTRACTIONS.filter((a) => a.destinationId === dest.id);
  const cityDishes = DISHES.filter((d) => d.destinationIds.includes(dest.id));
  const dishes = cityDishes.length > 0 ? cityDishes : DISHES.slice(0, 3);

  const isFoodQuery =
    q.includes('food') ||
    q.includes('dish') ||
    q.includes('eat') ||
    q.includes('plat') ||
    q.includes('manger') ||
    q.includes('أطباق') ||
    q.includes('طعام') ||
    q.includes('أكل');

  const isHistoryQuery =
    q.includes('history') ||
    q.includes('ahmed bey') ||
    q.includes('histoire') ||
    q.includes('palais') ||
    q.includes('تاريخ') ||
    q.includes('قصر');

  const isTransportQuery =
    q.includes('transport') ||
    q.includes('tram') ||
    q.includes('taxi') ||
    q.includes('bus') ||
    q.includes('تنقل') ||
    q.includes('مواصلات');

  const isBudgetQuery =
    q.includes('budget') ||
    q.includes('dzd') ||
    q.includes('plan') ||
    q.includes('day') ||
    q.includes('journée') ||
    q.includes('ميزانية') ||
    q.includes('تخطيط');

  if (language === 'fr') {
    if (isFoodQuery) {
      return `À ${dest.name.fr}, voici des plats traditionnels issus de la base DZAYAR : ${dishes
        .map((d) => `${d.name.fr} (env. ${d.indicativeMealDzd} DZD indicatif : ${d.description.fr})`)
        .join(' ; ')}. Note : les prix exacts varient selon l’établissement.`;
    }
    if (isHistoryQuery) {
      return `${dest.name.fr} (${dest.wilaya.fr}) : ${dest.history.fr} Lieux phares associés : ${attrs
        .filter((a) => a.domain === 'heritage')
        .slice(0, 3)
        .map((a) => `${a.name.fr} (${a.priceNote.fr})`)
        .join(', ')}.`;
    }
    if (isTransportQuery) {
      return `Transports pour ${dest.name.fr} : ${dest.transportOverview.fr} Note : les horaires exacts ne sont pas diffusés en direct ; vérifiez localement.`;
    }
    if (isBudgetQuery) {
      const budget = preferences?.budgetDzd ?? 15000;
      const sample = generateDeterministicItinerary({
        destinationId: dest.id,
        budgetDzd: budget,
        days: 1,
        travelers: preferences?.travelers ?? 1,
        groupType: preferences?.groupType ?? 'solo',
        interests: preferences?.interests?.length
          ? preferences.interests
          : ['historical_heritage', 'local_food'],
        experienceFocus: preferences?.experienceFocus ?? 'balanced',
        wantGuide: false,
        guideLanguage: preferences?.guideLanguage ?? 'French',
        transport: 'public_tram',
        accommodationType: 'homestay',
      });
      const statusText = sample.budget.isWithinBudget
        ? `Cette journée estimative (${sample.budget.totalDzd.toLocaleString()} DZD) reste dans un budget de ${budget.toLocaleString()} DZD.`
        : `Attention : avec hébergement, l’estimation indicative atteint ${sample.budget.totalDzd.toLocaleString()} DZD, ce qui dépasse ${budget.toLocaleString()} DZD. Privilégiez les visites gratuites et les repas de rue (mhadjeb ~150 DZD).`;
      return `Idée de journée à ${dest.name.fr} : ${sample.days[0].items
        .map((i) => i.title.fr)
        .join(' -> ')}. ${statusText}`;
    }
    return `À ${dest.name.fr}, sites documentés dans DZAYAR : ${attrs
      .slice(0, 5)
      .map((a) => `${a.name.fr} (${a.priceNote.fr})`)
      .join(' ; ')}. Période conseillée : ${dest.bestTimeToVisit.fr}`;
  }

  if (language === 'ar') {
    if (isFoodQuery) {
      return `في ${dest.name.ar}، إليك أطباقاً تقليدية موثقة في قاعدة بيانات دزاير: ${dishes
        .map((d) => `${d.name.ar} (سعر تقديري حوالي ${d.indicativeMealDzd} دج: ${d.description.ar})`)
        .join('؛ ')}. ملاحظة: تختلف الأسعار الدقيقة حسب المطعم.`;
    }
    if (isHistoryQuery) {
      return `تاريخ ${dest.name.ar}: ${dest.history.ar} أبرز المعالم التاريخية المتوفرة: ${attrs
        .filter((a) => a.domain === 'heritage')
        .slice(0, 3)
        .map((a) => `${a.name.ar} (${a.priceNote.ar})`)
        .join('، ')}.`;
    }
    if (isTransportQuery) {
      return `خيارات التنقل في ${dest.name.ar}: ${dest.transportOverview.ar} ملاحظة: لا تتوفر مواعيد فورية للرحلات داخل المنصة، يرجى التحقق محلياً.`;
    }
    if (isBudgetQuery) {
      const budget = preferences?.budgetDzd ?? 15000;
      const sample = generateDeterministicItinerary({
        destinationId: dest.id,
        budgetDzd: budget,
        days: 1,
        travelers: preferences?.travelers ?? 1,
        groupType: preferences?.groupType ?? 'solo',
        interests: preferences?.interests?.length
          ? preferences.interests
          : ['historical_heritage', 'local_food'],
        experienceFocus: preferences?.experienceFocus ?? 'balanced',
        wantGuide: false,
        guideLanguage: preferences?.guideLanguage ?? 'Arabic',
        transport: 'public_tram',
        accommodationType: 'homestay',
      });
      const statusText = sample.budget.isWithinBudget
        ? `التكلفة التقديرية لليوم (${sample.budget.totalDzd.toLocaleString()} دج) تناسب ميزانية ${budget.toLocaleString()} دج.`
        : `تنبيه: التقدير الشامل للإقامة يصل إلى ${sample.budget.totalDzd.toLocaleString()} دج ويتجاوز ميزانية ${budget.toLocaleString()} دج. يُنصح بالاعتماد على المعالم المجانية والنقل العمومي.`;
      return `مقترح يوم في ${dest.name.ar}: ${sample.days[0].items
        .map((i) => i.title.ar)
        .join(' ثم ')}. ${statusText}`;
    }
    return `أبرز المعالم الموثقة في ${dest.name.ar}: ${attrs
      .slice(0, 5)
      .map((a) => `${a.name.ar} (${a.priceNote.ar})`)
      .join('؛ ')}. أفضل وقت للزيارة: ${dest.bestTimeToVisit.ar}`;
  }

  // English default
  if (isFoodQuery) {
    return `In ${dest.name.en}, recommended traditional dishes from the DZAYAR dataset include: ${dishes
      .map((d) => `${d.name.en} (indicative ~${d.indicativeMealDzd} DZD: ${d.description.en})`)
      .join('; ')}. Exact restaurant prices vary locally.`;
  }
  if (isHistoryQuery) {
    return `${dest.name.en} history: ${dest.history.en} Related heritage sites in our dataset: ${attrs
      .filter((a) => a.domain === 'heritage')
      .slice(0, 3)
      .map((a) => `${a.name.en} (${a.priceNote.en})`)
      .join(', ')}.`;
  }
  if (isTransportQuery) {
    return `Transport options for ${dest.name.en}: ${dest.transportOverview.en} Note: live schedules are not published here; verify exact departure times locally.`;
  }
  if (isBudgetQuery) {
    const budget = preferences?.budgetDzd ?? 15000;
    const sample = generateDeterministicItinerary({
      destinationId: dest.id,
      budgetDzd: budget,
      days: 1,
      travelers: preferences?.travelers ?? 1,
      groupType: preferences?.groupType ?? 'solo',
      interests: preferences?.interests?.length
        ? preferences.interests
        : ['historical_heritage', 'local_food'],
      experienceFocus: preferences?.experienceFocus ?? 'balanced',
      wantGuide: false,
      guideLanguage: preferences?.guideLanguage ?? 'English',
      transport: 'public_tram',
      accommodationType: 'homestay',
    });
    const statusText = sample.budget.isWithinBudget
      ? `Indicative total (${sample.budget.totalDzd.toLocaleString()} DZD) fits within ${budget.toLocaleString()} DZD.`
      : `Notice: Including overnight stay, indicative total reaches ${sample.budget.totalDzd.toLocaleString()} DZD, exceeding ${budget.toLocaleString()} DZD. Choose free bridges/quarters and street meals like Mhadjeb (~150 DZD) to reduce costs.`;
    return `Suggested 1-day route in ${dest.name.en}: ${sample.days[0].items
      .map((i) => i.title.en)
      .join(' -> ')}. ${statusText}`;
  }

  const sampleGuidesCount = SAMPLE_GUIDES.filter((g) => g.destinationId === dest.id).length;
  return `Top curated places in ${dest.name.en} (${dest.wilaya.en}): ${attrs
    .slice(0, 5)
    .map((a) => `${a.name.en} (${a.priceNote.en})`)
    .join('; ')}. Best season: ${dest.bestTimeToVisit.en} (${sampleGuidesCount} sample demonstration guide profiles available on the Local Guides page).`;
}

export interface AssistantStatus {
  configured: boolean;
  model: string;
}

export async function checkAssistantStatus(): Promise<AssistantStatus> {
  try {
    const res = await fetch('/api/travel-assistant', { method: 'GET' });
    if (res.ok) {
      const data = (await res.json()) as Partial<AssistantStatus>;
      return {
        configured: Boolean(data.configured),
        model: data.model || 'qwen/qwen3-32b',
      };
    }
  } catch {
    // ignore unreachable status endpoint
  }
  return { configured: false, model: 'qwen/qwen3-32b' };
}

export async function queryTravelAssistant(params: {
  mode: 'chat' | 'itinerary';
  language: Language;
  destinationId: DestinationId;
  message?: string;
  history?: ChatTurn[];
  preferences?: Partial<PlannerPreferences>;
}): Promise<AssistantApiResult> {
  const contextSummary = buildDatasetContextSummary(params.destinationId);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    const res = await fetch('/api/travel-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        mode: params.mode,
        language: params.language,
        destinationId: params.destinationId,
        message: params.message,
        history: params.history,
        preferences: params.preferences,
        contextSummary,
      }),
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as {
        ok: boolean;
        source: 'groq' | 'fallback';
        model?: string;
        reply?: string;
        reason?: string;
      };
      if (data.ok && data.source === 'groq' && data.reply) {
        return {
          reply: data.reply,
          source: 'groq',
          model: data.model,
        };
      }
      return {
        reply: generateLocalFallbackReply(
          params.message || 'overview',
          params.language,
          params.destinationId,
          params.preferences
        ),
        source: 'fallback',
        reason: data.reason || 'GROQ_UNAVAILABLE',
      };
    }
  } catch (err) {
    return {
      reply: generateLocalFallbackReply(
        params.message || 'overview',
        params.language,
        params.destinationId,
        params.preferences
      ),
      source: 'fallback',
      reason: err instanceof Error ? err.message : 'API_UNREACHABLE',
    };
  }

  return {
    reply: generateLocalFallbackReply(
      params.message || 'overview',
      params.language,
      params.destinationId,
      params.preferences
    ),
    source: 'fallback',
    reason: 'FALLBACK_USED',
  };
}
