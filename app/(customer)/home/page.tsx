import Link from 'next/link';
import { ChefHat, Clock, Leaf, ShieldCheck } from 'lucide-react';
import dbConnect from '@/lib/db';
import { MealKit } from '@/lib/models/MealKit';

async function getFeaturedMealKits() {
  try {
    await dbConnect();
    const mealKits = await MealKit.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(4)
      .lean();
    return JSON.parse(JSON.stringify(mealKits));
  } catch (error) {
    console.error('Error fetching meal kits:', error);
    return [];
  }
}

export default async function HomePage() {
  const featuredMealKits = await getFeaturedMealKits();

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Hero Section */}
      <section className="bg-[#FFF8E7] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#0D5C63] mb-6 leading-tight">
                Ready to cook<br />
                <span className="text-[#0D5C63]">dinner meal kits</span><br />
                delivered to your<br />
                home
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Pre-portioned ingredients, perfectly measured. Just cook and enjoy delicious, nutritious meals at home.
              </p>
              <button className="bg-[#FFD93D] text-[#0D5C63] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#F5C518] transition shadow-lg">
                Buy Now
              </button>
            </div>
            <div className="relative">
              <div className="bg-[#FFD93D] rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6">
                  <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                    <ChefHat className="h-32 w-32 text-gray-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meal Kits Section */}
      <section className="py-16 px-4 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0D5C63] mb-4">Dinner Meal Kits</h2>
          <p className="text-gray-600 mb-12">With our meal kits, spend less time prepping and more time cooking</p>
          
          {featuredMealKits.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No meal kits available yet.</p>
              <p className="text-sm text-gray-500">Check back soon for delicious options!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredMealKits.map((kit: any) => (
                <Link
                  key={kit._id}
                  href={`/meal-kits/${kit._id}`}
                  className="group"
                >
                  <div className="bg-[#0D5C63] rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all">
                    <div className="aspect-square bg-white rounded-2xl mb-4 overflow-hidden">
                      {kit.images?.[0] ? (
                        <img
                          src={kit.images[0]}
                          alt={kit.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ChefHat className="h-24 w-24 text-gray-300" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-xl text-white mb-2">{kit.name}</h3>
                    <p className="text-gray-300 text-sm mb-3 line-clamp-2">{kit.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#FFD93D] font-bold text-2xl">${kit.price}</span>
                      <button className="bg-[#FFD93D] text-[#0D5C63] px-6 py-2 rounded-full text-sm font-bold hover:bg-[#F5C518] transition">
                        Order Now
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold text-[#0D5C63] mb-8 leading-tight">
                How<br />
                Donoo<br />
                meal kits<br />
                work
              </h2>
            </div>
            <div className="space-y-4">
              <div className="bg-[#FFD93D] rounded-2xl p-6 flex items-center justify-between hover:bg-[#F5C518] transition cursor-pointer">
                <span className="text-[#0D5C63] font-bold text-xl">Choose your dinner</span>
                <span className="text-[#0D5C63] text-2xl font-bold">→</span>
              </div>
              <div className="bg-[#FFD93D] rounded-2xl p-6 flex items-center justify-between hover:bg-[#F5C518] transition cursor-pointer">
                <span className="text-[#0D5C63] font-bold text-xl">Get your pre-portioned cook meal kit</span>
                <span className="text-[#0D5C63] text-2xl font-bold">→</span>
              </div>
              <div className="bg-[#FFD93D] rounded-2xl p-6 flex items-center justify-between hover:bg-[#F5C518] transition cursor-pointer">
                <span className="text-[#0D5C63] font-bold text-xl">Cook it in 30 minutes</span>
                <span className="text-[#0D5C63] text-2xl font-bold">→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-[#FFD93D] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-4xl font-bold text-[#0D5C63] mb-2">donoo</h2>
              <p className="text-[#0D5C63] text-sm">
                1% for people who don't want to cut<br />
                vegies, organise ingredients, plan<br />
                menus, etc.
              </p>
            </div>
            <div className="text-right">
              <p className="text-[#0D5C63] font-bold mb-2">GET IN<br />TOUCH</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
