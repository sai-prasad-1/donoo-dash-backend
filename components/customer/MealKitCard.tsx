'use client';

import Link from 'next/link';
import { ChefHat, Clock } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';

interface MealKitCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  prepTime: number;
  images?: string[];
  portionSize: number;
  dietaryTags?: string[];
}

export default function MealKitCard({
  id,
  name,
  description,
  price,
  prepTime,
  images,
  portionSize,
  dietaryTags,
}: MealKitCardProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id,
      name,
      price,
      quantity,
      image: images?.[0],
    });
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 2000);
  };

  return (
    <div className="bg-[#0D5C63] rounded-3xl shadow-lg hover:shadow-xl transition overflow-hidden group relative">
      <Link href={`/meal-kits/${id}`}>
        <div className="aspect-square bg-white rounded-2xl m-4 overflow-hidden">
          {images?.[0] ? (
            <img
              src={images[0]}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ChefHat className="h-20 w-20 text-gray-400" />
            </div>
          )}
        </div>
        <div className="px-6 pb-4">
          <h3 className="font-bold text-xl text-white mb-2">{name}</h3>
          <p className="text-gray-300 text-sm mb-3 line-clamp-2">{description}</p>
          
          {dietaryTags && dietaryTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {dietaryTags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs bg-[#FFD93D] text-[#0D5C63] px-2 py-1 rounded-full font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            <span className="text-[#FFD93D] font-bold text-2xl">${price}</span>
            <div className="flex items-center text-gray-300 text-sm space-x-3">
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {prepTime}m
              </span>
              <span>{portionSize} serving{portionSize > 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="px-6 pb-6 flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center bg-white rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 hover:bg-gray-100 text-[#0D5C63] font-bold"
          >
            -
          </button>
          <span className="px-3 py-2 border-x text-[#0D5C63] font-bold">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-2 hover:bg-gray-100 text-[#0D5C63] font-bold"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-[#FFD93D] text-[#0D5C63] py-2 rounded-full hover:bg-[#F5C518] transition font-bold"
        >
          Add to Cart
        </button>
      </div>

      {showAddedMessage && (
        <div className="absolute top-4 right-4 bg-[#FFD93D] text-[#0D5C63] px-4 py-2 rounded-full shadow-lg font-bold">
          Added to cart!
        </div>
      )}
    </div>
  );
}
