import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Wordmark } from '@/components/ui/Wordmark';
import { PH } from '@/config/placeholders';
import { site } from '@/config/site';
import { categories } from '@/data/products';

const link =
  'text-muted flex min-h-11 items-center text-sm no-underline transition-colors hover:text-white';

export function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-[1240px] px-4 pb-10 sm:px-6">
      <div className="nx-glass flex flex-col gap-8 rounded-nx-24 p-6 sm:flex-row sm:justify-between sm:p-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <Logo size={32} decorative />
            <Wordmark className="text-lg" />
          </div>
          <p className="mt-2 text-sm text-muted">{site.tagline}</p>
        </div>
        <nav aria-label="Футер" className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.id} href={`/catalog/${c.id}`} className={link}>
              {c.label}
            </Link>
          ))}
          <Link href="/guides" className={link}>
            Гайды
          </Link>
          <Link href="/faq" className={link}>
            FAQ
          </Link>
          <Link href="/about" className={link}>
            О магазине
          </Link>
          <Link href="/offer" className={link}>
            Оферта
          </Link>
          <Link href="/privacy" className={link}>
            Конфиденциальность
          </Link>
          <a href={site.supportUrl} className={link} rel="noopener noreferrer" target="_blank">
            {PH.SUPPORT}
          </a>
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted">{site.disclaimer}</p>
      <p className="mt-3 text-center text-xs text-muted">
        © {site.name} · {site.domain}
      </p>
    </footer>
  );
}
