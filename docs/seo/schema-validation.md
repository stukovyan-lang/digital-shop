# Проверка JSON-LD

Дата: 2026-12-02 (перепроверено после ввода цен в USD). Инструмент: Schema Markup Validator (validator.schema.org, endpoint `/validate`, режим «фрагмент кода»).
Источник: JSON-LD из серверного HTML локальной прод-сборки (`next build && next start`).
Превью Vercel закрыто Deployment Protection (302 на логин), поэтому проверка по URL (в т. ч. Rich Results Test) — после запуска или с bypass-токеном.

| Страница | Типы | Ошибки | Предупреждения |
|---|---|---|---|
| `/` | Organization, WebSite | 0 | 0 |
| `/product/telegram-stars` | Organization, WebSite, BreadcrumbList, Product (Offer), FAQPage | 0 | 0 |
| `/product/telegram-premium` | …, Product (AggregateOffer), FAQPage | 0 | 0 |
| `/product/chatgpt` | …, Product (AggregateOffer), FAQPage | 0 | 0 |
| `/product/spotify` | …, Product (AggregateOffer), FAQPage | 0 | 0 |
| `/product/discord-nitro` | …, Product (AggregateOffer, «через менеджера»), FAQPage | 0 | 0 |
| `/catalog/telegram`, `/catalog/ai`, `/catalog/music`, `/catalog/discord` | Organization, WebSite, BreadcrumbList, ItemList | 0 | 0 |
| `/guides/kak-oplatit-chatgpt-plus-iz-belarusi`, `/guides/chto-takoe-telegram-stars` | …, Article, FAQPage | 0 | 0 |
| `/faq` | Organization, WebSite, FAQPage | 0 | 0 |
| `/about` | Organization, WebSite, BreadcrumbList | 0 | 0 |

Organization валидатор показывает внутри WebSite (связаны через `@id` / `publisher`).

## Чего ждать от Google Rich Results Test
- **Product** теперь с `offers` (USD, InStock); `review`/`aggregateRating` нет и не выдумываем — Google может показать предупреждение «рекомендуемое поле». Ранее ожидалось: Offer появится, когда в `products.ts` будут реальные цены (код уже готов, `AggregateOffer`, валюту `BYN` — подтвердить).
- **FAQPage**: с 2023 года Google показывает FAQ-сниппеты почти только для гос- и медсайтов. Разметка всё равно валидна и полезна Яндексу и AI-ассистентам.
- **BreadcrumbList**, **Article** — должны пройти.

## Как перепроверить
1. После включения индексации: https://search.google.com/test/rich-results → URL страницы.
2. https://validator.schema.org → URL страницы.
