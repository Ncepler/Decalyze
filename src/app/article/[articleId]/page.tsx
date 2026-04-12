'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Button } from '@/components/ui/Button';
import { ChevronRight } from 'lucide-react';

export default function ArticlePage() {
  const { articleId } = useParams<{ articleId: string }>();

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6">
            <Link href="/dashboard" className="hover:text-[#0072ce] transition-colors">Dashboard</Link>
            <ChevronRight size={14} />
            <span className="text-[#1A1A2E] font-medium">Article</span>
          </div>

          <div className="text-center py-20">
            <div className="text-5xl mb-4">🐬</div>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Article viewer coming soon</h2>
            <p className="text-[#5A6275] mb-2">Article ID: {articleId}</p>
            <p className="text-[#5A6275] mb-6">
              {"Articles are being migrated to the new system. Full article content will be available soon."}
            </p>
            <Link href="/dashboard">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
