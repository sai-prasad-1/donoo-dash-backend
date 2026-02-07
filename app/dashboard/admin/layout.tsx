import { ReactNode } from 'react';
import { requireRole } from '@/lib/auth-helpers';
import Sidebar from '@/components/dashboard/Sidebar';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireRole('admin');

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#FFF8E7] to-[#F5EDDC]">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
