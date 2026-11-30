# Проверка JSON-LD

Дата: 2026-11-30. Инструмент: Schema Markup Validator (validator.schema.org, endpoint `/validate`, режим «фрагмент кода»).
Источник: JSON-LD из серверного HTML локальной прод-сборки (`next build && next start`).
Превью Vercel закрыто Deployment Protection (302 на логин), поэтому проверка по URL (в т. ч. Rich Results Test) — после запуска или с bypass-токеном.

| Страница | Типы | Ошибки | Предупреждения |
|---|---|---|---|
| `/` | Organization, WebSite | 0 | 0 |
| `/product/steam-topup` | Organization, WebSite, BreadcrumbList, Product, FAQPage | 0 | 0 |
| `/product/discord-nitro` | Organization, WebSite, BreadcrumbList, Product, FAQPage | 0 | 0 |
| `/catalog/games` | Organization, WebSite, BreadcrumbList, ItemList | 0 | 0 |
| `/guides/kak-popolnit-steam-iz-belarusi` | Organization, WebSite, BreadcrumbList, Article, FAQPage | 0 | 0 |
| `/faq` | Organization, WebSite, FAQPage | 0 | 0 |
| `/about` | Organization, WebSite, BreadcrumbList | 0 | 0 |

Organization валидатор показывает внутри WebSite (связаны через `@id` / `publisher`).

## Чего ждать от Google Rich Results Test
- **Product** без `offers`/`review`/`aggregateRating` Google отметит как «не подходит для расширенных результатов». Это ожидаемо: Offer появится, когда в `products.ts` будут реальные цены (код уже готов, `AggregateOffer`, валюту `BYN` — подтвердить).
- **FAQPage**: с 2023 года Google показывает FAQ-сниппеты почти только для гос- и медсайтов. Разметка всё равно валидна и полезна Яндексу и AI-ассистентам.
- **BreadcrumbList**, **Article** — должны пройти.

## Как перепроверить
1. После включения индексации: https://search.google.com/test/rich-results → URL страницы.
2. https://validator.schema.org → URL страницы.
