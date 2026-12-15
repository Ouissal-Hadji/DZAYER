import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Car,
  CheckCircle2,
  Coffee,
  Info,
  MapPin,
  Users,
  Wifi,
  X,
} from 'lucide-react';
import {
  ACCOMMODATIONS,
  ARTISAN_EXPERIENCES,
  CULTURAL_EVENTS,
  DESTINATIONS,
  DISHES,
} from '../data/dzayarData';
import type {
  Accommodation,
  AccommodationType,
  ArtisanExperience,
  DestinationId,
  Language,
} from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import { SafeImage } from '../components/SafeImage';

interface StayEatEventsPageProps {
  language: Language;
  t: TranslationSet;
  scrollTarget?: string | null;
  onClearScrollTarget: () => void;
}

export function StayEatEventsPage({
  language,
  t,
  scrollTarget,
  onClearScrollTarget,
}: StayEatEventsPageProps) {
  // Accommodation filters
  const [stayType, setStayType] = useState<'all' | AccommodationType>('all');
  const [stayMaxBudget, setStayMaxBudget] = useState<number>(16000);
  const [stayGuests, setStayGuests] = useState<number>(1);
  const [reqWifi, setReqWifi] = useState(false);
  const [reqBreakfast, setReqBreakfast] = useState(false);
  const [reqParking, setReqParking] = useState(false);
  const [reqFamily, setReqFamily] = useState(false);

  // Events filters
  const [eventDest, setEventDest] = useState<'all' | DestinationId>('all');
  const [eventCategory, setEventCategory] = useState<
    'all' | 'music' | 'heritage' | 'crafts' | 'desert_tradition'
  >('all');

  // Modals (Workshop & Stay Info simulation)
  const [workshopModal, setWorkshopModal] = useState<ArtisanExperience | null>(null);
  const [stayModal, setStayModal] = useState<Accommodation | null>(null);
  const [modalName, setModalName] = useState('');
  const [modalDate, setModalDate] = useState('');
  const [modalPeople, setModalPeople] = useState(2);
  const [modalSubmitted, setModalSubmitted] = useState(false);

  useEffect(() => {
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      onClearScrollTarget();
    }
  }, [onClearScrollTarget, scrollTarget]);

  const stayTypeLabels: Record<AccommodationType, string> = {
    hotel: t.stayEat.typeHotel,
    guesthouse: t.stayEat.typeGuesthouse,
    traditional_house: t.stayEat.typeTraditional,
    homestay: t.stayEat.typeHomestay,
    apartment: t.stayEat.typeApartment,
  };

  const filteredStays = useMemo(() => {
    return ACCOMMODATIONS.filter((s) => {
      if (stayType !== 'all' && s.type !== stayType) return false;
      if (s.indicativePriceDzd !== null && s.indicativePriceDzd > stayMaxBudget) return false;
      if (s.maxGuests < stayGuests) return false;
      if (reqWifi && !s.services.wifi) return false;
      if (reqBreakfast && !s.services.breakfast) return false;
      if (reqParking && !s.services.parking) return false;
      if (reqFamily && !s.services.familyFriendly) return false;
      return true;
    });
  }, [reqBreakfast, reqFamily, reqParking, reqWifi, stayGuests, stayMaxBudget, stayType]);

  const filteredEvents = useMemo(() => {
    return CULTURAL_EVENTS.filter((ev) => {
      if (eventDest !== 'all' && ev.destinationId !== eventDest) return false;
      if (eventCategory !== 'all' && ev.category !== eventCategory) return false;
      return true;
    });
  }, [eventCategory, eventDest]);

  const openModal = (kind: 'stay' | 'workshop', item: Accommodation | ArtisanExperience) => {
    setModalSubmitted(false);
    setModalName('');
    setModalDate('');
    setModalPeople(2);
    if (kind === 'stay') {
      setStayModal(item as Accommodation);
      setWorkshopModal(null);
    } else {
      setWorkshopModal(item as ArtisanExperience);
      setStayModal(null);
    }
  };

  return (
    <main className="bg-[var(--dz-bg)] min-h-screen">
      {/* Header & Section Jumps */}
      <section className="bg-[var(--dz-surface)] border-b border-[var(--dz-border)] py-10 md:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h1 className="text-[32px] md:text-[40px] font-semibold leading-[1.15] text-[var(--dz-ink)]">
            {t.stayEat.pageTitle}
          </h1>
          <p className="mt-2 text-[16px] text-[var(--dz-ink-secondary)] max-w-[65ch]">
            {t.stayEat.pageSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: 'stay-section', label: t.stayEat.jumpStay },
              { id: 'food-section', label: t.stayEat.jumpFood },
              { id: 'crafts-section', label: t.stayEat.jumpCrafts },
              { id: 'events-section', label: t.stayEat.jumpEvents },
            ].map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() =>
                  document.getElementById(j.id)?.scrollIntoView({ behavior: 'smooth' })
                }
                className="h-9 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-accent-tint)] hover:text-[var(--dz-accent-text)] transition-colors duration-150"
              >
                {j.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: ACCOMMODATION */}
      <section id="stay-section" className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[var(--dz-ink)]">
            {t.stayEat.jumpStay}
          </h2>

          {/* Filters */}
          <div className="mt-6 p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="stay-type"
                  className="block text-[12px] font-medium text-[var(--dz-ink-secondary)] mb-1"
                >
                  {t.stayEat.stayFilterType}
                </label>
                <select
                  id="stay-type"
                  value={stayType}
                  onChange={(e) => setStayType(e.target.value as 'all' | AccommodationType)}
                  className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                >
                  <option value="all">{t.stayEat.stayAllTypes}</option>
                  {(Object.keys(stayTypeLabels) as AccommodationType[]).map((k) => (
                    <option key={k} value={k}>
                      {stayTypeLabels[k]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="stay-guests"
                  className="block text-[12px] font-medium text-[var(--dz-ink-secondary)] mb-1"
                >
                  {t.stayEat.stayFilterGuests}
                </label>
                <input
                  id="stay-guests"
                  type="number"
                  min={1}
                  max={6}
                  value={stayGuests}
                  onChange={(e) => setStayGuests(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-mono-dz"
                />
              </div>

              <div className="flex flex-col justify-center">
                <div className="flex justify-between text-[12px] text-[var(--dz-ink-secondary)] mb-1">
                  <span>{t.stayEat.stayFilterBudget}</span>
                  <span className="font-mono-dz font-semibold text-[var(--dz-ink)]">
                    {stayMaxBudget.toLocaleString()} {t.common.dzd}
                  </span>
                </div>
                <input
                  type="range"
                  min={3500}
                  max={16000}
                  step={500}
                  value={stayMaxBudget}
                  onChange={(e) => setStayMaxBudget(Number(e.target.value))}
                  aria-label={t.stayEat.stayFilterBudget}
                  className="w-full accent-[var(--dz-accent)]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { active: reqWifi, toggle: () => setReqWifi((v) => !v), label: t.stayEat.wifiLabel },
                {
                  active: reqBreakfast,
                  toggle: () => setReqBreakfast((v) => !v),
                  label: t.stayEat.breakfastLabel,
                },
                {
                  active: reqParking,
                  toggle: () => setReqParking((v) => !v),
                  label: t.stayEat.parkingLabel,
                },
                {
                  active: reqFamily,
                  toggle: () => setReqFamily((v) => !v),
                  label: t.stayEat.familyLabel,
                },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.toggle}
                  aria-pressed={chip.active}
                  className={`h-9 px-3.5 rounded-lg border text-[13px] font-medium transition-colors duration-150 ${
                    chip.active
                      ? 'bg-[var(--dz-accent)] border-[var(--dz-accent)] text-[#FFFFFF]'
                      : 'bg-[var(--dz-bg)] border-[var(--dz-border)] text-[var(--dz-ink)]'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {filteredStays.length === 0 ? (
            <div className="mt-6 p-8 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)]">
              <p className="text-[16px] text-[var(--dz-ink-secondary)]">{t.stayEat.noStays}</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStays.map((stay) => (
                <article
                  key={stay.id}
                  className="flex flex-col rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
                >
                  <div className="h-48 bg-[var(--dz-media-bg)]">
                    <SafeImage
                      src={stay.image.url}
                      alt={stay.name[language]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--dz-ink-secondary)]">
                        <span className="font-medium text-[var(--dz-accent-text)]">
                          {stayTypeLabels[stay.type]}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" strokeWidth={1.75} />
                          max {stay.maxGuests}
                        </span>
                      </div>

                      <h3 className="mt-2 text-[18px] font-semibold text-[var(--dz-ink)]">
                        {stay.name[language]}
                      </h3>

                      <p className="mt-1 flex items-center gap-1 text-[13px] text-[var(--dz-ink-secondary)]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                        <span>{stay.location[language]}</span>
                      </p>

                      <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                        {stay.description[language]}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-3 text-[12px] text-[var(--dz-ink-secondary)]">
                        {stay.services.wifi && (
                          <span className="inline-flex items-center gap-1">
                            <Wifi className="w-3.5 h-3.5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                            {t.stayEat.wifiLabel}
                          </span>
                        )}
                        {stay.services.breakfast && (
                          <span className="inline-flex items-center gap-1">
                            <Coffee className="w-3.5 h-3.5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                            {t.stayEat.breakfastLabel}
                          </span>
                        )}
                        {stay.services.parking && (
                          <span className="inline-flex items-center gap-1">
                            <Car className="w-3.5 h-3.5 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                            {t.stayEat.parkingLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--dz-border)] flex items-center justify-between gap-2">
                      <div>
                        <p className="font-mono-dz text-[14px] font-semibold text-[var(--dz-ink)]">
                          {stay.indicativePriceDzd
                            ? `~${stay.indicativePriceDzd.toLocaleString()} ${t.stayEat.perNightIndicative}`
                            : stay.priceNote[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openModal('stay', stay)}
                        className="h-9 px-3.5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[13px] font-medium hover:bg-[var(--dz-accent-hover)] shrink-0"
                      >
                        {t.stayEat.requestStayBtn}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: LOCAL FOOD */}
      <section
        id="food-section"
        className="py-12 md:py-16 bg-[var(--dz-surface)] border-t border-[var(--dz-border)]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[var(--dz-ink)]">
            {t.stayEat.jumpFood}
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISHES.map((dish) => (
              <article
                key={dish.id}
                className="flex flex-col rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
              >
                <div className="h-52 bg-[var(--dz-media-bg)]">
                  <SafeImage
                    src={dish.image.url}
                    alt={dish.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">
                      {dish.name[language]}
                    </h3>
                    <span className="font-mono-dz text-[12px] font-medium text-[var(--dz-accent-text)]">
                      ~{dish.indicativeMealDzd} {t.common.dzd}
                    </span>
                  </div>
                  <p className="text-[12px] font-medium text-[var(--dz-ink-secondary)]">
                    {t.stayEat.foodOrigin}: {dish.origin[language]}
                  </p>
                  <p className="text-[14px] leading-[1.55] text-[var(--dz-ink)]">
                    {dish.description[language]}
                  </p>
                  <p className="text-[13px] text-[var(--dz-ink-secondary)] pt-2 border-t border-[var(--dz-border)]">
                    <strong className="text-[var(--dz-ink)]">{t.stayEat.foodCultural}: </strong>
                    {dish.culturalBackground[language]}
                  </p>
                  <p className="text-[12px] text-[var(--dz-ink-muted)]">
                    {t.stayEat.foodWhere}: {dish.localSettingNote[language]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ARTISAN EXPERIENCES */}
      <section id="crafts-section" className="py-12 md:py-16 border-t border-[var(--dz-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[var(--dz-ink)]">
            {t.stayEat.jumpCrafts}
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTISAN_EXPERIENCES.map((craft) => (
              <article
                key={craft.id}
                className="rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden sm:flex"
              >
                <div className="sm:w-52 h-52 sm:h-auto shrink-0 bg-[var(--dz-media-bg)]">
                  <SafeImage
                    src={craft.image.url}
                    alt={craft.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-semibold text-[var(--dz-ink)]">
                      {craft.name[language]}
                    </h3>
                    <p className="mt-1 text-[12px] text-[var(--dz-ink-secondary)]">
                      {craft.location[language]}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                      {craft.description[language]}
                    </p>
                    <p className="mt-2 text-[13px] text-[var(--dz-ink)]">
                      {craft.culturalSignificance[language]}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--dz-border)] flex items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-[var(--dz-ink-secondary)]">
                      {craft.indicativeWorkshopDzd
                        ? `~${craft.indicativeWorkshopDzd} ${t.common.dzd}`
                        : craft.priceNote[language]}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal('workshop', craft)}
                      className="h-9 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[13px] font-medium hover:bg-[var(--dz-accent-hover)] shrink-0"
                    >
                      {t.stayEat.workshopBtn}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CULTURAL EVENTS */}
      <section
        id="events-section"
        className="py-12 md:py-16 bg-[var(--dz-surface)] border-t border-[var(--dz-border)]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[24px] md:text-[32px] font-semibold text-[var(--dz-ink)]">
            {t.stayEat.jumpEvents}
          </h2>

          <div className="mt-4 p-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] flex items-start gap-3">
            <Info className="w-5 h-5 text-[var(--dz-accent-text)] shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-[14px] text-[var(--dz-ink-secondary)]">{t.stayEat.eventsDisclaimer}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <select
              value={eventDest}
              onChange={(e) => setEventDest(e.target.value as 'all' | DestinationId)}
              aria-label={t.guides.filterDestination}
              className="h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px]"
            >
              <option value="all">{t.guides.allDestinations}</option>
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name[language]}
                </option>
              ))}
            </select>

            <select
              value={eventCategory}
              onChange={(e) =>
                setEventCategory(
                  e.target.value as 'all' | 'music' | 'heritage' | 'crafts' | 'desert_tradition'
                )
              }
              aria-label={t.stayEat.eventCategoryAll}
              className="h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px]"
            >
              <option value="all">{t.stayEat.eventCategoryAll}</option>
              <option value="music">{t.stayEat.eventMusic}</option>
              <option value="heritage">{t.stayEat.eventHeritage}</option>
              <option value="crafts">{t.stayEat.eventCrafts}</option>
              <option value="desert_tradition">{t.stayEat.eventDesert}</option>
            </select>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((ev) => (
              <article
                key={ev.id}
                className="rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] overflow-hidden"
              >
                <div className="h-48 bg-[var(--dz-media-bg)]">
                  <SafeImage
                    src={ev.image.url}
                    alt={ev.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <h3 className="text-[20px] font-semibold text-[var(--dz-ink)]">{ev.name[language]}</h3>
                  <p className="text-[13px] font-medium text-[var(--dz-accent-text)]">{ev.location[language]}</p>
                  <p className="text-[14px] leading-[1.55] text-[var(--dz-ink-secondary)]">
                    {ev.description[language]}
                  </p>
                  <p className="pt-2 border-t border-[var(--dz-border)] flex items-start gap-2 text-[13px] text-[var(--dz-ink)]">
                    <Calendar
                      className="w-4 h-4 text-[var(--dz-accent-text)] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span>{ev.timingNote[language]}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Simulation Modal for Stay Info or Artisan Workshop */}
      {(workshopModal || stayModal) && (
        <div
          className="fixed inset-0 z-50 bg-[#141917]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setWorkshopModal(null);
            setStayModal(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6 shadow-[0_8px_24px_rgba(20,25,23,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--dz-border)]">
              <h3 className="text-[18px] font-semibold text-[var(--dz-ink)]">
                {workshopModal ? t.stayEat.workshopModalTitle : t.stayEat.requestStayBtn}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setWorkshopModal(null);
                  setStayModal(null);
                }}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-lg border border-[var(--dz-border)] flex items-center justify-center text-[var(--dz-ink-secondary)]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {modalSubmitted ? (
              <div className="py-5 space-y-4">
                <div className="p-4 rounded-lg border border-[var(--dz-success)]/30 bg-[var(--dz-accent-tint)] flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--dz-success)] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <p className="text-[14px] text-[var(--dz-ink)]">{t.stayEat.workshopConfirm}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWorkshopModal(null);
                    setStayModal(null);
                  }}
                  className="h-10 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium"
                >
                  {t.common.close}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setModalSubmitted(true);
                }}
                className="mt-4 space-y-4"
              >
                <p className="text-[14px] font-medium text-[var(--dz-accent-text)]">
                  {(workshopModal || stayModal)?.name[language]}
                </p>
                <div>
                  <label className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                    {t.guides.visitorName}
                  </label>
                  <input
                    type="text"
                    required
                    value={modalName}
                    onChange={(e) => setModalName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                      {t.guides.preferredDate}
                    </label>
                    <input
                      type="date"
                      required
                      value={modalDate}
                      onChange={(e) => setModalDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                      {t.guides.peopleCount}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={modalPeople}
                      onChange={(e) => setModalPeople(Number(e.target.value) || 1)}
                      className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] font-mono-dz"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setWorkshopModal(null);
                      setStayModal(null);
                    }}
                    className="h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px]"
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
