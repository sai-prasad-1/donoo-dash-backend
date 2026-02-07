'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();
  const { itemCount } = useCart();

  return (
    <nav className="bg-[#FFF8E7] border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-3xl font-bold text-[#0D5C63]">
              donoo
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/meal-kits" className="text-gray-700 hover:text-[#0D5C63] transition font-medium">
                Meal Kits
              </Link>
              <Link href="/how-it-works" className="text-gray-700 hover:text-[#0D5C63] transition font-medium">
                How It Works
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-[#0D5C63] transition">
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FFD93D] text-[#0D5C63] text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </Link>

            {session ? (
              <div className="flex items-center space-x-3">
                <Link
                  href={session.user.role === 'admin' ? '/dashboard/admin' : session.user.role === 'kitchen' ? '/dashboard/kitchen' : '/account/orders'}
                  className="text-gray-700 hover:text-[#0D5C63] transition flex items-center space-x-1"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:inline font-medium">{session.user.name}</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-gray-700 hover:text-red-600 transition"
                  title="Sign out"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-[#0D5C63] transition font-medium"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="bg-[#FFD93D] text-[#0D5C63] px-5 py-2 rounded-full hover:bg-[#F5C518] transition font-bold"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
