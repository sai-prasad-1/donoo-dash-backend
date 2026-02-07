import mongoose, { Schema, Model } from 'mongoose';

export interface IChecklistItem {
  ingredientName: string;
  requiredQuantity: number;
  unit: string;
  isPacked: boolean;
  expiryDate?: Date;
  qualityNotes?: string;
  photoUrl?: string;
}

export interface IPackingChecklist {
  _id: mongoose.Types.ObjectId;
  orderId: mongoose.Types.ObjectId;
  kitchenUser?: mongoose.Types.ObjectId;
  status: 'pending' | 'in-progress' | 'completed';
  items: IChecklistItem[];
  photos: string[];
  verifiedAt?: Date;
  notes?: string;
  createdAt: Date;
}

const packingChecklistSchema = new Schema<IPackingChecklist>({
  orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
  kitchenUser: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending' 
  },
  items: [{
    ingredientName: { type: String, required: true },
    requiredQuantity: { type: Number, required: true },
    unit: { type: String, required: true },
    isPacked: { type: Boolean, default: false },
    expiryDate: Date,
    qualityNotes: String,
    photoUrl: String,
  }],
  photos: [String],
  verifiedAt: Date,
  notes: String,
  createdAt: { type: Date, default: Date.now },
});

export const PackingChecklist: Model<IPackingChecklist> = mongoose.models.PackingChecklist || mongoose.model<IPackingChecklist>('PackingChecklist', packingChecklistSchema);
