import { Trash2, X } from 'lucide-react';
import { ATTRACTIONS } from '../data/dzayarData';
import type { DestinationId, Language } from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface FavouritesDrawerProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  t: TranslationSet;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onClearFavourites: () => void;
  onSelectDestination: (id: DestinationId) => void;
  onGoPlanner: () => void;
}

export function FavouritesDrawer({
  open,
  onClose,
  language,
  t,
  favourites,
  onToggleFavourite,
  onClearFavourites,
  onSelectDestination,
  onGoPlanner,
}: FavouritesDrawerProps) {
  if (!open) return null;

  const savedItems = ATTRACTIONS.filter((a) => favourites.includes(a.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A100D]/65 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fav-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[var(--dz-card)] border-s border-[var(--dz-border)] flex flex-col shadow-[0_8px_28px_rgba(10,16,13,0.24)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[var(--dz-border)] flex items-center justify-between">
          <h2 id="fav-drawer-title" className="text-[18px] font-semibold text-[var(--dz-ink)]">
            {t.favourites.drawerTitle} ({savedItems.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-lg border border-[var(--dz-border)] flex items-center justify-center text-[var(--dz-ink-secondary)] hover:bg-[var(--dz-surface)]"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedItems.length === 0 ? (
            <p className="text-[14px] text-[var(--dz-ink-secondary)]">{t.favourites.empty}</p>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)]"
              >
                <div className="w-20 h-20 rounded overflow-hidden bg-[var(--dz-media-bg)] shrink-0">
                  <SafeImage
                    src={item.image.url}
                    alt={item.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDestination(item.destinationId);
                      onClose();
                    }}
                    className="text-start text-[14px] font-semibold text-[var(--dz-ink)] hover:text-[var(--dz-accent-text)] truncate block w-full"
                  >
                    {item.name[language]}
                  </button>
                  <p className="text-[12px] text-[var(--dz-ink-secondary)]">{item.wilaya}</p>
                  <p className="mt-1 text-[12px] text-[var(--dz-ink-muted)] truncate">
                    {item.priceNote[language]}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleFavourite(item.id)}
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--dz-danger)] hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{t.planner.removeItem}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-[var(--dz-border)] bg-[var(--dz-bg)] flex items-center justify-between gap-3">
          {savedItems.length > 0 && (
            <button
              type="button"
              onClick={onClearFavourites}
              className="h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[13px] font-medium text-[var(--dz-ink-secondary)] hover:text-[var(--dz-ink)]"
            >
              {t.favourites.clearAll}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onGoPlanner();
              onClose();
            }}
            className="flex-1 h-10 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
          >
            {t.favourites.goPlanner}
          </button>
        </div>
      </div>
    </div>
  );
}
