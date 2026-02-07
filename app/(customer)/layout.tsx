import { ReactNode } from 'react';
import Navbar from '@/components/customer/Navbar';

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <Navbar />
      {children}
    </div>
  );
}
