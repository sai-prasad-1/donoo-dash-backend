/**
 * Seed script to populate the database with sample data
 * Run with: bun run seed
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Load environment variables
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/donoo';

console.log('🔗 Using MongoDB URI:', MONGODB_URI.replace(/:[^:@]+@/, ':****@')); // Hide password in logs

// Define schemas
const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  name: String,
  role: String,
  phone: String,
  createdAt: { type: Date, default: Date.now },
});

const ingredientSchema = new mongoose.Schema({
  name: String,
  unit: String,
  stockQuantity: Number,
  reorderLevel: Number,
  supplier: String,
  expiryTracking: Boolean,
  costPerUnit: Number,
  createdAt: { type: Date, default: Date.now },
});

const mealKitSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  images: [String],
  category: String,
  ingredients: [{
    name: String,
    quantity: Number,
    unit: String,
  }],
  portionSize: Number,
  prepTime: Number,
  dietaryTags: [String],
  isActive: Boolean,
  createdBy: mongoose.Schema.Types.ObjectId,
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Ingredient = mongoose.models.Ingredient || mongoose.model('Ingredient', ingredientSchema);
const MealKit = mongoose.models.MealKit || mongoose.model('MealKit', mealKitSchema);

async function seed() {
  try {
    console.log('🌱 Starting database seed...\n');
    
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Ingredient.deleteMany({});
    await MealKit.deleteMany({});
    console.log('✅ Cleared existing data\n');

    // Create admin user
    console.log('👤 Creating users...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      email: 'admin@donoo.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
      phone: '+1234567890',
    });
    console.log('   ✓ Admin user created (admin@donoo.com / admin123)');

    // Create kitchen user
    const kitchenPassword = await bcrypt.hash('kitchen123', 10);
    await User.create({
      email: 'kitchen@donoo.com',
      password: kitchenPassword,
      name: 'Kitchen Staff',
      role: 'kitchen',
    });
    console.log('   ✓ Kitchen user created (kitchen@donoo.com / kitchen123)');

    // Create customer user
    const customerPassword = await bcrypt.hash('customer123', 10);
    await User.create({
      email: 'customer@donoo.com',
      password: customerPassword,
      name: 'John Doe',
      role: 'customer',
      phone: '+1987654321',
    });
    console.log('   ✓ Customer user created (customer@donoo.com / customer123)\n');

    // Create sample ingredients
    console.log('🥗 Creating ingredients...');
    const ingredients = [
      { name: 'Chicken Breast', unit: 'g', stockQuantity: 5000, reorderLevel: 1000, supplier: 'Fresh Farms', expiryTracking: true, costPerUnit: 0.01 },
      { name: 'Lettuce', unit: 'g', stockQuantity: 3000, reorderLevel: 500, supplier: 'Green Valley', expiryTracking: true, costPerUnit: 0.005 },
      { name: 'Tomatoes', unit: 'g', stockQuantity: 2500, reorderLevel: 500, supplier: 'Garden Fresh', expiryTracking: true, costPerUnit: 0.008 },
      { name: 'Tortilla Wraps', unit: 'pieces', stockQuantity: 200, reorderLevel: 50, supplier: 'Bread Co', expiryTracking: false, costPerUnit: 0.5 },
      { name: 'Cheddar Cheese', unit: 'g', stockQuantity: 2000, reorderLevel: 400, supplier: 'Dairy Delight', expiryTracking: true, costPerUnit: 0.015 },
      { name: 'Brown Rice', unit: 'g', stockQuantity: 10000, reorderLevel: 2000, supplier: 'Grain Hub', expiryTracking: false, costPerUnit: 0.003 },
      { name: 'Broccoli', unit: 'g', stockQuantity: 1500, reorderLevel: 300, supplier: 'Green Valley', expiryTracking: true, costPerUnit: 0.007 },
      { name: 'Olive Oil', unit: 'ml', stockQuantity: 5000, reorderLevel: 1000, supplier: 'Mediterranean Co', expiryTracking: false, costPerUnit: 0.02 },
      { name: 'Garlic', unit: 'g', stockQuantity: 500, reorderLevel: 100, supplier: 'Spice Market', expiryTracking: false, costPerUnit: 0.01 },
      { name: 'Bell Peppers', unit: 'g', stockQuantity: 2000, reorderLevel: 400, supplier: 'Garden Fresh', expiryTracking: true, costPerUnit: 0.009 },
    ];

    await Ingredient.insertMany(ingredients);
    console.log(`   ✓ Created ${ingredients.length} ingredients\n`);

    // Create sample meal kits
    console.log('🍱 Creating meal kits...');
    const mealKits = [
      {
        name: 'Grilled Chicken Wrap',
        description: 'A delicious wrap filled with grilled chicken, fresh lettuce, tomatoes, and cheddar cheese. Perfect for a healthy lunch or dinner.',
        price: 12.99,
        category: 'Wraps',
        ingredients: [
          { name: 'Chicken Breast', quantity: 150, unit: 'g' },
          { name: 'Lettuce', quantity: 50, unit: 'g' },
          { name: 'Tomatoes', quantity: 80, unit: 'g' },
          { name: 'Tortilla Wraps', quantity: 2, unit: 'pieces' },
          { name: 'Cheddar Cheese', quantity: 40, unit: 'g' },
        ],
        portionSize: 2,
        prepTime: 20,
        dietaryTags: ['High-Protein', 'Low-Carb'],
        isActive: true,
        createdBy: adminUser._id,
        images: [],
      },
      {
        name: 'Chicken & Broccoli Bowl',
        description: 'Tender grilled chicken served over nutritious brown rice with steamed broccoli and garlic seasoning.',
        price: 14.99,
        category: 'Bowls',
        ingredients: [
          { name: 'Chicken Breast', quantity: 200, unit: 'g' },
          { name: 'Brown Rice', quantity: 150, unit: 'g' },
          { name: 'Broccoli', quantity: 120, unit: 'g' },
          { name: 'Garlic', quantity: 10, unit: 'g' },
          { name: 'Olive Oil', quantity: 15, unit: 'ml' },
        ],
        portionSize: 2,
        prepTime: 25,
        dietaryTags: ['Gluten-Free', 'High-Protein', 'Healthy'],
        isActive: true,
        createdBy: adminUser._id,
        images: [],
      },
      {
        name: 'Mediterranean Chicken Bowl',
        description: 'Mediterranean-inspired bowl with seasoned chicken, bell peppers, and aromatic herbs over fluffy rice.',
        price: 15.99,
        category: 'Bowls',
        ingredients: [
          { name: 'Chicken Breast', quantity: 180, unit: 'g' },
          { name: 'Brown Rice', quantity: 150, unit: 'g' },
          { name: 'Bell Peppers', quantity: 100, unit: 'g' },
          { name: 'Tomatoes', quantity: 60, unit: 'g' },
          { name: 'Olive Oil', quantity: 20, unit: 'ml' },
          { name: 'Garlic', quantity: 8, unit: 'g' },
        ],
        portionSize: 2,
        prepTime: 30,
        dietaryTags: ['Mediterranean', 'Gluten-Free', 'Healthy'],
        isActive: true,
        createdBy: adminUser._id,
        images: [],
      },
      {
        name: 'Garden Fresh Salad Wrap',
        description: 'Light and refreshing wrap packed with crisp vegetables, cheese, and a touch of olive oil dressing.',
        price: 10.99,
        category: 'Wraps',
        ingredients: [
          { name: 'Lettuce', quantity: 100, unit: 'g' },
          { name: 'Tomatoes', quantity: 80, unit: 'g' },
          { name: 'Bell Peppers', quantity: 60, unit: 'g' },
          { name: 'Tortilla Wraps', quantity: 2, unit: 'pieces' },
          { name: 'Cheddar Cheese', quantity: 50, unit: 'g' },
          { name: 'Olive Oil', quantity: 10, unit: 'ml' },
        ],
        portionSize: 2,
        prepTime: 15,
        dietaryTags: ['Vegetarian', 'Quick', 'Healthy'],
        isActive: true,
        createdBy: adminUser._id,
        images: [],
      },
    ];

    await MealKit.insertMany(mealKits);
    console.log(`   ✓ Created ${mealKits.length} meal kits\n`);

    console.log('✅ Seeding completed successfully!\n');
    console.log('═══════════════════════════════════════');
    console.log('📋 Test Accounts:');
    console.log('═══════════════════════════════════════');
    console.log('👨‍💼 Admin:    admin@donoo.com / admin123');
    console.log('👨‍🍳 Kitchen:  kitchen@donoo.com / kitchen123');
    console.log('👤 Customer: customer@donoo.com / customer123');
    console.log('═══════════════════════════════════════\n');

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
