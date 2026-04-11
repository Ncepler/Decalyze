'use client';

import { useEffect, useRef } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { clusters, instructionalAreas, kpis, decaEvents, articles } from '@/lib/data';

// Null → undefined so Convex optional fields validate correctly
function nullToUndefined<T>(val: T | null): T | undefined {
  return val === null ? undefined : val;
}

export function SeedOnMount() {
  const isSeeded = useQuery(api.seed.isSeeded);
  const seedClusters = useMutation(api.seed.seedClusters);
  const seedAreas = useMutation(api.seed.seedInstructionalAreas);
  const seedKpis = useMutation(api.seed.seedKpis);
  const seedEvents = useMutation(api.seed.seedDecaEvents);
  const seedArticles = useMutation(api.seed.seedArticles);
  const seeding = useRef(false);

  useEffect(() => {
    if (isSeeded !== false || seeding.current) return;
    seeding.current = true;

    Promise.all([
      seedClusters({
        items: clusters.map((c) => ({
          externalId: c.id,
          name: c.name,
          emoji: c.emoji,
          description: c.description,
          instructionalAreaIds: c.instructionalAreaIds,
          events: c.events,
        })),
      }),
      seedAreas({
        items: instructionalAreas.map((a) => ({
          externalId: a.id,
          name: a.name,
          clusterId: a.clusterId,
          description: a.description,
          kpiIds: a.kpiIds,
        })),
      }),
      seedKpis({
        items: kpis.map((k) => ({
          externalId: k.id,
          statement: k.statement,
          instructionalAreaId: k.instructionalAreaId,
          clusterId: k.clusterId,
          plainExplanation: k.plainExplanation,
          historicalFrequency: k.historicalFrequency,
          articleIds: k.articleIds,
        })),
      }),
      seedEvents({
        items: decaEvents.map((e) => ({
          externalId: e.id,
          name: e.name,
          clusterId: e.clusterId,
          abbreviation: e.abbreviation,
        })),
      }),
      seedArticles({
        items: articles.map((a) => ({
          externalId: a.id,
          headline: a.headline,
          sourceName: a.sourceName,
          sourceUrl: a.sourceUrl,
          datePublished: nullToUndefined(a.datePublished),
          dateAddedToDecalyze: a.dateAddedToDecalyze,
          introSummary: a.introSummary,
          sections: a.sections.map((s) => ({
            id: s.id,
            subheading: s.subheading,
            body: s.body,
            kpiId: nullToUndefined(s.kpiId),
          })),
          kpiIds: a.kpiIds,
          instructionalAreaIds: a.instructionalAreaIds,
          clusterIds: a.clusterIds,
          highlights: a.highlights.map((h) => ({
            id: h.id,
            text: h.text,
            kpiId: h.kpiId,
            note: nullToUndefined(h.note),
          })),
          practicePrompt: a.practicePrompt,
          isActive: a.isActive,
        })),
      }),
    ]).catch(console.error);
  }, [isSeeded, seedClusters, seedAreas, seedKpis, seedEvents, seedArticles]);

  return null;
}
