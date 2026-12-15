import {
  ACCOMMODATIONS,
  ARTISAN_EXPERIENCES,
  ATTRACTIONS,
  DESTINATIONS,
  DISHES,
  SAMPLE_GUIDES,
} from '../data/dzayarData';
import type {
  Accommodation,
  AccommodationType,
  Attraction,
  BudgetBreakdown,
  DestinationId,
  GeneratedItinerary,
  GuideProfile,
  ItineraryDay,
  ItinerarySlotItem,
  LocalizedText,
  PlannerPreferences,
  TransportType,
} from '../types/tourism';

const STAY_FALLBACK_RATES: Record<AccommodationType, number> = {
  homestay: 3800,
  apartment: 5200,
  guesthouse: 6500,
  traditional_house: 7500,
  hotel: 13500,
};

const TRANSPORT_DAILY_RATES: Record<TransportType, number> = {
  walking: 200,
  public_tram: 450,
  taxi_vtc: 2200,
  private_driver: 6500,
};

export function matchStay(destinationId: DestinationId, type: AccommodationType): Accommodation | null {
  const exact = ACCOMMODATIONS.find(
    (s) => s.destinationId === destinationId && s.type === type
  );
  if (exact) return exact;
  const anyInCity = ACCOMMODATIONS.find((s) => s.destinationId === destinationId);
  return anyInCity || null;
}

export function matchGuide(prefs: PlannerPreferences): GuideProfile | null {
  if (!prefs.wantGuide) return null;
  const cityGuides = SAMPLE_GUIDES.filter((g) => g.destinationId === prefs.destinationId);
  const langMatch = cityGuides.find((g) => g.languages.includes(prefs.guideLanguage));
  if (langMatch) return langMatch;
  if (cityGuides.length > 0) return cityGuides[0];
  const anyLangMatch = SAMPLE_GUIDES.find((g) => g.languages.includes(prefs.guideLanguage));
  return anyLangMatch || SAMPLE_GUIDES[0];
}

function scoreAttraction(attraction: Attraction, prefs: PlannerPreferences): number {
  let score = 0;
  if (prefs.experienceFocus !== 'balanced' && attraction.domain === prefs.experienceFocus) {
    score += 4;
  }
  for (const interest of prefs.interests) {
    if (attraction.suitableInterests.includes(interest)) {
      score += 3;
    }
  }
  if (prefs.groupType === 'family' && attraction.suitableInterests.includes('family_activities')) {
    score += 2;
  }
  if (attraction.priceStatus === 'free') {
    score += 1;
  }
  return score;
}

function buildAttractionReason(attraction: Attraction, prefs: PlannerPreferences): LocalizedText {
  const matched = prefs.interests.filter((i) => attraction.suitableInterests.includes(i));
  const domainMatch =
    prefs.experienceFocus === 'balanced' || attraction.domain === prefs.experienceFocus;

  if (matched.length > 0) {
    return {
      en: `Aligns with your interest in ${matched[0].replace(/_/g, ' ')} and fits your ${prefs.groupType} pace.`,
      fr: `Correspond à votre intérêt pour ${matched[0].replace(/_/g, ' ')} et à votre rythme de voyage.`,
      ar: `يتوافق مع اهتمامك المختار ويناسب وتيرة سفرك.`,
    };
  }
  if (domainMatch) {
    return {
      en: `Selected as a signature ${attraction.domain} landmark in ${attraction.wilaya}.`,
      fr: `Sélectionné comme site incontournable (${attraction.domain}) à ${attraction.wilaya}.`,
      ar: `معلم مميز في ${attraction.wilaya} ينسجم مع تفضيلاتك.`,
    };
  }
  return {
    en: `Essential cultural stop in ${attraction.wilaya} from the DZAYAR curated guide.`,
    fr: `Étape culturelle essentielle à ${attraction.wilaya} issue du guide DZAYAR.`,
    ar: `محطة ثقافية أساسية في ${attraction.wilaya} ضمن دليل دزاير.`,
  };
}

export function getTransportAdvice(prefs: PlannerPreferences): LocalizedText {
  const dest = DESTINATIONS.find((d) => d.id === prefs.destinationId);
  const overview = dest?.transportOverview;
  if (prefs.transport === 'public_tram') {
    return {
      en: `Using tramway, metro, and walking keeps daily transport around 450 DZD. ${overview?.en || ''}`,
      fr: `Privilégier le tramway, le métro et la marche maintient le transport autour de 450 DZD/jour. ${overview?.fr || ''}`,
      ar: `استخدام الترامواي والمشي يبقي تكلفة التنقل اليومية في حدود 450 دج. ${overview?.ar || ''}`,
    };
  }
  if (prefs.transport === 'walking') {
    return {
      en: `Central historic quarters such as Old Constantine or the Casbah are best explored on foot, using short local buses only for outer sites.`,
      fr: `Les quartiers historiques centraux se visitent idéalement à pied, avec bus locaux ponctuels pour les sites périphériques.`,
      ar: `يفضل استكشاف الأحياء التاريخية المركزية مشياً على الأقدام مع استخدام النقل المحلي للمواقع البعيدة.`,
    };
  }
  if (prefs.transport === 'taxi_vtc') {
    return {
      en: `Local taxis and ride-hailing offer door-to-door flexibility across hills and viewpoints (approx. 2,200 DZD/day).`,
      fr: `Les taxis et VTC offrent une bonne souplesse entre les collines et belvédères (env. 2 200 DZD/jour).`,
      ar: `توفر سيارات الأجرة مرونة عالية للتنقل بين المرتفعات والمطلات (حوالي 2,200 دج/يوم).`,
    };
  }
  return {
    en: `A private driver or 4x4 (especially essential for Tassili n'Ajjer in Djanet or Tiddis outside Constantine) offers maximum comfort.`,
    fr: `Un chauffeur privé ou 4x4 (indispensable dans le Tassili à Djanet ou pratique vers Tiddis) assure un confort optimal.`,
    ar: `يوفر السائق الخاص أو مركبات الدفع الرباعي راحة مثالية، خصوصاً في رحلات جانت أو المواقع خارج المدينة.`,
  };
}

