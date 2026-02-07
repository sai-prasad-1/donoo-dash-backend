'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Circle, Camera, Save } from 'lucide-react';
import Link from 'next/link';

export default function PackingPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [orderId, setOrderId] = useState<string>('');
  const [order, setOrder] = useState<any>(null);
  const [checklist, setChecklist] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    params.then(({ id }) => setOrderId(id));
  }, [params]);

  useEffect(() => {
    if (orderId) {
      fetchOrderAndChecklist();
    }
  }, [orderId]);

  const fetchOrderAndChecklist = async () => {
    try {
      const [orderRes, checklistRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/packing-checklists'),
      ]);

      const orders = await orderRes.json();
      const checklists = await checklistRes.json();

      const foundOrder = orders.find((o: any) => o._id === orderId);
      const foundChecklist = checklists.find((c: any) => c.orderId._id === orderId);

      setOrder(foundOrder);
      setChecklist(foundChecklist);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleItemPacked = (index: number) => {
    if (!checklist) return;

    const updatedItems = [...checklist.items];
    updatedItems[index] = {
      ...updatedItems[index],
      isPacked: !updatedItems[index].isPacked,
    };

    setChecklist({ ...checklist, items: updatedItems });
  };

  const updateItemField = (index: number, field: string, value: any) => {
    if (!checklist) return;

    const updatedItems = [...checklist.items];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    setChecklist({ ...checklist, items: updatedItems });
  };

  const handleSave = async () => {
    if (!checklist) return;

    setSaving(true);
    try {
      await fetch('/api/packing-checklists', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: checklist._id,
          items: checklist.items,
          status: 'in-progress',
        }),
      });

      alert('Progress saved!');
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save progress');
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async () => {
    if (!checklist) return;

    const allPacked = checklist.items.every((item: any) => item.isPacked);
    if (!allPacked) {
      alert('Please mark all items as packed before completing.');
      return;
    }

    if (!confirm('Mark this order as packed and ready for delivery?')) return;

    setSaving(true);
    try {
      await fetch('/api/packing-checklists', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: checklist._id,
          items: checklist.items,
          status: 'completed',
        }),
      });

      alert('Order marked as packed!');
      router.push('/dashboard/kitchen');
    } catch (error) {
      console.error('Error completing order:', error);
      alert('Failed to complete order');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order || !checklist) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Order not found.</p>
        <Link href="/dashboard/kitchen" className="text-green-600 hover:text-green-700 mt-4 inline-block">
          Back to Order Queue
        </Link>
      </div>
    );
  }

  const packedCount = checklist.items.filter((item: any) => item.isPacked).length;
  const totalCount = checklist.items.length;
  const progress = (packedCount / totalCount) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/kitchen"
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Queue
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order #{order.orderId}</h1>
            <p className="text-gray-600 mt-1">Customer: {order.customer?.name}</p>
            <p className="text-sm text-gray-500">Delivery: {order.deliveryAddress}</p>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
            checklist.status === 'completed' ? 'bg-green-100 text-green-700' :
            checklist.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
            'bg-yellow-100 text-yellow-700'
          }`}>
            {checklist.status}
          </span>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Progress: {packedCount} / {totalCount} items packed
            </span>
            <span className="text-sm font-medium text-green-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="border-t pt-4 mb-4">
          <h3 className="font-semibold text-lg mb-2">Order Items:</h3>
          <ul className="space-y-1 mb-4">
            {order.items.map((item: any, idx: number) => (
              <li key={idx} className="text-gray-600">
                • {item.mealKitName} x{item.quantity}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">Packing Checklist</h2>
        
        <div className="space-y-4">
          {checklist.items.map((item: any, index: number) => (
            <div
              key={index}
              className={`border rounded-lg p-4 transition ${
                item.isPacked ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
              }`}
            >
              <div className="flex items-start space-x-4">
                <button
                  onClick={() => toggleItemPacked(index)}
                  className="flex-shrink-0 mt-1"
                >
                  {item.isPacked ? (
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-400" />
                  )}
                </button>

                <div className="flex-1 grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">{item.ingredientName}</p>
                    <p className="text-sm text-gray-600">
                      Required: {item.requiredQuantity} {item.unit}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Expiry Date (if applicable)
                      </label>
                      <input
                        type="date"
                        value={item.expiryDate ? new Date(item.expiryDate).toISOString().split('T')[0] : ''}
                        onChange={(e) => updateItemField(index, 'expiryDate', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Quality Notes
                      </label>
                      <input
                        type="text"
                        value={item.qualityNotes || ''}
                        onChange={(e) => updateItemField(index, 'qualityNotes', e.target.value)}
                        placeholder="e.g., Fresh, good condition"
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold mb-3">Additional Notes</h3>
        <textarea
          value={checklist.notes || ''}
          onChange={(e) => setChecklist({ ...checklist, notes: e.target.value })}
          rows={3}
          placeholder="Add any special notes about this order..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="flex space-x-4">
        <button
          onClick={handleSave}
          disabled={saving || checklist.status === 'completed'}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          <Save className="h-5 w-5" />
          <span>{saving ? 'Saving...' : 'Save Progress'}</span>
        </button>
        
        <button
          onClick={handleComplete}
          disabled={saving || checklist.status === 'completed'}
          className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          <CheckCircle className="h-5 w-5" />
          <span>Complete & Mark as Packed</span>
        </button>
      </div>
    </div>
  );
}
