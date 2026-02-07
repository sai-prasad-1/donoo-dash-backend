import mongoose, { Schema, Model } from 'mongoose';

export interface IOrderItem {
  mealKitId: mongoose.Types.ObjectId;
  mealKitName: string;
  quantity: number;
  price: number;
}

export interface IOrder {
  _id: mongoose.Types.ObjectId;
  orderId: string;
  customer: mongoose.Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'packed' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  deliveryDate: Date;
  orderDate: Date;
  subscription: boolean;
  subscriptionFrequency?: 'weekly' | 'biweekly' | 'monthly';
  notes?: string;
}

const orderSchema = new Schema<IOrder>({
  orderId: { type: String, required: true, unique: true },
  customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    mealKitId: { type: Schema.Types.ObjectId, ref: 'MealKit', required: true },
    mealKitName: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
  }],
  totalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'preparing', 'packed', 'delivered', 'cancelled'],
    default: 'pending' 
  },
  deliveryAddress: { type: String, required: true },
  deliveryDate: { type: Date, required: true },
  orderDate: { type: Date, default: Date.now },
  subscription: { type: Boolean, default: false },
  subscriptionFrequency: { 
    type: String, 
    enum: ['weekly', 'biweekly', 'monthly'] 
  },
  notes: String,
});

export const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', orderSchema);
