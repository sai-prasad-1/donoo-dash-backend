'use client';

import { Check } from 'lucide-react';

const statusSteps = [
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'packed', label: 'Packed' },
  { key: 'delivered', label: 'Delivered' },
];

export default function OrderStatusTimeline({ status }: { status: string }) {
  const currentIndex = statusSteps.findIndex((step) => step.key === status);

  return (
    <div className="relative pt-4">
      <div className="flex justify-between items-center">
        {statusSteps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.key} className="flex-1 flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-[#0D5C63] text-white scale-110'
                    : 'bg-gray-200 text-gray-400'
                } ${isCurrent ? 'ring-4 ring-[#FFD93D] ring-opacity-50' : ''}`}
              >
                {isCompleted && <Check className="h-5 w-5" />}
              </div>
              <span
                className={`text-xs mt-2 text-center font-medium ${
                  isCompleted ? 'text-[#0D5C63]' : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>

              {index < statusSteps.length - 1 && (
                <div
                  className={`absolute top-5 left-1/2 w-full h-1 transition-all ${
                    index < currentIndex ? 'bg-[#0D5C63]' : 'bg-gray-200'
                  }`}
                  style={{ transform: 'translateY(-50%)' }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
