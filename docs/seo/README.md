# SEO и AI-видимость — что сделано

Дата: 2026-11-30. Индексация на проде **выключена**: `NEXT_PUBLIC_ALLOW_INDEXING` не задан → `noindex, nofollow` на всех страницах и `Disallow: /`. На превью Vercel индексация выключена всегда, даже с флагом.

## Сделано (работает уже сейчас)
| Что | Где |
|---|---|
| Флаг `NEXT_PUBLIC_ALLOW_INDEXING` вместо `site.indexable` | `src/config/site.ts` |
| Canonical на каждой странице (раньше у всех товаров был canonical главной), OG с картинкой и `og:url` везде | `src/lib/seo.ts` (`pageMeta`) |
| Уникальные title/description/H1 и прямой ответ у 10 товаров; блоки «Как купить…», «Что нужно для заказа», «Варианты и цены», мини-FAQ, перелинковка, дата обновления | `src/data/seo.ts`, `src/components/product/ProductSeo.tsx` |
| Категории `/catalog/telegram|games|ai|music` | `src/app/catalog/[category]` |
| Гайды `/guides` + 4 черновика (`[ПРОВЕРИТЬ]` на непроверенных фактах) | `src/data/guides.ts` |
| `/about`, дисклеймер о торговых марках в футере, единая формулировка бренда `site.tagline` | `src/app/about`, `Footer.tsx` |
| Хлебные крошки | `components/seo/Breadcrumbs.tsx` |
| FAQ на `<details>`: ответы в серверном HTML без `hidden` | `components/ui/Accordion.tsx` |
| JSON-LD: Organization, WebSite, BreadcrumbList, Product (без Offer), FAQPage, Article, ItemList — 0 ошибок в validator.schema.org | `src/lib/jsonld.ts`, `schema-validation.md` |
| Sitemap-индекс + 4 карты (pages/products/categories/guides) с `lastmod` из дат контента | `src/lib/sitemap.ts` |
| `/llms.txt` | `src/app/llms.txt/route.ts` |
| Боты не получают `data-js`: reveal-анимации и прелоадер не прячут текст | `Preloader.tsx` |
| Аналитика за env + баннер согласия (для Метрики), сегмент AI-трафика (`ai_referral`, `ai_source`) | `src/lib/analytics.ts`, `components/layout/Analytics.tsx` |
| Семантическое ядро-гипотеза, 91 запрос | `semantics.csv` |

## Включится только с `NEXT_PUBLIC_ALLOW_INDEXING=true` (Production)
- `index, follow` на публичных страницах (корзина, кабинет, заказ — всегда `noindex`).
- `robots.txt`: всё открыто, кроме `/checkout`, `/account`, `/order/`, `/api/`; отдельные группы для AI-поиска (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) и обучающих ботов (GPTBot, ClaudeBot, Google-Extended, CCBot) — закрыть их: `ALLOW_TRAINING_BOTS = false` в `src/app/robots.ts`.
- `Sitemap:` в robots.txt.
- IndexNow: `npm run indexnow` (или `npm run deploy:prod`) — скрипт сам ничего не шлёт, пока robots.txt на живом сайте закрыт.

## Сделать руками
| Что | Как |
|---|---|
| Выбрать аналитику | Vercel env: `NEXT_PUBLIC_ANALYTICS=metrika` + `NEXT_PUBLIC_METRIKA_ID` (или plausible/umami — см. `.env.example`). В Метрике завести цель `ai_referral` (JS-событие) и сегмент по параметру визита `ai_source`. |
| Верификация в кабинетах | Google Search Console, Яндекс Вебмастер, Bing Webmaster Tools → взять `content` из meta-тега → env `GOOGLE_SITE_VERIFICATION`, `YANDEX_VERIFICATION`, `BING_SITE_VERIFICATION` → прод-деплой. После запуска — отправить `https://aiveyan.com/sitemap.xml` в каждый кабинет. |
| IndexNow | Сгенерировать ключ (8–128 символов `a-zA-Z0-9-`) → env `INDEXNOW_KEY` в Vercel (Production) и локально при запуске скрипта. |
| Частотности | Проверить `semantics.csv` в Wordstat / Keyword Planner, убрать пустые запросы, поправить title/H1 под реальные частотности. |
| Фактчек | Все `[ПРОВЕРИТЬ]` в `src/data/guides.ts` и `src/data/seo.ts` (Steam: карты, путь к логину, правила смены региона; ChatGPT Go для региона; Google AI Plus; Spotify в Беларуси; уровни PS Plus; ассортимент Xbox). |
| Плейсхолдеры | Цены (`price` в `products.ts` → появится `Offer` в JSON-LD; валюта `BYN` — подтвердить), сроки, комиссия, порядок, контакты, email, реквизиты для `/about`. |
| Перед включением индексации | Убедиться, что на сайте не осталось `[ЦЕНА]`/`[ПРОВЕРИТЬ]`, затем `NEXT_PUBLIC_ALLOW_INDEXING=true` в Vercel (Production) → прод-деплой → `npm run indexnow` → Rich Results Test по URL. |
| Профили бренда вне сайта | Telegram-канал и бот (их URL сразу попадут в `sameAs`), Яндекс Бизнес/Справочник, при желании — отзовики. Описания — той же формулировкой, что `site.tagline`. |
