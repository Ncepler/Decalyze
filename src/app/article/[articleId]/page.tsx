'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { getArticleById, getKpiById, getArticlesByKpi } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ChevronRight, Bookmark, ExternalLink, ArrowRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const HIGHLIGHT_COLORS = ['#FFF3A3', '#C2E0FF', '#C6F0D0'];

export default function ArticlePage() {
  const { articleId } = useParams<{ articleId: string }>();
  const searchParams = useSearchParams();
  const fromKpiId = searchParams.get('kpi');
  const { user, saveArticle, unsaveArticle, markArticleRead } = useAuth();
  const bottomRef = useRef<HTMLDivElement>(null);
  const markedRead = useRef(false);

  const article = getArticleById(articleId);
  const isSaved = user?.savedArticleIds.includes(articleId) || false;
  const isRead = user?.readArticleIds.includes(articleId) || false;

  // Mark as read when scrolled to bottom
  useEffect(() => {
    if (!bottomRef.current || markedRead.current) return;
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !markedRead.current) {
          markedRead.current = true;
          markArticleRead(articleId);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, [articleId, markArticleRead]);

  if (!article) {
    return (
      <AuthGuard>
        <AppLayout>
          <div className="text-center py-24">
            <div className="text-4xl mb-4">🐬</div>
            <p className="text-[#5A6275]">Article not found.</p>
            <Link href="/dashboard" className="text-[#0072ce] font-semibold mt-2 block">← Back to Dashboard</Link>
          </div>
        </AppLayout>
      </AuthGuard>
    );
  }

  // Build highlight map: kpiId → color index
  const kpiColorMap: Record<string, number> = {};
  let colorIdx = 0;
  if (fromKpiId) {
    kpiColorMap[fromKpiId] = 0;
    colorIdx = 1;
  }
  article.kpiIds.forEach(id => {
    if (!(id in kpiColorMap)) {
      kpiColorMap[id] = colorIdx % HIGHLIGHT_COLORS.length;
      colorIdx++;
    }
  });

  // Related articles (same KPIs, exclude current)
  const related = fromKpiId
    ? getArticlesByKpi(fromKpiId).filter(a => a.id !== articleId).slice(0, 3)
    : [];

  const firstKpi = article.kpiIds[0] ? getKpiById(article.kpiIds[0]) : null;

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#9AA1AF] mb-6 flex-wrap">
            <Link href="/dashboard" className="hover:text-[#0072ce] transition-colors">Dashboard</Link>
            <ChevronRight size={14} />
            {fromKpiId && (
              <>
                <Link href={`/kpi/${fromKpiId}`} className="hover:text-[#0072ce] transition-colors truncate max-w-[150px]">
                  {getKpiById(fromKpiId)?.statement.slice(0, 30) || fromKpiId}...
                </Link>
                <ChevronRight size={14} />
              </>
            )}
            <span className="text-[#1A1A2E] font-medium truncate max-w-xs">{article.headline.slice(0, 40)}...</span>
          </div>

          {/* Article header */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {article.kpiIds.map(id => {
                const kpi = getKpiById(id);
                return (
                  <Link key={id} href={`/kpi/${id}`}>
                    <Badge variant="blue" className="cursor-pointer hover:shadow-sm transition-shadow">
                      {kpi?.statement.slice(0, 35) || id}...
                    </Badge>
                  </Link>
                );
              })}
            </div>

            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-4 leading-tight">{article.headline}</h1>

            <div className="flex items-center gap-4 text-sm text-[#9AA1AF] mb-4">
              <div className="flex items-center gap-1">
                <ExternalLink size={13} />
                <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#0072ce] transition-colors">
                  {article.sourceName}
                </a>
              </div>
              {article.datePublished && (
                <span>{format(parseISO(article.datePublished), 'MMMM d, yyyy')}</span>
              )}
              <span>Added {format(parseISO(article.dateAddedToDecalyze), 'MMM d, yyyy')}</span>
              {isRead && <span className="text-[#4CAF7D] font-semibold">✓ Read</span>}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => isSaved ? unsaveArticle(articleId) : saveArticle(articleId)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                  isSaved
                    ? 'bg-[#C2E0FF] text-[#005099]'
                    : 'bg-[#F1EDE6] text-[#5A6275] hover:bg-[#C2E0FF] hover:text-[#005099]'
                }`}
              >
                <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save to Favorites'}
              </button>
            </div>
          </div>

          {/* Article body */}
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,114,206,0.08)] mb-6">
            {/* Intro */}
            <p className="text-[#5A6275] leading-relaxed mb-6 text-base">{article.introSummary}</p>

            {/* Sections */}
            {article.sections.map(section => {
              const sectionHighlights = article.highlights.filter(h => {
                if (fromKpiId) return h.kpiId === fromKpiId;
                return true;
              });
              const relevantHighlight = sectionHighlights.find(h => section.body.includes(h.text.slice(0, 30)));
              const colorKey = section.kpiId ? kpiColorMap[section.kpiId] : 0;
              const highlightColor = HIGHLIGHT_COLORS[colorKey ?? 0];

              return (
                <div key={section.id} className="mb-6">
                  <h2 className="font-bold text-[#1A1A2E] text-lg mb-2">{section.subheading}</h2>
                  {section.kpiId && section.kpiId !== fromKpiId && fromKpiId ? (
                    <p className="text-[#9AA1AF] leading-relaxed text-sm">{section.body}</p>
                  ) : (
                    <p className="text-[#5A6275] leading-relaxed">{section.body}</p>
                  )}
                  {relevantHighlight && (
                    <div className="mt-3 p-3 rounded-xl" style={{ backgroundColor: highlightColor }}>
                      <p className="text-xs font-semibold text-[#7a5c00] mb-1">
                        🔑 This connects to: {getKpiById(relevantHighlight.kpiId)?.statement.slice(0, 50) || relevantHighlight.kpiId}...
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Highlights section */}
            {article.highlights.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#F1EDE6]">
                <h2 className="font-bold text-[#1A1A2E] text-lg mb-4">Key Takeaways</h2>
                <div className="space-y-3">
                  {article.highlights
                    .filter(h => !fromKpiId || h.kpiId === fromKpiId)
                    .map(h => {
                      const bgColor = HIGHLIGHT_COLORS[kpiColorMap[h.kpiId] ?? 0];
                      const kpi = getKpiById(h.kpiId);
                      return (
                        <div key={h.id} className="p-4 rounded-xl" style={{ backgroundColor: bgColor }}>
                          <p className="text-xs font-bold text-[#5a3e00] mb-2">
                            This connects to: {kpi?.statement.slice(0, 60) || h.kpiId}...
                          </p>
                          <p className="text-sm text-[#1A1A2E] leading-relaxed font-medium">{h.text}</p>
                          {h.note && <p className="text-xs text-[#5A6275] mt-2">{h.note}</p>}
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Read full article */}
            <div className="mt-8 pt-6 border-t border-[#F1EDE6]">
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#0072ce] font-semibold hover:text-[#005099] transition-colors"
              >
                Read the full article at {article.sourceName}
                <ExternalLink size={14} />
              </a>
              <p className="text-xs text-[#9AA1AF] mt-1">Opens in a new tab. Original content belongs to {article.sourceName}.</p>
            </div>
          </div>

          {/* Practice Prompt */}
          {article.practicePrompt && (
            <div className="bg-[#C2E0FF] rounded-2xl p-6 mb-6">
              <p className="text-xs font-bold text-[#005099] uppercase tracking-wide mb-2">🎯 Roleplay Practice Prompt</p>
              <p className="text-[#1A1A2E] leading-relaxed font-medium">{article.practicePrompt}</p>
              <p className="text-xs text-[#5A6275] mt-3">
                Reflect on this scenario using what you just read. No submission needed — this is for your own preparation.
              </p>
            </div>
          )}

          {/* Related Articles */}
          {related.length > 0 && (
            <div ref={bottomRef} className="mb-6">
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-4">Related Articles</h2>
              <div className="space-y-3">
                {related.map(rel => (
                  <Link key={rel.id} href={`/article/${rel.id}${fromKpiId ? `?kpi=${fromKpiId}` : ''}`}>
                    <div className="bg-white rounded-xl p-4 shadow-[0_2px_12px_rgba(0,114,206,0.08)] hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow flex items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#9AA1AF] mb-1">{rel.sourceName}</p>
                        <p className="font-semibold text-[#1A1A2E] truncate">{rel.headline}</p>
                      </div>
                      <ArrowRight size={16} className="text-[#9AA1AF] shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bottom scroll sentinel (if no related articles) */}
          {related.length === 0 && <div ref={bottomRef} />}
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
