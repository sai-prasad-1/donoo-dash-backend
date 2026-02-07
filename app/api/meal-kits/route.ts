import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/db';
import { MealKit } from '@/lib/models/MealKit';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const mealKits = await MealKit.find({ isActive: true }).sort({ createdAt: -1 });
    return NextResponse.json(mealKits);
  } catch (error) {
    console.error('Error fetching meal kits:', error);
    return NextResponse.json(
      { error: 'Failed to fetch meal kits' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await req.json();
    await dbConnect();

    const mealKit = await MealKit.create({
      ...data,
      createdBy: session.user.id,
    });

    return NextResponse.json(mealKit, { status: 201 });
  } catch (error) {
    console.error('Error creating meal kit:', error);
    return NextResponse.json(
      { error: 'Failed to create meal kit' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id, ...updates } = await req.json();
    await dbConnect();

    const mealKit = await MealKit.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: new Date() },
      { new: true }
    );

    if (!mealKit) {
      return NextResponse.json({ error: 'Meal kit not found' }, { status: 404 });
    }

    return NextResponse.json(mealKit);
  } catch (error) {
    console.error('Error updating meal kit:', error);
    return NextResponse.json(
      { error: 'Failed to update meal kit' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    await dbConnect();

    // Soft delete by marking as inactive
    const mealKit = await MealKit.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!mealKit) {
      return NextResponse.json({ error: 'Meal kit not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Meal kit deleted successfully' });
  } catch (error) {
    console.error('Error deleting meal kit:', error);
    return NextResponse.json(
      { error: 'Failed to delete meal kit' },
      { status: 500 }
    );
  }
}
