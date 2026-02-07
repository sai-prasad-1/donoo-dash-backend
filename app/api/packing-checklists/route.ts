import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import { PackingChecklist } from '@/lib/models/PackingChecklist';
import { Order } from '@/lib/models/Order';
import { Ingredient } from '@/lib/models/Ingredient';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user.role !== 'admin' && session.user.role !== 'kitchen')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const checklists = await PackingChecklist.find()
      .populate('orderId')
      .populate('kitchenUser', 'name')
      .sort({ createdAt: -1 });
    
    return NextResponse.json(checklists);
  } catch (error) {
    console.error('Error fetching checklists:', error);
    return NextResponse.json(
      { error: 'Failed to fetch checklists' },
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

    const { id, items, status, photos, notes } = await req.json();
    await dbConnect();

    const updateData: any = {};
    if (items) updateData.items = items;
    if (status) updateData.status = status;
    if (photos) updateData.photos = photos;
    if (notes !== undefined) updateData.notes = notes;
    if (!updateData.kitchenUser) updateData.kitchenUser = session.user.id;

    // If marking as completed, update order status and deduct inventory
    if (status === 'completed') {
      updateData.verifiedAt = new Date();
      
      const checklist = await PackingChecklist.findById(id).populate('orderId');
      if (checklist) {
        await Order.findByIdAndUpdate(checklist.orderId, { status: 'packed' });
        
        // Deduct ingredients from inventory
        for (const item of checklist.items) {
          await Ingredient.findOneAndUpdate(
            { name: item.ingredientName },
            { $inc: { stockQuantity: -item.requiredQuantity } }
          );
        }
      }
    }

    const checklist = await PackingChecklist.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!checklist) {
      return NextResponse.json({ error: 'Checklist not found' }, { status: 404 });
    }

    return NextResponse.json(checklist);
  } catch (error) {
    console.error('Error updating checklist:', error);
    return NextResponse.json(
      { error: 'Failed to update checklist' },
      { status: 500 }
    );
  }
}
