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
  description: string;
  kpiIds: string[];
}

export interface KPI {
  id: string;
  statement: string;
  instructionalAreaId: string;
  clusterId: string;
  plainExplanation: string;
  historicalFrequency: number;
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
  introSummary: string;
  sections: ArticleSection[];
  kpiIds: string[];
  instructionalAreaIds: string[];
  clusterIds: string[];
  highlights: ArticleHighlight[];
  practicePrompt: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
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
