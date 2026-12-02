import { PH } from '@/config/placeholders';
import type { Category, Product } from '@/data/products';
import { flowOf, formatPrice, formatPriceShort, priceOf } from '@/data/products';
import { FIELDS } from '@/lib/recipient';

/**
 * SEO-тексты товаров и категорий. Только проверяемые факты: всё, в чём не уверены, —
 * PH.CHECK, цены/сроки/порядок — плейсхолдеры. Дата обновления — при каждой правке текста.
 */
export type QA = { q: string; a: string };

export type ProductSeo = {
  /** title без « · AIveyan» (шаблон добавит), до ~50 символов */
  title: string;
  /** до ~155 символов */
  description: string;
  h1: string;
  /** Прямой ответ в начале страницы: что это, как получить, сколько времени, что нужно */
  answer: string;
  /** «тариф», «количество звёзд», «сумму пополнения» — в шаге «Выберите …» */
  optionNoun: string;
  /** Заголовок блока шагов, по умолчанию «Как купить {name} из Беларуси» */
  howToTitle?: string;
  /** Требования помимо полей получателя */
  extraRequirements?: string[];
  /** Вопросы, специфичные для товара (общие добавляются автоматически) */
  faq?: QA[];
  /** Гайд по теме */
  guide?: string;
  updatedAt: string;
};

const UPDATED = '2026-11-30';

const price = (slug: string, optionId?: string, amount?: number) =>
  formatPrice(priceOf(slug, optionId, amount));

/** Перечень цен одной строкой: «Go — 5,99 $, Plus — 24,99 $». */
export function priceSummary(p: Product): string {
  if (p.quantity) {
    const q = p.quantity;
    return `${formatPriceShort(q.centsPerStep)} за каждые ${q.step} ${q.unitLabel}, минимум ${q.min}`;
  }
  return (p.options ?? []).map((o) => `${o.label} — ${formatPrice(o.price)}`).join(', ');
}

