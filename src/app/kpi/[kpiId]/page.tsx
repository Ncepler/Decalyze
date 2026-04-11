'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getKpiById, getAreaById, getClusterById, getArticlesByKpi } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ChevronRight, Bookmark, ExternalLink, ArrowUpDown } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function KpiPage() {
  const { kpiId } = useParams<{ kpiId: string }>();
  const { user, saveArticle, unsaveArticle } = useAuth();
  const [sortBy, setSortBy] = useState<'recent' | 'relevant'>('recent');

  const kpi = getKpiById(kpiId);
  const area = kpi ? getAreaById(kpi.instructionalAreaId) : null;
  const cluster = kpi ? getClusterById(kpi.clusterId) : null;
  const articles = kpi ? getArticlesByKpi(kpiId) : [];

  const sorted = sortBy === 'relevant'
    ? [...articles].sort((a, b) => {
        // "most relevant" = number of highlights for this KPI
        const aCount = a.highlights.filter(h => h.kpiId === kpiId).length;
        const bCount = b.highlights.filter(h => h.kpiId === kpiId).length;
        return bCount - aCount;
      })
    : articles;

  const isSaved = (id: string) => user?.savedArticleIds.includes(id) || false;

  if (!kpi) {
    return (
      <AuthGuard>
        <AppLayout>
          <div className="text-center py-24">
            <div className="text-4xl mb-4">🐬</div>
            <p className="text-[#5A6275]">KPI not found.</p>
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
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6 flex-wrap">
            <Link href="/dashboard" className="hover:text-[#0072ce] transition-colors">Dashboard</Link>
            <ChevronRight size={14} />
            {area && (
              <>
                <Link href={`/area/${area.id}`} className="hover:text-[#0072ce] transition-colors">{area.name}</Link>
                <ChevronRight size={14} />
              </>
            )}
            <span className="text-[#1A1A2E] font-medium truncate max-w-xs">{kpi.statement.slice(0, 40)}...</span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              {cluster && <Badge variant="blue">{cluster.emoji} {cluster.name}</Badge>}
              {area && <Badge variant="gray">{area.name}</Badge>}
            </div>
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-4 leading-snug">{kpi.statement}</h1>
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
              <p className="text-xs font-bold text-[#0072ce] uppercase tracking-wide mb-2">What this means for DECA</p>
              <p className="text-[#5A6275] leading-relaxed">{kpi.plainExplanation}</p>
            </div>
          </div>

          {/* Articles */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#1A1A2E]">
                {articles.length} {articles.length === 1 ? 'Article' : 'Articles'}
              </h2>
              {articles.length > 1 && (
                <button
                  onClick={() => setSortBy(s => s === 'recent' ? 'relevant' : 'recent')}
                  className="flex items-center gap-1.5 text-sm text-[#5A6275] hover:text-[#0072ce] transition-colors font-medium"
                >
                  <ArrowUpDown size={14} />
                  {sortBy === 'recent' ? 'Most Recent' : 'Most Relevant'}
                </button>
              )}
            </div>

            {sorted.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-4xl mb-3">🐬</div>
                <p className="font-semibold text-[#1A1A2E] mb-1">Content coming soon</p>
                <p className="text-sm text-[#5A6275]">{"Our team is working on curating articles for this KPI. Check back soon!"}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sorted.map(article => {
                  const highlight = article.highlights.find(h => h.kpiId === kpiId) || article.highlights[0];
                  const saved = isSaved(article.id);
                  const read = user?.readArticleIds.includes(article.id);

                  return (
                    <div
                      key={article.id}
                      className={`bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)] hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow ${read ? 'opacity-80' : ''}`}
                    >
                      {/* Top row */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#9AA1AF] mb-1">
                            <ExternalLink size={11} />
                            <span>{article.sourceName}</span>
                            {article.datePublished && (
                              <span>• {format(parseISO(article.datePublished), 'MMM d, yyyy')}</span>
                            )}
                            {read && <span className="text-[#4CAF7D] font-semibold">✓ Read</span>}
                          </div>
                          <h3 className="font-bold text-[#1A1A2E] text-lg leading-snug">{article.headline}</h3>
                        </div>
                        <button
                          onClick={() => saved ? unsaveArticle(article.id) : saveArticle(article.id)}
                          className={`shrink-0 p-2 rounded-full transition-colors ${saved ? 'text-[#0072ce]' : 'text-[#9AA1AF] hover:text-[#0072ce]'}`}
                        >
                          <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      {/* Summary */}
                      {article.introSummary && (
                        <p className="text-sm text-[#5A6275] mb-3 leading-relaxed line-clamp-2">{article.introSummary}</p>
                      )}

                      {/* Highlight */}
                      {highlight && (
                        <div className="p-3 rounded-xl mb-4" style={{ backgroundColor: '#FFF3A3' }}>
                          <p className="text-xs font-semibold text-[#7a5c00] mb-1">🔑 Key Takeaway</p>
                          <p className="text-sm text-[#1A1A2E] leading-relaxed">{highlight.text}</p>
                          {highlight.note && (
                            <p className="text-xs text-[#9AA1AF] mt-1">{highlight.note}</p>
                          )}
                        </div>
                      )}

                      {/* KPI tags + CTA */}
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div className="flex flex-wrap gap-1.5">
                          {article.kpiIds.slice(0, 3).map(id => (
                            <Link key={id} href={`/kpi/${id}`}>
                              <Badge variant="gray" className="text-xs hover:bg-[#C2E0FF] transition-colors cursor-pointer">
                                {id.replace('kpi-', '').replace(/-\d+$/, '').replace(/-/g, ' ')}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                        <Link href={`/article/${article.id}`}>
                          <Button size="sm">Read Article</Button>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
