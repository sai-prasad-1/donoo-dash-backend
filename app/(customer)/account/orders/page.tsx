'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import OrderStatusTimeline from '@/components/customer/OrderStatusTimeline';
import { format } from 'date-fns';
import { Package, CheckCircle, X } from 'lucide-react';

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState('');

  useEffect(() => {
    // Check for success notification
    const success = searchParams.get('success');
    const orderId = searchParams.get('orderId');
    
    if (success === 'true' && orderId) {
      setShowSuccess(true);
      setSuccessOrderId(orderId);
      
      // Auto-hide after 10 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 10000);
    }

    // Fetch orders
    fetchOrders();
  }, [searchParams]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-[#0D5C63]">My Orders</h2>
        <div className="bg-white rounded-3xl shadow-sm p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-[#0D5C63] mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Notification */}
      {showSuccess && (
        <div className="bg-[#0D5C63] text-white rounded-3xl shadow-lg p-6 flex items-start space-x-4 animate-slide-down">
          <CheckCircle className="h-8 w-8 text-[#FFD93D] flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-bold text-xl mb-2">Order Placed Successfully! 🎉</h3>
            <p className="mb-1">Your order <span className="font-bold">#{successOrderId}</span> has been received.</p>
            <p className="text-sm text-gray-200">We'll start preparing your meal kit shortly. You'll receive updates as your order progresses.</p>
          </div>
          <button
            onClick={() => setShowSuccess(false)}
            className="text-white hover:text-[#FFD93D] transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      )}

      <h2 className="text-3xl font-bold text-[#0D5C63]">My Orders</h2>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm p-12 text-center">
          <Package className="h-20 w-20 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-4">You haven't placed any orders yet.</p>
          <a
            href="/meal-kits"
            className="inline-block bg-[#FFD93D] text-[#0D5C63] px-8 py-3 rounded-full font-bold hover:bg-[#F5C518] transition"
          >
            Browse Meal Kits
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <div key={order._id} className="bg-white rounded-3xl shadow-sm p-6 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-2xl text-[#0D5C63]">Order #{order.orderId}</h3>
                  <p className="text-gray-600">
                    Placed on {format(new Date(order.orderDate), 'MMMM dd, yyyy')}
                  </p>
                </div>
                <span className="text-[#FFD93D] font-bold text-2xl">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>

              <div className="mb-4 bg-[#FFF8E7] rounded-2xl p-4">
                <h4 className="font-bold text-[#0D5C63] mb-2">Items:</h4>
                <ul className="space-y-1">
                  {order.items.map((item: any, idx: number) => (
                    <li key={idx} className="text-gray-700 flex justify-between">
                      <span>{item.mealKitName}</span>
                      <span className="font-medium">x{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-4 grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0D5C63] mb-1">Delivery Address:</p>
                  <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0D5C63] mb-1">Delivery Date:</p>
                  <p className="text-sm text-gray-600">
                    {format(new Date(order.deliveryDate), 'MMMM dd, yyyy')}
                  </p>
                </div>
              </div>

              {order.subscription && (
                <div className="mb-4 bg-[#FFD93D] bg-opacity-20 rounded-2xl p-3">
                  <p className="text-sm font-bold text-[#0D5C63]">
                    🔄 Recurring Order ({order.subscriptionFrequency})
                  </p>
                </div>
              )}

              <OrderStatusTimeline status={order.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
