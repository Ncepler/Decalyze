'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AreaRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/areas');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center">
      <p className="text-[#5A6275]">Redirecting to My Areas...</p>
    </div>
  );
}
