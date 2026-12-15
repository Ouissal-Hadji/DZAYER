import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Plus,
  RefreshCw,
  Trash2,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { ATTRACTIONS, DESTINATIONS } from '../data/dzayarData';
import type {
  AccommodationType,
  DestinationId,
  GeneratedItinerary,
  GroupType,
  GuideLanguage,
  InterestId,
  Language,
  PlannerPreferences,
  TransportType,
} from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import {
  applyBudgetSavingPreferences,
  calculateBudgetBreakdown,
  generateDeterministicItinerary,
} from '../services/plannerEngine';
import { queryTravelAssistant } from '../services/aiClient';

interface PlannerPageProps {
  language: Language;
  t: TranslationSet;
  preferences: PlannerPreferences;
  onUpdatePreferences: (prefs: PlannerPreferences) => void;
  favourites: string[];
}

const INTEREST_KEYS: InterestId[] = [
  'historical_heritage',
  'traditional_culture',
  'modern_lifestyle',
  'nature_adventure',
  'local_food',
  'festivals_events',
  'shopping',
  'photography',
  'family_activities',
  'traditional_crafts',
];

const GUIDE_LANGUAGES: GuideLanguage[] = [
  'Arabic',
  'English',
  'French',
  'Tamazight',
  'Spanish',
  'German',
];

