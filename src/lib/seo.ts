import type { Metadata } from 'next';
import { site } from '@/config/site';

/** Картинка по умолчанию (src/app/opengraph-image.tsx). У товаров своя — из файловой конвенции. */
const defaultOgImage = { url: '/opengraph-image', width: 1200, height: 630, alt: site.name };

type PageMetaInput = {
  title?: string;
  /** title целиком, без шаблона « · AIveyan» (главная) */
  absoluteTitle?: string;
  description?: string;
  /** Путь страницы от корня ('/faq'). Без него canonical и og:url не выводятся (приватные страницы, 404). */
  path?: string;
  /** Не индексировать никогда (корзина, кабинет, заказ). */
  private?: boolean;
  /** false — не подставлять общую OG-картинку (у страницы есть своя opengraph-image). */
  ogImage?: boolean;
  type?: 'website' | 'article';
};

/**
 * Метаданные страницы целиком. Next сливает metadata сегментов поверхностно: свой openGraph
 * у страницы полностью заменяет корневой, поэтому собираем его здесь каждый раз заново.
 */
export function pageMeta({
  title,
  absoluteTitle,
  description = site.description,
  path,
  private: isPrivate = false,
  ogImage = true,
  type = 'website',
}: PageMetaInput): Metadata {
  const ogTitle = absoluteTitle ?? title ?? site.name;
  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    alternates: path ? { canonical: path } : undefined,
    openGraph: {
      siteName: site.name,
      locale: 'ru_RU',
      type,
      title: ogTitle,
      description,
      ...(path ? { url: path } : {}),
      ...(ogImage ? { images: [defaultOgImage] } : {}),
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description },
    robots: isPrivate || !site.indexable ? { index: false, follow: false } : undefined,
  };
}
