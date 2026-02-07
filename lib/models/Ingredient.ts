import mongoose, { Schema, Model } from 'mongoose';

export interface IIngredientMaster {
  _id: mongoose.Types.ObjectId;
  name: string;
  unit: string;
  stockQuantity: number;
  reorderLevel: number;
  supplier?: string;
  expiryTracking: boolean;
  costPerUnit: number;
  createdAt: Date;
  updatedAt: Date;
}

const ingredientSchema = new Schema<IIngredientMaster>({
  name: { type: String, required: true, unique: true },
  unit: { type: String, required: true },
  stockQuantity: { type: Number, required: true, default: 0 },
  reorderLevel: { type: Number, required: true, default: 10 },
  supplier: String,
  expiryTracking: { type: Boolean, default: false },
  costPerUnit: { type: Number, required: true, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Ingredient: Model<IIngredientMaster> = mongoose.models.Ingredient || mongoose.model<IIngredientMaster>('Ingredient', ingredientSchema);
