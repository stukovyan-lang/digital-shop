import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  // Пока site.indexable = false — закрываем сайт целиком
  if (!site.indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/checkout', '/order/', '/account', '/api/'] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
