import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Inter, Unbounded } from 'next/font/google';
import { Analytics } from '@/components/layout/Analytics';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Preloader, preloaderScript } from '@/components/layout/Preloader';
import { StoreHydrator } from '@/components/layout/StoreHydrator';
import { Toaster } from '@/components/ui/Toaster';
import { site } from '@/config/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationLd, websiteLd } from '@/lib/jsonld';
import { pageMeta } from '@/lib/seo';
import './globals.css';

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['cyrillic', 'latin'],
  weight: ['500', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Без canonical: его задаёт каждая страница сама (иначе 404 и приватные страницы наследуют '/').
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  ...pageMeta({}),
  // Подтверждение прав в кабинетах вебмастеров: значения content из meta-тегов, в env Vercel (Production)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.YANDEX_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: '#07060D',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru" className={`${unbounded.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
      </head>
      <body>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <div className="nx-bg" aria-hidden />
        <a
          href="#main"
          className="fixed top-2 left-2 z-[70] -translate-y-20 rounded-lg bg-bg px-4 py-3 text-ink focus:translate-y-0"
        >
          К содержимому
        </a>
        <Header />
        {children}
        <Footer />
        <Toaster />
        <StoreHydrator />
        <Preloader />
        {/* usePathname на динамических роутах (/order/[id]) требует Suspense при cacheComponents */}
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
