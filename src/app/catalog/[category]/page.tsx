import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/home/ProductCard';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Updated } from '@/components/seo/Updated';
import { guides } from '@/data/guides';
import { categories, products, type Category } from '@/data/products';
import { categorySeo } from '@/data/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { itemListLd } from '@/lib/jsonld';
import { pageMeta } from '@/lib/seo';

const find = (id: string) => categories.find((c) => c.id === id);

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: PageProps<'/catalog/[category]'>): Promise<Metadata> {
  const { category } = await params;
  const c = find(category);
  if (!c) return {};
  const seo = categorySeo[c.id];
  return pageMeta({ title: seo.title, description: seo.description, path: `/catalog/${c.id}` });
}

export default async function CategoryPage({ params }: PageProps<'/catalog/[category]'>) {
  const { category } = await params;
  const c = find(category);
  if (!c) notFound();
  const id: Category = c.id;
  const seo = categorySeo[id];
  const list = products.filter((p) => p.category === id);
  const slugs = new Set(list.map((p) => p.slug));
  const related = guides.filter((g) => slugs.has(g.product));

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-6">
      <JsonLd data={itemListLd(list.map((p) => ({ name: p.name, href: `/product/${p.slug}` })))} />
      <Breadcrumbs
        items={[
          { name: 'Главная', href: '/' },
          { name: c.label, href: `/catalog/${id}` },
        ]}
      />
      <h1 className="nx-display mt-6 text-3xl font-extrabold sm:text-4xl">{seo.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{seo.intro}</p>

      <ul className="mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>

      {related.length > 0 && (
        <section aria-labelledby="cat-guides" className="mt-12">
          <h2 id="cat-guides" className="nx-display text-xl font-bold">
            Гайды
          </h2>
          <ul className="mt-4 grid list-none gap-2 p-0">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="font-semibold text-blue-t no-underline hover:text-[#b3ccff]"
                >
                  {g.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Другие категории" className="mt-12 flex flex-wrap gap-2">
        {categories
          .filter((x) => x.id !== id)
          .map((x) => (
            <Link key={x.id} href={`/catalog/${x.id}`} className="nx-chip no-underline">
              {x.label}
            </Link>
          ))}
        <Link href="/#catalog" className="nx-chip no-underline">
          Весь каталог
        </Link>
      </nav>
      <Updated date={seo.updatedAt} className="mt-8 text-sm text-muted" />
    </div>
  );
}
