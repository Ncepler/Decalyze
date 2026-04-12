'use client';

import { useEffect, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { ALL_EVENTS, ALL_IAS, ALL_KPIS } from '@/lib/allEventsData';

const CHUNK_SIZE = 50;

function chunk<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function SeedOnMount() {
  const isSeeded = useQuery(api.seed.isSeeded);
  const clearReferenceData = useMutation(api.seed.clearReferenceData);
  const seedEvents = useMutation(api.seed.seedDecaEvents);
  const seedAreas = useMutation(api.seed.seedInstructionalAreas);
  const seedKpis = useMutation(api.seed.seedKpis);
  const seedArticles = useMutation(api.seed.seedArticles);
  const seeding = useRef(false);

  useEffect(() => {
    if (isSeeded !== false || seeding.current) return;
    seeding.current = true;

    async function runSeed() {
      // Clear any stale data from old schema before seeding fresh
      await clearReferenceData({});

      // Seed events
      await seedEvents({
        items: ALL_EVENTS.map(e => ({
          externalId: e.externalId,
          name: e.name,
          clusterId: e.clusterId,
          abbreviation: e.abbreviation,
        })),
      });

      // Seed KPIs in chunks
      for (const c of chunk(ALL_KPIS, CHUNK_SIZE)) {
        await seedKpis({
          items: c.map(k => ({
            externalId: k.externalId,
            statement: k.statement,
            articleIds: k.articleIds,
          })),
        });
      }

      // Seed IAs in chunks
      for (const c of chunk(ALL_IAS, CHUNK_SIZE)) {
        await seedAreas({
          items: c.map(a => ({
            externalId: a.externalId,
            name: a.name,
            eventId: a.eventId,
            clusterId: a.clusterId,
            kpiIds: a.kpiIds,
          })),
        });
      }

      // Seed articles (empty for now — articles added via Convex Dashboard)
      await seedArticles({ items: [] });
    }

    runSeed().catch(console.error);
  }, [isSeeded, clearReferenceData, seedEvents, seedAreas, seedKpis, seedArticles]);

  return null;
}