export function calculateBudgetBreakdown(
  prefs: PlannerPreferences,
  days: ItineraryDay[],
  guide: GuideProfile | null,
  stay: Accommodation | null
): BudgetBreakdown {
  const roomsNeeded = Math.max(1, Math.ceil(prefs.travelers / 2));
  const nightlyRate = stay?.indicativePriceDzd ?? STAY_FALLBACK_RATES[prefs.accommodationType];
  const accommodationDzd = nightlyRate * prefs.days * roomsNeeded;

  // Indicative modest Algerian dining: ~1,500 DZD per traveler per day (lunch + dinner + cafe)
  const dailyFoodPerPerson = prefs.budgetDzd < 20000 ? 1100 : 1700;
  const foodDzd = dailyFoodPerPerson * prefs.travelers * prefs.days;

  const transportDzd = TRANSPORT_DAILY_RATES[prefs.transport] * prefs.days;

  const activitiesDzd = days.reduce((sum, day) => {
    const daySum = day.items
      .filter((item) => item.kind !== 'food')
      .reduce((s, item) => s + item.estimatedCostDzd * prefs.travelers, 0);
    return sum + daySum;
  }, 0);

  const guideDzd = guide ? guide.indicativeDailyRateDzd * prefs.days : 0;

  const totalDzd = accommodationDzd + foodDzd + transportDzd + activitiesDzd + guideDzd;
  const remainingDzd = prefs.budgetDzd - totalDzd;

  return {
    accommodationDzd,
    foodDzd,
    transportDzd,
    activitiesDzd,
    guideDzd,
    totalDzd,
    userBudgetDzd: prefs.budgetDzd,
    remainingDzd,
    isWithinBudget: totalDzd <= prefs.budgetDzd,
  };
}

