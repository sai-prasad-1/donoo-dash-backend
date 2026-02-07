import mongoose, { Schema, Model } from 'mongoose';

export interface IIngredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface IMealKit {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  ingredients: IIngredient[];
  portionSize: number;
  prepTime: number;
  dietaryTags: string[];
  isActive: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const mealKitSchema = new Schema<IMealKit>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  images: [String],
  category: { type: String, required: true },
  ingredients: [{
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
  }],
  portionSize: { type: Number, required: true },
  prepTime: { type: Number, required: true },
  dietaryTags: [String],
  isActive: { type: Boolean, default: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const MealKit: Model<IMealKit> = mongoose.models.MealKit || mongoose.model<IMealKit>('MealKit', mealKitSchema);
