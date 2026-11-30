import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { FaqView } from '@/components/legal/FaqView';
import { JsonLd } from '@/components/seo/JsonLd';
import { allFaq } from '@/data/faq';
import { faqLd } from '@/lib/jsonld';

export const metadata: Metadata = pageMeta({
  title: 'FAQ',
  description:
    'Частые вопросы об AIveyan: как оформить заказ, сколько ждать выдачу, способы оплаты, комиссия и возврат.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(allFaq)} />
      <FaqView />
    </>
  );
}
