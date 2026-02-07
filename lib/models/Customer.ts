import mongoose, { Schema, Model } from 'mongoose';

export interface ICustomer {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  orderHistory: mongoose.Types.ObjectId[];
  totalSpent: number;
  preferences: string[];
  subscriptionStatus: 'active' | 'paused' | 'inactive';
  loyaltyPoints: number;
  tags: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const customerSchema = new Schema<ICustomer>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  orderHistory: [{ type: Schema.Types.ObjectId, ref: 'Order' }],
  totalSpent: { type: Number, default: 0 },
  preferences: [String],
  subscriptionStatus: { 
    type: String, 
    enum: ['active', 'paused', 'inactive'],
    default: 'inactive' 
  },
  loyaltyPoints: { type: Number, default: 0 },
  tags: [String],
  notes: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Customer: Model<ICustomer> = mongoose.models.Customer || mongoose.model<ICustomer>('Customer', customerSchema);
