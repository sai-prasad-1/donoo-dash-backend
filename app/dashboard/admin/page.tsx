import dbConnect from '@/lib/db';
import { Order } from '@/lib/models/Order';
import { Customer } from '@/lib/models/Customer';
import { MealKit } from '@/lib/models/MealKit';
import { Ingredient } from '@/lib/models/Ingredient';
import { DollarSign, ShoppingCart, Users, Package, TrendingUp, AlertTriangle } from 'lucide-react';

async function getAnalytics() {
  await dbConnect();
  
  const [
    totalOrders,
    totalRevenue,
    totalCustomers,
    totalMealKits,
    recentOrders,
    lowStockIngredients
  ] = await Promise.all([
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    Customer.countDocuments(),
    MealKit.countDocuments({ isActive: true }),
    Order.find().sort({ orderDate: -1 }).limit(5).populate('customer', 'name email').lean(),
    Ingredient.find({ $expr: { $lte: ['$stockQuantity', '$reorderLevel'] } }).lean()
  ]);

  return {
    totalOrders,
    totalRevenue: totalRevenue[0]?.total || 0,
    totalCustomers,
    totalMealKits,
    recentOrders: JSON.parse(JSON.stringify(recentOrders)),
    lowStockIngredients: JSON.parse(JSON.stringify(lowStockIngredients))
  };
}

export default async function AdminDashboard() {
  const analytics = await getAnalytics();

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-[#0D5C63] to-[#0A474D] rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-gray-200 text-lg">Welcome back! Here's your business at a glance.</p>
      </div>

      {/* Premium Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group relative bg-gradient-to-br from-[#FFD93D] to-[#F5C518] rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-10"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white bg-opacity-30 backdrop-blur-sm p-3 rounded-2xl">
                <DollarSign className="h-8 w-8 text-[#0D5C63]" />
              </div>
              <TrendingUp className="h-6 w-6 text-[#0D5C63] opacity-50" />
            </div>
            <p className="text-[#0D5C63] text-sm font-bold mb-1">Total Revenue</p>
            <p className="text-4xl font-bold text-[#0D5C63]">
              ${analytics.totalRevenue.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-[#0D5C63] to-[#0A474D] rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl">
                <ShoppingCart className="h-8 w-8 text-[#FFD93D]" />
              </div>
              <TrendingUp className="h-6 w-6 text-[#FFD93D] opacity-50" />
            </div>
            <p className="text-gray-200 text-sm font-bold mb-1">Total Orders</p>
            <p className="text-4xl font-bold text-white">{analytics.totalOrders}</p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl">
                <Users className="h-8 w-8 text-white" />
              </div>
              <TrendingUp className="h-6 w-6 text-white opacity-50" />
            </div>
            <p className="text-purple-100 text-sm font-bold mb-1">Total Customers</p>
            <p className="text-4xl font-bold text-white">{analytics.totalCustomers}</p>
          </div>
        </div>

        <div className="group relative bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-white opacity-5"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl">
                <Package className="h-8 w-8 text-white" />
              </div>
              <TrendingUp className="h-6 w-6 text-white opacity-50" />
            </div>
            <p className="text-orange-100 text-sm font-bold mb-1">Active Meal Kits</p>
            <p className="text-4xl font-bold text-white">{analytics.totalMealKits}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Premium Recent Orders */}
        <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#0D5C63]">Recent Orders</h2>
            <span className="bg-[#FFD93D] text-[#0D5C63] px-4 py-2 rounded-full text-sm font-bold">
              Latest {analytics.recentOrders.length}
            </span>
          </div>
          <div className="space-y-4">
            {analytics.recentOrders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No orders yet</p>
              </div>
            ) : (
              analytics.recentOrders.map((order: any) => (
                <div key={order._id} className="flex items-center justify-between p-4 bg-gradient-to-r from-[#FFF8E7] to-white rounded-2xl hover:shadow-md transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="bg-[#0D5C63] p-3 rounded-xl">
                      <ShoppingCart className="h-5 w-5 text-[#FFD93D]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#0D5C63]">#{order.orderId}</p>
                      <p className="text-sm text-gray-600">{order.customer?.name || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#FFD93D] text-xl">${order.totalAmount.toFixed(2)}</p>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'packed' ? 'bg-purple-100 text-purple-700' :
                      order.status === 'preparing' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Premium Low Stock Alerts */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all border-2 border-orange-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-orange-900 flex items-center">
              <AlertTriangle className="h-6 w-6 text-orange-600 mr-3" />
              Low Stock Alerts
            </h2>
            <span className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-bold">
              {analytics.lowStockIngredients.length} Items
            </span>
          </div>
          <div className="space-y-4">
            {analytics.lowStockIngredients.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-green-300 mx-auto mb-4" />
                <p className="text-green-600 font-bold">All stock levels are good!</p>
                <p className="text-sm text-gray-500 mt-2">No reordering needed</p>
              </div>
            ) : (
              analytics.lowStockIngredients.map((ingredient: any) => (
                <div key={ingredient._id} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="bg-orange-100 p-3 rounded-xl">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{ingredient.name}</p>
                      <p className="text-sm text-gray-600">Reorder: {ingredient.reorderLevel} {ingredient.unit}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-600 text-xl">
                      {ingredient.stockQuantity}
                    </p>
                    <p className="text-sm text-gray-500">{ingredient.unit}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
