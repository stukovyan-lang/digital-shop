import { currency, site } from '@/config/site';
import type { Guide } from '@/data/guides';
import { flowOf, type Product } from '@/data/products';
import type { QA } from '@/data/seo';

/**
 * Структурированные данные schema.org. Правила: никаких выдуманных aggregateRating/review;
 * Offer/AggregateOffer — только с реальной ценой (null → не выводится).
 */
const abs = (path: string) => `${site.url}${path === '/' ? '' : path}`;
const real = (url: string) => url !== '#';
const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export function organizationLd() {
  const sameAs = [site.channelUrl, site.botUrl].filter(real);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    url: site.url,
    logo: abs('/icons/icon-512.png'),
    description: site.tagline,
    areaServed: { '@type': 'Country', name: 'Беларусь' },
    ...(real(site.supportUrl)
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            url: site.supportUrl,
            availableLanguage: 'ru',
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: site.name,
    url: site.url,
    inLanguage: 'ru',
    description: site.description,
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

const usd = (cents: number) => (cents / 100).toFixed(2);

/** Offer/AggregateOffer с ценой в валюте магазина; у товаров «через менеджера» — пометка в description. */
function offersLd(p: Product) {
  const base = {
    priceCurrency: currency.code,
    availability: 'https://schema.org/InStock',
    seller: { '@id': ORG_ID },
    ...(flowOf(p) === 'manual'
      ? { description: 'Заказ оформляется через менеджера в Telegram' }
      : {}),
  };
  if (p.quantity) {
    const q = p.quantity;
    return {
      '@type': 'Offer',
      price: usd(q.centsPerStep),
      ...base,
      description: `${usd(q.centsPerStep)} ${currency.code} за каждые ${q.step} ${q.unitLabel}, от ${q.min}`,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: usd(q.centsPerStep),
        priceCurrency: currency.code,
        referenceQuantity: { '@type': 'QuantitativeValue', value: q.step, unitText: q.unitLabel },
      },
    };
  }
  const prices = (p.options ?? []).map((o) => o.price).filter((x): x is number => x !== null);
  if (prices.length === 0 || prices.length !== (p.options ?? []).length) return null;
  return {
    '@type': 'AggregateOffer',
    lowPrice: usd(Math.min(...prices)),
    highPrice: usd(Math.max(...prices)),
    offerCount: prices.length,
    ...base,
  };
}

export function productLd(p: Product, description: string) {
  const offers = offersLd(p);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${abs(`/product/${p.slug}`)}#product`,
    name: p.name,
    description,
    sku: p.slug,
    url: abs(`/product/${p.slug}`),
    image: abs(`/product/${p.slug}/opengraph-image`),
    ...(offers ? { offers } : {}),
  };
}

export function faqLd(items: QA[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function articleLd(g: Guide) {
  const url = abs(`/guides/${g.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.h1,
    description: g.description,
    url,
    mainEntityOfPage: url,
    image: abs('/opengraph-image'),
    inLanguage: 'ru',
    datePublished: g.publishedAt,
    dateModified: g.updatedAt,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function itemListLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: abs(it.href),
    })),
  };
}
