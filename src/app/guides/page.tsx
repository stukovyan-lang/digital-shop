import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Updated } from '@/components/seo/Updated';
import { guides } from '@/data/guides';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Гайды',
  description:
    'Гайды AIveyan: как пополнить Steam из Беларуси, оплатить ChatGPT Plus, купить Telegram Stars и сменить регион Steam.',
  path: '/guides',
});

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-[880px] px-4 pt-6 sm:px-6">
      <Breadcrumbs
        items={[
          { name: 'Главная', href: '/' },
          { name: 'Гайды', href: '/guides' },
        ]}
      />
      <h1 className="nx-display mt-6 text-3xl font-extrabold sm:text-4xl">Гайды</h1>
      <p className="mt-4 text-lg text-muted">
        Пошаговые инструкции: как оплатить зарубежные сервисы и пополнить игровые аккаунты из
        Беларуси.
      </p>
      <ul className="mt-8 grid list-none gap-4 p-0">
        {guides.map((g) => (
          <li key={g.slug} className="nx-glass relative rounded-nx-24 p-6">
            <h2 className="nx-display text-lg font-bold">
              <Link
                href={`/guides/${g.slug}`}
                className="text-ink no-underline after:absolute after:inset-0 after:content-[''] hover:text-white"
              >
                {g.h1}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-muted">{g.description}</p>
            <Updated date={g.updatedAt} className="mt-3 text-xs text-muted" />
          </li>
        ))}
      </ul>
    </div>
  );
}
