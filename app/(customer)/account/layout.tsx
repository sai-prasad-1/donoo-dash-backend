import { ReactNode } from 'react';
import { requireAuth } from '@/lib/auth-helpers';
import Link from 'next/link';
import { Package, Settings, Calendar } from 'lucide-react';

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const session = await requireAuth();

  return (
    <div className="min-h-screen bg-[#FFF8E7] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0D5C63] mb-8">My Account</h1>
        
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <nav className="bg-white rounded-3xl shadow-sm p-4 space-y-2 sticky top-24">
              <Link
                href="/account/orders"
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl hover:bg-[#FFD93D] hover:text-[#0D5C63] transition font-medium"
              >
                <Package className="h-5 w-5" />
                <span>Orders</span>
              </Link>
              <Link
                href="/account/subscriptions"
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl hover:bg-[#FFD93D] hover:text-[#0D5C63] transition font-medium"
              >
                <Calendar className="h-5 w-5" />
                <span>Subscriptions</span>
              </Link>
              <Link
                href="/account/settings"
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl hover:bg-[#FFD93D] hover:text-[#0D5C63] transition font-medium"
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </nav>
          </div>

          <div className="md:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
