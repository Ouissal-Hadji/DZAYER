import { useMemo, useState } from 'react';
import { Compass, MapPin, Search, SlidersHorizontal, Utensils, Landmark } from 'lucide-react';
import { DESTINATIONS, DISHES } from '../data/dzayarData';
import type { DestinationCategory, DestinationId, Language } from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  language: Language;
  t: TranslationSet;
  onSelectDestination: (id: DestinationId) => void;
  onNavigate: (page: PageRoute, section?: string) => void;
}

export function HomePage({ language, t, onSelectDestination, onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | DestinationCategory>('all');

  const categoryFilters: Array<{ id: 'all' | DestinationCategory; label: string }> = [
    { id: 'all', label: t.home.filterAll },
    { id: 'coastal', label: t.home.filterCoastal },
    { id: 'historical', label: t.home.filterHistorical },
    { id: 'nature', label: t.home.filterNature },
    { id: 'cultural', label: t.home.filterCultural },
    { id: 'desert', label: t.home.filterDesert },
    { id: 'modern', label: t.home.filterModern },
  ];

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const catMatch = activeCategory === 'all' || dest.categories.includes(activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      return (
        dest.name[language].toLowerCase().includes(q) ||
        dest.name.en.toLowerCase().includes(q) ||
        dest.wilaya[language].toLowerCase().includes(q) ||
        dest.highlight[language].toLowerCase().includes(q) ||
        dest.shortDescription[language].toLowerCase().includes(q)
      );
    });
  }, [activeCategory, language, searchQuery]);

  const heroDest = DESTINATIONS[0];

  return (
    <main>
      {/* HERO SECTION (Shows content continues below; no eyebrow pill; 48px desktop / 32px mobile) */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-[#141917] overflow-hidden">
        <SafeImage
          src={heroDest.heroImage.url}
          alt={t.hero.photoCredit}
          eager
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141917]/90 via-[#141917]/55 to-[#141917]/35"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-[66ch]">
            <p className="text-[14px] font-semibold tracking-wide text-[#D6CFC2] mb-3">
              {t.brand.name} · {t.brand.slogan}
            </p>
            <h1 className="text-[32px] md:text-[48px] font-semibold leading-[1.12] tracking-tight text-[#FFFFFF]">
              {t.hero.headline}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#ECE7DD] max-w-[58ch]">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('destinations')}
                className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[15px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150"
              >
                {t.hero.exploreBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-[#F5F1E6] text-[#17221E] text-[15px] font-medium hover:bg-[#ECE6D7] transition-colors duration-150"
              >
                {t.hero.planBtn}
              </button>
            </div>
            <p className="mt-6 text-[12px] text-[#C4BFB5]">
              {t.hero.photoCredit} · {heroDest.heroImage.attribution}
            </p>
          </div>
        </div>
      </section>

      <div className="h-4 w-full dz-zellige-border bg-[var(--dz-bg)]" aria-hidden="true" />

      {/* DESTINATION DISCOVERY */}
      <section className="py-16 md:py-20 bg-[var(--dz-bg)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[65ch]">
            <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.2] text-[var(--dz-ink)]">
              {t.home.discoveryTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[var(--dz-ink-secondary)]">
              {t.home.discoverySubtitle}
            </p>
          </div>

          {/* Search & Category Filters */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-[var(--dz-ink-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                aria-label={t.home.searchPlaceholder}
                className="w-full h-11 ps-10 pe-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px] text-[var(--dz-ink)] placeholder:text-[var(--dz-ink-muted)] focus:border-[var(--dz-accent)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Destination filters">
              {categoryFilters.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`h-9 px-3.5 rounded-lg border text-[14px] font-medium transition-colors duration-150 ${
                      selected
                        ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                        : 'bg-[var(--dz-card)] border-[var(--dz-border)] text-[var(--dz-ink-secondary)] hover:bg-[var(--dz-surface)] hover:text-[var(--dz-ink)]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Destination Cards */}
          {filteredDestinations.length === 0 ? (
            <div className="mt-10 p-8 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-start">
              <p className="text-[16px] text-[var(--dz-ink-secondary)]">{t.home.noDestinationsMatch}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-surface)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-media-bg)] transition-colors duration-150"
              >
                {t.home.resetFilters}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map((dest) => (
                <article
                  key={dest.id}
                  className="flex flex-col rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
                >
                  <div className="relative h-52 bg-[var(--dz-media-bg)] overflow-hidden">
                    <SafeImage
                      src={dest.heroImage.url}
                      alt={dest.name[language]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--dz-ink-secondary)]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                          {dest.wilaya[language]}
                        </span>
                        <span
                          className={`font-medium ${
                            dest.isRichMvp ? 'text-[var(--dz-accent-text)]' : 'text-[var(--dz-ink-muted)]'
                          }`}
                        >
                          {dest.isRichMvp ? t.home.mvpBadge : t.home.introBadge}
                        </span>
                      </div>

                      <h3 className="mt-2 text-[20px] font-semibold text-[var(--dz-ink)]">
                        {dest.name[language]}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                        {dest.shortDescription[language]}
                      </p>

                      <p className="mt-3 pt-3 border-t border-[var(--dz-border)] text-[13px] text-[var(--dz-ink)]">
                        {dest.highlight[language]}
                      </p>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onSelectDestination(dest.id)}
                        className="h-10 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150"
                      >
                        {t.home.exploreAction} {dest.name[language]}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS (Alternating Dark Section) */}
      <section className="py-16 md:py-20 bg-[var(--dz-dark)] text-[#F5F1E6] border-y border-[var(--dz-dark-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[65ch]">
            <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.2] text-[#FFFFFF]">
              {t.home.howItWorksTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[#C4BFB5]">
              {t.home.howItWorksSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-[var(--dz-dark-border)] bg-[var(--dz-dark-card)]">
              <MapPin className="w-5 h-5 text-[#6EE7B7] mb-3" strokeWidth={1.75} />
              <h3 className="text-[20px] font-semibold text-[#FFFFFF]">
                {t.home.step1Title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C4BFB5]">
                {t.home.step1Desc}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[var(--dz-dark-border)] bg-[var(--dz-dark-card)]">
              <SlidersHorizontal className="w-5 h-5 text-[#6EE7B7] mb-3" strokeWidth={1.75} />
              <h3 className="text-[20px] font-semibold text-[#FFFFFF]">
                {t.home.step2Title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C4BFB5]">
                {t.home.step2Desc}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[var(--dz-dark-border)] bg-[var(--dz-dark-card)]">
              <Compass className="w-5 h-5 text-[#6EE7B7] mb-3" strokeWidth={1.75} />
              <h3 className="text-[20px] font-semibold text-[#FFFFFF]">
                {t.home.step3Title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#C4BFB5]">
                {t.home.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ALGERIAN CULTURE, FOOD & ARCHITECTURE */}
      <section className="py-16 md:py-20 bg-[var(--dz-surface)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[65ch]">
            <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.2] text-[var(--dz-ink)]">
              {t.home.cultureTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[var(--dz-ink-secondary)]">
              {t.home.cultureSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Larger editorial feature card */}
            <article className="lg:col-span-6 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden">
              <div className="h-64 bg-[var(--dz-media-bg)]">
                <SafeImage
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Le_bassin_du_palais_d%27Ahmed_bey%2C_Constantine.jpg/1280px-Le_bassin_du_palais_d%27Ahmed_bey%2C_Constantine.jpg"
                  alt={t.home.cultureCard1Title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <Landmark className="w-5 h-5 text-[var(--dz-accent-text)] mb-2" strokeWidth={1.75} />
                <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                  {t.home.cultureCard1Title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--dz-ink-secondary)] max-w-[54ch]">
                  {t.home.cultureCard1Desc}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectDestination('constantine')}
                  className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
                >
                  {t.home.cultureCard1Cta}
                </button>
              </div>
            </article>

            {/* Two companion cards sized to content */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <article className="rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden sm:flex">
                <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-[var(--dz-media-bg)]">
                  <SafeImage
                    src={DISHES[0].image.url}
                    alt={DISHES[0].name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <Utensils className="w-5 h-5 text-[var(--dz-accent-text)] mb-2" strokeWidth={1.75} />
                  <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                    {t.home.cultureCard2Title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                    {t.home.cultureCard2Desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('stay-eat', 'food-section')}
                    className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
                  >
                    {t.home.cultureCard2Cta}
                  </button>
                </div>
              </article>

              <article className="rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden sm:flex">
                <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-[var(--dz-media-bg)]">
                  <SafeImage
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Was%E1%B9%AD_al-d%C4%81r.jpg/1280px-Was%E1%B9%AD_al-d%C4%81r.jpg"
                    alt={t.home.cultureCard3Title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <Compass className="w-5 h-5 text-[var(--dz-accent-text)] mb-2" strokeWidth={1.75} />
                  <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                    {t.home.cultureCard3Title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                    {t.home.cultureCard3Desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('guides')}
                    className="mt-4 h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
                  >
                    {t.home.cultureCard3Cta}
                  </button>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 md:py-20 bg-[var(--dz-bg)] border-t border-[var(--dz-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-[60ch]">
            <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.2] text-[var(--dz-ink)]">
              {t.home.finalCtaTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[var(--dz-ink-secondary)]">
              {t.home.finalCtaDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="self-start md:self-auto inline-flex items-center justify-center h-11 px-6 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[15px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150 shrink-0"
          >
            {t.home.finalCtaBtn}
          </button>
        </div>
      </section>
    </main>
  );
}
