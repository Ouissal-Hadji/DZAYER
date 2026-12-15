import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './i18n/translations';
import type { DestinationId, Language, PlannerPreferences } from './types/tourism';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DestinationPage } from './pages/DestinationPage';
import { PlannerPage } from './pages/PlannerPage';
import { GuidesPage } from './pages/GuidesPage';
import { StayEatEventsPage } from './pages/StayEatEventsPage';
import { AiAssistant } from './components/AiAssistant';
import { ContactModal } from './components/ContactModal';
import { FavouritesDrawer } from './components/FavouritesDrawer';

export type ThemeMode = 'light' | 'dark';

const DEFAULT_PREFERENCES: PlannerPreferences = {
  destinationId: 'constantine',
  budgetDzd: 35000,
  days: 3,
  travelers: 2,
  groupType: 'friends',
  interests: ['historical_heritage', 'local_food', 'traditional_culture'],
  experienceFocus: 'balanced',
  wantGuide: false,
  guideLanguage: 'English',
  transport: 'public_tram',
  accommodationType: 'guesthouse',
};

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    readStored<Language>('dzayar_lang', 'en')
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStored<ThemeMode>('dzayar_theme', 'light')
  );
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<DestinationId>(() =>
    readStored<DestinationId>('dzayar_dest', 'constantine')
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    readStored<string[]>('dzayar_favs', [])
  );
  const [preferences, setPreferences] = useState<PlannerPreferences>(() =>
    readStored<PlannerPreferences>('dzayar_prefs', DEFAULT_PREFERENCES)
  );

  const [contactOpen, setContactOpen] = useState(false);
  const [favDrawerOpen, setFavDrawerOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  // Sync HTML lang and RTL dir
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('dzayar_lang', JSON.stringify(language));
    } catch {
      // ignore storage errors
    }
  }, [language]);

  // Sync Dark / Light mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('dzayar_theme', JSON.stringify(theme));
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('dzayar_dest', JSON.stringify(selectedDestinationId));
    } catch {
      // ignore
    }
  }, [selectedDestinationId]);

  useEffect(() => {
    try {
      localStorage.setItem('dzayar_favs', JSON.stringify(favourites));
    } catch {
      // ignore
    }
  }, [favourites]);

  useEffect(() => {
    try {
      localStorage.setItem('dzayar_prefs', JSON.stringify(preferences));
    } catch {
      // ignore
    }
  }, [preferences]);

  const navigate = (page: PageRoute, section?: string) => {
    setActivePage(page);
    if (section) {
      setScrollTarget(section);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectDestinationAndExplore = (id: DestinationId) => {
    setSelectedDestinationId(id);
    setPreferences((prev) => ({ ...prev, destinationId: id }));
    navigate('destinations');
  };

  const handlePlanTripHere = (id: DestinationId) => {
    setSelectedDestinationId(id);
    setPreferences((prev) => ({ ...prev, destinationId: id }));
    navigate('planner');
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--dz-bg)] text-[var(--dz-ink)] transition-colors duration-150">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        favouritesCount={favourites.length}
        onOpenFavourites={() => setFavDrawerOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        t={t}
      />

      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage
            language={language}
            t={t}
            onSelectDestination={handleSelectDestinationAndExplore}
            onNavigate={navigate}
          />
        )}

        {activePage === 'destinations' && (
          <DestinationPage
            language={language}
            t={t}
            selectedDestinationId={selectedDestinationId}
            onSelectDestination={(id) => {
              setSelectedDestinationId(id);
              setPreferences((prev) => ({ ...prev, destinationId: id }));
            }}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
            onPlanTripHere={handlePlanTripHere}
          />
        )}

        {activePage === 'planner' && (
          <PlannerPage
            language={language}
            t={t}
            preferences={preferences}
            onUpdatePreferences={(next) => {
              setPreferences(next);
              setSelectedDestinationId(next.destinationId);
            }}
            favourites={favourites}
          />
        )}

        {activePage === 'guides' && <GuidesPage language={language} t={t} />}

        {activePage === 'stay-eat' && (
          <StayEatEventsPage
            language={language}
            t={t}
            scrollTarget={scrollTarget}
            onClearScrollTarget={() => setScrollTarget(null)}
          />
        )}
      </div>

      <Footer onNavigate={navigate} onOpenContact={() => setContactOpen(true)} t={t} />

      <AiAssistant
        language={language}
        t={t}
        selectedDestinationId={selectedDestinationId}
        preferences={preferences}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} t={t} />

      <FavouritesDrawer
        open={favDrawerOpen}
        onClose={() => setFavDrawerOpen(false)}
        language={language}
        t={t}
        favourites={favourites}
        onToggleFavourite={toggleFavourite}
        onClearFavourites={() => setFavourites([])}
        onSelectDestination={handleSelectDestinationAndExplore}
        onGoPlanner={() => navigate('planner')}
      />
    </div>
  );
}
