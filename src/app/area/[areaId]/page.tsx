'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getAreaById, getClusterById, getKpisByArea, getArticlesByKpi } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ChevronRight, ArrowRight, BookOpen } from 'lucide-react';

export default function AreaPage() {
  const { areaId } = useParams<{ areaId: string }>();
  const { user } = useAuth();

  const area = getAreaById(areaId);
  const cluster = area ? getClusterById(area.clusterId) : null;
  const kpis = area ? getKpisByArea(areaId) : [];

  if (!area) {
    return (
      <AuthGuard>
        <AppLayout>
          <div className="text-center py-24">
            <div className="text-4xl mb-4">🐬</div>
            <p className="text-[#5A6275]">Instructional area not found.</p>
            <Link href="/dashboard" className="text-[#0072ce] font-semibold mt-2 block">← Back to Dashboard</Link>
          </div>
        </AppLayout>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6">
            <Link href="/dashboard" className="hover:text-[#0072ce] transition-colors">Dashboard</Link>
            <ChevronRight size={14} />
            <span className="text-[#1A1A2E] font-medium">{area.name}</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            {cluster && (
              <Badge variant="blue" className="mb-3">{cluster.emoji} {cluster.name}</Badge>
            )}
            <h1 className="text-4xl font-bold text-[#1A1A2E] mb-3">{area.name}</h1>
            <p className="text-[#5A6275] text-lg leading-relaxed max-w-2xl">{area.description}</p>
          </div>

          {/* KPI count */}
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6">
            <BookOpen size={16} />
            <span>{kpis.length} KPIs in this area — ordered by how often they appear in DECA roleplays</span>
          </div>

          {/* KPI Cards */}
          <div className="space-y-4">
            {kpis.map((kpi, idx) => {
              const kpiArticles = getArticlesByKpi(kpi.id);
              const latestArticle = kpiArticles[0];
              const unread = kpiArticles.filter(a => !user?.readArticleIds.includes(a.id)).length;

              return (
                <div
                  key={kpi.id}
                  className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)] hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl font-bold text-[#C8BFB5] leading-none shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-bold text-[#1A1A2E] leading-snug">{kpi.statement}</h3>
                        {unread > 0 && (
                          <span className="shrink-0 px-2 py-0.5 bg-[#0072ce] text-white rounded-full text-xs font-bold">
                            {unread} new
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-xs text-[#9AA1AF] mb-3">
                        <span>{kpiArticles.length} {kpiArticles.length === 1 ? 'article' : 'articles'}</span>
                        {latestArticle && (
                          <span className="truncate">Latest: <span className="text-[#5A6275]">{latestArticle.headline}</span></span>
                        )}
                      </div>
                      {kpiArticles.length === 0 && (
                        <p className="text-xs text-[#9AA1AF] mb-3">Content coming soon — check back soon 🐬</p>
                      )}
                      <Link href={`/kpi/${kpi.id}`}>
                        <Button size="sm" variant="secondary">
                          Explore <ArrowRight size={14} className="ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
