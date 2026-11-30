import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { CheckoutView } from '@/components/cart/CheckoutView';
import { PrivatePage } from '@/components/layout/PrivatePage';

export const metadata: Metadata = pageMeta({ title: 'Корзина', private: true });

export default function CheckoutPage() {
  return (
    <PrivatePage>
      <CheckoutView />
    </PrivatePage>
  );
}
