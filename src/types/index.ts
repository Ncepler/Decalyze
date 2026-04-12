export interface CareerCluster {
  id: string;
  name: string;
  emoji: string;
  description: string;
  instructionalAreaIds: string[];
  events: string[];
}

export interface InstructionalArea {
  id: string;
  name: string;
  clusterId: string;
  description?: string;
  kpiIds: string[];
}

export interface KPI {
  id: string;
  statement: string;
  articleIds: string[];
}

export interface ArticleSection {
  id: string;
  subheading: string;
  body: string;
  kpiId: string | null;
}

export interface ArticleHighlight {
  id: string;
  text: string;
  kpiId: string;
  note: string | null;
}

export interface Article {
  id: string;
  headline: string;
  sourceName: string;
  sourceUrl: string;
  datePublished: string | null;
  dateAddedToDecalyze: string;
  summary: string;
  eventIds: string[];
  instructionalAreaIds: string[];
  kpiIds: string[];
  isActive: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  firstName: string;
  email: string;
  state: string;
  yearsInDeca: number;
  howHeardAboutUs: string;
  selectedEventId: string;
  clusterId: string;
  nextCompetitionDate: string | null;
  savedArticleIds: string[];
  readArticleIds: string[];
  createdAt: string;
  updatedAt: string;
  subscriptionTier: 'free' | 'premium';
  emailNotifications: boolean;
  pushNotifications: boolean;
  profileSetupComplete: boolean;
  username?: string;
}

export interface UserArticleProgress {
  id: string;
  userId: string;
  articleId: string;
  savedAt: string | null;
  readAt: string | null;
  pointsAwarded: number;
}

export interface DecaEvent {
  id: string;
  name: string;
  clusterId: string;
  abbreviation: string;
}
