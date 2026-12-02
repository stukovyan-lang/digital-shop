import { currency } from '@/config/site';
import { PH } from '@/config/placeholders';

export type Delivery = 'auto' | 'manual' | 'pending';
export type Category = 'telegram' | 'ai' | 'music' | 'discord';
export type RecipientField = 'tgUsername' | 'email' | 'discordUsername';

/** Тариф или срок. Цена — в центах (целое), null → «[ЦЕНА]». */
export type ProductOption = {
  id: string;
  label: string;
  price: number | null;
  /** Одна строка «для кого» под названием тарифа. */
  hint?: string;
  /** Срок в месяцах: нужен для цены за месяц и выгоды. */
  months?: number;
};

/** Количество вводится числом (Telegram Stars): цена = amount / step * centsPerStep. */
export type Quantity = {
  min: number;
  step: number;
  centsPerStep: number;
  presets: number[];
  unitLabel: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  delivery: Delivery;
  logo: string; // '' → плитка с инициалами, пока нет официального SVG в /public/brands/
  description: string;
  recipientFields: RecipientField[];
  options?: ProductOption[]; // тарифы и сроки
  quantity?: Quantity;
  /** Показывать цену за месяц и выгоду относительно месячного тарифа. */
  perMonth?: boolean;
};

export const categories: { id: Category; label: string }[] = [
  { id: 'telegram', label: 'Telegram' },
  { id: 'ai', label: 'AI' },
  { id: 'music', label: 'Музыка' },
  { id: 'discord', label: 'Discord' },
];

/**
 * Сценарий оформления. `pending` («выдача уточняется») пока рендерится как `manual`:
 * когда способ выдачи будет решён (вручную или плагин) — меняем только здесь.
 */
export type Flow = 'auto' | 'manual';
export const flowOf = (p: Pick<Product, 'delivery'>): Flow =>
  p.delivery === 'auto' ? 'auto' : 'manual';

const opt = (
  id: string,
  label: string,
  price: number,
  extra: Pick<ProductOption, 'hint' | 'months'> = {},
): ProductOption => ({ id, label, price, ...extra });

export const products: Product[] = [
  {
    slug: 'telegram-stars',
    name: 'Telegram Stars',
    category: 'telegram',
    delivery: 'auto',
    logo: '',
    description: 'Пополнение Telegram Stars на аккаунт получателя.',
    recipientFields: ['tgUsername'],
    quantity: {
      min: 50,
      step: 50,
      centsPerStep: 100,
      presets: [50, 100, 250, 500, 1000],
      unitLabel: 'звёзд',
    },
  },
  {
    slug: 'telegram-premium',
    name: 'Telegram Premium',
    category: 'telegram',
    delivery: 'auto',
    logo: '',
    description: 'Подписка Telegram Premium для аккаунта получателя.',
    recipientFields: ['tgUsername'],
    options: [
      opt('term-1', '1 месяц', 499, { months: 1 }),
      opt('term-12', '12 месяцев', 2999, { months: 12 }),
    ],
    perMonth: true,
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    category: 'ai',
    delivery: 'auto',
    logo: '',
    description: 'Подписка ChatGPT на email получателя. Цены за месяц.',
    recipientFields: ['email'],
    options: [
      opt('go', 'Go', 599, { hint: 'Для повседневных задач' }),
      opt('plus', 'Plus', 2499, { hint: 'Для регулярной работы и учёбы' }),
      opt('pro-5', 'Pro (×5)', 10999, { hint: 'Для интенсивной ежедневной работы' }),
      opt('pro-20', 'Pro (×20)', 20999, { hint: 'Для самой тяжёлой нагрузки' }),
      opt('pro-500', 'Pro 500', 49999, { hint: 'Максимальный уровень Pro' }),
    ],
  },
  {
    slug: 'spotify',
    name: 'Spotify',
    category: 'music',
    delivery: 'auto',
    logo: '',
    description: 'Подписка Spotify Premium на аккаунт получателя.',
    recipientFields: ['email'],
    options: [
      opt('term-1', '1 месяц', 299, { months: 1 }),
      opt('term-3', '3 месяца', 899, { months: 3 }),
      opt('term-6', '6 месяцев', 1799, { months: 6 }),
      opt('term-12', '12 месяцев', 3499, { months: 12 }),
    ],
    perMonth: true,
  },
  {
    slug: 'discord-nitro',
    name: 'Discord Nitro',
    category: 'discord',
    delivery: 'pending',
    logo: '', // знак из simple-icons; позже — официальный /public/brands/discord.svg
    description: 'Подписка Discord Nitro на аккаунт получателя. Заказ через менеджера.',
    recipientFields: ['discordUsername'],
    options: [
      opt('nitro-1m', '1 месяц', 649, { months: 1 }),
      opt('nitro-1y', '12 месяцев', 5099, { months: 12 }),
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* ---------- Цены ---------- */

const NBSP = ' ';

/** Центы → «4,99 $» (запятая и неразрывный пробел). null → плейсхолдер [ЦЕНА]. */
export const formatPrice = (cents: number | null) => {
  if (cents === null) return PH.PRICE;
  const whole = Math.floor(cents / 100);
  const frac = String(cents % 100).padStart(2, '0');
  return `${whole},${frac}${NBSP}${currency.symbol}`;
};

/** Без «,00»: «1 $». Для целых сумм вроде «от 1 $ за 50». */
export const formatPriceShort = (cents: number) =>
  cents % 100 === 0 ? `${cents / 100}${NBSP}${currency.symbol}` : formatPrice(cents);

/** Валидное количество для товара с вводом числа (иначе null). */
export const validAmount = (q: Quantity, amount: number | undefined) =>
  amount !== undefined && Number.isInteger(amount) && amount >= q.min && amount % q.step === 0
    ? amount
    : null;

/** Цена позиции в центах: по тарифу или по количеству. null — цена неизвестна/позиция некорректна. */
export const priceOf = (slug: string, optionId?: string, amount?: number): number | null => {
  const p = getProduct(slug);
  if (!p) return null;
  if (p.quantity) {
    const n = validAmount(p.quantity, amount);
    return n === null ? null : (n / p.quantity.step) * p.quantity.centsPerStep;
  }
  return p.options?.find((o) => o.id === optionId)?.price ?? null;
};

/** Минимальная видимая цена товара и подпись «за …». */
export const priceFrom = (p: Product): { cents: number | null; per?: string } => {
  if (p.quantity) return { cents: p.quantity.centsPerStep, per: `за ${p.quantity.step}` };
  const prices = (p.options ?? []).map((o) => o.price).filter((x): x is number => x !== null);
  return { cents: prices.length ? Math.min(...prices) : null };
};

/** Цена за месяц в центах (округление до цента). */
export const perMonthCents = (o: ProductOption) =>
  o.price !== null && o.months && o.months > 1 ? Math.round(o.price / o.months) : null;

/**
 * Выгода относительно месячного тарифа, % (одна цифра после запятой).
 * null — если выгоды нет (цена не ниже месячной × срок).
 */
export const savingPercent = (p: Product, o: ProductOption): number | null => {
  const base = p.options?.find((x) => x.months === 1)?.price;
  if (!p.perMonth || base == null || o.price === null || !o.months || o.months < 2) return null;
  const pct = (1 - o.price / (base * o.months)) * 100;
  return pct > 0 ? Math.round(pct * 10) / 10 : null;
};

/** «−50%» для ≥10, «−2,5%» для меньших значений. */
export const formatSaving = (pct: number) =>
  `−${pct >= 10 ? Math.round(pct) : String(pct).replace('.', ',')}%`;
