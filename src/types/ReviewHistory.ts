export interface ReviewHistory {
  id: number;
  qualityScore: number;
  status: string;
  cacheHit: boolean;
  responseTimeMs: number;
  modelName: string;
}