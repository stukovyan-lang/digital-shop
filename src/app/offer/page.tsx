import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Публичная оферта',
  description: 'Публичная оферта AIveyan: условия покупки цифровых товаров.',
  path: '/offer',
});

export default function OfferPage() {
  return <LegalPage title="Публичная оферта" />;
}
