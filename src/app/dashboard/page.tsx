'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { getClusterById } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { differenceInDays, parseISO, format } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

const ICDC_DATE = '2026-04-25';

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

function IcdcCountdownWidget() {
  const days = differenceInDays(parseISO(ICDC_DATE), new Date());
  return (
    <div className="rounded-2xl p-6 bg-[#E8F4FF] shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
      <p className="text-sm font-semibold text-[#005099] mb-1">ICDC</p>
      <p className="text-4xl font-bold text-[#1A1A2E]">
        {days < 0 ? '—' : days === 0 ? 'Today' : `${days}d`}
      </p>
      <p className="text-sm text-[#5A6275] mt-1">April 25, 2026</p>
      <p className="text-xs text-[#9AA1AF] mt-1">International Career Development Conference</p>
    </div>
  );
}

function WeeklyWonderWidget() {
  const wonder = useQuery(api.weeklyWonders.getActive);

  if (wonder === undefined) {
    return (
      <Card className="bg-[#C6F0D0]">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🐬</span>
          <div>
            <p className="text-xs font-bold text-[#2d7a4f] uppercase tracking-wide mb-1">Deca Dolphin Weekly Wonder</p>
            <p className="text-sm text-[#5A6275]">Loading...</p>
          </div>
        </div>
      </Card>
    );
  }

  if (!wonder) {
    return (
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
    );
  }

  return (
    <Card className="bg-[#C6F0D0]">
      <div className="flex items-start gap-3">
        <span className="text-2xl">🐬</span>
        <div>
          <p className="text-xs font-bold text-[#2d7a4f] uppercase tracking-wide mb-1">Deca Dolphin Weekly Wonder</p>
          <p className="text-sm font-semibold text-[#1A1A2E] mb-2">{wonder.title}</p>
          <p className="text-xs text-[#5A6275] leading-relaxed">{wonder.body}</p>
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const cluster = getClusterById(user.clusterId);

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

          {/* Top row: competition countdown, ICDC, weekly wonder */}
          <div className="grid md:grid-cols-3 gap-6">
            <CountdownWidget date={user.nextCompetitionDate} />
            <IcdcCountdownWidget />
            <WeeklyWonderWidget />
          </div>

          {/* My Areas */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#1A1A2E]">
                {cluster?.emoji} Your Areas
              </h2>
              <Link href="/areas">
                <Button size="sm" variant="secondary">
                  Browse All Areas <ArrowRight size={14} className="ml-1" />
                </Button>
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,114,206,0.08)]">
              <p className="text-sm text-[#5A6275] mb-4">
                You&apos;re competing in the <strong className="text-[#1A1A2E]">{cluster?.name || 'your'}</strong> cluster.
                Browse instructional areas, KPIs, and articles organized by event below.
              </p>
              <Link href="/areas">
                <div className="flex items-center gap-3 p-4 bg-[#F8F5F0] rounded-xl hover:bg-[#F1EDE6] transition-colors cursor-pointer group">
                  <span className="text-2xl">{cluster?.emoji || '📚'}</span>
                  <div className="flex-1">
                    <p className="font-bold text-[#1A1A2E] group-hover:text-[#0072ce] transition-colors">
                      Browse My Areas →
                    </p>
                    <p className="text-xs text-[#9AA1AF]">
                      Explore all events and KPIs in the {cluster?.name} cluster
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
