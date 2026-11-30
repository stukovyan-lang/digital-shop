import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { FaqView } from '@/components/legal/FaqView';

export const metadata: Metadata = pageMeta({
  title: 'FAQ',
  description:
    'Частые вопросы об AIveyan: как оформить заказ, сколько ждать выдачу, способы оплаты, комиссия и возврат.',
  path: '/faq',
});

export default function FaqPage() {
  return <FaqView />;
}
