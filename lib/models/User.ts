import mongoose, { Schema, Model } from 'mongoose';

export interface IUser {
  _id: mongoose.Types.ObjectId;
  email: string;
  password: string;
  name: string;
  role: 'customer' | 'admin' | 'kitchen';
  phone?: string;
  address?: string;
  createdAt: Date;
  lastLogin?: Date;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin', 'kitchen'], default: 'customer' },
  phone: String,
  address: String,
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
});

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