export function PlannerPage({
  language,
  t,
  preferences,
  onUpdatePreferences,
  favourites,
}: PlannerPageProps) {
  const [step, setStep] = useState<number>(1);
  const [budgetInput, setBudgetInput] = useState<string>(String(preferences.budgetDzd));
  const [budgetError, setBudgetError] = useState<string>('');
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savingsNote, setSavingsNote] = useState(false);
  const [addDayTarget, setAddDayTarget] = useState<number>(1);
  const [selectedAddAttractionId, setSelectedAddAttractionId] = useState<string>('');

  const totalSteps = 4;

  const toggleInterest = (id: InterestId) => {
    const exists = preferences.interests.includes(id);
    const next = exists
      ? preferences.interests.filter((x) => x !== id)
      : [...preferences.interests, id];
    onUpdatePreferences({ ...preferences, interests: next });
  };

  const handleBudgetChange = (raw: string) => {
    setBudgetInput(raw);
    const parsed = Number(raw.replace(/[^0-9]/g, ''));
    if (!raw.trim() || Number.isNaN(parsed) || parsed <= 0) {
      setBudgetError(t.planner.budgetError);
      return;
    }
    setBudgetError('');
    onUpdatePreferences({ ...preferences, budgetDzd: parsed });
  };

  const applyPresetBudget = (amount: number) => {
    setBudgetInput(String(amount));
    setBudgetError('');
    onUpdatePreferences({ ...preferences, budgetDzd: amount });
  };

  const runGeneration = async (prefsToRun: PlannerPreferences) => {
    setIsGenerating(true);
    setSavingsNote(false);
    const basePlan = generateDeterministicItinerary(prefsToRun);

    const aiRes = await queryTravelAssistant({
      mode: 'itinerary',
      language,
      destinationId: prefsToRun.destinationId,
      preferences: prefsToRun,
    });

    setItinerary({
      ...basePlan,
      aiSummary: aiRes.reply,
      aiSource: aiRes.source,
      aiModel: aiRes.model,
    });

    const firstAttr = ATTRACTIONS.find((a) => a.destinationId === prefsToRun.destinationId);
    if (firstAttr) setSelectedAddAttractionId(firstAttr.id);
    setAddDayTarget(1);
    setIsGenerating(false);
  };

  const handleNext = () => {
    if (step === 2) {
      const parsed = Number(budgetInput.replace(/[^0-9]/g, ''));
      if (!parsed || parsed <= 0) {
        setBudgetError(t.planner.budgetError);
        return;
      }
    }
    setStep((s) => Math.min(totalSteps, s + 1));
  };

  const handleRemoveSlotItem = (dayNumber: number, itemId: string) => {
    if (!itinerary) return;
    const nextDays = itinerary.days.map((d) =>
      d.dayNumber === dayNumber ? { ...d, items: d.items.filter((i) => i.id !== itemId) } : d
    );
    const nextBudget = calculateBudgetBreakdown(
      itinerary.preferences,
      nextDays,
      itinerary.suggestedGuide,
      itinerary.suggestedStay
    );
    setItinerary({ ...itinerary, days: nextDays, budget: nextBudget });
  };

  const handleAddAttractionToDay = () => {
    if (!itinerary || !selectedAddAttractionId) return;
    const attr = ATTRACTIONS.find((a) => a.id === selectedAddAttractionId);
    if (!attr) return;
    const nextDays = itinerary.days.map((d) => {
      if (d.dayNumber !== addDayTarget) return d;
      return {
        ...d,
        items: [
          ...d.items,
          {
            slot: 'afternoon' as const,
            id: `custom-${Date.now()}-${attr.id}`,
            title: attr.name,
            subtitle: attr.location,
            reason: {
              en: 'Added manually to your itinerary.',
              fr: 'Ajouté manuellement à votre itinéraire.',
              ar: 'أُضيف يدوياً إلى برنامج رحلتك.',
            },
            estimatedCostDzd: attr.estimatedPriceDzd ?? 0,
            attractionId: attr.id,
            kind: 'attraction' as const,
          },
        ],
      };
    });
    const nextBudget = calculateBudgetBreakdown(
      itinerary.preferences,
      nextDays,
      itinerary.suggestedGuide,
      itinerary.suggestedStay
    );
    setItinerary({ ...itinerary, days: nextDays, budget: nextBudget });
  };

  const handleApplySavings = async () => {
    if (!itinerary) return;
    const adjusted = applyBudgetSavingPreferences(itinerary.preferences);
    onUpdatePreferences(adjusted);
    await runGeneration(adjusted);
    setSavingsNote(true);
  };

  const cityAttractionsForAdd = ATTRACTIONS.filter(
    (a) => a.destinationId === (itinerary?.preferences.destinationId || preferences.destinationId)
  );
  const favAttractions = ATTRACTIONS.filter((a) => favourites.includes(a.id));

  const slotLabel = (slot: 'morning' | 'lunch' | 'afternoon' | 'evening') => {
    if (slot === 'morning') return t.planner.slotMorning;
    if (slot === 'lunch') return t.planner.slotLunch;
    if (slot === 'afternoon') return t.planner.slotAfternoon;
    return t.planner.slotEvening;
  };

  return (
    <main className="bg-[var(--dz-bg)] min-h-screen py-10 md:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[65ch]">
          <h1 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] text-[var(--dz-ink)]">
            {t.planner.pageTitle}
          </h1>
          <p className="mt-2 text-[16px] text-[var(--dz-ink-secondary)]">{t.planner.pageSubtitle}</p>
        </div>

        {/* QUESTIONNAIRE VIEW */}
        {!itinerary ? (
          <section className="mt-8 max-w-3xl rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6 md:p-8">
            {/* Progress Header */}
            <div className="pb-6 border-b border-[var(--dz-border)]">
              <div className="flex items-center justify-between text-[13px] font-medium text-[var(--dz-ink-secondary)]">
                <span>
                  {t.planner.stepProgress
                    .replace('{current}', String(step))
                    .replace('{total}', String(totalSteps))}
                </span>
                <span className="font-mono-dz text-[var(--dz-accent-text)]">
                  {Math.round((step / totalSteps) * 100)}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full rounded bg-[var(--dz-surface)] overflow-hidden">
                <div
                  className="h-full bg-[var(--dz-accent)] transition-all duration-200"
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            {/* STEP 1 */}
            {step === 1 && (
              <div className="py-6 space-y-6">
                <h2 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.planner.step1Title}
                </h2>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qDestination}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {DESTINATIONS.map((d) => {
                      const active = preferences.destinationId === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() =>
                            onUpdatePreferences({
                              ...preferences,
                              destinationId: d.id as DestinationId,
                            })
                          }
                          className={`p-3 rounded-lg border text-start transition-colors duration-150 ${
                            active
                              ? 'border-[var(--dz-accent)] bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                              : 'border-[var(--dz-border)] bg-[var(--dz-bg)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
                          }`}
                        >
                          <div className="text-[14px] font-semibold">{d.name[language]}</div>
                          <div className="text-[12px] text-[var(--dz-ink-secondary)]">{d.wilaya[language]}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="dz-days"
                      className="block text-[14px] font-medium text-[var(--dz-ink)] mb-1.5"
                    >
                      {t.planner.qDays}
                    </label>
                    <input
                      id="dz-days"
                      type="number"
                      min={1}
                      max={7}
                      value={preferences.days}
                      onChange={(e) =>
                        onUpdatePreferences({
                          ...preferences,
                          days: Math.max(1, Math.min(7, Number(e.target.value) || 1)),
                        })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-mono-dz"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dz-travelers"
                      className="block text-[14px] font-medium text-[var(--dz-ink)] mb-1.5"
                    >
                      {t.planner.qTravelers}
                    </label>
                    <input
                      id="dz-travelers"
                      type="number"
                      min={1}
                      max={10}
                      value={preferences.travelers}
                      onChange={(e) =>
                        onUpdatePreferences({
                          ...preferences,
                          travelers: Math.max(1, Math.min(10, Number(e.target.value) || 1)),
                        })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-mono-dz"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qGroupType}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'solo', label: t.planner.groupSolo },
                        { id: 'friends', label: t.planner.groupFriends },
                        { id: 'family', label: t.planner.groupFamily },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() =>
                          onUpdatePreferences({
                            ...preferences,
                            groupType: g.id as GroupType,
                          })
                        }
                        className={`h-10 px-4 rounded-lg border text-[14px] font-medium transition-colors duration-150 ${
                          preferences.groupType === g.id
                            ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                            : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: MANUAL EXACT DZD BUDGET */}
            {step === 2 && (
              <div className="py-6 space-y-5">
                <h2 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.planner.step2Title}
                </h2>
                <div>
                  <label
                    htmlFor="dz-budget-input"
                    className="block text-[14px] font-medium text-[var(--dz-ink)] mb-1.5"
                  >
                    {t.planner.qBudget}
                  </label>
                  <div className="flex items-center gap-2 max-w-sm">
                    <input
                      id="dz-budget-input"
                      type="number"
                      min={1}
                      step={500}
                      value={budgetInput}
                      onChange={(e) => handleBudgetChange(e.target.value)}
                      placeholder="15000"
                      className="w-full h-11 px-3.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[16px] font-mono-dz text-[var(--dz-ink)] focus:border-[var(--dz-accent)] focus:outline-none"
                    />
                    <span className="text-[14px] font-semibold text-[var(--dz-ink-secondary)]">
                      {t.common.dzd}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-[var(--dz-ink-secondary)]">{t.planner.budgetHelper}</p>
                  {budgetError && (
                    <p className="mt-2 text-[13px] font-medium text-[var(--dz-danger)]" role="alert">
                      {budgetError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => applyPresetBudget(15000)}
                    className="h-9 px-3.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[13px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
                  >
                    {t.planner.presetEconomical}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetBudget(45000)}
                    className="h-9 px-3.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[13px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
                  >
                    {t.planner.presetMedium}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetBudget(90000)}
                    className="h-9 px-3.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[13px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
                  >
                    {t.planner.presetComfort}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: INTERESTS & EXPERIENCE FOCUS */}
            {step === 3 && (
              <div className="py-6 space-y-6">
                <h2 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.planner.step3Title}
                </h2>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qInterests}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INTEREST_KEYS.map((key) => {
                      const active = preferences.interests.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleInterest(key)}
                          aria-pressed={active}
                          className={`h-9 px-3.5 rounded-lg border text-[13px] font-medium transition-colors duration-150 ${
                            active
                              ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                              : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
                          }`}
                        >
                          {t.interests[key]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qExperienceFocus}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: 'balanced', label: t.planner.focusBalanced },
                        { id: 'heritage', label: t.planner.focusHeritage },
                        { id: 'modern', label: t.planner.focusModern },
                        { id: 'nature', label: t.planner.focusNature },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onUpdatePreferences({
                            ...preferences,
                            experienceFocus: opt.id,
                          })
                        }
                        className={`h-10 px-4 rounded-lg border text-start text-[14px] font-medium transition-colors duration-150 ${
                          preferences.experienceFocus === opt.id
                            ? 'border-[var(--dz-accent)] bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                            : 'border-[var(--dz-border)] bg-[var(--dz-bg)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: GUIDE, TRANSPORT, ACCOMMODATION */}
            {step === 4 && (
              <div className="py-6 space-y-6">
                <h2 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.planner.step4Title}
                </h2>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qWantGuide}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdatePreferences({ ...preferences, wantGuide: true })}
                      className={`h-10 px-4 rounded-lg border text-[14px] font-medium ${
                        preferences.wantGuide
                          ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                          : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)]'
                      }`}
                    >
                      {t.planner.yesGuide}
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdatePreferences({ ...preferences, wantGuide: false })}
                      className={`h-10 px-4 rounded-lg border text-[14px] font-medium ${
                        !preferences.wantGuide
                          ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                          : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)]'
                      }`}
                    >
                      {t.planner.noGuide}
                    </button>
                  </div>
                </div>

                {preferences.wantGuide && (
                  <div>
                    <label
                      htmlFor="dz-guide-lang"
                      className="block text-[14px] font-medium text-[var(--dz-ink)] mb-1.5"
                    >
                      {t.planner.qGuideLanguage}
                    </label>
                    <select
                      id="dz-guide-lang"
                      value={preferences.guideLanguage}
                      onChange={(e) =>
                        onUpdatePreferences({
                          ...preferences,
                          guideLanguage: e.target.value as GuideLanguage,
                        })
                      }
                      className="w-full sm:w-64 h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
                    >
                      {GUIDE_LANGUAGES.map((gl) => (
                        <option key={gl} value={gl}>
                          {gl}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qTransport}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: 'public_tram', label: t.planner.transportPublic },
                        { id: 'taxi_vtc', label: t.planner.transportTaxi },
                        { id: 'private_driver', label: t.planner.transportPrivate },
                        { id: 'walking', label: t.planner.transportWalking },
                      ] as const
                    ).map((tr) => (
                      <button
                        key={tr.id}
                        type="button"
                        onClick={() =>
                          onUpdatePreferences({
                            ...preferences,
                            transport: tr.id as TransportType,
                          })
                        }
                        className={`h-10 px-4 rounded-lg border text-start text-[14px] font-medium ${
                          preferences.transport === tr.id
                            ? 'border-[var(--dz-accent)] bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                            : 'border-[var(--dz-border)] bg-[var(--dz-bg)] text-[var(--dz-ink)]'
                        }`}
                      >
                        {tr.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[var(--dz-ink)] mb-2">
                    {t.planner.qAccommodation}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'hotel', label: t.stayEat.typeHotel },
                        { id: 'guesthouse', label: t.stayEat.typeGuesthouse },
                        { id: 'traditional_house', label: t.stayEat.typeTraditional },
                        { id: 'homestay', label: t.stayEat.typeHomestay },
                        { id: 'apartment', label: t.stayEat.typeApartment },
                      ] as const
                    ).map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() =>
                          onUpdatePreferences({
                            ...preferences,
                            accommodationType: acc.id as AccommodationType,
                          })
                        }
                        className={`h-9 px-3.5 rounded-lg border text-[13px] font-medium ${
                          preferences.accommodationType === acc.id
                            ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                            : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)]'
                        }`}
                      >
                        {acc.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Footer Controls */}
            <div className="pt-6 border-t border-[var(--dz-border)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)] disabled:opacity-40 hover:bg-[var(--dz-surface)]"
              >
                {t.planner.backBtn}
              </button>

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
                >
                  {t.planner.nextBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => runGeneration(preferences)}
                  disabled={isGenerating}
                  className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] disabled:opacity-60"
                >
                  {isGenerating ? t.planner.generating : t.planner.generateBtn}
                </button>
              )}
            </div>
          </section>
        ) : (
          /* GENERATED ITINERARY VIEW */
          <div className="mt-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-[24px] font-semibold text-[var(--dz-ink)]">
                {t.planner.itineraryTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setItinerary(null)}
                  className="h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
                >
                  {t.planner.editPreferences}
                </button>
                <button
                  type="button"
                  onClick={() => runGeneration(preferences)}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
                >
                  <RefreshCw className="w-4 h-4" strokeWidth={1.75} />
                  <span>{t.planner.generateBtn}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT: AI Briefing + Day-by-Day Editable Schedule */}
              <div className="lg:col-span-8 space-y-6">
                {/* AI Briefing Card */}
                {itinerary.aiSummary && (
                  <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--dz-border)]">
                      <div className="flex items-center gap-2">
                        <Compass className="w-5 h-5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                        <h3 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                          {t.planner.aiBriefingTitle}
                        </h3>
                      </div>
                      <span className="text-[12px] font-medium text-[var(--dz-accent-text)]">
                        {itinerary.aiSource === 'groq'
                          ? `${t.planner.aiSourceGroq}${
                              itinerary.aiModel ? ` (${itinerary.aiModel})` : ''
                            }`
                          : t.planner.aiSourceFallback}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[var(--dz-ink)] whitespace-pre-line">
                      {itinerary.aiSummary}
                    </p>
                  </div>
                )}

                {/* Day-by-day cards */}
                {itinerary.days.map((day) => (
                  <section
                    key={day.dayNumber}
                    className="rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
                  >
                    <div className="px-5 py-3.5 bg-[var(--dz-surface)] border-b border-[var(--dz-border)] flex items-center justify-between">
                      <h3 className="text-[18px] font-semibold text-[var(--dz-ink)]">
                        {t.planner.dayLabel} {day.dayNumber}
                      </h3>
                      <span className="text-[12px] text-[var(--dz-ink-secondary)]">
                        {day.items.length} items
                      </span>
                    </div>

                    {day.items.length === 0 ? (
                      <div className="p-5 text-[14px] text-[var(--dz-ink-secondary)]">{t.planner.slotsEmpty}</div>
                    ) : (
                      <div className="divide-y divide-[var(--dz-border)]">
                        {day.items.map((item) => (
                          <div
                            key={item.id}
                            className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                          >
                            <div className="space-y-1.5">
                              <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--dz-accent-text)]">
                                {slotLabel(item.slot)}
                              </span>
                              <h4 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                                {item.title[language]}
                              </h4>
                              <p className="text-[13px] text-[var(--dz-ink-secondary)]">{item.subtitle[language]}</p>
                              <p className="text-[13px] text-[var(--dz-ink)] pt-1">
                                <span className="font-medium text-[var(--dz-ink-secondary)]">
                                  {t.planner.whyMatches}{' '}
                                </span>
                                {item.reason[language]}
                              </p>
                            </div>

                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                              <span className="font-mono-dz text-[13px] font-medium text-[var(--dz-ink)]">
                                {item.estimatedCostDzd === 0
                                  ? t.destinations.entryFree
                                  : `~${item.estimatedCostDzd.toLocaleString()} ${t.common.dzd}`}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveSlotItem(day.dayNumber, item.id)}
                                className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--dz-danger)] hover:underline"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                                <span>{t.planner.removeItem}</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}

                {/* Edit Itinerary: Add Saved Favourite or Attraction */}
                <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                  <h3 className="text-[16px] font-semibold text-[var(--dz-ink)] mb-3">
                    {t.planner.addSavedTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <select
                      value={selectedAddAttractionId}
                      onChange={(e) => setSelectedAddAttractionId(e.target.value)}
                      aria-label={t.planner.addSavedTitle}
                      className="sm:col-span-6 h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                    >
                      {favAttractions.length > 0 && (
                        <optgroup label={t.nav.favourites}>
                          {favAttractions.map((a) => (
                            <option key={`fav-${a.id}`} value={a.id}>
                              ★ {a.name[language]} ({a.wilaya})
                            </option>
                          ))}
                        </optgroup>
                      )}
                      <optgroup label={t.nav.destinations}>
                        {cityAttractionsForAdd.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.name[language]}
                          </option>
                        ))}
                      </optgroup>
                    </select>

                    <select
                      value={addDayTarget}
                      onChange={(e) => setAddDayTarget(Number(e.target.value))}
                      aria-label={t.planner.dayLabel}
                      className="sm:col-span-3 h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                    >
                      {itinerary.days.map((d) => (
                        <option key={d.dayNumber} value={d.dayNumber}>
                          {t.planner.dayLabel} {d.dayNumber}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={handleAddAttractionToDay}
                      className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.75} />
                      <span>{t.planner.addToDayBtn}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT: Strict Budget Control + Guide + Stay + Transport */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                  <div className="flex items-center gap-2 pb-3 border-b border-[var(--dz-border)]">
                    <Wallet className="w-5 h-5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                    <h3 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                      {t.planner.budgetSummaryTitle}
                    </h3>
                  </div>

                  {/* Honest Budget Status Banner */}
                  {itinerary.budget.isWithinBudget ? (
                    <div className="mt-4 p-3 rounded-lg border border-[var(--dz-success)]/30 bg-[var(--dz-accent-tint)] flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[var(--dz-success)] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <p className="text-[13px] text-[var(--dz-ink)]">{t.planner.withinBudgetMsg}</p>
                    </div>
                  ) : (
                    <div className="mt-4 p-3.5 rounded-lg border border-[var(--dz-warning)]/40 bg-[var(--dz-warning-bg)] space-y-2.5">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle
                          className="w-5 h-5 text-[var(--dz-warning)] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <p className="text-[13px] font-medium text-[var(--dz-ink)]">
                          {t.planner.overBudgetWarning}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleApplySavings}
                        className="w-full h-9 px-3 rounded-lg bg-[#B45309] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#92400E] transition-colors duration-150"
                      >
                        {t.planner.applySavingsBtn}
                      </button>
                    </div>
                  )}

                  {savingsNote && (
                    <p className="mt-3 text-[12px] text-[var(--dz-accent-text)]">{t.planner.savingsAppliedNote}</p>
                  )}

                  <dl className="mt-4 space-y-2.5 text-[14px]">
                    <div className="flex justify-between">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetStay}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.accommodationDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetFood}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.foodDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetTransport}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.transportDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetActivities}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.activitiesDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetGuide}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.guideDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>

                    <div className="pt-3 border-t border-[var(--dz-border)] flex justify-between font-semibold">
                      <dt className="text-[var(--dz-ink)]">{t.planner.budgetTotal}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink)]">
                        {itinerary.budget.totalDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between text-[13px]">
                      <dt className="text-[var(--dz-ink-secondary)]">{t.planner.budgetEntered}</dt>
                      <dd className="font-mono-dz text-[var(--dz-ink-secondary)]">
                        {itinerary.budget.userBudgetDzd.toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <dt className="text-[var(--dz-ink-secondary)]">
                        {itinerary.budget.isWithinBudget
                          ? t.planner.budgetRemaining
                          : t.planner.budgetOverBy}
                      </dt>
                      <dd
                        className={`font-mono-dz ${
                          itinerary.budget.isWithinBudget ? 'text-[var(--dz-success)]' : 'text-[var(--dz-danger)]'
                        }`}
                      >
                        {Math.abs(itinerary.budget.remainingDzd).toLocaleString()} {t.common.dzd}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Suggested Guide */}
                {itinerary.suggestedGuide && (
                  <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-4 h-4 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                      <h3 className="text-[15px] font-semibold text-[var(--dz-ink)]">
                        {t.planner.suggestedGuideTitle}
                      </h3>
                    </div>
                    <p className="text-[14px] font-semibold text-[var(--dz-ink)]">
                      {itinerary.suggestedGuide.name[language]}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--dz-ink-secondary)]">
                      {itinerary.suggestedGuide.languages.join(', ')}
                    </p>
                    <p className="mt-1 font-mono-dz text-[13px] text-[var(--dz-accent-text)]">
                      ~{itinerary.suggestedGuide.indicativeDailyRateDzd.toLocaleString()} {t.guides.rateUnit}
                    </p>
                  </div>
                )}

                {/* Suggested Stay */}
                {itinerary.suggestedStay && (
                  <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                    <h3 className="text-[15px] font-semibold text-[var(--dz-ink)]">
                      {t.planner.suggestedStayTitle}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-semibold text-[var(--dz-ink)]">
                      {itinerary.suggestedStay.name[language]}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--dz-ink-secondary)]">
                      {itinerary.suggestedStay.location[language]}
                    </p>
                    {itinerary.suggestedStay.indicativePriceDzd && (
                      <p className="mt-1 font-mono-dz text-[13px] text-[var(--dz-accent-text)]">
                        ~{itinerary.suggestedStay.indicativePriceDzd.toLocaleString()}{' '}
                        {t.stayEat.perNightIndicative}
                      </p>
                    )}
                  </div>
                )}

                {/* Transport Advice */}
                <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-surface)]">
                  <h3 className="text-[15px] font-semibold text-[var(--dz-ink)]">
                    {t.planner.transportAdviceTitle}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--dz-ink-secondary)]">
                    {itinerary.transportAdvice[language]}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
