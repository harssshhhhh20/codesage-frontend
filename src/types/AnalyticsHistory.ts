export interface AnalyticsHistory {
  reviewId: number;
  qualityScore: number;
  cacheHit: boolean;
  responseTimeMs: number;
  createdAt: string;
}