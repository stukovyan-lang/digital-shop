'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  analytics,
  CONSENT_KEY,
  detectAiSource,
  loadScript,
  pageview,
  track,
  type Consent,
} from '@/lib/analytics';

const AI_SEEN = 'nx-ai-src';

/** Загрузка аналитики (после согласия, если провайдер ставит cookies), просмотры и AI-трафик. */
export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const prev = useRef<string | null>(null);

  useEffect(() => {
    if (!analytics) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- читаем localStorage только на клиенте
    setConsent(
      analytics.needsConsent
        ? ((localStorage.getItem(CONSENT_KEY) as Consent | null) ?? null)
        : 'granted',
    );
  }, []);

  const enabled = consent === 'granted';

  // Скрипт + сегмент AI-ассистентов (один раз за сессию)
  useEffect(() => {
    if (!enabled) return;
    loadScript();
    const src = detectAiSource(document.referrer, location.search);
    if (src && !sessionStorage.getItem(AI_SEEN)) {
      sessionStorage.setItem(AI_SEEN, src);
      track('ai_referral', { ai_source: src, landing: location.pathname });
    }
  }, [enabled]);

  // Клиентские переходы (первый просмотр Метрика считает сама при init)
  useEffect(() => {
    if (!enabled) return;
    const url = location.pathname + location.search;
    if (prev.current !== null && prev.current !== url) pageview(url, prev.current);
    prev.current = url;
  }, [enabled, pathname]);

  if (!analytics?.needsConsent || consent !== null) return null;

  const choose = (c: Consent) => {
    localStorage.setItem(CONSENT_KEY, c);
    setConsent(c);
  };

  return (
    <div
      role="dialog"
      aria-label="Согласие на cookies"
      className="nx-glass fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[720px] flex-col gap-3 rounded-nx-18 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-muted">
        Мы используем cookies для аналитики посещений. Подробнее — в{' '}
        <Link href="/privacy" className="text-blue-t">
          политике конфиденциальности
        </Link>
        .
      </p>
      <div className="flex shrink-0 gap-2">
        <button type="button" className="nx-chip" onClick={() => choose('denied')}>
          Только необходимые
        </button>
        <button type="button" className="nx-chip is-on" onClick={() => choose('granted')}>
          Принять
        </button>
      </div>
    </div>
  );
}