export const productSeo: Record<string, ProductSeo> = {
  'telegram-stars': {
    title: `Купить Telegram Stars в Беларуси — ${formatPriceShort(100)} за 50`,
    description:
      'Telegram Stars на аккаунт по username: 1 $ за каждые 50 звёзд, от 50. Укажите @username и оплатите. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Купить Telegram Stars',
    answer: `Telegram Stars — внутренняя валюта Telegram: ими оплачивают цифровые товары в ботах и мини-приложениях, отправляют подарки и поддерживают каналы. Цена — 1 $ за каждые 50 звёзд, минимум 50. В AIveyan звёзды зачисляются на аккаунт по Telegram username автоматически, срок — ${PH.TERM}. От покупателя нужен только @username получателя.`,
    optionNoun: 'количество звёзд',
    faq: [
      {
        q: 'Можно ли купить звёзды на чужой аккаунт?',
        a: 'Да: укажите username того, кому нужны звёзды. Проверьте его перед оплатой — звёзды зачисляются на указанный аккаунт.',
      },
      {
        q: 'Какое количество звёзд можно заказать?',
        a: 'От 50 звёзд, количество кратно 50. Быстрые варианты: 50, 100, 250, 500 и 1000.',
      },
    ],
    guide: 'chto-takoe-telegram-stars',
    updatedAt: UPDATED,
  },
  'telegram-premium': {
    title: `Купить Telegram Premium в Беларуси — от ${price('telegram-premium', 'term-1')}`,
    description: `Подписка Telegram Premium на аккаунт по username: 1 месяц — ${price('telegram-premium', 'term-1')}, 12 месяцев — ${price('telegram-premium', 'term-12')}. Автоматическая выдача, статус заказа онлайн.`,
    h1: 'Купить Telegram Premium',
    answer: `Telegram Premium — платная подписка Telegram с расширенными лимитами и дополнительными функциями. Цена: 1 месяц — ${price('telegram-premium', 'term-1')}, 12 месяцев — ${price('telegram-premium', 'term-12')}. В AIveyan подписка оформляется на аккаунт получателя по username автоматически, срок выдачи — ${PH.TERM}. Достаточно @username получателя.`,
    optionNoun: 'срок подписки',
    faq: [
      {
        q: 'Можно ли подарить Telegram Premium?',
        a: 'Да: укажите username получателя — подписка оформится на его аккаунт.',
      },
    ],
    updatedAt: UPDATED,
  },
  'discord-nitro': {
    title: `Купить Discord Nitro в Беларуси — от ${price('discord-nitro', 'nitro-1m')}`,
    description: `Discord Nitro на 1 месяц — ${price('discord-nitro', 'nitro-1m')} или 12 месяцев — ${price('discord-nitro', 'nitro-1y')}. Заказ через менеджера в Telegram: выберите срок, укажите username Discord.`,
    h1: 'Купить Discord Nitro',
    answer: `Discord Nitro — платная подписка Discord. Цена: 1 месяц — ${price('discord-nitro', 'nitro-1m')}, 12 месяцев — ${price('discord-nitro', 'nitro-1y')}. В AIveyan подписка оформляется на аккаунт по username из профиля Discord; заказ пока идёт через менеджера в Telegram, порядок выдачи — ${PH.ORDER}, срок — ${PH.TERM}.`,
    optionNoun: 'срок подписки',
    faq: [
      {
        q: 'Где найти username Discord?',
        a: 'В настройках Discord, раздел «Моя учётная запись». Нужен именно username — уникальное имя пользователя; отображаемое имя (display name) не подходит.',
      },
    ],
    updatedAt: UPDATED,
  },
  chatgpt: {
    title: `ChatGPT Plus из Беларуси — ${price('chatgpt', 'plus')}`,
    description: `Подписка ChatGPT из Беларуси на email вашего аккаунта: Go — ${price('chatgpt', 'go')}, Plus — ${price('chatgpt', 'plus')}, Pro — от ${price('chatgpt', 'pro-5')} в месяц. Автоматическая выдача, статус заказа онлайн.`,
    h1: 'ChatGPT — подписки Go, Plus и Pro из Беларуси',
    answer: `Подписка ChatGPT оформляется на email вашего аккаунта ChatGPT. Цены за месяц: Go — ${price('chatgpt', 'go')}, Plus — ${price('chatgpt', 'plus')}, Pro (×5) — ${price('chatgpt', 'pro-5')}, Pro (×20) — ${price('chatgpt', 'pro-20')}, Pro 500 — ${price('chatgpt', 'pro-500')}. Выдача автоматическая, срок — ${PH.TERM}. Нужен аккаунт ChatGPT, зарегистрированный на этот email.`,
    optionNoun: 'тариф',
    howToTitle: 'Как оплатить ChatGPT из Беларуси',
    faq: [
      {
        q: 'Чем отличаются тарифы Go, Plus и Pro?',
        a: `Это разные тарифы OpenAI с разной ценой, лимитами и набором возможностей. Актуальное сравнение — на странице тарифов на сайте OpenAI ${PH.CHECK}.`,
      },
    ],
    guide: 'kak-oplatit-chatgpt-plus-iz-belarusi',
    updatedAt: UPDATED,
  },
  spotify: {
    title: `Spotify Premium из Беларуси — от ${price('spotify', 'term-1')}`,
    description: `Подписка Spotify Premium на аккаунт по email: 1 месяц — ${price('spotify', 'term-1')}, 12 месяцев — ${price('spotify', 'term-12')}. Автоматическая выдача, статус заказа онлайн.`,
    h1: 'Spotify Premium для Беларуси',
    answer: `Подписка Spotify Premium оформляется на аккаунт Spotify по email. Цены: 1 месяц — ${price('spotify', 'term-1')}, 3 месяца — ${price('spotify', 'term-3')}, 6 месяцев — ${price('spotify', 'term-6')}, 12 месяцев — ${price('spotify', 'term-12')}. Выдача автоматическая, срок — ${PH.TERM}. Доступность Spotify для аккаунтов из Беларуси: ${PH.CHECK}.`,
    optionNoun: 'срок подписки',
    updatedAt: UPDATED,
  },
};

/** Что нужно от покупателя: поля получателя + особые требования + способ связи/оплаты. */
const FIELD_NEED: Record<Product['recipientFields'][number], string> = {
  tgUsername: 'Telegram username получателя (вида @username)',
  email: 'Email аккаунта получателя в сервисе',
  discordUsername: 'Username из профиля Discord (не отображаемое имя)',
};

