import { useMemo, useState } from 'react';
import { CheckCircle2, Info, Languages, MapPin, User, X } from 'lucide-react';
import { DESTINATIONS, SAMPLE_GUIDES } from '../data/dzayarData';
import type {
  DestinationId,
  GuideLanguage,
  GuideProfile,
  GuideSpecialization,
  Language,
} from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';

interface GuidesPageProps {
  language: Language;
  t: TranslationSet;
}

const GUIDE_LANGUAGES: GuideLanguage[] = [
  'Arabic',
  'English',
  'French',
  'Tamazight',
  'Spanish',
  'German',
];

export function GuidesPage({ language, t }: GuidesPageProps) {
  const [destFilter, setDestFilter] = useState<'all' | DestinationId>('all');
  const [langFilter, setLangFilter] = useState<'all' | GuideLanguage>('all');
  const [specFilter, setSpecFilter] = useState<'all' | GuideSpecialization>('all');
  const [maxRate, setMaxRate] = useState<number>(12000);

  const [selectedGuide, setSelectedGuide] = useState<GuideProfile | null>(null);
  const [visitorName, setVisitorName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [peopleCount, setPeopleCount] = useState(2);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const specLabels: Record<GuideSpecialization, string> = {
    historical: t.guides.specHistorical,
    cultural: t.guides.specCultural,
    food: t.guides.specFood,
    nature: t.guides.specNature,
    family: t.guides.specFamily,
  };

  const filteredGuides = useMemo(() => {
    return SAMPLE_GUIDES.filter((g) => {
      if (destFilter !== 'all' && g.destinationId !== destFilter) return false;
      if (langFilter !== 'all' && !g.languages.includes(langFilter)) return false;
      if (specFilter !== 'all' && !g.specializations.includes(specFilter)) return false;
      if (g.indicativeDailyRateDzd > maxRate) return false;
      return true;
    });
  }, [destFilter, langFilter, maxRate, specFilter]);

  const openModal = (guide: GuideProfile) => {
    setSelectedGuide(guide);
    setSubmitted(false);
    setVisitorName('');
    setPreferredDate('');
    setPeopleCount(2);
    setNotes('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !preferredDate) return;
    setSubmitted(true);
  };

  return (
    <main className="bg-[var(--dz-bg)] min-h-screen py-10 md:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[65ch]">
          <h1 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] text-[var(--dz-ink)]">
            {t.guides.pageTitle}
          </h1>
        </div>

        {/* Clear Demonstration Notice */}
        <div className="mt-6 p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] flex items-start gap-3">
          <Info className="w-5 h-5 text-[var(--dz-accent-text)] shrink-0 mt-0.5" strokeWidth={1.75} />
          <div>
            <p className="text-[14px] font-semibold text-[var(--dz-ink)]">{t.guides.demoBannerTitle}</p>
            <p className="mt-0.5 text-[14px] text-[var(--dz-ink-secondary)]">{t.guides.demoBannerDesc}</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="guide-dest"
              className="block text-[12px] font-medium text-[var(--dz-ink-secondary)] mb-1"
            >
              {t.guides.filterDestination}
            </label>
            <select
              id="guide-dest"
              value={destFilter}
              onChange={(e) => setDestFilter(e.target.value as 'all' | DestinationId)}
              className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
            >
              <option value="all">{t.guides.allDestinations}</option>
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[language]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guide-lang"
              className="block text-[12px] font-medium text-[var(--dz-ink-secondary)] mb-1"
            >
              {t.guides.filterLanguage}
            </label>
            <select
              id="guide-lang"
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value as 'all' | GuideLanguage)}
              className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
            >
              <option value="all">{t.guides.allLanguages}</option>
              {GUIDE_LANGUAGES.map((gl) => (
                <option key={gl} value={gl}>
                  {gl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="guide-spec"
              className="block text-[12px] font-medium text-[var(--dz-ink-secondary)] mb-1"
            >
              {t.guides.filterSpecialization}
            </label>
            <select
              id="guide-spec"
              value={specFilter}
              onChange={(e) => setSpecFilter(e.target.value as 'all' | GuideSpecialization)}
              className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
            >
              <option value="all">{t.guides.allSpecializations}</option>
              {(Object.keys(specLabels) as GuideSpecialization[]).map((k) => (
                <option key={k} value={k}>
                  {specLabels[k]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center justify-between text-[12px] text-[var(--dz-ink-secondary)] mb-1">
              <span>{t.guides.filterMaxRate}</span>
              <span className="font-mono-dz font-semibold text-[var(--dz-ink)]">
                {maxRate.toLocaleString()} {t.common.dzd}
              </span>
            </div>
            <input
              type="range"
              min={4000}
              max={12000}
              step={500}
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              aria-label={t.guides.filterMaxRate}
              className="w-full accent-[var(--dz-accent)]"
            />
          </div>
        </div>

        {/* Guide Cards */}
        {filteredGuides.length === 0 ? (
          <div className="mt-8 p-8 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
            <p className="text-[16px] text-[var(--dz-ink-secondary)]">{t.guides.noGuides}</p>
            <button
              type="button"
              onClick={() => {
                setDestFilter('all');
                setLangFilter('all');
                setSpecFilter('all');
                setMaxRate(12000);
              }}
              className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-surface)] text-[14px] font-medium text-[var(--dz-ink)]"
            >
              {t.home.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--dz-border)]">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--dz-warning)]">
                      <User className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {t.guides.sampleBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12px] text-[var(--dz-ink-secondary)]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                      {guide.city[language]}
                    </span>
                  </div>

                  <h2 className="mt-4 text-[20px] font-semibold text-[var(--dz-ink)]">
                    {guide.name[language]}
                  </h2>

                  <p className="mt-1 text-[13px] font-medium text-[var(--dz-accent-text)]">
                    {guide.experienceLabel[language]}
                  </p>

                  <p className="mt-3 text-[14px] leading-[1.6] text-[var(--dz-ink-secondary)]">
                    {guide.bio[language]}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[var(--dz-border)] space-y-2 text-[13px]">
                    <div className="flex items-start gap-2 text-[var(--dz-ink)]">
                      <Languages
                        className="w-4 h-4 text-[var(--dz-accent-text)] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>{guide.languages.join(' · ')}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {guide.specializations.map((sp) => (
                        <span
                          key={sp}
                          className="px-2.5 py-0.5 rounded bg-[var(--dz-surface)] text-[12px] font-medium text-[var(--dz-ink)]"
                        >
                          {specLabels[sp]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--dz-border)] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-dz text-[15px] font-semibold text-[var(--dz-ink)]">
                      ~{guide.indicativeDailyRateDzd.toLocaleString()} {t.guides.rateUnit}
                    </p>
                    <p className="text-[12px] text-[var(--dz-ink-muted)]">{t.guides.noRatingsNote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal(guide)}
                    className="h-9 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[13px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150 shrink-0"
                  >
                    {t.guides.requestBtn}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Simulated Guide Request Modal */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 bg-[#141917]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6 shadow-[0_8px_24px_rgba(20,25,23,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--dz-border)]">
              <h2 id="guide-modal-title" className="text-[20px] font-semibold text-[var(--dz-ink)]">
                {t.guides.modalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-lg border border-[var(--dz-border)] flex items-center justify-center text-[var(--dz-ink-secondary)] hover:bg-[var(--dz-surface)]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 space-y-4">
                <div className="p-4 rounded-lg border border-[var(--dz-success)]/30 bg-[var(--dz-accent-tint)] flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--dz-success)] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <p className="text-[14px] text-[var(--dz-ink)]">{t.guides.demoConfirmation}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedGuide(null)}
                  className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium"
                >
                  {t.common.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="p-3 rounded-lg bg-[var(--dz-surface)] text-[13px]">
                  <span className="text-[var(--dz-ink-secondary)]">{t.guides.modalGuideLabel}: </span>
                  <strong className="text-[var(--dz-ink)]">{selectedGuide.name[language]}</strong>
                </div>

                <div>
                  <label
                    htmlFor="g-visitor-name"
                    className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1"
                  >
                    {t.guides.visitorName}
                  </label>
                  <input
                    id="g-visitor-name"
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="g-date"
                      className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1"
                    >
                      {t.guides.preferredDate}
                    </label>
                    <input
                      id="g-date"
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="g-people"
                      className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1"
                    >
                      {t.guides.peopleCount}
                    </label>
                    <input
                      id="g-people"
                      type="number"
                      min={1}
                      max={15}
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(Number(e.target.value) || 1)}
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-mono-dz"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="g-msg"
                    className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1"
                  >
                    {t.guides.optionalMessage}
                  </label>
                  <textarea
                    id="g-msg"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(null)}
                    className="h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)]"
                  >
                    {t.common.cancel}
                  </button>
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
                  >
                    {t.guides.submitRequest}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
