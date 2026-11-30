import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductSeo } from '@/components/product/ProductSeo';
import { ProductView } from '@/components/product/ProductView';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { categories, getProduct, products } from '@/data/products';
import { productSeo } from '@/data/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqLd, productLd } from '@/lib/jsonld';
import { faqOf } from '@/data/seo';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/product/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const seo = productSeo[p.slug];
  // OG-картинка — из product/[slug]/opengraph-image.tsx
  return pageMeta({
    title: seo?.title ?? p.name,
    description: seo?.description ?? p.description,
    path: `/product/${p.slug}`,
    ogImage: false,
  });
}

export default async function ProductPage({ params }: PageProps<'/product/[slug]'>) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const seo = productSeo[product.slug];
  const category = categories.find((c) => c.id === product.category);

  return (
    <>
      <JsonLd
        data={[
          productLd(product, seo?.answer ?? product.description),
          ...(seo ? [faqLd(faqOf(product, seo))] : []),
        ]}
      />
      <div className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-6">
        <Breadcrumbs
          items={[
            { name: 'Главная', href: '/' },
            ...(category ? [{ name: category.label, href: `/catalog/${category.id}` }] : []),
            { name: product.name, href: `/product/${product.slug}` },
          ]}
        />
      </div>
      <ProductView product={product} h1={seo?.h1} lead={seo?.answer} />
      {seo && <ProductSeo product={product} seo={seo} />}
    </>
  );
}
