'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { Wordmark } from '@/components/ui/Wordmark';
import { site } from '@/config/site';
import { useCartCount } from '@/store/cart';

export function Header() {
  const count = useCartCount();
  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="nx-glass mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-nx-18 px-3 py-2 sm:px-4">
        <Link
          href="/"
          aria-label={`${site.name} — на главную`}
          className="flex min-h-11 items-center gap-3 text-[var(--nx-text)] no-underline hover:text-white"
        >
          <Logo
            size={30}
            decorative
            className="shrink-0 drop-shadow-[0_0_14px_rgba(59,130,246,.45)]"
          />
          <Wordmark className="text-[17px] max-[760px]:hidden" />
        </Link>

        <nav aria-label="Основная" className="flex items-center gap-1 max-[760px]:hidden">
          {[
            { href: '/#catalog', label: 'Каталог' },
            { href: '/guides', label: 'Гайды' },
            { href: '/faq', label: 'FAQ' },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center rounded-nx-12 px-4 text-sm font-medium text-muted no-underline transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <Button href="/account" variant="ghost" size="sm">
            Кабинет
          </Button>
          <Button
            href="/checkout"
            size="sm"
            data-cart-target
            aria-label={`Корзина, товаров: ${count}`}
          >
            Корзина ·{' '}
            <span key={count} className="nx-pop inline-block" style={{ animationDelay: '0.7s' }}>
              {count}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