export function generateDeterministicItinerary(prefs: PlannerPreferences): GeneratedItinerary {
  const cityAttractions = ATTRACTIONS.filter((a) => a.destinationId === prefs.destinationId);
  const sortedAttractions = [...cityAttractions].sort(
    (a, b) => scoreAttraction(b, prefs) - scoreAttraction(a, prefs)
  );

  const cityDishes = DISHES.filter((d) => d.destinationIds.includes(prefs.destinationId));
  const fallbackDishes = cityDishes.length > 0 ? cityDishes : DISHES;

  const cityCrafts = ARTISAN_EXPERIENCES.filter((c) => c.destinationId === prefs.destinationId);
  const stay = matchStay(prefs.destinationId, prefs.accommodationType);
  const guide = matchGuide(prefs);

  const days: ItineraryDay[] = [];
  let attrIdx = 0;

  for (let d = 1; d <= prefs.days; d++) {
    const morningAttr = sortedAttractions[attrIdx % sortedAttractions.length];
    attrIdx++;

    const afternoonAttr =
      sortedAttractions.length > 1
        ? sortedAttractions[attrIdx % sortedAttractions.length]
        : morningAttr;
    attrIdx++;

    const lunchDish = fallbackDishes[(d - 1) % fallbackDishes.length];
    const craftSpot =
      cityCrafts.length > 0 && prefs.interests.includes('traditional_crafts')
        ? cityCrafts[(d - 1) % cityCrafts.length]
        : null;

    const eveningAttr =
      sortedAttractions.find((a) => a.domain === 'modern' || a.category === 'old_quarter') ||
      sortedAttractions[(attrIdx) % sortedAttractions.length];

    const items: ItinerarySlotItem[] = [];

    if (morningAttr) {
      items.push({
        slot: 'morning',
        id: `d${d}-morning-${morningAttr.id}`,
        title: morningAttr.name,
        subtitle: morningAttr.location,
        reason: buildAttractionReason(morningAttr, prefs),
        estimatedCostDzd: morningAttr.estimatedPriceDzd ?? 0,
        attractionId: morningAttr.id,
        kind: 'attraction',
      });
    }

    items.push({
      slot: 'lunch',
      id: `d${d}-lunch-${lunchDish.id}`,
      title: {
        en: `Regional Lunch: ${lunchDish.name.en}`,
        fr: `Déjeuner local : ${lunchDish.name.fr}`,
        ar: `غداء تقليدي: ${lunchDish.name.ar}`,
      },
      subtitle: lunchDish.localSettingNote,
      reason: {
        en: `Authentic regional specialty from ${lunchDish.origin.en} (indicative meal estimate).`,
        fr: `Spécialité régionale authentique (${lunchDish.origin.fr}), tarif repas indicatif.`,
        ar: `طبق جهوي أصيل من ${lunchDish.origin.ar} بتكلفة تقديرية.`,
      },
      estimatedCostDzd: lunchDish.indicativeMealDzd,
      kind: 'food',
    });

    if (craftSpot && d === 1) {
      items.push({
        slot: 'afternoon',
        id: `d${d}-afternoon-${craftSpot.id}`,
        title: craftSpot.name,
        subtitle: craftSpot.location,
        reason: {
          en: 'Matches your interest in traditional Algerian crafts.',
          fr: 'Correspond à votre intérêt pour l’artisanat traditionnel algérien.',
          ar: 'يتوافق مع اهتمامك بالحرف التقليدية الجزائرية.',
        },
        estimatedCostDzd: craftSpot.indicativeWorkshopDzd ?? 0,
        kind: 'experience',
      });
    } else if (afternoonAttr) {
      items.push({
        slot: 'afternoon',
        id: `d${d}-afternoon-${afternoonAttr.id}`,
        title: afternoonAttr.name,
        subtitle: afternoonAttr.location,
        reason: buildAttractionReason(afternoonAttr, prefs),
        estimatedCostDzd: afternoonAttr.estimatedPriceDzd ?? 0,
        attractionId: afternoonAttr.id,
        kind: 'attraction',
      });
    }

    if (eveningAttr) {
      items.push({
        slot: 'evening',
        id: `d${d}-evening-${eveningAttr.id}`,
        title: {
          en: `Evening Walk & Café: ${eveningAttr.name.en}`,
          fr: `Promenade du soir : ${eveningAttr.name.fr}`,
          ar: `جولة مسائية واستراحة: ${eveningAttr.name.ar}`,
        },
        subtitle: eveningAttr.mapCoords.district,
        reason: {
          en: 'Relaxed sunset stroll and mint tea or coffee in a lively local district.',
          fr: 'Balade paisible en fin de journée avec thé à la menthe ou café local.',
          ar: 'جولة هادئة عند الغروب مع استراحة شاي أو قهوة في حي نابض بالحياة.',
        },
        estimatedCostDzd: 350,
        attractionId: eveningAttr.id,
        kind: 'leisure',
      });
    }

    days.push({ dayNumber: d, items });
  }

  const budget = calculateBudgetBreakdown(prefs, days, guide, stay);

  return {
    preferences: prefs,
    days,
    budget,
    suggestedGuide: guide,
    suggestedStay: stay,
    transportAdvice: getTransportAdvice(prefs),
  };
}

export function applyBudgetSavingPreferences(prefs: PlannerPreferences): PlannerPreferences {
  const next: PlannerPreferences = { ...prefs };
  if (next.transport === 'private_driver' || next.transport === 'taxi_vtc') {
    next.transport = 'public_tram';
  }
  if (next.accommodationType === 'hotel' || next.accommodationType === 'traditional_house') {
    next.accommodationType = 'homestay';
  }
  const testPlan = generateDeterministicItinerary(next);
  if (!testPlan.budget.isWithinBudget && next.wantGuide) {
    next.wantGuide = false;
  }
  return next;
}

export function buildDatasetContextSummary(destinationId: DestinationId): string {
  const dest = DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
  const attrs = ATTRACTIONS.filter((a) => a.destinationId === dest.id);
  const dishes = DISHES.filter((d) => d.destinationIds.includes(dest.id));
  const stays = ACCOMMODATIONS.filter((s) => s.destinationId === dest.id);
  const guides = SAMPLE_GUIDES.filter((g) => g.destinationId === dest.id);

  return [
    `Destination: ${dest.name.en} (${dest.wilaya.en}, code ${dest.wilayaCode}). ${dest.intro.en}`,
    `Best time: ${dest.bestTimeToVisit.en}`,
    `Transport: ${dest.transportOverview.en}`,
    `Attractions (${attrs.length}): ${attrs
      .map(
        (a) =>
          `${a.name.en} [${a.domain}/${a.category}, ${a.priceNote.en}, hours: ${a.openingHours.en}]`
      )
      .join('; ')}`,
    `Local dishes: ${dishes
      .map((d) => `${d.name.en} (~${d.indicativeMealDzd} DZD indicative): ${d.description.en}`)
      .join('; ')}`,
    `Indicative stays: ${stays
      .map((s) => `${s.name.en} (${s.type}, ~${s.indicativePriceDzd ?? 'contact'} DZD/night)`)
      .join('; ')}`,
    `Sample demonstration guides: ${guides
      .map(
        (g) =>
          `${g.name.en} (languages: ${g.languages.join('/')}, ~${g.indicativeDailyRateDzd} DZD/day sample)`
      )
      .join('; ')}`,
  ].join('\n');
}
