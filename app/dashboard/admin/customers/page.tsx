'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Phone, DollarSign, ShoppingBag } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customers');
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCustomer = async (id: string, updates: any) => {
    try {
      const response = await fetch('/api/customers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (response.ok) {
        fetchCustomers();
      }
    } catch (error) {
      console.error('Error updating customer:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Customer CRM</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {customers.map((customer) => (
            <div
              key={customer._id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition cursor-pointer"
              onClick={() => setSelectedCustomer(customer)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <User className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{customer.userId?.name || 'Unknown'}</h3>
                    <div className="flex items-center text-gray-600 text-sm mt-1">
                      <Mail className="h-4 w-4 mr-1" />
                      {customer.userId?.email}
                    </div>
                    {customer.userId?.phone && (
                      <div className="flex items-center text-gray-600 text-sm mt-1">
                        <Phone className="h-4 w-4 mr-1" />
                        {customer.userId.phone}
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">
                    ${customer.totalSpent.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600">{customer.orderHistory.length} orders</p>
                  <span className={`inline-block mt-2 px-2 py-1 rounded text-xs ${
                    customer.subscriptionStatus === 'active' ? 'bg-green-100 text-green-700' :
                    customer.subscriptionStatus === 'paused' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {customer.subscriptionStatus}
                  </span>
                </div>
              </div>

              {customer.tags && customer.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {customer.tags.map((tag: string, idx: number) => (
                    <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          {customers.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-600">No customers yet.</p>
            </div>
          )}
        </div>

        {selectedCustomer && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Customer Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    defaultValue={selectedCustomer.tags?.join(', ')}
                    onBlur={(e) => {
                      const tags = e.target.value.split(',').map(t => t.trim()).filter(Boolean);
                      updateCustomer(selectedCustomer._id, { tags });
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="VIP, Regular, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea
                    defaultValue={selectedCustomer.notes}
                    onBlur={(e) => updateCustomer(selectedCustomer._id, { notes: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="Add notes about this customer..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subscription Status</label>
                  <select
                    value={selectedCustomer.subscriptionStatus}
                    onChange={(e) => updateCustomer(selectedCustomer._id, { subscriptionStatus: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  >
                    <option value="inactive">Inactive</option>
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                  </select>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-2">Loyalty Points</p>
                  <p className="text-2xl font-bold text-green-600">{selectedCustomer.loyaltyPoints}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
