'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Button } from '@/components/ui/Button';

export default function SavedPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-2">Your Saved Articles</h1>
            <p className="text-[#5A6275]">
              {user.savedArticleIds.length} {user.savedArticleIds.length === 1 ? 'article' : 'articles'} saved.
            </p>
          </div>

          <div className="text-center py-20">
            <div className="text-5xl mb-4">🐬</div>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">Articles coming soon</h2>
            <p className="text-[#5A6275] mb-6">
              {"Articles are being added to the platform. Once they're live, your saved articles will appear here."}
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
