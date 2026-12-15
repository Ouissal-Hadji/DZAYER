import { useEffect, useState } from 'react';
import { Loader2, MessageSquare, Send, X } from 'lucide-react';
import type { DestinationId, Language, PlannerPreferences } from '../types/tourism';
import type { TranslationSet } from '../i18n/translations';
import {
  checkAssistantStatus,
  queryTravelAssistant,
  type ChatTurn,
} from '../services/aiClient';

interface AiAssistantProps {
  language: Language;
  t: TranslationSet;
  selectedDestinationId: DestinationId;
  preferences: PlannerPreferences;
}

interface UiMessage extends ChatTurn {
  id: string;
  source?: 'groq' | 'fallback';
  model?: string;
  reason?: string;
}

export function AiAssistant({
  language,
  t,
  selectedDestinationId,
  preferences,
}: AiAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeSource, setActiveSource] = useState<'groq' | 'fallback'>('fallback');
  const [activeModel, setActiveModel] = useState<string>('qwen/qwen3-32b');
  const [messages, setMessages] = useState<UiMessage[]>([]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    checkAssistantStatus().then((status) => {
      if (cancelled) return;
      setActiveModel(status.model);
      if (status.configured) {
        setActiveSource('groq');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userTurn: UiMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextMessages = [...messages, userTurn];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    const history: ChatTurn[] = nextMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const res = await queryTravelAssistant({
      mode: 'chat',
      language,
      destinationId: selectedDestinationId,
      message: trimmed,
      history,
      preferences,
    });

    setActiveSource(res.source);
    if (res.model) setActiveModel(res.model);

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        source: res.source,
        model: res.model,
        reason: res.reason,
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-5 end-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] text-[14px] font-medium hover:bg-[var(--dz-accent-hover)] transition-colors duration-150 shadow-[0_4px_16px_rgba(10,16,13,0.24)]"
          aria-label={t.assistant.buttonLabel}
        >
          <MessageSquare className="w-4 h-4" strokeWidth={1.75} />
          <span>{t.assistant.buttonLabel}</span>
        </button>
      ) : (
        <section
          aria-label={t.assistant.title}
          className="w-[calc(100vw-2.5rem)] sm:w-[400px] max-h-[80vh] flex flex-col rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] shadow-[0_8px_28px_rgba(10,16,13,0.26)] overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[var(--dz-dark)] text-[#F5F1E6] flex items-center justify-between gap-2 border-b border-[var(--dz-dark-border)]">
            <div>
              <h2 className="text-[15px] font-semibold">{t.assistant.title}</h2>
              <p className="text-[12px] text-[#B8C2BC]">
                {activeSource === 'groq'
                  ? `${t.assistant.statusGroq} (${activeModel})`
                  : t.assistant.statusFallback}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.common.close}
              className="w-8 h-8 rounded-lg border border-[var(--dz-dark-border)] flex items-center justify-center text-[#ECE7DD] hover:bg-[#192520]"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--dz-bg)] min-h-[240px] max-h-[380px]">
            <div className="p-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[13px] leading-[1.55] text-[var(--dz-ink)]">
              {t.assistant.introMessage}
            </div>

            {messages.length === 0 && (
              <div className="space-y-1.5 pt-1">
                {t.assistant.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="w-full text-start px-3 py-2 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-card)] text-[13px] text-[var(--dz-accent-text)] font-medium hover:bg-[var(--dz-accent-tint)] transition-colors duration-150"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-[13px] leading-[1.55] whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[var(--dz-accent)] text-[#FFFFFF]'
                      : 'bg-[var(--dz-card)] border border-[var(--dz-border)] text-[var(--dz-ink)]'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === 'assistant' && msg.source && (
                  <span className="mt-1 text-[11px] text-[var(--dz-ink-muted)]">
                    {msg.source === 'groq'
                      ? `${t.assistant.statusGroq}${msg.model ? ` (${msg.model})` : ''}`
                      : `${t.assistant.statusFallback}${
                          msg.reason && msg.reason !== 'GROQ_API_KEY_NOT_CONFIGURED'
                            ? ` · ${msg.reason}`
                            : ''
                        }`}
                  </span>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 text-[13px] text-[var(--dz-ink-secondary)]">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--dz-accent-text)]" strokeWidth={1.75} />
                <span>{t.assistant.thinking}</span>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-[var(--dz-border)] bg-[var(--dz-card)] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.placeholder}
              aria-label={t.assistant.placeholder}
              className="flex-1 h-10 px-3 rounded-lg border border-[var(--dz-border)] bg-[var(--dz-bg)] text-[14px] text-[var(--dz-ink)] placeholder:text-[var(--dz-ink-muted)] focus:border-[var(--dz-accent-text)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.assistant.send}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--dz-accent)] text-[#FFFFFF] hover:bg-[var(--dz-accent-hover)] disabled:opacity-50"
            >
              <Send className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
