/**
 * Аналитика за env. Провайдер выбирает владелец:
 *   NEXT_PUBLIC_ANALYTICS=metrika   + NEXT_PUBLIC_METRIKA_ID         (cookies → нужен баннер согласия)
 *   NEXT_PUBLIC_ANALYTICS=plausible + NEXT_PUBLIC_PLAUSIBLE_DOMAIN   (без cookies)
 *   NEXT_PUBLIC_ANALYTICS=umami     + NEXT_PUBLIC_UMAMI_ID           (без cookies)
 * Пусто — аналитика выключена, ни скриптов, ни баннера.
 * Для self-hosted Plausible/Umami — NEXT_PUBLIC_PLAUSIBLE_SRC / NEXT_PUBLIC_UMAMI_SRC.
 */
export type Provider = 'metrika' | 'plausible' | 'umami';

const raw = process.env.NEXT_PUBLIC_ANALYTICS;
const ids: Record<Provider, string | undefined> = {
  metrika: process.env.NEXT_PUBLIC_METRIKA_ID,
  plausible: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
  umami: process.env.NEXT_PUBLIC_UMAMI_ID,
};

export const analytics: { provider: Provider; id: string; needsConsent: boolean } | null =
  raw === 'metrika' || raw === 'plausible' || raw === 'umami'
    ? ids[raw]
      ? { provider: raw, id: ids[raw]!, needsConsent: raw === 'metrika' }
      : null
    : null;

export const CONSENT_KEY = 'nx-consent';
export type Consent = 'granted' | 'denied';

/**
 * AI-ассистенты по referrer. ChatGPT вдобавок помечает ссылки utm_source=chatgpt.com.
 * alice.yandex.ru — [ПРОВЕРИТЬ]: передаёт ли Алиса referrer.
 */
const AI_SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/^gemini\.google\.com$/, 'gemini'],
  [/^copilot\.microsoft\.com$/, 'copilot'],
  [/^alice\.yandex\.ru$/, 'alice'],
];

export function detectAiSource(referrer: string, search: string): string | null {
  const utm = new URLSearchParams(search).get('utm_source');
  for (const candidate of [utm, referrer && safeHost(referrer)]) {
    if (!candidate) continue;
    const host = candidate.toLowerCase().replace(/^www\./, '');
    const hit = AI_SOURCES.find(([re]) => re.test(host));
    if (hit) return hit[1];
  }
  return null;
}

function safeHost(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

type W = Window & {
  ym?: (id: number, method: string, ...args: unknown[]) => void;
  plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  umami?: { track: (event: string, data?: Record<string, string>) => void };
};

/** Событие во включённый провайдер. Для Метрики — цель + параметр визита (для сегмента). */
export function track(event: string, props: Record<string, string> = {}) {
  if (!analytics) return;
  const w = window as W;
  if (analytics.provider === 'metrika') {
    const id = Number(analytics.id);
    w.ym?.(id, 'reachGoal', event, props);
    w.ym?.(id, 'params', props);
  } else if (analytics.provider === 'plausible') {
    w.plausible?.(event, { props });
  } else {
    w.umami?.track(event, props);
  }
}

/** Просмотр страницы при клиентской навигации (Plausible и Umami отслеживают history сами). */
export function pageview(url: string, referrer?: string) {
  if (analytics?.provider !== 'metrika') return;
  (window as W).ym?.(Number(analytics.id), 'hit', url, { referer: referrer });
}

export function loadScript() {
  if (!analytics || document.getElementById('nx-analytics')) return;
  const s = document.createElement('script');
  s.id = 'nx-analytics';
  s.async = true;
  if (analytics.provider === 'metrika') {
    const id = Number(analytics.id);
    // стандартная заглушка очереди Метрики: вызовы до загрузки tag.js копятся в ym.a
    type Queue = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
    const w = window as unknown as { ym?: Queue };
    if (!w.ym) {
      const q: Queue = (...args) => {
        (q.a ||= []).push(args);
      };
      q.l = Date.now();
      w.ym = q;
    }
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(s);
    w.ym(id, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: false, // Вебвизор тяжёлый для TBT; включить осознанно
    });
    return;
  }
  if (analytics.provider === 'plausible') {
    s.src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || 'https://plausible.io/js/script.js';
    s.dataset.domain = analytics.id;
    // очередь до загрузки скрипта (как в сниппете Plausible)
    type Queue = ((...args: unknown[]) => void) & { q?: unknown[][] };
    const w = window as unknown as { plausible?: Queue };
    if (!w.plausible) {
      const q: Queue = (...args) => {
        (q.q ||= []).push(args);
      };
      w.plausible = q;
    }
  } else {
    s.src = process.env.NEXT_PUBLIC_UMAMI_SRC || 'https://cloud.umami.is/script.js';
    s.dataset.websiteId = analytics.id;
  }
  s.defer = true;
  document.head.appendChild(s);
}
