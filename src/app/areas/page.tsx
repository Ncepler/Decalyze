'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { clusters } from '@/lib/data';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { ChevronDown, ChevronRight, BookOpen } from 'lucide-react';

function EventAccordion({ eventExternalId, eventName }: { eventExternalId: string; eventName: string }) {
  const [open, setOpen] = useState(false);
  const areas = useQuery(
    api.decaData.getAreasByEvent,
    open ? { eventId: eventExternalId } : 'skip'
  );

  return (
    <div className="border border-[#F1EDE6] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-[#F8F5F0] transition-colors text-left"
      >
        <span className="font-bold text-[#1A1A2E]">{eventName}</span>
        {open ? <ChevronDown size={18} className="text-[#9AA1AF]" /> : <ChevronRight size={18} className="text-[#9AA1AF]" />}
      </button>

      {open && (
        <div className="bg-[#F8F5F0] border-t border-[#F1EDE6]">
          {areas === undefined && (
            <p className="px-5 py-4 text-sm text-[#9AA1AF]">Loading areas...</p>
          )}
          {areas && areas.length === 0 && (
            <p className="px-5 py-4 text-sm text-[#9AA1AF]">No instructional areas found.</p>
          )}
          {areas && areas.length > 0 && (
            <div className="divide-y divide-[#F1EDE6]">
              {areas.map(area => (
                <IaRow key={area._id} area={area} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface ConvexArea {
  _id: string;
  externalId: string;
  name: string;
  eventId?: string;
  clusterId: string;
  kpiIds: string[];
}

function IaRow({ area }: { area: ConvexArea }) {
  const [open, setOpen] = useState(false);
  const kpis = useQuery(
    api.decaData.getKpisByIds,
    open ? { externalIds: area.kpiIds } : 'skip'
  );

  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-3 hover:bg-[#F1EDE6] transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          {open ? <ChevronDown size={14} className="text-[#9AA1AF]" /> : <ChevronRight size={14} className="text-[#9AA1AF]" />}
          <span className="text-sm font-semibold text-[#1A1A2E]">{area.name}</span>
        </div>
        <span className="text-xs text-[#9AA1AF] flex items-center gap-1">
          <BookOpen size={12} />
          {area.kpiIds.length} KPIs
        </span>
      </button>

      {open && (
        <div className="bg-white px-8 pb-4 pt-2">
          {kpis === undefined && (
            <p className="text-xs text-[#9AA1AF]">Loading KPIs...</p>
          )}
          {kpis && kpis.length === 0 && (
            <p className="text-xs text-[#9AA1AF]">No KPIs found.</p>
          )}
          {kpis && kpis.map((kpi, idx) => (
            <div key={kpi._id} className="flex items-start gap-3 py-2 border-b border-[#F1EDE6] last:border-0">
              <span className="text-sm font-bold text-[#C8BFB5] shrink-0 w-5 text-right">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-[#1A1A2E]">{kpi.statement}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ClusterEvents({ clusterId }: { clusterId: string }) {
  const events = useQuery(api.decaData.getEventsByCluster, { clusterId });

  if (events === undefined) {
    return <p className="text-sm text-[#9AA1AF] py-8 text-center">Loading events...</p>;
  }

  if (events.length === 0) {
    return <p className="text-sm text-[#9AA1AF] py-8 text-center">No events found for this cluster.</p>;
  }

  return (
    <div className="space-y-3">
      {events.map(event => (
        <EventAccordion
          key={event._id}
          eventExternalId={event.externalId}
          eventName={event.name}
        />
      ))}
    </div>
  );
}

export default function AreasPage() {
  const { user } = useAuth();
  const defaultCluster = user?.clusterId || clusters[0].id;
  const [selectedCluster, setSelectedCluster] = useState(defaultCluster);

  return (
    <AuthGuard>
      <AppLayout>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-[#1A1A2E] mb-1">My Areas</h1>
            <p className="text-sm text-[#5A6275]">
              Browse by career cluster → event → instructional area → KPIs.
              Articles are linked to specific KPIs — they show up here once added.
            </p>
          </div>

          {/* Cluster tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {clusters.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCluster(c.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  selectedCluster === c.id
                    ? 'bg-[#0072ce] text-white'
                    : 'bg-white text-[#5A6275] border border-[#C8BFB5] hover:border-[#0072ce] hover:text-[#0072ce]'
                }`}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>

          {/* Events for selected cluster */}
          <ClusterEvents key={selectedCluster} clusterId={selectedCluster} />
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
