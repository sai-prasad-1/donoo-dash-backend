import Link from 'next/link';
import dbConnect from '@/lib/db';
import { Order } from '@/lib/models/Order';
import { PackingChecklist } from '@/lib/models/PackingChecklist';
import { format } from 'date-fns';
import { Clock, Package } from 'lucide-react';

async function getTodayOrders() {
  await dbConnect();
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Get all orders for today AND upcoming orders that are pending/confirmed
  // Also include recently delivered orders from the past 7 days
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const orders = await Order.find({
    $or: [
      // Today's orders in any status
      {
        deliveryDate: { $gte: today, $lt: tomorrow },
        status: { $in: ['pending', 'confirmed', 'preparing', 'packed', 'delivered'] },
      },
      // Future pending/confirmed orders
      {
        deliveryDate: { $gte: tomorrow },
        status: { $in: ['pending', 'confirmed'] },
      },
      // Recently delivered orders (past 7 days)
      {
        deliveryDate: { $gte: sevenDaysAgo, $lt: today },
        status: 'delivered'
      }
    ]
  })
    .populate('customer', 'name email')
    .sort({ status: 1, deliveryDate: 1, orderDate: -1 })
    .lean();

  const ordersWithChecklists = await Promise.all(
    orders.map(async (order) => {
      const checklist = await PackingChecklist.findOne({ orderId: order._id }).lean();
      return {
        ...order,
        checklistStatus: checklist?.status || 'pending',
        checklistId: checklist?._id,
      };
    })
  );

  return JSON.parse(JSON.stringify(ordersWithChecklists));
}

export default async function KitchenDashboard() {
  const orders = await getTodayOrders();

  const pending = orders.filter((o: any) => o.status === 'pending' || (o.status === 'confirmed' && o.checklistStatus === 'pending'));
  const inProgress = orders.filter((o: any) => o.status === 'preparing' || o.checklistStatus === 'in-progress');
  const completed = orders.filter((o: any) => o.status === 'packed');
  const delivered = orders.filter((o: any) => o.status === 'delivered');

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-[#0D5C63] to-[#0A474D] rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Order Queue</h1>
        <p className="text-gray-200 text-lg">All orders ready for packing</p>
      </div>

      {/* Premium Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="group relative bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-10"></div>
          <div className="relative">
            <div className="bg-white bg-opacity-30 backdrop-blur-sm p-3 rounded-2xl inline-block mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <p className="text-white text-sm font-bold mb-1 opacity-90">Pending</p>
            <p className="text-5xl font-bold text-white">{pending.length}</p>
            <p className="text-white text-xs mt-2 opacity-75">New orders awaiting</p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl inline-block mb-4">
              <Package className="h-8 w-8 text-white" />
            </div>
            <p className="text-blue-100 text-sm font-bold mb-1">In Progress</p>
            <p className="text-5xl font-bold text-white">{inProgress.length}</p>
            <p className="text-blue-100 text-xs mt-2">Currently packing</p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl inline-block mb-4">
              <Package className="h-8 w-8 text-white" />
            </div>
            <p className="text-purple-100 text-sm font-bold mb-1">Ready</p>
            <p className="text-5xl font-bold text-white">{completed.length}</p>
            <p className="text-purple-100 text-xs mt-2">Ready for delivery</p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-green-500 to-green-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl inline-block mb-4">
              <Package className="h-8 w-8 text-white" />
            </div>
            <p className="text-green-100 text-sm font-bold mb-1">Delivered</p>
            <p className="text-5xl font-bold text-white">{delivered.length}</p>
            <p className="text-green-100 text-xs mt-2">Successfully delivered</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-[#0D5C63]">All Orders</h2>
          <span className="bg-[#FFD93D] text-[#0D5C63] px-6 py-3 rounded-full text-lg font-bold shadow-lg">
            {orders.length} Total
          </span>
        </div>
        
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <Package className="h-20 w-20 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg font-medium">No orders to display</p>
            <p className="text-sm text-gray-500 mt-2">New orders will appear here automatically</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order: any) => (
              <Link
                key={order._id}
                href={`/dashboard/kitchen/orders/${order._id}`}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-[#0D5C63] group-hover:text-[#0A474D]">#{order.orderId}</h3>
                    <p className="text-sm text-gray-600 mt-1">{order.customer?.name}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className={`px-4 py-2 rounded-full text-xs font-bold shadow-md ${
                      order.status === 'delivered' ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' :
                      order.status === 'packed' ? 'bg-gradient-to-r from-purple-400 to-purple-600 text-white' :
                      order.status === 'preparing' ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' :
                      order.status === 'confirmed' ? 'bg-gradient-to-r from-orange-400 to-orange-600 text-white' :
                      'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-4 bg-[#FFF8E7] rounded-2xl p-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <Clock className="h-4 w-4 mr-2 text-[#0D5C63]" />
                    <span className="font-medium">{format(new Date(order.deliveryDate), 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <Package className="h-4 w-4 mr-2 text-[#0D5C63]" />
                    <span className="font-medium">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                  </div>
                  {order.status === 'delivered' && (
                    <div className="flex items-center text-sm text-green-600 font-bold bg-green-50 rounded-xl p-2">
                      ✓ Delivered Successfully
                    </div>
                  )}
                </div>

                <div className="border-t-2 border-gray-100 pt-4">
                  <p className="text-sm font-bold text-[#0D5C63] mb-2">Items:</p>
                  <ul className="space-y-1">
                    {order.items.slice(0, 2).map((item: any, idx: number) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-[#FFD93D] mr-2">●</span>
                        <span>{item.mealKitName} <span className="font-bold">×{item.quantity}</span></span>
                      </li>
                    ))}
                    {order.items.length > 2 && (
                      <li className="text-sm text-[#0D5C63] font-bold">
                        + {order.items.length - 2} more items
                      </li>
                    )}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
