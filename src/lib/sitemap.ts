import { site } from '@/config/site';
import { guides } from '@/data/guides';
import { categories, products } from '@/data/products';
import { categorySeo, productSeo } from '@/data/seo';

/** Даты последнего изменения контента статичных страниц (менять при правке текста). */
const PAGE_DATES: Record<string, string> = {
  '/faq': '2026-11-30',
  '/about': '2026-11-30',
  '/offer': '2026-11-30',
  '/privacy': '2026-11-30',
};

export type SitemapEntry = { path: string; lastModified: string };
export type SitemapGroup = 'pages' | 'products' | 'categories' | 'guides';

const max = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b));

export function sitemapEntries(group: SitemapGroup): SitemapEntry[] {
  switch (group) {
    case 'products':
      return products.map((p) => ({
        path: `/product/${p.slug}`,
        lastModified: productSeo[p.slug]?.updatedAt ?? max(Object.values(PAGE_DATES)),
      }));
    case 'categories':
      return categories.map((c) => ({
        path: `/catalog/${c.id}`,
        lastModified: categorySeo[c.id].updatedAt,
      }));
    case 'guides': {
      const items = guides.map((g) => ({ path: `/guides/${g.slug}`, lastModified: g.updatedAt }));
      return [{ path: '/guides', lastModified: max(items.map((i) => i.lastModified)) }, ...items];
    }
    case 'pages': {
      const all = [
        ...Object.values(PAGE_DATES),
        ...sitemapEntries('products').map((e) => e.lastModified),
        ...sitemapEntries('categories').map((e) => e.lastModified),
      ];
      return [
        // главная меняется вместе с каталогом
        { path: '/', lastModified: max(all) },
        ...Object.entries(PAGE_DATES).map(([path, lastModified]) => ({ path, lastModified })),
      ];
    }
  }
}

export const SITEMAP_GROUPS: SitemapGroup[] = ['pages', 'products', 'categories', 'guides'];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const abs = (path: string) => `${site.url}${path === '/' ? '' : path}`;
const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });

export function sitemapResponse(group: SitemapGroup) {
  const urls = sitemapEntries(group)
    .map((e) => `<url><loc>${esc(abs(e.path))}</loc><lastmod>${e.lastModified}</lastmod></url>`)
    .join('\n');
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
}

export function sitemapIndexResponse() {
  const items = SITEMAP_GROUPS.map((g) => {
    const last = max(sitemapEntries(g).map((e) => e.lastModified));
    return `<sitemap><loc>${esc(`${site.url}/sitemap-${g}.xml`)}</loc><lastmod>${last}</lastmod></sitemap>`;
  }).join('\n');
  return xml(
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`,
  );
}
