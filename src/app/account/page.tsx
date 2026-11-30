import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { AccountView } from '@/components/account/AccountView';
import { PrivatePage } from '@/components/layout/PrivatePage';

export const metadata: Metadata = pageMeta({ title: 'Кабинет', private: true });

export default function AccountPage() {
  return (
    <PrivatePage>
      <AccountView />
    </PrivatePage>
  );
}
