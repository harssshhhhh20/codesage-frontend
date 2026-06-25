import type{ ReviewComment } from "./ReviewComment";

export interface Review {
  id: number;
  repositoryId:number;
  qualityScore: number;
  status: string;
  summary: string;
  repositoryName: string;
  cacheHit: boolean;
  responseTimeMs: number;
  modelName: string;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  comments: ReviewComment[];
  prNumber : number;
}