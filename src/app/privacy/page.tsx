import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = pageMeta({
  title: 'Политика конфиденциальности',
  description: 'Политика конфиденциальности AIveyan: какие данные мы собираем и как их используем.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalPage title="Политика конфиденциальности" />;
}
