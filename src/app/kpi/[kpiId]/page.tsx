'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Button } from '@/components/ui/Button';
import { ChevronRight } from 'lucide-react';

export default function KpiPage() {
  const { kpiId } = useParams<{ kpiId: string }>();

  const displayName = kpiId
    ? kpiId.replace('kpi-', '').replace(/-/g, ' ')
    : 'KPI';

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6">
            <Link href="/areas" className="hover:text-[#0072ce] transition-colors">My Areas</Link>
            <ChevronRight size={14} />
            <span className="text-[#1A1A2E] font-medium capitalize">{displayName}</span>
          </div>

          <h1 className="text-3xl font-bold text-[#1A1A2E] mb-4 capitalize">{displayName}</h1>

          <div className="text-center py-20">
            <div className="text-5xl mb-4">🐬</div>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Articles for this KPI coming soon</h2>
            <p className="text-[#5A6275] mb-6">
              {"We're adding articles mapped to each KPI. Check back soon!"}
            </p>
            <Link href="/areas">
              <Button>Browse My Areas</Button>
            </Link>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
