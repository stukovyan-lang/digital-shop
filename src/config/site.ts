const tg = (username: string | undefined) =>
  username ? `https://t.me/${username.replace(/^@/, '')}` : '#';

/** Все URL, ники и ключи берутся из .env (см. .env.example). */
export const site = {
  name: 'AIveyan',
  domain: 'aiveyan.com',
  /** Пока false: noindex на всех страницах и Disallow: / в robots. Снять — только по решению владельца. */
  indexable: false,
  description: 'Цифровые товары с быстрой выдачей: Telegram, Steam, подписки и сервисы.',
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
