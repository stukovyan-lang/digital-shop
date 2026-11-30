import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Block, Bullets, FactTable, QAList, Steps } from '@/components/seo/Blocks';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Updated } from '@/components/seo/Updated';
import { Button } from '@/components/ui/Button';
import { getGuide, guides } from '@/data/guides';
import { getProduct } from '@/data/products';
import { JsonLd } from '@/components/seo/JsonLd';
import { articleLd, faqLd } from '@/lib/jsonld';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({
    title: g.title,
    description: g.description,
    path: `/guides/${g.slug}`,
    type: 'article',
  });
}

export default async function GuidePage({ params }: PageProps<'/guides/[slug]'>) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const product = getProduct(g.product);

  return (
    <article className="mx-auto max-w-[880px] px-4 pt-6 sm:px-6">
      <JsonLd data={[articleLd(g), ...(g.faq.length ? [faqLd(g.faq)] : [])]} />
      <Breadcrumbs
        items={[
          { name: 'Главная', href: '/' },
          { name: 'Гайды', href: '/guides' },
          { name: g.h1, href: `/guides/${g.slug}` },
        ]}
      />
      <h1 className="nx-display mt-6 text-3xl font-extrabold sm:text-4xl">{g.h1}</h1>
      <Updated date={g.updatedAt} className="mt-3 text-sm text-muted" />
      <p className="mt-5 text-lg">{g.answer}</p>

      <div className="mt-8 grid gap-6">
        {g.sections.map((s, i) => (
          <Block key={s.h2} id={`s${i}`} title={s.h2}>
            {s.p?.map((t) => (
              <p key={t}>{t}</p>
            ))}
            {s.ul && <Bullets items={s.ul} />}
            {s.ol && <Steps items={s.ol} />}
            {s.table && <FactTable head={s.table.head} rows={s.table.rows} />}
          </Block>
        ))}

        {g.faq.length > 0 && (
          <section aria-labelledby="gfaq">
            <h2 id="gfaq" className="nx-display mb-4 text-xl font-bold">
              Вопросы
            </h2>
            <QAList items={g.faq} />
          </section>
        )}

        {product && (
          <div className="nx-glass flex flex-wrap items-center justify-between gap-4 rounded-nx-24 p-6">
            <p className="font-semibold">{product.name} в AIveyan</p>
            <Button href={`/product/${product.slug}`}>Перейти к товару</Button>
          </div>
        )}

        <nav aria-label="Другие гайды">
          <h2 className="nx-display text-lg font-bold">Другие гайды</h2>
          <ul className="mt-3 grid list-none gap-2 p-0">
            {guides
              .filter((x) => x.slug !== g.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link
                    href={`/guides/${x.slug}`}
                    className="font-semibold text-blue-t no-underline hover:text-[#b3ccff]"
                  >
                    {x.h1}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
