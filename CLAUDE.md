# CLAUDE.md

Интернет-магазин цифровых товаров AIveyan (Беларусь, русский язык, стиль «игровой неон»). Спека — `SPEC.md`, тема — `neon-theme.css`. Перед кодом по Next.js читай `AGENTS.md` (версия с breaking changes, доки в `node_modules/next/dist/docs/`).

## Бренд
- Название — **AIveyan**, домен — **aiveyan.com** (DNS в Cloudflare, хостинг Vercel). `www.aiveyan.com` → 308 → apex.
- Текстовый логотип — **вариант C**: «AI» градиентом (`.nx-wm-ai`, #4f8df7 → #9b6bf2 → #f0488b), «veyan» обычным. Шрифт Unbounded не менять.
- Знак: плоский SVG `src/components/ui/Logo.tsx`, 3D-версия в hero (`LogoMesh.tsx`). Исходники — `design/logo/`.
- Иконки генерирует `scripts/make-icons.mjs` (sharp).
- Логотипы брендов в каталоге — пути `simple-icons` в `src/data/brands.ts`. Позже заменить официальными SVG в `/public/brands/`.

## Правила работы
- Не выдумывать цены, ники, отзывы, цифры: использовать плейсхолдеры из `src/config/placeholders.ts`.
- После каждого шага: `npm run build`, `npm run lint`, коммит.
- Превью-деплой после каждого шага, ссылку давать пользователю.
- **Прод (aiveyan.com) — только по явной команде пользователя.**
- **Индексация выключена до запуска**: флаг `NEXT_PUBLIC_ALLOW_INDEXING` (не задан → `noindex` и `Disallow: /`; на превью всегда выключено). Включает только владелец. SEO-итоги и ручные шаги — `docs/seo/README.md`.
- `NEXT_PUBLIC_SITE_URL=https://aiveyan.com` задан только для Production; на превью URL превью.

## Решения по товарам
- `delivery: 'pending'` рендерится как manual: бейдж «Выдача уточняется», выбор тарифа/срока, «Написать менеджеру», текст копируется.
- **Discord Nitro** (`discord-nitro`, категория «Игры»): тарифы Nitro и Nitro Basic на 1 мес. и 1 год, цены `[ЦЕНА]`, поле `discordUsername` (username из профиля, не отображаемое имя), есть в бегущей строке и FAQ («Как получить Discord Nitro?», ответ `[ПОРЯДОК]`).

## Каталог и цены (с 2026-12-02)
- Товары: Telegram Stars, Telegram Premium, ChatGPT, Spotify, Discord Nitro. Steam, PS Plus, Xbox, Google AI/Gemini удалены (308 на `/`); `/catalog/games` → `/catalog/discord`. Категории: telegram, ai, music, discord.
- Цены в USD, хранятся в **центах**; валюта — `currency` в `src/config/site.ts`; формат «4,99 $» (`formatPrice`). Расчёт цен — `priceOf` в `src/data/products.ts` (Stars: 1 $ за 50, количество кратно 50). Выгода показывается только если > 0 (у Spotify 3/6 мес её нет).
- JSON-LD: Offer/AggregateOffer в USD.

## Стек
- Next.js 16.4 (App Router, Turbopack, `cacheComponents`, PPR), React 19, TS strict, Tailwind v4.
- Hero: R3F + drei + postprocessing; уровни качества `high|medium|low` (`?q=`), CSS-фолбэк `HeroStage.tsx`.
- OG через `next/og` (в satori у div с несколькими детьми нужен `display:flex`).
- Скролл нативный (Lenis удалён).
- Vercel: `npx vercel ...` (глобального CLI нет), проект `polot-ai/digital-shop`. Автодеплоя из GitHub нет. Репозиторий: github.com/stukovyan-lang/digital-shop (main).

## Статус
- Этап 1 (UI на моках) готов; этап 2 (реальные OrdersApi/PaymentProvider/AuthProvider, цены из API, официальные SVG) не начат.
- Проверено: сборка и линт, Lighthouse главной (mobile, локально) 88–93, LCP 0.9 с, CLS 0; прод отдаёт 200 на `/`, `/product/discord-nitro`, `/opengraph-image`.
- Не проверено: Safari на реальном телефоне, исправление «мигания старого дизайна» в hero на проде (коммит e9d5dbf), официальные логотипы.
- SEO: тексты товаров/категорий — `src/data/seo.ts`, гайды — `src/data/guides.ts` (черновики с `[ПРОВЕРИТЬ]`), JSON-LD — `src/lib/jsonld.ts`, аналитика за `NEXT_PUBLIC_ANALYTICS`.
- Ссылки на менеджера/бота/канал ведут на `#`, пока в Vercel не заданы `NEXT_PUBLIC_SUPPORT_USERNAME`, `NEXT_PUBLIC_BOT_USERNAME`, `NEXT_PUBLIC_CHANNEL_USERNAME`, `TELEGRAM_BOT_TOKEN`.
