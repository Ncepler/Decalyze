'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { getClusterById, getAreasByCluster, getArticleById, articles } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { differenceInDays, parseISO, format } from 'date-fns';
import { ArrowRight, BookOpen, ExternalLink, Bookmark } from 'lucide-react';

function CountdownWidget({ date }: { date: string | null }) {
  if (!date) {
    return (
      <Card className="bg-[#C2E0FF]">
        <p className="text-sm font-semibold text-[#005099] mb-1">Next Competition</p>
        <p className="text-lg font-bold text-[#1A1A2E]">No date set</p>
        <p className="text-xs text-[#5A6275] mt-1">
          <Link href="/profile" className="underline">Add your competition date →</Link>
        </p>
      </Card>
    );
  }

  const days = differenceInDays(parseISO(date), new Date());

  let bgColor = '#C2E0FF';
  let textColor = '#005099';
  let msg = '';
  let pulse = false;

  if (days < 0) {
    bgColor = '#F1EDE6';
    textColor = '#9AA1AF';
    msg = 'Competition passed. Update your date!';
  } else if (days === 0) {
    bgColor = '#E05252';
    textColor = 'white';
    msg = 'Today is the day! Go win it! 🐬';
    pulse = true;
  } else if (days < 7) {
    bgColor = '#E05252';
    textColor = 'white';
    msg = "You've got this 🐬";
    pulse = true;
  } else if (days < 14) {
    bgColor = '#F5A623';
    textColor = 'white';
    msg = 'Almost there — keep pushing!';
    pulse = true;
  } else if (days < 30) {
    bgColor = '#F5A623';
    textColor = 'white';
    msg = 'Getting close!';
  } else {
    msg = 'Keep building momentum.';
  }

  return (
    <div
      className={`rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)] ${pulse ? 'pulse-urgent' : ''}`}
      style={{ backgroundColor: bgColor }}
    >
      <p className="text-sm font-semibold mb-1" style={{ color: textColor, opacity: 0.8 }}>Next Competition</p>
      <p className="text-4xl font-bold mb-1" style={{ color: textColor }}>
        {days < 0 ? '—' : days === 0 ? 'Today' : `${days}d`}
      </p>
      {days > 0 && (
        <p className="text-sm font-semibold mb-1" style={{ color: textColor, opacity: 0.9 }}>
          {format(parseISO(date), 'MMM d, yyyy')}
        </p>
      )}
      <p className="text-xs" style={{ color: textColor, opacity: 0.7 }}>{msg}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { user, saveArticle, unsaveArticle } = useAuth();

  if (!user) return null;

  const cluster = getClusterById(user.clusterId);
  const areas = getAreasByCluster(user.clusterId);

  // Article of the day: first active article matching user's cluster, sorted by date
  const clusterArticles = articles
    .filter(a => a.isActive && a.clusterIds.includes(user.clusterId))
    .sort((a, b) => new Date(b.dateAddedToDecalyze).getTime() - new Date(a.dateAddedToDecalyze).getTime());
  const articleOfDay = clusterArticles[0] || null;

  const isSaved = (id: string) => user.savedArticleIds.includes(id);

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-[#1A1A2E]">
              Hey, {user.firstName}! 👋
            </h1>
            <p className="text-[#5A6275] mt-1">
              {"Here's what's waiting for you today."}
            </p>
          </div>

          {/* Top row: countdown + weekly wonder */}
          <div className="grid md:grid-cols-2 gap-6">
            <CountdownWidget date={user.nextCompetitionDate} />

            {/* Deca Dolphin Weekly Wonder */}
            <Card className="bg-[#C6F0D0]">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🐬</span>
                <div>
                  <p className="text-xs font-bold text-[#2d7a4f] uppercase tracking-wide mb-1">Deca Dolphin Weekly Wonder</p>
                  <p className="text-sm font-semibold text-[#1A1A2E] mb-2">
                    Did you know? Nike shifted 60%+ of its ad budget to digital channels in the past 3 years.
                  </p>
                  <p className="text-xs text-[#5A6275] leading-relaxed">
                    Here&apos;s how that applies to the <strong>Promotional Mix</strong> KPI: owning the customer relationship directly gives companies real-time behavioral data that mass advertising can&apos;t match.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Article of the Day */}
          {articleOfDay && (
            <div>
              <h2 className="text-xl font-bold text-[#1A1A2E] mb-4">Article of the Day</h2>
              <Card className="hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {articleOfDay.kpiIds.slice(0, 2).map(kpiId => (
                        <Badge key={kpiId} variant="blue">{kpiId.replace('kpi-', '').replace(/-/g, ' ')}</Badge>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">{articleOfDay.headline}</h3>
                    <p className="text-sm text-[#5A6275] mb-3 leading-relaxed line-clamp-2">{articleOfDay.introSummary}</p>
                    {articleOfDay.highlights[0] && (
                      <div className="p-3 rounded-xl mb-4" style={{ backgroundColor: '#FFF3A3' }}>
                        <p className="text-xs font-semibold text-[#7a5c00] mb-1">🔑 Key Takeaway</p>
                        <p className="text-sm text-[#1A1A2E]">{articleOfDay.highlights[0].text}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-3">
                      <Link href={`/article/${articleOfDay.id}`}>
                        <Button size="sm">Read Now <ArrowRight size={14} className="ml-1" /></Button>
                      </Link>
                      <button
                        onClick={() => isSaved(articleOfDay.id) ? unsaveArticle(articleOfDay.id) : saveArticle(articleOfDay.id)}
                        className={`p-2 rounded-full transition-colors ${isSaved(articleOfDay.id) ? 'text-[#0072ce]' : 'text-[#9AA1AF] hover:text-[#0072ce]'}`}
                      >
                        <Bookmark size={18} fill={isSaved(articleOfDay.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="flex items-center gap-1 text-xs text-[#9AA1AF]">
                      <ExternalLink size={12} />
                      <span>{articleOfDay.sourceName}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Instructional Areas */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#1A1A2E]">
                {cluster?.emoji} Your Instructional Areas
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {areas.map(area => {
                const areaArticles = articles.filter(a => a.isActive && a.instructionalAreaIds.includes(area.id));
                const unread = areaArticles.filter(a => !user.readArticleIds.includes(a.id)).length;
                return (
                  <Link key={area.id} href={`/area/${area.id}`}>
                    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,114,206,0.08)] hover:shadow-[0_6px_24px_rgba(0,114,206,0.18)] transition-shadow cursor-pointer group">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-bold text-[#1A1A2E] group-hover:text-[#0072ce] transition-colors">{area.name}</h3>
                        {unread > 0 && (
                          <span className="shrink-0 px-2 py-0.5 bg-[#0072ce] text-white rounded-full text-xs font-bold">
                            {unread}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5A6275] mb-3 line-clamp-2">{area.description}</p>
                      <div className="flex items-center gap-1 text-xs text-[#9AA1AF]">
                        <BookOpen size={12} />
                        <span>{area.kpiIds.length} KPIs</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
