const tg = (username: string | undefined) =>
  username ? `https://t.me/${username.replace(/^@/, '')}` : '#';

/**
 * Индексация включается только флагом NEXT_PUBLIC_ALLOW_INDEXING=true (решает владелец, перед запуском)
 * и только в Production: на превью Vercel сайт закрыт всегда, даже если флаг выставлен.
 * Локально (VERCEL_ENV не задан) флаг работает — чтобы проверить robots/sitemap в режиме «открыто».
 */
const allowIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true' &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

/** Все URL, ники и ключи берутся из .env (см. .env.example). */
/** Валюта магазина — единственное место, где она задаётся. Цены хранятся в центах (целые). */
export const currency = { code: 'USD', symbol: '$' } as const;

export const site = {
  name: 'AIveyan',
  domain: 'aiveyan.com',
  /** false (по умолчанию): noindex на всех страницах и Disallow: / в robots. */
  indexable: allowIndexing,
  description:
    'Telegram Stars и Premium, подписки ChatGPT, Spotify и Discord Nitro для покупателей из Беларуси. Автовыдача и статус заказа онлайн.',
  /** Единая формулировка бренда: на главной, в «О нас», футере, JSON-LD и llms.txt. */
  tagline:
    'AIveyan — магазин цифровых товаров для покупателей из Беларуси: Telegram Stars и Premium, подписки ChatGPT, Spotify и Discord Nitro.',
  /** Список брендов для дисклеймера в футере. */
  disclaimer:
    'AIveyan не является партнёром или представителем Telegram, OpenAI, Spotify и Discord. Все торговые марки принадлежат их владельцам.',
  // NEXT_PUBLIC_SITE_URL (задан только для production в Vercel) важнее; на превью — URL превью,
  // иначе продакшен-домен проекта на Vercel, локально — localhost
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000'),
  supportUrl: tg(process.env.NEXT_PUBLIC_SUPPORT_USERNAME),
  botUrl: tg(process.env.NEXT_PUBLIC_BOT_USERNAME),
  channelUrl: tg(process.env.NEXT_PUBLIC_CHANNEL_USERNAME),
} as const;
