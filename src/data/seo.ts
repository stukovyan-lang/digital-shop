import { PH } from '@/config/placeholders';
import type { Category, Product } from '@/data/products';
import { flowOf } from '@/data/products';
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

export const productSeo: Record<string, ProductSeo> = {
  'telegram-stars': {
    title: 'Купить Telegram Stars в Беларуси',
    description:
      'Telegram Stars на аккаунт по username: выберите пакет звёзд, укажите @username и оплатите. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Купить Telegram Stars',
    answer: `Telegram Stars — внутренняя валюта Telegram: ими оплачивают цифровые товары в ботах и мини-приложениях, отправляют подарки и поддерживают каналы. В AIveyan звёзды зачисляются на аккаунт по Telegram username автоматически, срок — ${PH.TERM}. От покупателя нужен только @username получателя.`,
    optionNoun: 'пакет звёзд',
    faq: [
      {
        q: 'Можно ли купить звёзды на чужой аккаунт?',
        a: 'Да: укажите username того, кому нужны звёзды. Проверьте его перед оплатой — звёзды зачисляются на указанный аккаунт.',
      },
    ],
    guide: 'chto-takoe-telegram-stars',
    updatedAt: UPDATED,
  },
  'telegram-premium': {
    title: 'Купить Telegram Premium в Беларуси',
    description:
      'Подписка Telegram Premium на аккаунт по username: выберите срок, укажите @username и оплатите. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Купить Telegram Premium',
    answer: `Telegram Premium — платная подписка Telegram с расширенными лимитами и дополнительными функциями. В AIveyan подписка оформляется на аккаунт получателя по username автоматически, срок выдачи — ${PH.TERM}. Достаточно @username получателя.`,
    optionNoun: 'срок подписки',
    faq: [
      {
        q: 'Можно ли подарить Telegram Premium?',
        a: 'Да: укажите username получателя — подписка оформится на его аккаунт.',
      },
    ],
    updatedAt: UPDATED,
  },
  'steam-topup': {
    title: 'Пополнить Steam из Беларуси по логину',
    description:
      'Пополнение кошелька Steam из Беларуси по логину аккаунта: выберите сумму, укажите логин и оплатите. Автоматическое зачисление, статус заказа онлайн.',
    h1: 'Пополнение Steam из Беларуси',
    answer: `Пополнение кошелька Steam по логину аккаунта: выберите сумму, укажите логин Steam и оплатите заказ. Деньги зачисляются автоматически, срок — ${PH.TERM}, комиссия — ${PH.FEE}. Нужен логин для входа в Steam, а не никнейм профиля.`,
    optionNoun: 'сумму пополнения',
    howToTitle: 'Как пополнить Steam из Беларуси',
    faq: [
      {
        q: 'Какой логин указывать?',
        a: 'Логин, который вы вводите при входе в Steam. Никнейм профиля, который видят друзья, не подходит.',
      },
      {
        q: 'Нужен ли пароль от Steam?',
        a: 'Нет. Для пополнения по логину пароль и коды Steam Guard не нужны — никому их не сообщайте.',
      },
      {
        q: 'В какой валюте зачисляются деньги?',
        a: `Баланс Steam хранится в валюте региона аккаунта. Поддерживаемые регионы и валюты: ${PH.CURRENCIES}.`,
      },
    ],
    guide: 'kak-popolnit-steam-iz-belarusi',
    updatedAt: UPDATED,
  },
  'steam-region': {
    title: 'Смена региона Steam: Казахстан, Украина',
    description:
      'Смена региона аккаунта Steam на Казахстан (KZ) или Украину (UA). Заказ через менеджера в Telegram: выберите регион, укажите логин Steam и напишите нам.',
    h1: 'Смена региона Steam',
    answer: `Помогаем сменить регион аккаунта Steam — сейчас доступны Казахстан (KZ) и Украина (UA). Заказ оформляется через менеджера в Telegram, порядок — ${PH.ORDER}, срок — ${PH.TERM}. Перед заказом прочитайте, как Steam ограничивает смену региона.`,
    optionNoun: 'регион',
    howToTitle: 'Как заказать смену региона Steam',
    faq: [
      {
        q: 'На какие регионы можно сменить?',
        a: 'Сейчас — Казахстан (KZ) и Украина (UA).',
      },
      {
        q: 'Как часто можно менять регион Steam?',
        a: `Steam ограничивает частую смену страны магазина. Актуальные правила: ${PH.CHECK}. Подробнее — в гайде «Как сменить регион Steam».`,
      },
    ],
    guide: 'kak-smenit-region-steam',
    updatedAt: UPDATED,
  },
  'discord-nitro': {
    title: 'Купить Discord Nitro в Беларуси',
    description:
      'Discord Nitro и Nitro Basic на 1 месяц или 1 год на аккаунт по username. Заказ через менеджера в Telegram: выберите тариф, укажите username Discord.',
    h1: 'Купить Discord Nitro',
    answer: `Discord Nitro и Nitro Basic — платные подписки Discord на 1 месяц или 1 год. В AIveyan подписка оформляется на аккаунт по username из профиля Discord; заказ пока идёт через менеджера в Telegram, порядок выдачи — ${PH.ORDER}, срок — ${PH.TERM}.`,
    optionNoun: 'тариф и срок',
    faq: [
      {
        q: 'Где найти username Discord?',
        a: 'В настройках Discord, раздел «Моя учётная запись». Нужен именно username — уникальное имя пользователя; отображаемое имя (display name) не подходит.',
      },
      {
        q: 'Чем Nitro отличается от Nitro Basic?',
        a: `Nitro Basic — облегчённый тариф с частью возможностей Nitro и более низкой ценой. Полное сравнение — на сайте Discord ${PH.CHECK}.`,
      },
    ],
    updatedAt: UPDATED,
  },
  chatgpt: {
    title: 'Оплатить ChatGPT Plus из Беларуси',
    description:
      'Подписка ChatGPT Plus или Go из Беларуси на email вашего аккаунта: выберите тариф, укажите email и оплатите. Автоматическая выдача, статус заказа онлайн.',
    h1: 'ChatGPT Plus и Go — оплата из Беларуси',
    answer: `Подписка ChatGPT Plus или Go оформляется на email вашего аккаунта ChatGPT. Выберите тариф, укажите email и оплатите — выдача автоматическая, срок — ${PH.TERM}. Нужен аккаунт ChatGPT, зарегистрированный на этот email.`,
    optionNoun: 'тариф (Plus или Go)',
    howToTitle: 'Как оплатить ChatGPT Plus из Беларуси',
    faq: [
      {
        q: 'Чем Plus отличается от Go?',
        a: `Это разные тарифы OpenAI с разной ценой, лимитами и набором моделей. Актуальное сравнение — на странице тарифов на сайте OpenAI ${PH.CHECK}.`,
      },
    ],
    guide: 'kak-oplatit-chatgpt-plus-iz-belarusi',
    updatedAt: UPDATED,
  },
  'google-ai': {
    title: 'Подписка Google AI Plus / Gemini из Беларуси',
    description:
      'Подписка Google AI Plus / Gemini на 6 месяцев на Google-аккаунт по email. Укажите email и оплатите — автоматическая выдача, статус заказа онлайн.',
    h1: 'Подписка Google AI Plus / Gemini',
    answer: `Google AI Plus — подписка Google с расширенным доступом к Gemini и другим AI-функциям Google ${PH.CHECK}. В AIveyan подписка на 6 месяцев оформляется на Google-аккаунт по email автоматически, срок — ${PH.TERM}. Нужен email Google-аккаунта получателя.`,
    optionNoun: 'срок подписки',
    updatedAt: UPDATED,
  },
  spotify: {
    title: 'Spotify Premium в Беларуси',
    description:
      'Подписка Spotify Premium на аккаунт по email: выберите срок, укажите email аккаунта Spotify и оплатите. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Spotify Premium для Беларуси',
    answer: `Подписка Spotify Premium оформляется на аккаунт Spotify по email. Выберите срок, укажите email аккаунта и оплатите — выдача автоматическая, срок — ${PH.TERM}. Доступность Spotify для аккаунтов из Беларуси: ${PH.CHECK}.`,
    optionNoun: 'срок подписки',
    updatedAt: UPDATED,
  },
  'ps-plus-turkey': {
    title: 'PS Plus Турция — купить из Беларуси',
    description:
      'Подписка PlayStation Plus для аккаунта PSN турецкого региона. Заказ через менеджера в Telegram: выберите уровень и срок, менеджер уточнит детали.',
    h1: 'PS Plus Турция',
    answer: `Подписка PlayStation Plus для аккаунтов PSN турецкого региона. Заказ оформляется через менеджера в Telegram, порядок — ${PH.ORDER}, срок — ${PH.TERM}. Какие уровни подписки доступны: ${PH.CHECK}.`,
    optionNoun: 'уровень и срок подписки',
    extraRequirements: ['Аккаунт PSN с регионом Турция — детали менеджер уточнит в чате'],
    updatedAt: UPDATED,
  },
  xbox: {
    title: 'Xbox: подписки и пополнение из Беларуси',
    description:
      'Подписки Xbox и пополнение баланса аккаунта Microsoft. Заказ через менеджера в Telegram: выберите вариант, менеджер подтвердит цену и порядок.',
    h1: 'Xbox: подписки и пополнение',
    answer: `Подписки Xbox и пополнение баланса аккаунта Microsoft — ассортимент: ${PH.CHECK}. Заказ оформляется через менеджера в Telegram, порядок — ${PH.ORDER}, срок — ${PH.TERM}. Какие данные аккаунта нужны, менеджер уточнит в чате.`,
    optionNoun: 'вариант',
    howToTitle: 'Как заказать Xbox из Беларуси',
    updatedAt: UPDATED,
  },
};

