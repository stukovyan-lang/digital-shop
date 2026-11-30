import type { Metadata } from 'next';
import Link from 'next/link';
import { Block, Bullets, FactTable } from '@/components/seo/Blocks';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Updated } from '@/components/seo/Updated';
import { PH } from '@/config/placeholders';
import { site } from '@/config/site';
import { categories } from '@/data/products';
import { categorySeo } from '@/data/seo';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'О магазине',
  description:
    'AIveyan — магазин цифровых товаров для покупателей из Беларуси. Как мы работаем, способы связи и контакты.',
  path: '/about',
});

const UPDATED = '2026-11-30';
const link = 'font-semibold text-blue-t no-underline hover:text-[#b3ccff]';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[880px] px-4 pt-6 sm:px-6">
      <Breadcrumbs
        items={[
          { name: 'Главная', href: '/' },
          { name: 'О магазине', href: '/about' },
        ]}
      />
      <h1 className="nx-display mt-6 text-3xl font-extrabold sm:text-4xl">О магазине AIveyan</h1>
      <Updated date={UPDATED} className="mt-3 text-sm text-muted" />
      <p className="mt-5 text-lg">{site.tagline}</p>

      <div className="mt-8 grid gap-6">
        <Block id="what" title="Что мы продаём">
          <ul className="grid list-none gap-2 p-0">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/catalog/${c.id}`} className={link}>
                  {categorySeo[c.id].h1}
                </Link>{' '}
                — {categorySeo[c.id].intro}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="how" title="Как мы работаем">
          <Bullets
            items={[
              'Автовыдача — для товаров с пометкой «Автовыдача»: после оплаты заказ выполняется автоматически, статус виден на странице заказа.',
              'Через менеджера — для остальных товаров: заказ оформляется в чате с менеджером в Telegram, на странице товара есть готовый текст сообщения.',
              'Просим только данные, нужные для выдачи: логин Steam, Telegram username, email или username Discord.',
              `Сроки выдачи — ${PH.TERM}, комиссия — ${PH.FEE}, условия возврата — ${PH.TERMS}.`,
            ]}
          />
        </Block>

        <Block id="contacts" title="Контакты">
          <FactTable
            head={['Канал', 'Контакт']}
            rows={[
              ['Поддержка в Telegram', PH.SUPPORT],
              ['Telegram-бот', PH.BOT],
              ['Telegram-канал', PH.CHANNEL],
              ['Email', PH.EMAIL],
              ['Реквизиты', PH.LEGAL],
              ['Сайт', site.domain],
            ]}
          />
          <p className="text-sm">
            Написать в поддержку:{' '}
            <a href={site.supportUrl} className={link} target="_blank" rel="noopener noreferrer">
              {PH.SUPPORT}
            </a>
            . Документы:{' '}
            <Link href="/offer" className={link}>
              публичная оферта
            </Link>
            ,{' '}
            <Link href="/privacy" className={link}>
              политика конфиденциальности
            </Link>
            .
          </p>
        </Block>

        <Block id="brands" title="Торговые марки">
          <p>{site.disclaimer}</p>
        </Block>
      </div>
    </div>
  );
}
