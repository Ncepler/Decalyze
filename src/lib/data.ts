import type { CareerCluster, DecaEvent } from '@/types';
import { ALL_EVENTS } from './allEventsData';

// ─── CAREER CLUSTERS (static) ─────────────────────────────────────────────────

export const clusters: CareerCluster[] = [
  {
    id: 'cluster-finance',
    name: 'Finance',
    emoji: '💰',
    description: 'Explore financial analysis, risk management, and the economic forces that drive business decisions.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-finance').map(e => e.externalId),
  },
  {
    id: 'cluster-entrepreneurship',
    name: 'Entrepreneurship',
    emoji: '🚀',
    description: 'Learn to identify opportunities, build business plans, and innovate within organizations.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-entrepreneurship').map(e => e.externalId),
  },
  {
    id: 'cluster-bmo',
    name: 'Business Management & Operations',
    emoji: '⚙️',
    description: 'Master customer relations, emotional intelligence, and the operational backbone of any business.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-bmo').map(e => e.externalId),
  },
  {
    id: 'cluster-marketing',
    name: 'Marketing',
    emoji: '📈',
    description: 'Develop expertise in promotion, communications, and the marketing mix that drives growth.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-marketing').map(e => e.externalId),
  },
  {
    id: 'cluster-hospitality',
    name: 'Hospitality & Tourism',
    emoji: '🏨',
    description: 'Understand the economics, operations, and service excellence behind hospitality businesses.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-hospitality').map(e => e.externalId),
  },
  {
    id: 'cluster-sports',
    name: 'Sports & Entertainment Marketing',
    emoji: '🏆',
    description: 'Apply marketing principles to sports, entertainment, and event-based businesses.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-sports').map(e => e.externalId),
  },
  {
    id: 'cluster-retail',
    name: 'Buying, Merchandising & Retail',
    emoji: '🛍️',
    description: 'Explore pricing strategies, channel management, and retail merchandising.',
    instructionalAreaIds: [],
    events: ALL_EVENTS.filter(e => e.clusterId === 'cluster-retail').map(e => e.externalId),
  },
];

// ─── DECA EVENTS (all 51 from CLAUDE.md, static for signup picker) ───────────

export const decaEvents: DecaEvent[] = ALL_EVENTS.map(e => ({
  id: e.externalId,
  name: e.name,
  clusterId: e.clusterId,
  abbreviation: e.abbreviation,
}));

// ─── HELPER FUNCTIONS ─────────────────────────────────────────────────────────

export function getClusterById(id: string): CareerCluster | undefined {
  return clusters.find(c => c.id === id);
}

export function getEventById(id: string): DecaEvent | undefined {
  return decaEvents.find(e => e.id === id);
}

export function getClusterByEvent(eventId: string): CareerCluster | undefined {
  const event = decaEvents.find(e => e.id === eventId);
  if (!event) return undefined;
  return clusters.find(c => c.id === event.clusterId);
}

export function getEventsByCluster(clusterId: string): DecaEvent[] {
  return decaEvents.filter(e => e.clusterId === clusterId);
}

// ─── US STATES ────────────────────────────────────────────────────────────────

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
];
