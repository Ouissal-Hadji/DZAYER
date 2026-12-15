import { useState } from 'react';
import { Heart, Globe, Menu, X, Mail, Moon, Sun } from 'lucide-react';
import type { Language } from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import type { ThemeMode } from '../App';

export type PageRoute = 'home' | 'destinations' | 'planner' | 'guides' | 'stay-eat';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  favouritesCount: number;
  onOpenFavourites: () => void;
  onOpenContact: () => void;
  t: TranslationSet;
}

export function Navbar({
  activePage,
  onNavigate,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  favouritesCount,
  onOpenFavourites,
  onOpenContact,
  t,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: PageRoute; label: string; section?: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'destinations', label: t.nav.destinations },
    { id: 'planner', label: t.nav.planner },
    { id: 'guides', label: t.nav.guides },
    { id: 'stay-eat', label: t.nav.stayEat },
    { id: 'stay-eat', label: t.nav.events, section: 'events-section' },
  ];

  const handleLinkClick = (page: PageRoute, section?: string) => {
    setMobileOpen(false);
    onNavigate(page, section);
  };

  const themeToggleLabel =
    language === 'fr'
      ? theme === 'dark'
        ? 'Mode clair'
        : 'Mode sombre'
      : language === 'ar'
      ? theme === 'dark'
        ? 'الوضع الفاتح'
        : 'الوضع الداكن'
      : theme === 'dark'
      ? 'Light mode'
      : 'Dark mode';

  return (
    <header className="sticky top-0 z-40 bg-[var(--dz-bg)]/95 backdrop-blur-sm border-b border-[var(--dz-border)] transition-colors duration-150">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo with uploaded DZAYAR zellige compass arch */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-start rounded-lg py-1 px-1.5 hover:bg-[var(--dz-surface)] transition-colors duration-150 shrink-0"
          aria-label="DZAYAR Home"
        >
          <img
            src="/dzayar-mark.png"
            alt="DZAYAR"
            width={28}
            height={33}
            className="h-8 w-auto object-contain shrink-0"
          />
          <span className="text-[19px] font-bold tracking-tight text-[var(--dz-accent-text)]">
            {t.brand.name}
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item, idx) => {
            const isCurrent =
              activePage === item.id && !(item.id === 'stay-eat' && item.section === 'events-section');
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => handleLinkClick(item.id, item.section)}
                className={`px-3 py-2 rounded-lg text-[14px] font-medium transition-colors duration-150 whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                    : 'text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions: Favourites, Theme Toggle, Language Selector, Contact */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenFavourites}
            className="relative inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[14px] font-medium text-[var(--dz-ink)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
            aria-label={t.nav.favourites}
          >
            <Heart className="w-4 h-4 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t.nav.favourites}</span>
            {favouritesCount > 0 && (
              <span className="font-mono-dz text-[12px] font-medium text-[var(--dz-accent-text)]">
                ({favouritesCount})
              </span>
            )}
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)] transition-colors duration-150"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--dz-accent-text)]" strokeWidth={1.75} />
            ) : (
              <Moon className="w-4 h-4 text-[var(--dz-ink-secondary)]" strokeWidth={1.75} />
            )}
          </button>

          {/* Language Selector */}
          <div className="inline-flex items-center h-9 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] px-2 gap-1.5">
            <Globe className="w-4 h-4 text-[var(--dz-ink-secondary)] shrink-0" strokeWidth={1.75} />
            <label htmlFor="dz-lang-select" className="sr-only">
              Language
            </label>
            <select
              id="dz-lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-[13px] font-medium text-[var(--dz-ink)] focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-[var(--dz-card)] text-[var(--dz-ink)]">
                EN
              </option>
              <option value="fr" className="bg-[var(--dz-card)] text-[var(--dz-ink)]">
                FR
              </option>
              <option value="ar" className="bg-[var(--dz-card)] text-[var(--dz-ink)]">
                العربية
              </option>
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150"
          >
            <Mail className="w-4 h-4" strokeWidth={1.75} />
            <span>{t.nav.contact}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]"
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--dz-border)] bg-[var(--dz-bg)] px-4 py-3 space-y-1">
          {navItems.map((item, idx) => (
            <button
              key={`mob-${item.id}-${idx}`}
              type="button"
              onClick={() => handleLinkClick(item.id, item.section)}
              className={`w-full text-start px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors duration-150 ${
                activePage === item.id
                  ? 'bg-[var(--dz-accent-tint)] text-[var(--dz-accent-text)]'
                  : 'text-[var(--dz-ink)] hover:bg-[var(--dz-surface)]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="w-full text-start px-3 py-2.5 rounded-lg text-[14px] font-medium text-[var(--dz-accent-text)] hover:bg-[var(--dz-accent-tint)]"
          >
            {t.nav.contact}
          </button>
        </div>
      )}
    </header>
  );
}
