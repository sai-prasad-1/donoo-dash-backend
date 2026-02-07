import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import { Order } from '@/lib/models/Order';
import { Customer } from '@/lib/models/Customer';
import { PackingChecklist } from '@/lib/models/PackingChecklist';
import { MealKit } from '@/lib/models/MealKit';

// Generate unique order ID
function generateOrderId() {
  const prefix = 'ORD';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await req.json();
    await dbConnect();

    // Create order
    const order = await Order.create({
      orderId: generateOrderId(),
      customer: session.user.id,
      items: data.items,
      totalAmount: data.totalAmount,
      deliveryAddress: data.deliveryAddress,
      deliveryDate: data.deliveryDate,
      subscription: data.subscription || false,
      subscriptionFrequency: data.subscriptionFrequency,
      notes: data.notes,
      status: 'pending',
    });

    // Update customer profile
    await Customer.findOneAndUpdate(
      { userId: session.user.id },
      {
        $push: { orderHistory: order._id },
        $inc: { totalSpent: data.totalAmount },
      },
      { upsert: true }
    );

    // Create packing checklist
    const checklistItems = [];
    for (const item of data.items) {
      const mealKit = await MealKit.findById(item.mealKitId);
      if (mealKit) {
        for (const ingredient of mealKit.ingredients) {
          checklistItems.push({
            ingredientName: ingredient.name,
            requiredQuantity: ingredient.quantity * item.quantity,
            unit: ingredient.unit,
            isPacked: false,
          });
        }
      }
    }

    await PackingChecklist.create({
      orderId: order._id,
      items: checklistItems,
      status: 'pending',
    });

    return NextResponse.json(
      { message: 'Order placed successfully', orderId: order.orderId, _id: order._id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    let orders;
    if (session.user.role === 'admin' || session.user.role === 'kitchen') {
      orders = await Order.find().sort({ orderDate: -1 }).populate('customer', 'name email');
    } else {
      orders = await Order.find({ customer: session.user.id }).sort({ orderDate: -1 });
    }

    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user.role !== 'admin' && session.user.role !== 'kitchen')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { orderId, status } = await req.json();
    await dbConnect();

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json(
      { error: 'Failed to update order' },
      { status: 500 }
    );
  }
}
