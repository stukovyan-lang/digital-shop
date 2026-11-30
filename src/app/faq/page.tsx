import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { FaqView } from '@/components/legal/FaqView';

export const metadata: Metadata = pageMeta({
  title: 'FAQ',
  description: 'Частые вопросы о заказе, оплате и выдаче.',
  path: '/faq',
});

export default function FaqPage() {
  return <FaqView />;
}
