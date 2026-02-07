export default function HowItWorksPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">How DONOO Works</h1>
        <p className="text-xl text-gray-600 mb-12 text-center">
          Fresh ingredients, perfectly portioned, delivered to your door
        </p>

        <div className="space-y-12">
          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
              1
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">Choose Your Meals</h3>
              <p className="text-gray-600">
                Browse our selection of healthy meal kits. Each kit comes with pre-measured ingredients and easy-to-follow recipes.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
              2
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">We Prep & Pack</h3>
              <p className="text-gray-600">
                Our kitchen team carefully measures each ingredient to the exact quantity needed. Everything is quality-checked before packing.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
              3
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">Delivered to You</h3>
              <p className="text-gray-600">
                Your meal kits arrive fresh at your doorstep on your chosen delivery date. No shopping, no measuring, no hassle.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
              4
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">Cook & Enjoy</h3>
              <p className="text-gray-600">
                Follow the simple recipe card included in your kit. In 20-30 minutes, you'll have a delicious, nutritious meal ready to enjoy!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/meal-kits"
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition"
          >
            Start Ordering Now
          </a>
        </div>
      </div>
    </div>
  );
}
