import { sitemapIndexResponse } from '@/lib/sitemap';

/** Индекс: /sitemap-pages.xml, /sitemap-products.xml, /sitemap-categories.xml, /sitemap-guides.xml */
export function GET() {
  return sitemapIndexResponse();
}