/** Что нужно от покупателя: поля получателя + особые требования + способ связи/оплаты. */
const FIELD_NEED: Record<Product['recipientFields'][number], string> = {
  tgUsername: 'Telegram username получателя (вида @username)',
  steamLogin: 'Логин Steam получателя — тот, что вводится при входе, а не никнейм профиля',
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
      a: `Цена зависит от варианта: ${PH.PRICE}. Итоговая сумма с комиссией (${PH.FEE}) показывается перед оплатой.`,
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
      'Telegram Stars и подписка Telegram Premium с выдачей по username для покупателей из Беларуси. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Telegram: Stars и Premium',
    intro:
      'Telegram Stars и подписка Telegram Premium с выдачей по username. Звёзды и Premium оформляются на аккаунт получателя автоматически — нужен только @username.',
    updatedAt: UPDATED,
  },
  games: {
    title: 'Пополнение Steam, Discord Nitro, PS Plus',
    description:
      'Пополнение Steam по логину, смена региона Steam, Discord Nitro, PS Plus Турция и Xbox для покупателей из Беларуси.',
    h1: 'Игры и игровые сервисы',
    intro:
      'Пополнение кошелька Steam по логину, смена региона Steam, Discord Nitro, PS Plus для турецкого региона и Xbox. Часть товаров выдаётся автоматически, часть — через менеджера в Telegram: способ указан на карточке товара.',
    updatedAt: UPDATED,
  },
  ai: {
    title: 'Подписки ChatGPT и Gemini из Беларуси',
    description:
      'Подписки ChatGPT Plus и Go, Google AI Plus / Gemini для покупателей из Беларуси — оформление на email вашего аккаунта, автоматическая выдача.',
    h1: 'AI-сервисы',
    intro:
      'Подписки ChatGPT Plus и Go, Google AI Plus / Gemini. Подписка оформляется на email вашего аккаунта в сервисе, выдача автоматическая.',
    updatedAt: UPDATED,
  },
  music: {
    title: 'Spotify Premium из Беларуси',
    description:
      'Подписка Spotify Premium на аккаунт по email для покупателей из Беларуси. Автоматическая выдача, статус заказа онлайн.',
    h1: 'Музыка',
    intro: 'Подписка Spotify Premium на аккаунт Spotify по email, выдача автоматическая.',
    updatedAt: UPDATED,
  },
};
