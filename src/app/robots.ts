import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

const PRIVATE = ['/checkout', '/account', '/order/', '/api/'];

/**
 * Обучающие боты (сбор данных для обучения моделей). Сейчас разрешены: нам важнее присутствие
 * в ответах AI. Чтобы закрыть — поставить false (им уйдёт Disallow: /), больше ничего не менять.
 */
const ALLOW_TRAINING_BOTS = true;

export default function robots(): MetadataRoute.Robots {
  // NEXT_PUBLIC_ALLOW_INDEXING не true (или превью) — закрываем сайт целиком
  if (!site.indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: [
      // Все поисковики (Googlebot, YandexBot, Bingbot и др.)
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      // AI-поиск и запросы пользователей из ассистентов: ChatGPT, Claude, Perplexity.
      // Отдельная группа: бот с именной группой не читает правила '*', поэтому PRIVATE повторяем.
      {
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
        ],
        allow: '/',
        disallow: PRIVATE,
      },
      // Обучающие боты — см. ALLOW_TRAINING_BOTS
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'],
        ...(ALLOW_TRAINING_BOTS ? { allow: '/', disallow: PRIVATE } : { disallow: '/' }),
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
