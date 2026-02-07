import { redirect } from 'next/navigation';

export default function Home() {
  // This will be handled by middleware
  // Redirect as fallback
  redirect('/home');
}
