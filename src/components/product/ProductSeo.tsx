import Link from 'next/link';
import { Block, Bullets, FactTable, QAList, Steps } from '@/components/seo/Blocks';
import { Updated } from '@/components/seo/Updated';
import { PH } from '@/config/placeholders';
import { getGuide } from '@/data/guides';
import { categories, flowOf, formatPrice, products, type Product } from '@/data/products';
import { faqOf, howToOf, requirementsOf, type ProductSeo as Seo } from '@/data/seo';

const link = 'font-semibold text-blue-t no-underline hover:text-[#b3ccff]';

/** Серверная часть страницы товара: шаги, требования, тарифы, мини-FAQ, перелинковка. */
export function ProductSeo({ product: p, seo }: { product: Product; seo: Seo }) {
  const auto = flowOf(p) === 'auto';
  const guide = seo.guide ? getGuide(seo.guide) : undefined;
  const category = categories.find((c) => c.id === p.category);
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug);

  return (
    <div className="mx-auto mt-6 grid max-w-[1240px] gap-6 px-4 sm:px-6 lg:grid-cols-2">
      <Block id="howto" title={seo.howToTitle ?? `Как купить ${p.name} из Беларуси`}>
        <Steps items={howToOf(p, seo)} />
      </Block>

      <Block id="need" title="Что нужно для заказа">
        <Bullets items={requirementsOf(p, seo)} />
      </Block>

      {p.options && p.options.length > 0 && (
        <Block id="prices" title="Варианты и цены">
          <FactTable
            head={['Вариант', 'Цена']}
            rows={p.options.map((o) => [o.label, formatPrice(o.price)] as [string, string])}
          />
          <p className="text-sm">
            {auto ? 'Выдача автоматическая' : 'Оформление через менеджера в Telegram'}, срок —{' '}
            {PH.TERM}. Комиссия — {PH.FEE}.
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
