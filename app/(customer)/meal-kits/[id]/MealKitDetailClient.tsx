'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChefHat, Clock, Users, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';

export default function MealKitDetailClient({ mealKit }: { mealKit: any }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleAddToCart = () => {
    addItem({
      id: mealKit._id,
      name: mealKit.name,
      price: mealKit.price,
      quantity,
      image: mealKit.images?.[0],
    });
    router.push('/cart');
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/meal-kits"
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Meal Kits
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-square bg-gray-200 rounded-2xl overflow-hidden mb-4">
              {mealKit.images?.[selectedImage] ? (
                <img
                  src={mealKit.images[selectedImage]}
                  alt={mealKit.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ChefHat className="h-32 w-32 text-gray-400" />
                </div>
              )}
            </div>
            {mealKit.images && mealKit.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {mealKit.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 ${
                      selectedImage === idx ? 'border-green-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt={`${mealKit.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{mealKit.name}</h1>
            
            <div className="flex items-center space-x-4 mb-6 text-gray-600">
              <span className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                {mealKit.prepTime} min
              </span>
              <span className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                {mealKit.portionSize} serving{mealKit.portionSize > 1 ? 's' : ''}
              </span>
            </div>

            {mealKit.dietaryTags && mealKit.dietaryTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {mealKit.dietaryTags.map((tag: string) => (
                  <span key={tag} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <p className="text-gray-700 text-lg mb-8 leading-relaxed">{mealKit.description}</p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h2 className="font-semibold text-lg mb-4">Ingredients Included</h2>
              <ul className="space-y-2">
                {mealKit.ingredients.map((ingredient: any, idx: number) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                    {ingredient.name} - {ingredient.quantity} {ingredient.unit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-8">
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-bold text-green-600">${mealKit.price}</span>
                <span className="text-gray-600">per kit</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <label className="font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition"
              >
                Add to Cart - ${(mealKit.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
