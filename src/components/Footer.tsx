import type { TranslationSet } from '../i18n/translations';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, section?: string) => void;
  onOpenContact: () => void;
  t: TranslationSet;
}

export function Footer({ onNavigate, onOpenContact, t }: FooterProps) {
  return (
    <footer className="bg-[var(--dz-dark)] text-[#F5F1E6] border-t border-[var(--dz-dark-border)]">
      <div className="h-4 w-full dz-zellige-border-light" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/dzayar-mark.png"
              alt="DZAYAR"
              width={36}
              height={42}
              className="h-10 w-auto object-contain shrink-0"
            />
            <p className="text-[20px] font-bold tracking-tight text-[#F5F1E6]">
              {t.brand.name}
            </p>
          </div>
          <p className="mt-3 text-[14px] text-[#C8C3B8] max-w-[38ch]">
            {t.brand.slogan}
          </p>
          <p className="mt-3 text-[13px] text-[#98A39D] max-w-[42ch]">
            {t.brand.vision}
          </p>
        </div>

        <div>
          <p className="text-[14px] font-semibold text-[#F5F1E6] mb-3">
            {t.nav.destinations}
          </p>
          <ul className="space-y-2 text-[14px] text-[#C8C3B8]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('destinations')}
                className="hover:text-[#FFFFFF] transition-colors duration-150"
              >
                {t.nav.destinations}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="hover:text-[#FFFFFF] transition-colors duration-150"
              >
                {t.nav.planner}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('guides')}
                className="hover:text-[#FFFFFF] transition-colors duration-150"
              >
                {t.nav.guides}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('stay-eat')}
                className="hover:text-[#FFFFFF] transition-colors duration-150"
              >
                {t.nav.stayEat}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[14px] font-semibold text-[#F5F1E6] mb-3">
            {t.nav.contact}
          </p>
          <p className="text-[14px] text-[#C8C3B8] max-w-[40ch]">
            {t.guides.demoBannerDesc}
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-4 inline-flex items-center h-9 px-4 rounded-lg border border-[#34473E] text-[14px] font-medium text-[#F5F1E6] hover:bg-[#192520] transition-colors duration-150"
          >
            {t.nav.contact}
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--dz-dark-border)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#98A39D]">
          <span>DZAYAR MVP · Wikimedia Commons & UNESCO / Cultural Institution Sources</span>
          <span>No user accounts · No online payments · Simulated inquiries only</span>
        </div>
      </div>
    </footer>
  );
}
