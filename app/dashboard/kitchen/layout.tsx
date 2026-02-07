import { ReactNode } from 'react';
import { requireRole } from '@/lib/auth-helpers';
import KitchenSidebar from '@/components/dashboard/KitchenSidebar';

export default async function KitchenLayout({ children }: { children: ReactNode }) {
  await requireRole('kitchen');

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFF8E7] to-[#F5EDDC]">
      <KitchenSidebar />
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
