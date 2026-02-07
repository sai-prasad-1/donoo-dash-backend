'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ChefHat, 
  Package, 
  ShoppingCart, 
  Users, 
  UserCog,
  LogOut 
} from 'lucide-react';
import { signOut } from 'next-auth/react';

const adminMenuItems = [
  { href: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/admin/meal-kits', label: 'Meal Kits', icon: ChefHat },
  { href: '/dashboard/admin/ingredients', label: 'Ingredients', icon: Package },
  { href: '/dashboard/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/admin/customers', label: 'Customers', icon: Users },
  { href: '/dashboard/admin/users', label: 'Users', icon: UserCog },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-72 bg-gradient-to-b from-[#0D5C63] to-[#0A474D] min-h-screen p-6 flex flex-col shadow-2xl">
      <div className="mb-8 pb-6 border-b border-white border-opacity-20">
        <Link href="/" className="text-3xl font-bold text-white">
          donoo
        </Link>
        <p className="text-[#FFD93D] font-medium mt-2 text-sm">Admin Dashboard</p>
      </div>

      <nav className="flex-1 space-y-2">
        {adminMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all group ${
                isActive
                  ? 'bg-[#FFD93D] text-[#0D5C63] shadow-lg scale-105'
                  : 'text-white hover:bg-white hover:bg-opacity-10 hover:translate-x-1'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-[#0D5C63]' : 'text-[#FFD93D]'}`} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white border-opacity-20 pt-6 mt-6">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center space-x-3 px-4 py-3 rounded-2xl bg-red-500 bg-opacity-20 text-white hover:bg-red-500 hover:bg-opacity-30 transition-all w-full group"
        >
          <LogOut className="h-5 w-5 group-hover:rotate-12 transition-transform" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
