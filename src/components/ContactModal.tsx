import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { TranslationSet } from '../i18n/translations';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationSet;
}

export function ContactModal({ open, onClose, t }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setSent(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A100D]/65 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] p-6 shadow-[0_8px_24px_rgba(10,16,13,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--dz-border)]">
          <h2 id="contact-modal-title" className="text-[20px] font-semibold text-[var(--dz-ink)]">
            {t.contact.modalTitle}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-lg border border-[var(--dz-border)] flex items-center justify-center text-[var(--dz-ink-secondary)] hover:bg-[var(--dz-surface)]"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {sent ? (
          <div className="py-6 space-y-4">
            <div className="p-4 rounded-lg border border-[var(--dz-success)]/30 bg-[var(--dz-accent-tint)] flex items-start gap-2.5">
              <CheckCircle2
                className="w-5 h-5 text-[var(--dz-success)] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <p className="text-[14px] text-[var(--dz-ink)]">{t.contact.confirmMsg}</p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
            >
              {t.common.close}
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-4 space-y-4"
          >
            <p className="text-[14px] text-[var(--dz-ink-secondary)]">{t.contact.modalSubtitle}</p>

            <div>
              <label htmlFor="c-name" className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                {t.contact.nameLabel}
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                {t.contact.emailLabel}
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
              />
            </div>

            <div>
              <label htmlFor="c-topic" className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                {t.contact.topicLabel}
              </label>
              <select
                id="c-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
              >
                <option value="general">{t.contact.topicGeneral}</option>
                <option value="guide">{t.contact.topicGuide}</option>
                <option value="feedback">{t.contact.topicFeedback}</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-[13px] font-medium text-[var(--dz-ink)] mb-1">
                {t.contact.messageLabel}
              </label>
              <textarea
                id="c-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="h-10 px-4 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)]"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="h-10 px-5 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)]"
              >
                {t.contact.sendBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
