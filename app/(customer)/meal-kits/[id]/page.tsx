import { notFound } from 'next/navigation';
import dbConnect from '@/lib/db';
import { MealKit } from '@/lib/models/MealKit';
import MealKitDetailClient from './MealKitDetailClient';

async function getMealKit(id: string) {
  await dbConnect();
  const mealKit = await MealKit.findById(id).lean();
  if (!mealKit) return null;
  return JSON.parse(JSON.stringify(mealKit));
}

export default async function MealKitDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mealKit = await getMealKit(id);

  if (!mealKit) {
    notFound();
  }

  return <MealKitDetailClient mealKit={mealKit} />;
}
