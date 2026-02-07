'use client';

import { useCart } from '@/contexts/CartContext';
import Link from 'next/link';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8E7] flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-[#0D5C63] mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious meal kits to get started!</p>
          <Link
            href="/meal-kits"
            className="inline-block bg-[#FFD93D] text-[#0D5C63] px-8 py-3 rounded-full font-bold hover:bg-[#F5C518] transition"
          >
            Browse Meal Kits
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0D5C63] mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl shadow-sm p-6 flex items-center space-x-6">
                <div className="w-24 h-24 bg-gray-200 rounded-2xl overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="h-10 w-10 text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1 text-[#0D5C63]">{item.name}</h3>
                  <p className="text-[#FFD93D] font-bold text-xl">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-[#0D5C63] rounded-full overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 text-white hover:bg-[#0A474D]"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 bg-white text-[#0D5C63] font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-white hover:bg-[#0A474D]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-sm p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-[#0D5C63] mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="text-[#0D5C63] font-bold">Free</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-xl">
                  <span className="text-[#0D5C63]">Total</span>
                  <span className="text-[#FFD93D]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full bg-[#FFD93D] text-[#0D5C63] py-3 rounded-full font-bold hover:bg-[#F5C518] transition mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={clearCart}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-full font-medium hover:bg-gray-200 transition"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
