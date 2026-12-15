import { useMemo, useState } from 'react';
import {
  Clock,
  Heart,
  Info,
  List,
  Map as MapIcon,
  MapPin,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { ATTRACTIONS, DESTINATIONS } from '../data/dzayarData';
import type {
  Attraction,
  AttractionCategory,
  AttractionDomain,
  DestinationId,
  Language,
} from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import { SafeImage } from '../components/SafeImage';

interface DestinationPageProps {
  language: Language;
  t: TranslationSet;
  selectedDestinationId: DestinationId;
  onSelectDestination: (id: DestinationId) => void;
  favourites: string[];
  onToggleFavourite: (attractionId: string) => void;
  onPlanTripHere: (id: DestinationId) => void;
}

export function DestinationPage({
  language,
  t,
  selectedDestinationId,
  onSelectDestination,
  favourites,
  onToggleFavourite,
  onPlanTripHere,
}: DestinationPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | AttractionDomain>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | AttractionCategory>('all');
  const [entryFilter, setEntryFilter] = useState<'all' | 'free' | 'paid' | 'check'>('all');
  const [maxPriceDzd, setMaxPriceDzd] = useState<number>(1000);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [detailAttraction, setDetailAttraction] = useState<Attraction | null>(null);

  const destination =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) || DESTINATIONS[0];

  const cityAttractions = useMemo(
    () => ATTRACTIONS.filter((a) => a.destinationId === destination.id),
    [destination.id]
  );

  const filteredAttractions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cityAttractions.filter((a) => {
      if (domainFilter !== 'all' && a.domain !== domainFilter) return false;
      if (categoryFilter !== 'all' && a.category !== categoryFilter) return false;
      if (entryFilter === 'free' && a.priceStatus !== 'free') return false;
      if (
        entryFilter === 'paid' &&
        a.priceStatus !== 'indicative' &&
        a.priceStatus !== 'verified'
      ) {
        return false;
      }
      if (entryFilter === 'check' && a.priceStatus !== 'unavailable') return false;
      if (a.estimatedPriceDzd !== null && a.estimatedPriceDzd > maxPriceDzd) return false;
      if (!q) return true;
      return (
        a.name[language].toLowerCase().includes(q) ||
        a.name.en.toLowerCase().includes(q) ||
        a.description[language].toLowerCase().includes(q) ||
        a.location[language].toLowerCase().includes(q) ||
        a.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [
    categoryFilter,
    cityAttractions,
    domainFilter,
    entryFilter,
    language,
    maxPriceDzd,
    searchQuery,
  ]);

  const categoryLabels: Record<AttractionCategory, string> = {
    monument: language === 'fr' ? 'Monument' : language === 'ar' ? 'معلم تاريخي' : 'Monument',
    palace: language === 'fr' ? 'Palais' : language === 'ar' ? 'قصر' : 'Palace',
    museum: language === 'fr' ? 'Musée' : language === 'ar' ? 'متحف' : 'Museum',
    archaeological:
      language === 'fr' ? 'Site archéologique' : language === 'ar' ? 'موقع أثري' : 'Archaeological site',
    old_quarter:
      language === 'fr' ? 'Quartier ancien / Souk' : language === 'ar' ? 'حي عتيق / سوق' : 'Old quarter & market',
    modern_urban:
      language === 'fr' ? 'Moderne & Urbain' : language === 'ar' ? 'حديث وحضري' : 'Modern & urban',
    natural: language === 'fr' ? 'Site naturel' : language === 'ar' ? 'معلم طبيعي' : 'Natural site',
  };

  return (
    <main className="bg-[var(--dz-bg)] min-h-screen">
      {/* Destination Selector Bar */}
      <div className="bg-[var(--dz-surface)] border-b border-[var(--dz-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-[14px] font-medium text-[var(--dz-ink-secondary)]">
            {t.destinations.switchCity}:
          </span>
          <div className="flex flex-wrap gap-2">
            {DESTINATIONS.map((d) => {
              const active = d.id === destination.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onSelectDestination(d.id);
                    setDomainFilter('all');
                    setCategoryFilter('all');
                    setEntryFilter('all');
                    setSearchQuery('');
                  }}
                  className={`h-9 px-3.5 rounded-lg border text-[14px] font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                      : 'bg-[var(--dz-card)] border-[var(--dz-border)] text-[var(--dz-ink)] hover:bg-[var(--dz-bg)]'
                  }`}
                >
                  {d.name[language]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Destination Hero Banner */}
      <section className="relative min-h-[340px] md:min-h-[400px] flex items-end bg-[#141917] overflow-hidden">
        <SafeImage
          src={destination.heroImage.url}
          alt={destination.name[language]}
          eager
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141917]/90 via-[#141917]/45 to-[#141917]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[65ch]">
              <p className="text-[13px] font-medium text-[#D6CFC2]">
                {destination.wilaya[language]} ({destination.wilayaCode})
              </p>
              <h1 className="mt-1 text-[32px] md:text-[48px] font-semibold leading-[1.12] text-[#FFFFFF]">
                {destination.name[language]}
              </h1>
              <p className="mt-2 text-[16px] text-[#ECE7DD]">
                {destination.tagline[language]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPlanTripHere(destination.id)}
              className="self-start md:self-auto h-11 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150 shrink-0"
            >
              {t.destinations.planCityBtn}
            </button>
          </div>
        </div>
      </section>

      {/* Honest MVP Dataset Notice */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6">
        <div className="p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] flex items-start gap-3">
          <Info className="w-5 h-5 text-[var(--dz-accent-text)] shrink-0 mt-0.5" strokeWidth={1.75} />
          <p className="text-[14px] text-[var(--dz-ink-secondary)]">
            {destination.isRichMvp ? t.destinations.richMvpNote : t.destinations.introDatasetNote}
          </p>
        </div>
      </div>

      {/* City Profile Dossier */}
      <section className="py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-[24px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.overviewTab}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[var(--dz-ink)] max-w-[65ch]">
                  {destination.intro[language]}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--dz-border)]">
                <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.historyLabel}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[var(--dz-ink-secondary)] max-w-[65ch]">
                  {destination.history[language]}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--dz-border)]">
                <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.identityLabel}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[var(--dz-ink-secondary)] max-w-[65ch]">
                  {destination.culturalIdentity[language]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                <h3 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.traditionsLabel}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[var(--dz-ink-secondary)] list-disc ps-5">
                  {destination.localTraditions.map((item, idx) => (
                    <li key={idx}>{item[language]}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
                <h3 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.foodLabel}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[var(--dz-ink-secondary)] list-disc ps-5">
                  {destination.foodHighlights.map((item, idx) => (
                    <li key={idx}>{item[language]}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-surface)]">
                <h3 className="text-[16px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.bestTimeLabel}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--dz-ink-secondary)]">
                  {destination.bestTimeToVisit[language]}
                </p>
                <h3 className="mt-4 text-[16px] font-semibold text-[var(--dz-ink)]">
                  {t.destinations.transportLabel}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--dz-ink-secondary)]">
                  {destination.transportOverview[language]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attractions & Discovery Section */}
      <section className="py-12 md:py-16 bg-[var(--dz-surface)] border-t border-[var(--dz-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-[24px] md:text-[32px] font-semibold text-[var(--dz-ink)]">
                {t.destinations.attractionsTitle}
              </h2>
              <p className="mt-1 text-[14px] text-[var(--dz-ink-secondary)]">
                {filteredAttractions.length} / {cityAttractions.length}
              </p>
            </div>

            {/* View mode toggle: List vs District Map */}
            <div className="inline-flex rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-1 self-start">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded text-[13px] font-medium transition-colors duration-150 ${
                  viewMode === 'list'
                    ? 'bg-[var(--dz-accent)] text-[#FFFFFF]'
                    : 'text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)]'
                }`}
              >
                <List className="w-4 h-4" strokeWidth={1.75} />
                <span>{t.destinations.listView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded text-[13px] font-medium transition-colors duration-150 ${
                  viewMode === 'map'
                    ? 'bg-[var(--dz-accent)] text-[#FFFFFF]'
                    : 'text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)]'
                }`}
              >
                <MapIcon className="w-4 h-4" strokeWidth={1.75} />
                <span>{t.destinations.mapView}</span>
              </button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-6 p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] space-y-4">
            {/* Domain tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: t.destinations.domainAll },
                  { id: 'heritage', label: t.destinations.domainHeritage },
                  { id: 'modern', label: t.destinations.domainModern },
                  { id: 'nature', label: t.destinations.domainNature },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDomainFilter(tab.id)}
                  className={`h-9 px-3.5 rounded-lg border text-[14px] font-medium transition-colors duration-150 ${
                    domainFilter === tab.id
                      ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                      : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[var(--dz-ink-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                  strokeWidth={1.75}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.destinations.searchAttractions}
                  aria-label={t.destinations.searchAttractions}
                  className="w-full h-10 ps-9 pe-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)] placeholder:text-[var(--dz-ink-muted)] focus:border-[var(--dz-accent)] focus:outline-none"
                />
              </div>

              {/* Category Select */}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | AttractionCategory)}
                aria-label={t.destinations.categoryAll}
                className="h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)] focus:border-[var(--dz-accent)] focus:outline-none"
              >
                <option value="all">{t.destinations.categoryAll}</option>
                {(Object.keys(categoryLabels) as AttractionCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {categoryLabels[cat]}
                  </option>
                ))}
              </select>

              {/* Entry Type Select */}
              <select
                value={entryFilter}
                onChange={(e) => setEntryFilter(e.target.value as 'all' | 'free' | 'paid' | 'check')}
                aria-label={t.destinations.entryAll}
                className="h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)] focus:border-[var(--dz-accent)] focus:outline-none"
              >
                <option value="all">{t.destinations.entryAll}</option>
                <option value="free">{t.destinations.entryFree}</option>
                <option value="paid">{t.destinations.entryPaid}</option>
                <option value="check">{t.destinations.entryCheck}</option>
              </select>

              {/* Max Entry Budget */}
              <div className="flex flex-col justify-center px-3 py-1.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)]">
                <div className="flex items-center justify-between text-[12px] text-[var(--dz-ink-secondary)]">
                  <span>{t.destinations.maxBudgetLabel}</span>
                  <span className="font-mono-dz font-medium text-[var(--dz-ink)]">
                    {maxPriceDzd} {t.common.dzd}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={50}
                  value={maxPriceDzd}
                  onChange={(e) => setMaxPriceDzd(Number(e.target.value))}
                  aria-label={t.destinations.maxBudgetLabel}
                  className="w-full accent-[var(--dz-accent)] mt-1"
                />
              </div>
            </div>
          </div>

          {/* Empty state */}
          {filteredAttractions.length === 0 ? (
            <div className="mt-8 p-8 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
              <p className="text-[16px] text-[var(--dz-ink-secondary)]">{t.destinations.noAttractions}</p>
              <button
                type="button"
                onClick={() => {
                  setDomainFilter('all');
                  setCategoryFilter('all');
                  setEntryFilter('all');
                  setMaxPriceDzd(1000);
                  setSearchQuery('');
                }}
                className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-surface)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-media-bg)]"
              >
                {t.home.resetFilters}
              </button>
            </div>
          ) : viewMode === 'map' ? (
            /* Schematic District Map View (No GPS, no external tile dependencies) */
            <div className="mt-8 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6">
              <p className="text-[13px] text-[var(--dz-ink-secondary)] mb-4">{t.destinations.mapDisclaimer}</p>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 relative h-[380px] rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] overflow-hidden">
                  {/* Subtle grid lines */}
                  <svg
                    className="absolute inset-0 w-full h-full text-[var(--dz-border)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern id="dz-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dz-grid)" />
                  </svg>
                  {filteredAttractions.map((attr, idx) => (
                    <button
                      key={attr.id}
                      type="button"
                      onClick={() => setDetailAttraction(attr)}
                      style={{
                        left: `${attr.mapCoords.x}%`,
                        top: `${attr.mapCoords.y}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--dz-accent)] bg-[var(--dz-card)] text-[12px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-accent)] hover:text-[#FFFFFF] transition-colors duration-150 max-w-[165px]"
                      title={attr.name[language]}
                    >
                      <span className="font-mono-dz text-[11px] font-semibold">
                        {idx + 1}.
                      </span>
                      <span className="truncate">{attr.name[language]}</span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-5 space-y-2 max-h-[380px] overflow-y-auto pe-1">
                  {filteredAttractions.map((attr, idx) => (
                    <button
                      key={attr.id}
                      type="button"
                      onClick={() => setDetailAttraction(attr)}
                      className="w-full text-start p-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-[var(--dz-ink)]">
                          <span className="font-mono-dz text-[var(--dz-accent-text)] me-1.5">{idx + 1}.</span>
                          {attr.name[language]}
                        </span>
                        <span className="text-[12px] text-[var(--dz-ink-secondary)]">
                          {attr.mapCoords.district[language]}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[var(--dz-ink-secondary)]">{attr.priceNote[language]}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Attraction Cards Grid */
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAttractions.map((attr) => {
                const isFav = favourites.includes(attr.id);
                return (
                  <article
                    key={attr.id}
                    className="flex flex-col rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
                  >
                    <div className="h-48 bg-[var(--dz-media-bg)]">
                      <SafeImage
                        src={attr.image.url}
                        alt={attr.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--dz-ink-secondary)]">
                          <span className="inline-flex items-center gap-1 font-medium text-[var(--dz-accent-text)]">
                            <Tag className="w-3.5 h-3.5" strokeWidth={1.75} />
                            {categoryLabels[attr.category]}
                          </span>
                          <span>{attr.mapCoords.district[language]}</span>
                        </div>

                        <h3 className="mt-2 text-[20px] font-semibold leading-[1.3] text-[var(--dz-ink)]">
                          {attr.name[language]}
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                          {attr.description[language]}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[var(--dz-border)] space-y-1.5 text-[13px] text-[var(--dz-ink-secondary)]">
                          <p className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-[var(--dz-ink-muted)] shrink-0 mt-0.5" strokeWidth={1.75} />
                            <span>{attr.location[language]}</span>
                          </p>
                          <p className="flex items-start gap-2">
                            <Clock className="w-4 h-4 text-[var(--dz-ink-muted)] shrink-0 mt-0.5" strokeWidth={1.75} />
                            <span>{attr.openingHours[language]}</span>
                          </p>
                          <p className="font-medium text-[var(--dz-ink)]">{attr.priceNote[language]}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailAttraction(attr)}
                          className="h-9 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150"
                        >
                          {t.destinations.viewDetails}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(attr.id)}
                          aria-pressed={isFav}
                          className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-[13px] font-medium transition-colors duration-150 ${
                            isFav
                              ? 'border-[var(--dz-accent)] bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                              : 'border-[var(--dz-border)] bg-[var(--dz-bg)] text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)]'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${isFav ? 'fill-[var(--dz-accent-text)]' : ''}`}
                            strokeWidth={1.75}
                          />
                          <span>{isFav ? t.destinations.removeFav : t.destinations.addFav}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Attraction Details Modal (Floating overlay: permitted tight low-opacity shadow) */}
      {detailAttraction && (
        <div
          className="fixed inset-0 z-50 bg-[#141917]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="attraction-modal-title"
          onClick={() => setDetailAttraction(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] shadow-[0_8px_24px_rgba(20,25,23,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 bg-[var(--dz-media-bg)]">
              <SafeImage
                src={detailAttraction.image.url}
                alt={detailAttraction.name[language]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setDetailAttraction(null)}
                aria-label={t.common.close}
                className="absolute top-3 end-3 w-9 h-9 rounded-lg bg-[var(--dz-card)]/95 border border-[var(--dz-border)] flex items-center justify-center text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-[12px] font-medium text-[var(--dz-accent-text)]">
                  {detailAttraction.wilaya} · {categoryLabels[detailAttraction.category]}
                </p>
                <h2 id="attraction-modal-title" className="mt-1 text-[24px] font-semibold text-[var(--dz-ink)]">
                  {detailAttraction.name[language]}
                </h2>
              </div>

              <p className="text-[15px] leading-[1.6] text-[var(--dz-ink)]">
                {detailAttraction.description[language]}
              </p>

              <div className="p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] space-y-2 text-[14px]">
                <p>
                  <strong className="text-[var(--dz-ink)]">{t.destinations.significanceLabel}: </strong>
                  <span className="text-[var(--dz-ink-secondary)]">{detailAttraction.culturalSignificance[language]}</span>
                </p>
                <p>
                  <strong className="text-[var(--dz-ink)]">{t.destinations.locationLabel}: </strong>
                  <span className="text-[var(--dz-ink-secondary)]">{detailAttraction.location[language]}</span>
                </p>
                <p>
                  <strong className="text-[var(--dz-ink)]">{t.destinations.priceLabel}: </strong>
                  <span className="text-[var(--dz-ink-secondary)]">{detailAttraction.priceNote[language]}</span>
                </p>
                <p>
                  <strong className="text-[var(--dz-ink)]">{t.destinations.openingHoursLabel}: </strong>
                  <span className="text-[var(--dz-ink-secondary)]">{detailAttraction.openingHours[language]}</span>
                </p>
              </div>

              <div className="text-[12px] text-[var(--dz-ink-muted)] space-y-1 pt-2 border-t border-[var(--dz-border)]">
                <p>
                  {t.destinations.sourceLabel}: {detailAttraction.informationSource}
                </p>
                <p>
                  {t.destinations.imageCreditLabel}: {detailAttraction.image.attribution} ·{' '}
                  <a
                    href={detailAttraction.image.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[var(--dz-accent-text)]"
                  >
                    {detailAttraction.image.source}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onToggleFavourite(detailAttraction.id)}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favourites.includes(detailAttraction.id) ? 'fill-[var(--dz-accent-text)] text-[var(--dz-accent-text)]' : ''
                    }`}
                    strokeWidth={1.75}
                  />
                  <span>
                    {favourites.includes(detailAttraction.id)
                      ? t.destinations.removeFav
                      : t.destinations.addFav}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDetailAttraction(null)}
                  className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
