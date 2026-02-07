import MealKitCard from '@/components/customer/MealKitCard';
import dbConnect from '@/lib/db';
import { MealKit } from '@/lib/models/MealKit';

async function getAllMealKits() {
  try {
    await dbConnect();
    const mealKits = await MealKit.find({ isActive: true })
      .sort({ createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(mealKits));
  } catch (error) {
    console.error('Error fetching meal kits:', error);
    return [];
  }
}

export default async function MealKitsPage() {
  const mealKits = await getAllMealKits();

  return (
    <div className="min-h-screen bg-[#FFF8E7] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-[#0D5C63] mb-2">Dinner Meal Kits</h1>
          <p className="text-gray-600 text-lg">Choose from our selection of healthy, pre-portioned meal kits</p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button className="px-6 py-2 bg-[#0D5C63] text-white rounded-full font-bold">All</button>
          <button className="px-6 py-2 bg-white border-2 border-[#0D5C63] text-[#0D5C63] rounded-full hover:bg-[#0D5C63] hover:text-white transition font-bold">
            Vegetarian
          </button>
          <button className="px-6 py-2 bg-white border-2 border-[#0D5C63] text-[#0D5C63] rounded-full hover:bg-[#0D5C63] hover:text-white transition font-bold">
            Vegan
          </button>
          <button className="px-6 py-2 bg-white border-2 border-[#0D5C63] text-[#0D5C63] rounded-full hover:bg-[#0D5C63] hover:text-white transition font-bold">
            Gluten-Free
          </button>
        </div>

        {mealKits.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl">
            <p className="text-gray-600 text-lg mb-2">No meal kits available yet.</p>
            <p className="text-gray-500">Check back soon for delicious options!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealKits.map((kit: any) => (
              <MealKitCard
                key={kit._id}
                id={kit._id}
                name={kit.name}
                description={kit.description}
                price={kit.price}
                prepTime={kit.prepTime}
                images={kit.images}
                portionSize={kit.portionSize}
                dietaryTags={kit.dietaryTags}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
