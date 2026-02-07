'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ChefHat } from 'lucide-react';

export default function MealKitsPage() {
  const [mealKits, setMealKits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingKit, setEditingKit] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    portionSize: '2',
    prepTime: '',
    dietaryTags: '',
    ingredients: [{ name: '', quantity: '', unit: '' }],
  });

  useEffect(() => {
    fetchMealKits();
  }, []);

  const fetchMealKits = async () => {
    try {
      console.log('Fetching meal kits...');
      const response = await fetch('/api/meal-kits');
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Meal kits data:', data);
      setMealKits(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching meal kits:', error);
      setMealKits([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      portionSize: parseInt(formData.portionSize),
      prepTime: parseInt(formData.prepTime),
      dietaryTags: formData.dietaryTags.split(',').map(t => t.trim()).filter(Boolean),
      ingredients: formData.ingredients.map(ing => ({
        ...ing,
        quantity: parseFloat(ing.quantity),
      })),
    };

    try {
      const url = editingKit ? '/api/meal-kits' : '/api/meal-kits';
      const method = editingKit ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingKit ? { id: editingKit._id, ...payload } : payload),
      });

      if (response.ok) {
        fetchMealKits();
        resetForm();
      }
    } catch (error) {
      console.error('Error saving meal kit:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this meal kit?')) return;

    try {
      const response = await fetch(`/api/meal-kits?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        fetchMealKits();
      }
    } catch (error) {
      console.error('Error deleting meal kit:', error);
    }
  };

  const handleEdit = (kit: any) => {
    setEditingKit(kit);
    setFormData({
      name: kit.name,
      description: kit.description,
      price: kit.price.toString(),
      category: kit.category,
      portionSize: kit.portionSize.toString(),
      prepTime: kit.prepTime.toString(),
      dietaryTags: kit.dietaryTags?.join(', ') || '',
      ingredients: kit.ingredients.length > 0 ? kit.ingredients : [{ name: '', quantity: '', unit: '' }],
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      portionSize: '2',
      prepTime: '',
      dietaryTags: '',
      ingredients: [{ name: '', quantity: '', unit: '' }],
    });
    setEditingKit(null);
    setShowForm(false);
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: '', quantity: '', unit: '' }],
    });
  };

  const removeIngredient = (index: number) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter((_, i) => i !== index),
    });
  };

  const updateIngredient = (index: number, field: string, value: string) => {
    const updated = [...formData.ingredients];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, ingredients: updated });
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Meal Kits</h1>
        <div className="text-center py-12 bg-white rounded-xl">
          <p className="text-gray-600">Loading meal kits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Meal Kits</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-700 transition"
        >
          <Plus className="h-5 w-5" />
          <span>Add Meal Kit</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingKit ? 'Edit Meal Kit' : 'Create New Meal Kit'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <input
                  type="text"
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., Wraps, Bowls, Salads"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Portion Size *</label>
                <input
                  type="number"
                  required
                  value={formData.portionSize}
                  onChange={(e) => setFormData({ ...formData, portionSize: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prep Time (min) *</label>
                <input
                  type="number"
                  required
                  value={formData.prepTime}
                  onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dietary Tags (comma-separated)
              </label>
              <input
                type="text"
                value={formData.dietaryTags}
                onChange={(e) => setFormData({ ...formData, dietaryTags: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="e.g., Vegetarian, Gluten-Free, High-Protein"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Ingredients *</label>
                <button
                  type="button"
                  onClick={addIngredient}
                  className="text-green-600 text-sm hover:text-green-700"
                >
                  + Add Ingredient
                </button>
              </div>
              <div className="space-y-2">
                {formData.ingredients.map((ing, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={ing.name}
                      onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                    <input
                      type="number"
                      required
                      step="0.01"
                      placeholder="Quantity"
                      value={ing.quantity}
                      onChange={(e) => updateIngredient(index, 'quantity', e.target.value)}
                      className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Unit"
                      value={ing.unit}
                      onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                      className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                    {formData.ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeIngredient(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
              >
                {editingKit ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mealKits.map((kit) => (
          <div key={kit._id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="aspect-square bg-gray-200 flex items-center justify-center">
              {kit.images?.[0] ? (
                <img src={kit.images[0]} alt={kit.name} className="w-full h-full object-cover" />
              ) : (
                <ChefHat className="h-20 w-20 text-gray-400" />
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{kit.name}</h3>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">{kit.description}</p>
              <div className="flex items-center justify-between mb-3">
                <span className="text-green-600 font-bold text-xl">${kit.price}</span>
                <span className="text-gray-500 text-sm">{kit.prepTime}min | {kit.portionSize} servings</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(kit)}
                  className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center space-x-1"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(kit._id)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition flex items-center justify-center space-x-1"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mealKits.length === 0 && !showForm && (
        <div className="text-center py-12 bg-white rounded-xl">
          <ChefHat className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-2">No meal kits yet</p>
          <p className="text-gray-500 text-sm mb-4">
            Create your first meal kit to get started!
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Create Meal Kit
          </button>
        </div>
      )}
    </div>
  );
}
