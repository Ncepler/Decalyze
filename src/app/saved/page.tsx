'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { getArticleById, getAreaById, instructionalAreas } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Bookmark, Search, ChevronDown, ChevronUp, ArrowRight, ExternalLink } from 'lucide-react';

export default function SavedPage() {
  const { user, unsaveArticle } = useAuth();
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  if (!user) return null;

  const savedArticles = user.savedArticleIds
    .map(id => getArticleById(id))
    .filter(Boolean)
    .filter(a => a!.isActive);

  const filtered = query
    ? savedArticles.filter(a =>
        a!.headline.toLowerCase().includes(query.toLowerCase()) ||
        a!.sourceName.toLowerCase().includes(query.toLowerCase())
      )
    : savedArticles;

  // Group by instructional area
  const groups = instructionalAreas
    .filter(area => area.clusterId === user.clusterId)
    .map(area => ({
      area,
      articles: filtered.filter(a => a!.instructionalAreaIds.includes(area.id)),
    }))
    .filter(g => g.articles.length > 0);

  const toggleExpand = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-2">Your Saved Articles</h1>
            <p className="text-[#5A6275]">
              {savedArticles.length} {savedArticles.length === 1 ? 'article' : 'articles'} saved — organized by instructional area.
            </p>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA1AF]" />
            <input
              type="text"
              placeholder="Search saved articles..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#C8BFB5] rounded-xl text-[#1A1A2E] placeholder-[#9AA1AF] focus:outline-none focus:border-[#0072ce] transition-colors"
            />
          </div>

          {/* Empty state */}
          {savedArticles.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4 dolphin-wave">🐬</div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">{"You haven't saved anything yet!"}</h2>
              <p className="text-[#5A6275] mb-6">Start reading articles and bookmark the ones that click. They all end up here.</p>
              <Link href="/dashboard">
                <Button>Go explore →</Button>
              </Link>
            </div>
          )}

          {/* Filtered empty state */}
          {savedArticles.length > 0 && filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#5A6275]">No saved articles match &ldquo;{query}&rdquo;</p>
            </div>
          )}

          {/* Groups */}
          <div className="space-y-4">
            {groups.map(({ area, articles: groupArticles }) => {
              const isOpen = expanded.has(area.id);
              return (
                <div key={area.id} className="bg-white rounded-2xl shadow-[0_2px_12px_rgba(0,114,206,0.08)] overflow-hidden">
                  {/* Group header */}
                  <button
                    className="w-full flex items-center justify-between px-6 py-4 hover:bg-[#F8F5F0] transition-colors"
                    onClick={() => toggleExpand(area.id)}
                  >
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-[#1A1A2E]">{area.name}</h3>
                      <span className="px-2 py-0.5 bg-[#C2E0FF] text-[#005099] rounded-full text-xs font-bold">
                        {groupArticles.length}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={18} className="text-[#9AA1AF]" />
                    ) : (
                      <ChevronDown size={18} className="text-[#9AA1AF]" />
                    )}
                  </button>

                  {/* Group content */}
                  {isOpen && (
                    <div className="border-t border-[#F1EDE6]">
                      {groupArticles.map(article => {
                        if (!article) return null;
                        const highlight = article.highlights[0];
                        return (
                          <div key={article.id} className="px-6 py-4 border-b border-[#F1EDE6] last:border-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 text-xs text-[#9AA1AF] mb-1">
                                  <ExternalLink size={11} />
                                  <span>{article.sourceName}</span>
                                </div>
                                <h4 className="font-semibold text-[#1A1A2E] mb-2 leading-snug">{article.headline}</h4>
                                {highlight && (
                                  <div className="p-2.5 rounded-lg mb-3" style={{ backgroundColor: '#FFF3A3' }}>
                                    <p className="text-xs text-[#1A1A2E]">{highlight.text}</p>
                                  </div>
                                )}
                                <div className="flex flex-wrap gap-1.5 mb-3">
                                  {article.kpiIds.slice(0, 2).map(id => (
                                    <Badge key={id} variant="gray" className="text-xs">
                                      {id.replace('kpi-', '').replace(/-\d+$/, '').replace(/-/g, ' ')}
                                    </Badge>
                                  ))}
                                </div>
                                <div className="flex items-center gap-3">
                                  <Link href={`/article/${article.id}`}>
                                    <Button size="sm">Read <ArrowRight size={13} className="ml-1" /></Button>
                                  </Link>
                                  <button
                                    onClick={() => unsaveArticle(article.id)}
                                    className="flex items-center gap-1.5 text-xs text-[#9AA1AF] hover:text-[#E05252] transition-colors font-medium"
                                  >
                                    <Bookmark size={13} fill="currentColor" />
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
