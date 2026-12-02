import Link from 'next/link';
import { Block, Bullets, FactTable, QAList, Steps } from '@/components/seo/Blocks';
import { Updated } from '@/components/seo/Updated';
import { PH } from '@/config/placeholders';
import { getGuide } from '@/data/guides';
import {
  categories,
  flowOf,
  formatPrice,
  formatSaving,
  perMonthCents,
  priceOf,
  products,
  savingPercent,
  type Product,
} from '@/data/products';
import { faqOf, howToOf, requirementsOf, type ProductSeo as Seo } from '@/data/seo';

const link = 'font-semibold text-blue-t no-underline hover:text-[#b3ccff]';

/** Серверная часть страницы товара: шаги, требования, тарифы, мини-FAQ, перелинковка. */
export function ProductSeo({ product: p, seo }: { product: Product; seo: Seo }) {
  const auto = flowOf(p) === 'auto';
  const guide = seo.guide ? getGuide(seo.guide) : undefined;
  const category = categories.find((c) => c.id === p.category);
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug);

  const priceRows: [string, string][] = p.quantity
    ? p.quantity.presets.map((n) => [
        `${n} ${p.quantity!.unitLabel}`,
        formatPrice(priceOf(p.slug, undefined, n)),
      ])
    : (p.options ?? []).map((o) => {
        const month = p.perMonth ? perMonthCents(o) : null;
        const pct = savingPercent(p, o);
        const extra =
          month !== null
            ? ` (${formatPrice(month)} / мес${pct !== null ? `, ${formatSaving(pct)}` : ''})`
            : '';
        return [
          o.label + (o.hint ? ` — ${o.hint.toLowerCase()}` : ''),
          formatPrice(o.price) + extra,
        ];
      });

  return (
    <div className="mx-auto mt-6 grid max-w-[1240px] gap-6 px-4 sm:px-6 lg:grid-cols-2">
      <Block id="howto" title={seo.howToTitle ?? `Как купить ${p.name} из Беларуси`}>
        <Steps items={howToOf(p, seo)} />
      </Block>

      <Block id="need" title="Что нужно для заказа">
        <Bullets items={requirementsOf(p, seo)} />
      </Block>

      {priceRows.length > 0 && (
        <Block id="prices" title="Варианты и цены">
          <FactTable head={['Вариант', 'Цена']} rows={priceRows} />
          <p className="text-sm">
            {auto ? 'Выдача автоматическая' : 'Оформление через менеджера в Telegram'}, срок —{' '}
            {PH.TERM}. Цены в долларах США.
          </p>
        </Block>
      )}

      <Block id="more" title="Полезное">
        <ul className="grid list-none gap-2 p-0">
          {guide && (
            <li>
              Гайд:{' '}
              <Link href={`/guides/${guide.slug}`} className={link}>
                {guide.h1}
              </Link>
            </li>
          )}
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/product/${r.slug}`} className={link}>
                {r.name}
              </Link>
            </li>
          ))}
          {category && (
            <li>
              <Link href={`/catalog/${category.id}`} className={link}>
                Все товары: {category.label}
              </Link>
            </li>
          )}
        </ul>
      </Block>

      <section aria-labelledby="pfaq" className="lg:col-span-2">
        <h2 id="pfaq" className="nx-display mb-4 text-xl font-bold">
          Вопросы о товаре
        </h2>
        <QAList items={faqOf(p, seo)} />
        <Updated date={seo.updatedAt} className="mt-6 text-sm text-muted" />
      </section>
    </div>
  );
}
