export interface ReviewCard {
  id: number;
  qualityScore: number;
  status: string;
  summary: string;
  repositoryName: string;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  cacheHit: boolean;
  responseTimeMs: number;
  modelName: string;
}