export function requirementsOf(p: Product, seo: ProductSeo): string[] {
  const manual = flowOf(p) === 'manual';
  return [
    ...p.recipientFields.map((f) => FIELD_NEED[f]),
    ...(seo.extraRequirements ?? []),
    manual ? 'Аккаунт Telegram — чтобы написать менеджеру' : `Способ оплаты: ${PH.GATEWAY}`,
  ];
}

export function howToOf(p: Product, seo: ProductSeo): string[] {
  const fields = p.recipientFields.map((f) => FIELDS[f].label).join(', ');
  if (flowOf(p) === 'auto') {
    return [
      `Выберите ${seo.optionNoun} на этой странице.`,
      `Укажите данные получателя: ${fields}.`,
      `Добавьте товар в корзину и оплатите заказ (${PH.GATEWAY}).`,
      `Следите за статусом на странице заказа — выдача автоматическая, срок ${PH.TERM}.`,
    ];
  }
  return [
    `Выберите ${seo.optionNoun}.`,
    ...(fields ? [`Укажите данные получателя: ${fields}.`] : []),
    'Нажмите «Написать менеджеру» — текст заказа скопируется, вставьте его в чат Telegram.',
    `Менеджер подтвердит цену и порядок выдачи: ${PH.ORDER}.`,
    `Оплатите заказ и получите товар — срок ${PH.TERM}.`,
  ];
}

/** Мини-FAQ: общие вопросы + специфичные, всего не больше 5. */
export function faqOf(p: Product, seo: ProductSeo): QA[] {
  const auto = flowOf(p) === 'auto';
  const common: QA[] = [
    {
      q: `Что нужно для заказа: ${p.name}?`,
      a: `${requirementsOf(p, seo).join('; ')}.`,
    },
    {
      q: 'Сколько времени занимает выдача?',
      a: auto
        ? `Выдача автоматическая, срок — ${PH.TERM}. Статус виден на странице заказа.`
        : `Заказ оформляет менеджер в Telegram, срок — ${PH.TERM}.`,
    },
    {
      q: `Сколько стоит ${p.name}?`,
      a: `${priceSummary(p)}. Цены в долларах США, итоговая сумма показывается перед оплатой.`,
    },
  ];
  return [...common, ...(seo.faq ?? [])].slice(0, 5);
}

export type CategorySeo = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  updatedAt: string;
};

export const categorySeo: Record<Category, CategorySeo> = {
  telegram: {
    title: 'Telegram Stars и Premium в Беларуси',
    description:
      'Telegram Stars — 1 $ за 50 звёзд и подписка Telegram Premium от 4,99 $ с выдачей по username для покупателей из Беларуси. Автоматическая выдача.',
    h1: 'Telegram: Stars и Premium',
    intro:
      'Telegram Stars и подписка Telegram Premium с выдачей по username. Звёзды и Premium оформляются на аккаунт получателя автоматически — нужен только @username.',
    updatedAt: UPDATED,
  },
  ai: {
    title: 'Подписки ChatGPT из Беларуси',
    description:
      'Подписки ChatGPT Go, Plus и Pro для покупателей из Беларуси — от 5,99 $ в месяц, оформление на email вашего аккаунта, автоматическая выдача.',
    h1: 'AI: подписки ChatGPT',
    intro:
      'Подписки ChatGPT: Go, Plus и Pro. Подписка оформляется на email вашего аккаунта в сервисе, выдача автоматическая.',
    updatedAt: UPDATED,
  },
  music: {
    title: 'Spotify Premium из Беларуси',
    description:
      'Подписка Spotify Premium на аккаунт по email для покупателей из Беларуси — от 2,99 $ в месяц. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Музыка',
    intro: 'Подписка Spotify Premium на аккаунт Spotify по email, выдача автоматическая.',
    updatedAt: UPDATED,
  },
  discord: {
    title: 'Discord Nitro в Беларуси',
    description:
      'Подписка Discord Nitro на 1 или 12 месяцев для покупателей из Беларуси — от 6,49 $. Заказ через менеджера в Telegram.',
    h1: 'Discord Nitro',
    intro:
      'Подписка Discord Nitro на 1 или 12 месяцев на аккаунт по username. Заказ оформляется через менеджера в Telegram.',
    updatedAt: UPDATED,
  },
};
